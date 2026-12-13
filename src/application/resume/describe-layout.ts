import type { ResumeLayoutSpec } from "./resume-layout"
import { simpleResume } from "./resume-layouts"

const notes = (spec: ResumeLayoutSpec, reference: ResumeLayoutSpec): string[] => {
  const found: string[] = []

  if (spec.columns === 2) found.push("two columns")
  if (spec.headerAlign !== reference.headerAlign) {
    found.push(spec.headerAlign === "centred" ? "centred header" : "left header")
  }
  if (spec.headlineStyle !== reference.headlineStyle) {
    found.push(spec.headlineStyle === "bold" ? "bold headline" : "italic headline")
  }
  if (spec.headingStyle !== reference.headingStyle) {
    found.push(
      spec.headingStyle === "bar"
        ? "filled headings"
        : spec.headingStyle === "rule"
          ? "ruled headings"
          : spec.headingStyle === "caret"
            ? "square-marked headings"
            : "plain headings",
    )
  }
  if (spec.headingCaps !== reference.headingCaps) {
    found.push(spec.headingCaps ? "caps headings" : "sentence-case headings")
  }
  if (spec.contactSeparator !== reference.contactSeparator) {
    found.push(spec.contactSeparator === "bar" ? "bar-separated contact" : "dot-separated contact")
  }
  if (spec.entryStyle !== reference.entryStyle) {
    found.push(
      spec.entryStyle === "inline"
        ? "role and dates inline"
        : spec.entryStyle === "stacked"
          ? "employer above the role"
          : "role and dates split",
    )
  }
  if (spec.bulletStyle !== reference.bulletStyle) {
    found.push(
      spec.bulletStyle === "none"
        ? "no bullet marks"
        : spec.bulletStyle === "dash"
          ? "dash bullets"
          : "dot bullets",
    )
  }
  if (spec.headerRule !== reference.headerRule) {
    found.push(spec.headerRule ? "a rule under the header" : "no rule under the header")
  }
  if (spec.order.join() !== reference.order.join()) {
    found.push(`${spec.order[0]} first`)
  }

  return found
}

export const describeLayoutDifference = (
  spec: ResumeLayoutSpec,
  reference: ResumeLayoutSpec = simpleResume,
): string => {
  if (spec.id === reference.id) return "Your resume, one page"
  const found = notes(spec, reference)
  if (found.length === 0) return "Same shape as Simple Resume"
  return `Differs: ${found.slice(0, 4).join(", ")}`
}
