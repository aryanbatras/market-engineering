import type { ResumeLayoutSpec } from "./resume-layout"
import {
  altacv,
  awesomeCv,
  billRyan,
  carmine,
  deedy,
  europass,
  friggeri,
  harvard,
  iitBombay,
  jakesResume,
  kieranHealy,
  mcdowell,
  mit,
  moderncv,
  mrzool,
  plasmati,
  rendercv,
  rover,
  simpleResume,
  treyHunner,
  twentySeconds,
  yale,
} from "./resume-layouts"
import { defaultResumeMetrics } from "./resume-metrics"

export const resumeLayoutSpecs: ResumeLayoutSpec[] = [
  jakesResume,
  deedy,
  mcdowell,
  awesomeCv,
  rover,
  simpleResume,
  moderncv,
  iitBombay,
  altacv,
  friggeri,
  rendercv,
  carmine,
  europass,
  twentySeconds,
  harvard,
  billRyan,
  plasmati,
  mrzool,
  yale,
  mit,
  treyHunner,
  kieranHealy,
]

export const resumeLayoutIds = resumeLayoutSpecs.map((spec) => spec.id)

export const findResumeLayout = (id: string): ResumeLayoutSpec | null =>
  resumeLayoutSpecs.find((spec) => spec.id === id) ?? null

export const defaultResumeLayout = jakesResume

export const initialResumeLayout = simpleResume

export const defaultResumeSkin = {
  accent: "blue",
  density: "comfortable",
  dark: false,
  metrics: defaultResumeMetrics,
} as const