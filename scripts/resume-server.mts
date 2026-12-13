import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { compileLocalResume } from "@application/resume/local/compile-local-resume"
import { runAtsCheck } from "@application/resume/ats/run-ats-check"
import { resumeLayoutSpecs } from "@application/resume/resume-registry"
import { availableTexEngines, compileWithTexEngine } from "@infrastructure/resume/local/tex-engine"
import { readLocalPdfText } from "@infrastructure/resume/local/read-local-pdf-text"
import { readLocalPdfPages } from "@infrastructure/resume/local/read-local-pdf-pages"
import {
  listDocuments,
  readDocument,
  removeDocument,
  saveDocument,
} from "@infrastructure/resume/local/document-store"
import { readIdentity, saveIdentity } from "@infrastructure/resume/local/identity-store"
import {
  listVariants,
  removeVariant,
  saveVariant,
} from "@infrastructure/resume/local/variant-store"
import type { ResumeIdentity } from "@application/resume/resume-identity"
import { parse, stringify } from "yaml"
import { resumeServerPage } from "./resume-server-page.mts"
import { resumeServerDashboard } from "./resume-server-dashboard.mts"

const requestedPort = Number.parseInt(process.env.PORT ?? "", 10)
const port = Number.isFinite(requestedPort) && requestedPort > 0 ? requestedPort : 4321
const host = "127.0.0.1"
const limit = 512 * 1024

type BuildBody = {
  source?: string
  layoutId?: string
  engine?: string
  metrics?: Record<string, number | string | boolean>
}

type SaveBody = {
  name?: string
  source?: string
  layoutId?: string
  metrics?: Record<string, number | string | boolean>
}

const bareUrl = (value: string): string => value.replace(/^https?:\/\//, "").replace(/\/$/, "")

const applyIdentity = (source: string, identity: ResumeIdentity): string => {
  const document = parse(source) as Record<string, unknown>
  const current = (document.identity ?? {}) as Record<string, unknown>
  const next: Record<string, unknown> = { ...current }
  if (identity.name.trim().length > 0) next.name = identity.name.trim()
  if (identity.headline.trim().length > 0) next.headline = identity.headline.trim()
  if (identity.email.trim().length > 0) next.email = identity.email.trim()
  if (identity.phone.trim().length > 0) next.phone = identity.phone.trim()
  if (identity.location.trim().length > 0) next.location = identity.location.trim()
  document.identity = next

  const links = Array.isArray(document.links) ? (document.links as Record<string, unknown>[]) : []
  const add = (platform: string, url: string) => {
    if (url.trim().length === 0) return
    if (links.some((link) => link.platform === platform)) return
    links.push({ platform, label: bareUrl(url.trim()), url: url.trim() })
  }
  add("website", identity.website)
  add("github", identity.github)
  add("linkedin", identity.linkedin)
  if (links.length > 0) document.links = links
  return stringify(document, { lineWidth: 0 })
}

type Reply = {
  status: number
  body: string
  type?: string
}

const readBody = (request: import("node:http").IncomingMessage): Promise<string> =>
  new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    request.on("data", (chunk: Buffer) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error("That document is too large."))
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
    request.on("error", reject)
  })

const json = (status: number, body: unknown): Reply => ({
  status,
  body: JSON.stringify(body),
  type: "application/json; charset=utf-8",
})

const build = async (body: BuildBody): Promise<Reply> => {
  const compiled = compileLocalResume({
    source: body.source ?? "",
    layoutId: body.layoutId,
    metrics: body.metrics,
  })

  if (!compiled.ok) return json(400, { ok: false, stage: compiled.stage, issues: compiled.issues })

  const compiledWithEngine =
    body.engine === "direct"
      ? { engine: "direct", ok: true, pdf: compiled.directPdf, log: "" }
      : await compileWithTexEngine(compiled.tex, body.engine)

  if (compiledWithEngine.pdf === null) {
    return json(500, {
      ok: false,
      stage: "engine",
      engine: compiledWithEngine.engine,
      issues: [{ field: "engine", message: "The TeX engine did not produce a PDF.", line: null }],
      log: compiledWithEngine.log,
    })
  }

  const pdf = compiledWithEngine.pdf
  const text = await readLocalPdfText(pdf)
  const pages = await readLocalPdfPages(pdf)
  const report = runAtsCheck(compiled.document, text, compiled.spec)

  return json(200, {
    ok: true,
    engine: compiledWithEngine.engine,
    pages,
    bytes: pdf.byteLength,
    pdf: Buffer.from(pdf).toString("base64"),
    tex: compiled.tex,
    ats: { passed: report.passed, findings: report.findings, text: report.text },
    log: compiledWithEngine.log,
  })
}

