export type ResumeMetrics = {
  bodySize: number
  nameSize: number
  sectionGap: number
  entryGap: number
  pageMargin: number
  headingRule: boolean
  bulletStyle: "none" | "dash" | "dot"
}

export const defaultResumeMetrics: ResumeMetrics = {
  bodySize: 10,
  nameSize: 21,
  sectionGap: 2.6,
  entryGap: 1.2,
  pageMargin: 1.9,
  headingRule: true,
  bulletStyle: "dash",
}

export const replicaResumeMetrics: ResumeMetrics = {
  bodySize: 8.3,
  nameSize: 19,
  sectionGap: 1.3,
  entryGap: 0.3,
  pageMargin: 1,
  headingRule: true,
  bulletStyle: "dot",
}

export type ResumeMetricPreset = {
  id: string
  name: string
  note: string
  metrics: ResumeMetrics
}

export const resumeMetricPresets: ResumeMetricPreset[] = [
  {
    id: "compact",
    name: "Compact",
    note: "Fits more on one page",
    metrics: { ...replicaResumeMetrics, bodySize: 7.8, sectionGap: 1, entryGap: 0.2 },
  },
  {
    id: "standard",
    name: "Standard",
    note: "The default page",
    metrics: defaultResumeMetrics,
  },
  {
    id: "airy",
    name: "Airy",
    note: "More room between sections",
    metrics: { ...defaultResumeMetrics, bodySize: 11, sectionGap: 4, entryGap: 1.6, pageMargin: 2.4 },
  },
]

export type ResumeMetricField = keyof ResumeMetrics

export type ResumeMetricRange = {
  field: ResumeMetricField
  label: string
  min: number
  max: number
  step: number
  unit: string
}

export const resumeMetricRanges: ResumeMetricRange[] = [
  { field: "bodySize", label: "Body size", min: 7, max: 14, step: 0.5, unit: "pt" },
  { field: "nameSize", label: "Name size", min: 12, max: 40, step: 1, unit: "pt" },
  { field: "sectionGap", label: "Section gap", min: 0, max: 8, step: 0.2, unit: "ex" },
  { field: "entryGap", label: "Entry gap", min: 0, max: 6, step: 0.2, unit: "ex" },
  { field: "pageMargin", label: "Page margin", min: 0.4, max: 4, step: 0.1, unit: "cm" },
]