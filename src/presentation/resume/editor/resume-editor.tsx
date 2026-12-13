"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  LuCheck,
  LuCode,
  LuDownload,
  LuListTree,
  LuPlay,
  LuTriangleAlert,
  LuUserRound,
} from "react-icons/lu"
import { documentSchema } from "@application/resume/document-schema"
import { defaultResumeLayout, resumeLayoutSpecs } from "@application/resume/resume-registry"
import {
  replicaResumeMetrics,
  resumeMetricPresets,
  resumeMetricRanges,
  type ResumeMetrics,
} from "@application/resume/resume-metrics"
import { identityHasName, type ResumeIdentity } from "@application/resume/resume-identity"
import { initialResumeYaml, resumeParseResult } from "@application/resume/sample/parse-document"
import { Button } from "@presentation/core/design/button"
import { cn } from "@presentation/core/design/cn"
import { YamlSource } from "@presentation/core/source/yaml-source"
import { CopyButton, HoverPane } from "@presentation/resume/editor/hover-pane"
import { Menu } from "@presentation/resume/editor/menu"
import { PasteButton } from "@presentation/resume/editor/paste-button"
import { PdfPages } from "@presentation/resume/editor/pdf-pages"
import { editorStyles } from "./resume-editor.styles"

const localServer = "http://127.0.0.1:4321"

type BuildReply = {
  ok: boolean
  engine?: string
  pages?: number
  pdf?: string
  tex?: string
  ats?: { passed: boolean; findings: { severity: string; message: string }[] }
  issues?: { field: string; message: string }[]
  message?: string
}

type SavedDocument = { id: string; name: string; updatedAt: string }

type SavedVariant = {
  id: string
  name: string
  layoutId: string
  metrics: ResumeMetrics | null
}

const FieldGuide = () => (
  <div className={editorStyles.schema}>
    {documentSchema.map((group) => (
      <div className={editorStyles.schemaGroup} key={group.title}>
        <p className={editorStyles.schemaKey}>{group.title}</p>
        {group.fields.map((field) => (
          <p className={field.list ? editorStyles.schemaList : editorStyles.schemaValue} key={field.key}>
            {field.key}: {field.example}
          </p>
        ))}
      </div>
    ))}
  </div>
)

const structureText = () =>
  documentSchema
    .map((group) =>
      [group.title, ...group.fields.map((field) => `${field.key}: ${field.example}`)].join("\n"),
    )
    .join("\n\n")

const toBytes = (base64: string): Uint8Array => {
  const text = atob(base64)
  const bytes = new Uint8Array(text.length)
  for (let index = 0; index < text.length; index += 1) bytes[index] = text.charCodeAt(index)
  return bytes
}

const fileName = (name: string, extension: string): string =>
  `${name.trim().replace(/\s+/g, "-").toLowerCase() || "resume"}.${extension}`

