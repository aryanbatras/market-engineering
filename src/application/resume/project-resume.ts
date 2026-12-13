import type { Portfolio } from "@application/portfolio/portfolio.schema"
import { formatResumeRange } from "./format-resume-date"
import type { ResumeDocument, ResumeEntry, ResumeSection } from "./resume.schema"

const internshipSectionId = "internships"

const contactLine = (portfolio: Portfolio): string[] => {
  const identity = portfolio.identity
  const items: string[] = []
  if (identity.phone) items.push(identity.phone)
  if (identity.email) items.push(identity.email)
  for (const link of portfolio.links) {
    items.push(link.label ?? `${link.platform}: ${link.url}`)
  }
  if (identity.location) items.push(identity.location)
  if (identity.availability) items.push(identity.availability)
  return items
}

const experienceEntries = (portfolio: Portfolio): ResumeEntry[] =>
  portfolio.experience
    .filter((item) => item.kind !== "internship")
    .map((item) => ({
      title: item.role ?? item.organisation,
      organisation: item.role ? item.organisation : "",
      dates: formatResumeRange(item.start, item.end, item.current),
      meta: item.location ?? "",
      summary: item.summary ?? "",
      bullets: item.highlights,
    }))

const internshipEntries = (portfolio: Portfolio): ResumeEntry[] =>
  portfolio.experience
    .filter((item) => item.kind === "internship")
    .map((item) => ({
      title: item.role ?? item.organisation,
      organisation: item.role ? item.organisation : "",
      dates: formatResumeRange(item.start, item.end, item.current),
      meta: item.location ?? "",
      summary: item.summary ?? "",
      bullets: item.highlights,
    }))

const educationEntries = (portfolio: Portfolio): ResumeEntry[] =>
  portfolio.education.map((item) => {
    const degree = [item.degree, item.field].filter(Boolean).join(", ")
    const score = item.score ?? item.grade
    return {
      title: degree.length > 0 ? degree : item.institution,
      organisation: degree.length > 0 ? item.institution : "",
      dates: formatResumeRange(item.start, item.end, item.current),
      meta: [item.board, score].filter(Boolean).join(" · "),
      summary: item.details ?? "",
      bullets: [],
    }
  })

const projectEntries = (portfolio: Portfolio): ResumeEntry[] =>
  portfolio.projects.map((project) => {
    const stack = project.tech.join(", ")
    return {
      title: stack.length > 0 ? `${project.name} | ${stack}` : project.name,
      organisation: "",
      dates: project.timeline ?? "",
      meta: project.role ?? "",
      summary: project.description ?? "",
      bullets: project.highlights,
    }
  })

const groupSkills = (portfolio: Portfolio): { label: string; items: string[] }[] => {
  const groups = new Map<string, string[]>()
  for (const skill of portfolio.skills) {
    const label = skill.group ?? "Skills"
    const bucket = groups.get(label)
    if (bucket) bucket.push(skill.name)
    else groups.set(label, [skill.name])
  }
  return [...groups.entries()].map(([label, items]) => ({ label, items }))
}

const highlightEntries = (portfolio: Portfolio): ResumeEntry[] =>
  portfolio.highlights.map((line) =>
    typeof line === "string"
      ? {
          title: line,
          organisation: "",
          dates: "",
          meta: "",
          summary: "",
          bullets: [],
        }
      : {
          title: line.title,
          organisation: "",
          dates: line.dates ?? "",
          meta: "",
          summary: "",
          bullets: line.bullets,
        },
  )

const section = (
  id: string,
  title: string,
  kind: ResumeSection["kind"],
  entries: ResumeEntry[],
): ResumeSection => ({ id, title, kind, entries })

const sections = (portfolio: Portfolio): ResumeSection[] =>
  [
    section(internshipSectionId, "Internships", "experience", internshipEntries(portfolio)),
    section("experience", "Experience", "experience", experienceEntries(portfolio)),
    section("education", "Education", "education", educationEntries(portfolio)),
    section("projects", "Projects", "projects", projectEntries(portfolio)),
    section("skills", "Skills", "skills", []),
    section("highlights", "Achievements", "highlights", highlightEntries(portfolio)),
  ].filter(
    (entry) =>
      entry.entries.length > 0 || (entry.kind === "skills" && portfolio.skills.length > 0),
  )

export const projectResume = (portfolio: Portfolio): ResumeDocument => ({
  name: portfolio.identity.name,
  headline: portfolio.identity.headline ?? "",
  contact: contactLine(portfolio),
  summary: portfolio.identity.summary ?? portfolio.identity.availability ?? "",
  sections: sections(portfolio),
})

export const resumeSkillGroups = groupSkills