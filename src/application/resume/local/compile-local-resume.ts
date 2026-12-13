import { parsePortfolioText } from "@application/portfolio/parse-portfolio"
import type { ValidationIssue } from "@application/portfolio/parse-portfolio"
import { renderResume } from "@application/resume/render-resume"
import type { ResumeLayoutSpec } from "@application/resume/resume-layout"
import type { ResumeMetrics } from "@application/resume/resume-metrics"
import type { ResumeDocument } from "@application/resume/resume.schema"
import {
  defaultResumeLayout,
  defaultResumeSkin,
  findResumeLayout,
} from "@application/resume/resume-registry"

export type LocalCompileRequest = {
  source: string
  layoutId?: string
  metrics?: Partial<ResumeMetrics>
}

export type LocalCompile =
  | { ok: false; stage: "source"; issues: ValidationIssue[] }
  | { ok: false; stage: "layout"; issues: ValidationIssue[] }
  | {
      ok: true
      document: ResumeDocument
      spec: ResumeLayoutSpec
      metrics: ResumeMetrics
      tex: string
      directPdf: Uint8Array<ArrayBuffer>
      pages: number
    }

export const compileLocalResume = (request: LocalCompileRequest): LocalCompile => {
  const parsed = parsePortfolioText(request.source)
  if (!parsed.ok) return { ok: false, stage: "source", issues: parsed.issues }

  const spec = findResumeLayout(request.layoutId ?? defaultResumeLayout.id)
  if (spec === null) {
    return {
      ok: false,
      stage: "layout",
      issues: [
        {
          field: "layout",
          message: `There is no layout called "${request.layoutId ?? ""}".`,
          line: null,
        },
      ],
    }
  }

  const skin = {
    ...defaultResumeSkin,
    metrics: { ...defaultResumeSkin.metrics, ...request.metrics },
  }
  const rendered = renderResume(parsed.data, spec, skin)

  return {
    ok: true,
    document: rendered.document,
    spec,
    metrics: skin.metrics,
    tex: rendered.tex,
    directPdf: rendered.pdf,
    pages: rendered.pages,
  }
}