export const ResumeEditor = () => {
  const [draft, setDraft] = useState(initialResumeYaml)
  const [layoutId, setLayoutId] = useState("simple")
  const [engine, setEngine] = useState("auto")
  const [metrics, setMetrics] = useState<ResumeMetrics>(replicaResumeMetrics)
  const [documents, setDocuments] = useState<SavedDocument[]>([])
  const [documentId, setDocumentId] = useState("")
  const [variants, setVariants] = useState<SavedVariant[]>([])
  const [variantName, setVariantName] = useState("")
  const [name, setName] = useState("My resume")
  const [pdf, setPdf] = useState<Uint8Array | null>(null)
  const [pages, setPages] = useState(0)
  const [tex, setTex] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const [findings, setFindings] = useState<{ severity: string; message: string }[]>([])
  const [identity, setIdentity] = useState<ResumeIdentity | null>(null)

  const parsed = useMemo(() => resumeParseResult(draft), [draft])
  const spec = resumeLayoutSpecs.find((entry) => entry.id === layoutId) ?? defaultResumeLayout
  const engineOption = engine === "auto" ? engine : engine

  const loadDocuments = useCallback(async () => {
    try {
      const response = await fetch(`${localServer}/api/documents`)
      const result = (await response.json()) as { ok: boolean; documents?: SavedDocument[] }
      setDocuments(result.documents ?? [])
    } catch {
      setDocuments([])
    }
  }, [])

  const loadVariants = useCallback(async (id: string) => {
    if (id.length === 0) {
      setVariants([])
      return
    }
    try {
      const response = await fetch(`${localServer}/api/documents/${id}/variants`)
      const result = (await response.json()) as { ok: boolean; variants?: SavedVariant[] }
      setVariants(result.variants ?? [])
    } catch {
      setVariants([])
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDocuments()
      void (async () => {
        try {
          const response = await fetch(`${localServer}/api/identity`)
          const result = (await response.json()) as { ok: boolean; identity?: ResumeIdentity | null }
          setIdentity(result.identity ?? null)
        } catch {
          setIdentity(null)
        }
      })()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [loadDocuments])

  const compile = async (): Promise<void> => {
    setBusy(true)
    setMessage("")
    setFindings([])
    try {
      const response = await fetch(`${localServer}/api/build`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: draft, layoutId, engine, metrics }),
      })
      const result = (await response.json()) as BuildReply
      if (!result.ok) {
        const issues = (result.issues ?? []).map((issue) => `${issue.field}: ${issue.message}`)
        setMessage(issues.join(" · ") || result.message || "The local server refused the document.")
        return
      }
      setPdf(toBytes(result.pdf ?? ""))
      setPages(result.pages ?? 0)
      setTex(result.tex ?? "")
      setFindings(result.ats?.findings ?? [])
    } catch {
      setMessage("No local server answered. Run `npm run resume:serve`, then press Compile again.")
    } finally {
      setBusy(false)
    }
  }

  const saveDocument = async (): Promise<string | null> => {
    try {
      const response = await fetch(`${localServer}/api/documents`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, source: draft }),
      })
      const result = (await response.json()) as {
        ok: boolean
        document?: SavedDocument
        message?: string
      }
      if (!result.ok || !result.document) {
        setMessage(result.message ?? "The local server did not save the document.")
        return null
      }
      setDocumentId(result.document.id)
      await loadDocuments()
      await loadVariants(result.document.id)
      setMessage(`Saved as ${name} on this machine.`)
      return result.document.id
    } catch {
      setMessage("No local server answered. Start it with `npm run resume:serve`.")
      return null
    }
  }

  const openDocument = async (id: string): Promise<void> => {
    const chosen = documents.find((entry) => entry.id === id)
    if (!chosen) return
    setDocumentId(id)
    setName(chosen.name)
    try {
      const response = await fetch(`${localServer}/api/documents/${id}`)
      const result = (await response.json()) as { ok: boolean; source?: string }
      if (result.source) setDraft(result.source)
      await loadVariants(id)
      setMessage("")
    } catch {
      setMessage("No local server answered. Start it with `npm run resume:serve`.")
    }
  }

  const saveVariant = async (): Promise<void> => {
    const id = documentId.length > 0 ? documentId : await saveDocument()
    if (id === null) return
    const label = variantName.trim().length > 0 ? variantName.trim() : spec.name
    try {
      const response = await fetch(`${localServer}/api/documents/${id}/variants`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: label, layoutId, metrics, source: draft }),
      })
      const result = (await response.json()) as { ok: boolean; message?: string }
      if (!result.ok) {
        setMessage(result.message ?? "The local server did not save the variant.")
        return
      }
      setVariantName("")
      await loadVariants(id)
      setMessage(`Saved the ${label} variant.`)
    } catch {
      setMessage("No local server answered. Start it with `npm run resume:serve`.")
    }
  }

  const applyVariant = (variant: SavedVariant): void => {
    setLayoutId(variant.layoutId)
    if (variant.metrics !== null) setMetrics(variant.metrics)
    setMessage(`Loaded the ${variant.name} variant. Press Compile to build it.`)
  }

  const pullIdentity = async (): Promise<void> => {
    if (identity === null || !identityHasName(identity)) {
      setMessage("Save your identity in the dashboard first. It is one form, stored on this machine.")
      return
    }
    try {
      const response = await fetch(`${localServer}/api/identity/apply`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: draft }),
      })
      const result = (await response.json()) as { ok: boolean; source?: string; message?: string }
      if (!result.ok || !result.source) {
        setMessage(result.message ?? "The identity could not be applied.")
        return
      }
      setDraft(result.source)
      setMessage("Your identity is in the document. Press Compile to build it.")
    } catch {
      setMessage("No local server answered. Start it with `npm run resume:serve`.")
    }
  }

  const download = (extension: "pdf" | "tex"): void => {
    if (extension === "pdf") {
      if (pdf === null) return
      const url = URL.createObjectURL(new Blob([new Uint8Array(pdf)], { type: "application/pdf" }))
      const anchor = document.createElement("a")
      anchor.href = url
      anchor.download = fileName(name, "pdf")
      anchor.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 4000)
      return
    }
    if (tex.length === 0) return
    const url = URL.createObjectURL(new Blob([tex], { type: "application/x-tex" }))
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = fileName(name, "tex")
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 4000)
  }

  return (
    <div className={editorStyles.shell}>
      <header className={editorStyles.bar}>
        <div className={editorStyles.barInner}>
          <div className={editorStyles.barLeft}>
            <Link className={editorStyles.brand} href="/">
              Resume
            </Link>
            <nav aria-label="Main" className={editorStyles.nav}>
              <Link className={editorStyles.navLink} href="/resume">
                Compiler
              </Link>
              <Link className={editorStyles.navLink} href="/resume/templates">
                Layouts
              </Link>
              <Link className={editorStyles.navLink} href="/learn">
                Learn
              </Link>
              <Link className={editorStyles.navLink} href="/about">
                About
              </Link>
            </nav>
          </div>
          <div className={editorStyles.barRight}>
            <a
              className={editorStyles.localLink}
              href={`${localServer}/dashboard`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Your resumes
            </a>
          </div>
        </div>
      </header>

      <main className={editorStyles.stage}>
        <div className={editorStyles.grid}>
          <section className={editorStyles.pane}>
            <div className={editorStyles.paneHead}>
              <span className={editorStyles.paneTitle}>YAML</span>
              <div className={editorStyles.headRow}>
                <HoverPane icon={LuListTree} label="Fields">
                  <FieldGuide />
                </HoverPane>
                <HoverPane icon={LuCode} label="LaTeX">
                  <div className={editorStyles.texFrame}>
                    <pre className={editorStyles.texText}>
                      {tex.length > 0 ? tex : "Compile once. The .tex comes from the local server."}
                    </pre>
                  </div>
                </HoverPane>
                <CopyButton label="Copy YAML" text={draft} />
                <PasteButton label="Paste" onPaste={setDraft} />
                <span className={parsed.ok ? editorStyles.ok : editorStyles.bad}>
                  {parsed.ok ? (
                    <>
                      <LuCheck size={14} strokeWidth={2} /> Valid
                    </>
                  ) : (
                    `${parsed.issues.length} to fix`
                  )}
                </span>
              </div>
            </div>
            <div className={editorStyles.editorBody}>
              <YamlSource fill onChange={setDraft} value={draft} />
            </div>
            <div className={editorStyles.savedBlock}>
              <span className={editorStyles.savedLabel}>Saved on this machine</span>
              {documents.length === 0 ? (
                <span className={editorStyles.quiet}>Nothing saved yet.</span>
              ) : (
                <div className={editorStyles.savedList}>
                  {documents.map((entry) => (
                    <button
                      className={entry.id === documentId ? editorStyles.chipOn : editorStyles.chip}
                      key={entry.id}
                      onClick={() => void openDocument(entry.id)}
                      type="button"
                    >
                      {entry.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className={editorStyles.paper}>
            <div className={editorStyles.previewHead}>
              <input
                aria-label="Resume name"
                className={editorStyles.nameField}
                onChange={(event) => setName(event.target.value)}
                value={name}
              />
              <Menu align="right" label={spec.name}>
                {resumeLayoutSpecs.map((entry) => (
                  <button
                    className={entry.id === layoutId ? editorStyles.menuItemOn : editorStyles.menuItem}
                    key={entry.id}
                    onClick={() => setLayoutId(entry.id)}
                    type="button"
                  >
                    {entry.name}
                    {entry.id === layoutId ? <LuCheck size={14} strokeWidth={2} /> : null}
                  </button>
                ))}
              </Menu>
              <Menu align="right" label="Variants">
                {variants.length === 0 ? (
                  <p className={editorStyles.menuNote}>
                    No variants yet. A variant is this resume under another layout.
                  </p>
                ) : (
                  variants.map((variant) => (
                    <button
                      className={editorStyles.menuItem}
                      key={variant.id}
                      onClick={() => applyVariant(variant)}
                      type="button"
                    >
                      {variant.name}
                      <span className={editorStyles.menuNote}>
                        {resumeLayoutSpecs.find((entry) => entry.id === variant.layoutId)?.name ?? ""}
                      </span>
                    </button>
                  ))
                )}
                <span className={editorStyles.menuRule} />
                <input
                  aria-label="Variant name"
                  className={editorStyles.menuInput}
                  onChange={(event) => setVariantName(event.target.value)}
                  placeholder={spec.name}
                  value={variantName}
                />
                <Button intent="secondary" onClick={() => void saveVariant()} size="small">
                  Save this variant
                </Button>
              </Menu>
              <Menu align="right" label="Size and spacing" wide>
                <div className={editorStyles.presetRow}>
                  {resumeMetricPresets.map((preset) => (
                    <button
                      className={editorStyles.preset}
                      key={preset.id}
                      onClick={() => setMetrics(preset.metrics)}
                      type="button"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
                {resumeMetricRanges.map((range) => {
                  const current = metrics[range.field] as number
                  return (
                    <label className={editorStyles.menuField} key={range.field}>
                      <span className={editorStyles.menuLabel}>
                        {range.label}
                        <span className={editorStyles.menuValue}>
                          {Number(current.toFixed(2))} {range.unit}
                        </span>
                      </span>
                      <input
                        aria-label={range.label}
                        className={editorStyles.range}
                        max={range.max}
                        min={range.min}
                        onChange={(event) =>
                          setMetrics({ ...metrics, [range.field]: Number(event.target.value) })
                        }
                        step={range.step}
                        type="range"
                        value={current}
                      />
                    </label>
                  )
                })}
                <div className={editorStyles.presetRow}>
                  {(["none", "dash", "dot"] as const).map((value) => (
                    <button
                      className={editorStyles.preset}
                      key={value}
                      onClick={() => setMetrics({ ...metrics, bulletStyle: value })}
                      type="button"
                    >
                      {value === metrics.bulletStyle ? `Bullet: ${value}` : `${value} bullets`}
                    </button>
                  ))}
                  <button
                    className={editorStyles.preset}
                    onClick={() => setMetrics({ ...metrics, headingRule: !metrics.headingRule })}
                    type="button"
                  >
                    {metrics.headingRule ? "Rule: on" : "Rule: off"}
                  </button>
                </div>
              </Menu>
              <Button intent="secondary" onClick={() => void saveDocument()} size="small">
                Save
              </Button>
            </div>

            <div className={editorStyles.actions}>
              <Button disabled={busy || !parsed.ok} intent="primary" onClick={() => void compile()}>
                <LuPlay size={16} strokeWidth={1.5} />
                {busy ? "Compiling" : "Compile"}
              </Button>
              <Button disabled={pdf === null} intent="secondary" onClick={() => download("pdf")}>
                <LuDownload size={16} strokeWidth={1.5} />
                PDF
              </Button>
              <Button disabled={tex.length === 0} intent="ghost" onClick={() => download("tex")}>
                .tex
              </Button>
              <Button intent="ghost" onClick={() => void pullIdentity()}>
                <LuUserRound size={16} strokeWidth={1.5} />
                Use my identity
              </Button>
              <select
                aria-label="Engine"
                className={editorStyles.localLink}
                onChange={(event) => setEngine(event.target.value)}
                value={engineOption}
              >
                <option value="auto">Engine: auto</option>
                <option value="tectonic">tectonic</option>
                <option value="pdflatex">pdflatex</option>
                <option value="xelatex">xelatex</option>
                <option value="direct">Direct writer</option>
              </select>
              {pages > 0 ? (
                <span className={editorStyles.pageCount}>
                  {pages === 1 ? "1 page" : `${pages} pages`}
                </span>
              ) : null}
            </div>

            {message.length > 0 ? <p className={editorStyles.message}>{message}</p> : null}

            <div className={editorStyles.paperStage}>
              {pdf === null ? (
                <div className={editorStyles.empty}>
                  <p className={editorStyles.emptyTitle}>Nothing compiled yet.</p>
                  <p className={editorStyles.emptyNote}>
                    Compile runs your TeX engine on this machine. The page appears here when it is
                    done.
                  </p>
                </div>
              ) : (
                <PdfPages bytes={pdf} label={name} />
              )}
            </div>

            {findings.length > 0 ? (
              <ul className={editorStyles.findings}>
                {findings.map((finding) => (
                  <li className={editorStyles.finding} key={finding.message}>
                    <LuTriangleAlert className={editorStyles.findingMark} size={13} strokeWidth={1.5} />
                    {finding.message}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        </div>
      </main>

      <footer className={editorStyles.footer}>
        <div className={editorStyles.footerInner}>
          <p className={editorStyles.footerNote}>
            Everything here runs on your machine. The YAML and the PDFs stay in{" "}
            <code>.resume-data</code> and are never uploaded.
          </p>
          <nav aria-label="Footer" className={editorStyles.footerLinks}>
            <Link className={editorStyles.footerLink} href="/resume/templates">
              All layouts
            </Link>
            <Link className={editorStyles.footerLink} href="/learn">
              Learn to write it
            </Link>
            <Link className={editorStyles.footerLink} href="/about">
              About
            </Link>
            <a
              className={editorStyles.footerLink}
              href={`${localServer}/dashboard`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Your resumes
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export const ResumeEditorRoute = ResumeEditor
