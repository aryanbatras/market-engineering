import { execFile, execFileSync } from "node:child_process"
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { promisify } from "node:util"

const run = promisify(execFile)

export const texEngineNames = [
  "tectonic",
  "latexmk",
  "pdflatex",
  "xelatex",
  "lualatex",
] as const

export type TexEngineName = (typeof texEngineNames)[number]

export type TexCompile = {
  engine: string
  ok: boolean
  pdf: Uint8Array<ArrayBuffer> | null
  log: string
}

const installed = (engine: string): boolean => {
  try {
    execFileSync(engine, ["--version"], { stdio: "ignore", timeout: 20_000 })
    return true
  } catch {
    return false
  }
}

export const availableTexEngines = (): string[] => texEngineNames.filter(installed)

export const resolveTexEngine = (preferred?: string): string | null => {
  if (preferred !== undefined && preferred.length > 0 && preferred !== "auto") {
    return installed(preferred) ? preferred : null
  }
  return availableTexEngines()[0] ?? null
}

const invocation = (engine: string, directory: string): string[] => {
  if (engine === "tectonic") {
    return [
      "-X",
      "compile",
      "resume.tex",
      "--outdir",
      directory,
      "--keep-logs",
    ]
  }
  if (engine === "latexmk") {
    return ["-pdf", "-interaction=nonstopmode", "-halt-on-error", "resume.tex"]
  }
  return ["-interaction=nonstopmode", "-halt-on-error", "resume.tex"]
}

const readPdf = async (path: string): Promise<Uint8Array<ArrayBuffer> | null> => {
  try {
    const bytes = await readFile(path)
    const pdf = new Uint8Array(bytes.byteLength)
    pdf.set(bytes)
    return pdf
  } catch {
    return null
  }
}

export const compileWithTexEngine = async (
  tex: string,
  preferred?: string,
): Promise<TexCompile> => {
  const engine = resolveTexEngine(preferred)
  if (engine === null) {
    return {
      engine: preferred ?? "none",
      ok: false,
      pdf: null,
      log: "No TeX engine found. Install tectonic, or run with --engine direct.",
    }
  }

  const directory = await mkdtemp(join(tmpdir(), "resume-tex-"))
  const texPath = join(directory, "resume.tex")
  const pdfPath = join(directory, "resume.pdf")

  try {
    await writeFile(texPath, tex, "utf8")
    const { stdout, stderr } = await run(engine, invocation(engine, directory), {
      cwd: directory,
      timeout: 300_000,
      maxBuffer: 20 * 1024 * 1024,
    })
    const pdf = await readPdf(pdfPath)
    if (pdf === null) {
      return {
        engine,
        ok: false,
        pdf: null,
        log: `${stdout}\n${stderr}`.trim(),
      }
    }
    return { engine, ok: true, pdf, log: stderr.trim() }
  } catch (error) {
    const failure = error as { stdout?: string; stderr?: string; message?: string }
    return {
      engine,
      ok: false,
      pdf: null,
      log: [failure.stdout, failure.stderr, failure.message].filter(Boolean).join("\n").trim(),
    }
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
}
