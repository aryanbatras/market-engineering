import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { basename, join } from "node:path"
import { compileLocalResume } from "@application/resume/local/compile-local-resume"
import type { ResumeMetrics } from "@application/resume/resume-metrics"
import { runAtsCheck } from "@application/resume/ats/run-ats-check"
import { defaultResumeLayout } from "@application/resume/resume-registry"
import { sampleDocumentYaml } from "@application/resume/sample/document-yaml"
import { compileWithTexEngine } from "@infrastructure/resume/local/tex-engine"
import { readLocalPdfText } from "@infrastructure/resume/local/read-local-pdf-text"
import { readLocalPdfPages } from "@infrastructure/resume/local/read-local-pdf-pages"

type Options = {
  file: string | null
  tex: string | null
  layout: string
  out: string
  engine: string
  metrics: Partial<ResumeMetrics>
}

const readOptions = (argv: string[]): Options => {
  const options: Options = {
    file: null,
    tex: null,
    layout: defaultResumeLayout.id,
    out: ".resume-out",
    engine: "auto",
    metrics: {},
  }
  const rest: string[] = []

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index] ?? ""
    const next = argv[index + 1]
    if (argument === "--layout" && next) {
      options.layout = next
      index += 1
    } else if (argument === "--tex" && next) {
      options.tex = next
      index += 1
    } else if (argument === "--out" && next) {
      options.out = next
      index += 1
    } else if (argument === "--engine" && next) {
      options.engine = next
      index += 1
    } else if (argument === "--metrics" && next) {
      for (const pair of next.split(",")) {
        const [key, value] = pair.split("=")
        if (key && value) {
          options.metrics[key as keyof ResumeMetrics] = value as never
        }
      }
      index += 1
    } else if (!argument.startsWith("--")) {
      rest.push(argument)
    }
  }

  options.file = rest[0] ?? null
  const numeric = options.metrics as Record<string, unknown>
  for (const key of Object.keys(numeric)) {
    const value = numeric[key]
    if (typeof value === "string" && value !== "true" && value !== "false" && value.trim().length > 0 && Number.isFinite(Number(value))) {
      numeric[key] = Number(value)
    } else if (value === "true" || value === "false") {
      numeric[key] = value === "true"
    }
  }

  return options
}

const compileEditedTex = async (options: Options, path: string): Promise<void> => {
  const result = await compileWithTexEngine(readFileSync(path, "utf8"), options.engine)
  if (result.pdf === null) {
    console.error(`engine failed: ${result.engine}`)
    console.error(result.log.slice(0, 4000))
    process.exitCode = 1
    return
  }
  mkdirSync(options.out, { recursive: true })
  const base = basename(path).replace(/\.[^.]+$/, "")
  const pdfPath = join(options.out, `${base}.pdf`)
  writeFileSync(pdfPath, result.pdf)
  console.log(`${result.engine} · ${pdfPath} (${result.pdf.byteLength} bytes)`)
  const text = await readLocalPdfText(result.pdf)
  console.log(text.split("\n").slice(0, 6).join("\n"))
}

const main = async (): Promise<void> => {
  const options = readOptions(process.argv.slice(2))
  if (options.tex !== null) {
    await compileEditedTex(options, options.tex)
    return
  }
  const source = options.file
    ? readFileSync(options.file, "utf8")
    : sampleDocumentYaml
  const compiled = compileLocalResume({
    source,
    layoutId: options.layout,
    metrics: options.metrics,
  })

  if (!compiled.ok) {
    console.error(`Could not build: ${compiled.stage}`)
    for (const issue of compiled.issues) console.error(`  ${issue.field}: ${issue.message}`)
    process.exitCode = 1
    return
  }

  const base = options.file ? basename(options.file).replace(/\.[^.]+$/, "") : "resume"
  mkdirSync(options.out, { recursive: true })

  const usesEngine = options.engine !== "direct"
  const tex = usesEngine
    ? await compileWithTexEngine(compiled.tex, options.engine)
    : { engine: "direct", ok: true, pdf: compiled.directPdf, log: "" }
  const pdf = tex.pdf ?? compiled.directPdf
  const text = await readLocalPdfText(pdf)
  const pages = await readLocalPdfPages(pdf)
  const report = runAtsCheck(compiled.document, text, compiled.spec)

  const pdfPath = join(options.out, `${base}.pdf`)
  const texPath = join(options.out, `${base}.tex`)
  const reportPath = join(options.out, `${base}.ats.txt`)

  writeFileSync(pdfPath, pdf)
  writeFileSync(texPath, compiled.tex)
  writeFileSync(
    reportPath,
    [
      `${compiled.spec.name} · ${tex.engine}`,
      `pages ${pages} · ${pdf.byteLength} bytes`,
      report.passed ? "ATS check passed" : "ATS check failed",
      "",
      ...report.findings.map((finding) => `${finding.severity}: ${finding.message}`),
      "",
      report.text,
    ].join("\n"),
  )

  console.log(`${compiled.spec.name} · ${tex.engine}`)
  console.log(`pdf   ${pdfPath} (${pdf.byteLength} bytes)`)
  console.log(`tex   ${texPath}`)
  console.log(`ats   ${reportPath} ${report.passed ? "passed" : "FAILED"}`)
  for (const finding of report.findings) console.log(`      ${finding.severity}: ${finding.message}`)
  if (!tex.ok) {
    console.error(`engine failed: ${tex.engine}`)
    console.error(tex.log.slice(0, 2000))
    process.exitCode = 1
  }
}

void main()