const variants = async (source: string): Promise<Reply> => {
  const rows: {
    layoutId: string
    name: string
    pages: number
    passed: boolean
    columns: number
  }[] = []

  for (const spec of resumeLayoutSpecs) {
    const compiled = compileLocalResume({ source, layoutId: spec.id })
    if (!compiled.ok) return json(400, { ok: false, stage: compiled.stage, issues: compiled.issues })
    const text = await readLocalPdfText(compiled.directPdf)
    const report = runAtsCheck(compiled.document, text, compiled.spec)
    rows.push({
      layoutId: spec.id,
      name: spec.name,
      pages: compiled.pages,
      passed: report.passed,
      columns: spec.columns,
    })
  }

  return json(200, { ok: true, variants: rows })
}

const documents = async (request: import("node:http").IncomingMessage, url: URL): Promise<Reply> => {
  if (request.method === "GET") {
    const id = url.pathname.replace("/api/documents/", "")
    if (id.length > 0 && id !== url.pathname) {
      const source = await readDocument(id)
      if (source === null) return json(404, { ok: false, message: "No document with that name." })
      return json(200, { ok: true, source })
    }
    return json(200, { ok: true, documents: await listDocuments() })
  }

  if (request.method === "DELETE") {
    const id = url.searchParams.get("id")
    if (!id) return json(400, { ok: false, message: "An id is required." })
    await removeDocument(id)
    return json(200, { ok: true, documents: await listDocuments() })
  }

  const raw = await readBody(request)
  const body = JSON.parse(raw) as SaveBody
  const name = (body.name ?? "").trim()
  const source = body.source ?? ""
  if (name.length === 0) return json(400, { ok: false, message: "Give the document a name." })
  if (source.trim().length === 0) return json(400, { ok: false, message: "There is nothing to save." })
  const saved = await saveDocument(name, source)
  return json(200, { ok: true, document: saved, documents: await listDocuments() })
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://${host}:${port}`)

  const origin = request.headers.origin ?? ""
  const allowed = /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)

  const send = (reply: Reply): void => {
    const headers: Record<string, string> = {
      "content-type": reply.type ?? "text/plain; charset=utf-8",
      vary: "origin",
    }
    if (allowed) {
      headers["access-control-allow-origin"] = origin
      headers["access-control-allow-methods"] = "GET, POST, DELETE, OPTIONS"
      headers["access-control-allow-headers"] = "content-type"
    }
    response.writeHead(reply.status, headers)
    response.end(reply.body)
  }

  if (request.method === "OPTIONS") {
    send({ status: 204, body: "" })
    return
  }

  if (request.method === "GET" && url.pathname === "/") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" })
    response.end(resumeServerPage(availableTexEngines()))
    return
  }

  if (request.method === "GET" && url.pathname === "/dashboard") {
    void listDocuments()
      .then(async (documents) => {
        const withVariants = await Promise.all(
          documents.map(async (document) => ({
            ...document,
            variants: await listVariants(document.id),
          })),
        )
        const identity = await readIdentity()
        response.writeHead(200, { "content-type": "text/html; charset=utf-8" })
        response.end(resumeServerDashboard(withVariants, identity))
      })
      .catch(() => {
        response.writeHead(500, { "content-type": "text/plain; charset=utf-8" })
        response.end("Could not read the saved documents.")
      })
    return
  }

  if (url.pathname === "/api/identity") {
    void (request.method === "GET"
      ? readIdentity().then((identity) => json(200, { ok: true, identity }))
      : readBody(request)
          .then((raw) => saveIdentity(JSON.parse(raw) as ResumeIdentity))
          .then((identity) => json(200, { ok: true, identity })))
      .catch((error: unknown) =>
        send(json(400, { ok: false, message: error instanceof Error ? error.message : "Bad request." })),
      )
      .then(send)
    return
  }

  if (request.method === "POST" && url.pathname === "/api/identity/apply") {
    void readBody(request)
      .then(async (raw) => {
        const body = JSON.parse(raw) as { source?: string }
        const identity = await readIdentity()
        if (identity === null) return json(400, { ok: false, message: "No identity saved yet." })
        try {
          return json(200, { ok: true, source: applyIdentity(body.source ?? "", identity) })
        } catch {
          return json(400, { ok: false, message: "The YAML could not be read." })
        }
      })
      .catch((error: unknown) =>
        send(json(400, { ok: false, message: error instanceof Error ? error.message : "Bad request." })),
      )
      .then(send)
    return
  }

  if (url.pathname.startsWith("/api/documents/") && url.pathname.endsWith("/variants")) {
    const documentId = url.pathname.replace("/api/documents/", "").replace("/variants", "")
    void (async (): Promise<Reply> => {
      if (request.method === "GET") return json(200, { ok: true, variants: await listVariants(documentId) })
      if (request.method === "DELETE") {
        const variantId = url.searchParams.get("variantId")
        if (!variantId) return json(400, { ok: false, message: "A variant id is required." })
        await removeVariant(documentId, variantId)
        return json(200, { ok: true, variants: await listVariants(documentId) })
      }
      const body = JSON.parse(await readBody(request)) as SaveBody
      const name = (body.name ?? "").trim()
      if (name.length === 0) return json(400, { ok: false, message: "Give the variant a name." })
      const variant = await saveVariant(documentId, {
        name,
        layoutId: body.layoutId ?? "simple",
        metrics: (body.metrics ?? null) as ResumeVariant["metrics"],
      })
      return json(200, { ok: true, variant, variants: await listVariants(documentId) })
    })()
      .catch((error: unknown) =>
        send(json(400, { ok: false, message: error instanceof Error ? error.message : "Bad request." })),
      )
      .then(send)
    return
  }

  if (url.pathname === "/api/documents" || url.pathname.startsWith("/api/documents/")) {
    void documents(request, url)
      .then(send)
      .catch((error: unknown) =>
        send(json(400, { ok: false, message: error instanceof Error ? error.message : "Bad request." })),
      )
    return
  }

  if (request.method === "POST" && url.pathname === "/api/variants") {
    void readBody(request)
      .then((raw) => variants((JSON.parse(raw) as BuildBody).source ?? ""))
      .then(send)
      .catch((error: unknown) =>
        send(json(400, { ok: false, message: error instanceof Error ? error.message : "Bad request." })),
      )
    return
  }

  if (request.method === "POST" && url.pathname === "/api/build") {
    void readBody(request)
      .then((raw) => build(JSON.parse(raw) as BuildBody))
      .then(send)
      .catch((error: unknown) => {
        send(json(400, { ok: false, issues: [{ field: "request", message: String(error) }] }))
      })
    return
  }

  response.writeHead(404, { "content-type": "text/plain; charset=utf-8" })
  response.end("Not found")
})

const seed = async (): Promise<void> => {
  const documents = await listDocuments()
  if (documents.length > 0) return
  try {
    const source = await readFile(join(process.cwd(), "samples", "aryan-batra.yaml"), "utf8")
    await saveDocument("Aryan Batra", source)
  } catch {
    return
  }
}

server.listen(port, host, () => {
  void seed()
  const engines = availableTexEngines()
  console.log(`Resume compiler running at http://${host}:${port}`)
  console.log(engines.length > 0 ? `TeX engines: ${engines.join(", ")}` : "No TeX engine found. The direct writer will be used.")
})
