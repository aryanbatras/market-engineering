import type { ResumeLayoutSpec } from "./resume-layout"

type ResumeLayoutBase = Omit<ResumeLayoutSpec, "id" | "name" | "forWhom" | "summary" | "order">

const base: ResumeLayoutBase = {
  columns: 1,
  atsClean: true,
  dialect: "pdftex",
  rail: [],
  summaryBlock: false,
  summaryTitle: "",
  experienceTitle: "Experience",
  educationTitle: "Education",
  projectsTitle: "Projects",
  skillsTitle: "Skills",
  highlightsTitle: "Achievements",
  headlineFirst: true,
  nameStyle: "left",
  headerAlign: "left",
  headlineStyle: "italic",
  contactSeparator: "dot",
  headingCaps: false,
  headingStyle: "plain",
  headerRule: false,
  entryStyle: "split",
  bulletStyle: "dash",
  railTint: false,
  railWidth: 0.28,
}

const standardOrder: ResumeLayoutSpec["order"] = [
  "experience",
  "projects",
  "education",
  "skills",
  "highlights",
]

export const jakesResume: ResumeLayoutSpec = {
  ...base,
  id: "jakes-resume",
  name: "Jake's Resume",
  forWhom: "The one almost every engineer has seen. One column, ruled sections, nothing clever.",
  summary:
    "The most-used LaTeX resume on the internet. A heavy name, a ruled line under every section, no bullet marks at all. It parses cleanly because there is nothing to misread.",
  order: standardOrder,
  nameStyle: "left",
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  entryStyle: "split",
  bulletStyle: "none",
}

export const deedy: ResumeLayoutSpec = {
  ...base,
  id: "deedy",
  name: "Deedy CV",
  forWhom: "When you have more than fits on one page and refuse to cut anything.",
  summary:
    "Compact at 9.5pt with tight leading. Role, employer and dates all on one line, because a line is the unit a one-page CV runs out of.",
  order: standardOrder,
  headingStyle: "rule",
  entryStyle: "inline",
  bulletStyle: "dash",
}

export const awesomeCv: ResumeLayoutSpec = {
  ...base,
  id: "awesome-cv",
  name: "Awesome CV",
  forWhom: "When you want it to read as designed rather than printed.",
  summary:
    "One column with a filled bar behind every section heading. The accent colour does all the work, and there is nowhere for it to hide.",
  order: standardOrder,
  headingStyle: "bar",
  entryStyle: "split",
  bulletStyle: "dash",
}

export const altacv: ResumeLayoutSpec = {
  ...base,
  id: "altacv",
  name: "AltaCV",
  forWhom: "The best-looking of the ten. Read the parser warning before you pick it.",
  summary:
    "A boxed name across the top, then a tinted sidebar for contact, skills and education. A parser reads one column before the other, so the sections come out reordered.",
  columns: 2,
  atsClean: false,
  rail: ["skills", "education"],
  order: standardOrder,
  nameStyle: "boxed",
  headingStyle: "plain",
  entryStyle: "split",
  bulletStyle: "dash",
  railTint: true,
  railWidth: 0.3,
}

export const moderncv: ResumeLayoutSpec = {
  ...base,
  id: "moderncv",
  name: "ModernCV",
  forWhom: "Applying somewhere academic, or anywhere expecting a CV rather than a resume.",
  summary:
    "ModernCV's proportions. A wide measure, a heavy name and a rule under the header, closer to a European academic CV than to an American one.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headlineFirst: false,
  nameStyle: "left",
  headingStyle: "rule",
  headerRule: true,
  entryStyle: "split",
  bulletStyle: "none",
}

export const rover: ResumeLayoutSpec = {
  ...base,
  id: "rover",
  name: "Rover",
  forWhom: "When you want the section headings to be the first thing a parser finds.",
  summary:
    "A small square in front of every heading, on a tab-aligned baseline. Deliberately boring, and that is the point.",
  order: standardOrder,
  headingCaps: true,
  headingStyle: "caret",
  entryStyle: "split",
  bulletStyle: "dot",
  experienceTitle: "Work experience",
  educationTitle: "Education and training",
}

export const mcdowell: ResumeLayoutSpec = {
  ...base,
  id: "mcdowell",
  name: "McDowell",
  forWhom: "When the header block should carry your name, role and contact before anything else.",
  summary:
    "A centred name, centred contact, and one full-width rule under the whole header. The shape most people picture when they picture a CV.",
  order: standardOrder,
  nameStyle: "centred",
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  headerRule: true,
  entryStyle: "split",
  bulletStyle: "dash",
}

export const friggeri: ResumeLayoutSpec = {
  ...base,
  id: "friggeri",
  name: "Friggeri",
  forWhom: "A long project list that needs a rail. Reads beautifully, parses out of order.",
  summary:
    "Two columns at 9pt with everything secondary pushed into a narrow rail and no tint. The other layout people mistake for ATS-safe.",
  columns: 2,
  atsClean: false,
  rail: ["skills", "highlights"],
  order: standardOrder,
  headingStyle: "rule",
  entryStyle: "inline",
  bulletStyle: "dot",
  railWidth: 0.24,
}

export const simpleResume: ResumeLayoutSpec = {
  ...base,
  id: "simple",
  name: "Simple Resume",
  forWhom: "The sb2nov one-pager: education and skills first, then the work.",
  summary:
    "The sb2nov shape. A centred name, a ruled heading above every section, the employer and place on one line, the role and dates italic below it. No colour, no band, maximum room for the work.",
  order: ["education", "skills", "experience", "projects", "highlights"],
  summaryBlock: true,
  summaryTitle: "Summary",
  headlineFirst: true,
  nameStyle: "centred",
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  entryStyle: "stacked",
  bulletStyle: "dot",
  skillsTitle: "Technical Skills",
  highlightsTitle: "Competitions & Hackathons",
}

export const rendercv: ResumeLayoutSpec = {
  ...base,
  id: "rendercv",
  name: "RenderCV",
  forWhom: "The clean one-column style a YAML tool made popular.",
  summary:
    "RenderCV's classic theme. Centred contact, ruled headings, employer and dates on one line. A modern default for anyone who writes their resume as data.",
  order: standardOrder,
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  entryStyle: "split",
  bulletStyle: "dot",
}

export const carmine: ResumeLayoutSpec = {
  ...base,
  id: "carmine",
  name: "Carmine",
  forWhom: "A filled heading bar without the colour of Awesome CV.",
  summary:
    "Carmine CV's black band headings on a white page. Reads as designed, prints without a colour printer, and keeps one column.",
  order: standardOrder,
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "bar",
  entryStyle: "split",
  bulletStyle: "dash",
}

export const europass: ResumeLayoutSpec = {
  ...base,
  id: "europass",
  name: "Europass",
  forWhom: "Applying in Europe, where the standard format is read first.",
  summary:
    "The European Union's standard CV shape. Plain headings, one line per role with dates, and a header rule. Familiar to any European recruiter.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headlineStyle: "italic",
  headingCaps: true,
  headingStyle: "plain",
  headerRule: true,
  entryStyle: "inline",
  bulletStyle: "dot",
}

export const twentySeconds: ResumeLayoutSpec = {
  ...base,
  id: "twenty-seconds",
  name: "Twenty Seconds",
  forWhom: "A short resume read in twenty seconds, with no bullet marks.",
  summary:
    "Twenty Seconds CV's sparse look: square heading marks, one line per role, and no bullet marks at all. It reads fast because there is nothing to skip.",
  order: standardOrder,
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "dot",
  headingCaps: false,
  headingStyle: "caret",
  entryStyle: "inline",
  bulletStyle: "none",
}

export const harvard: ResumeLayoutSpec = {
  ...base,
  id: "harvard",
  name: "Harvard",
  forWhom: "The official Harvard guide format. Education first, nothing decorative.",
  summary:
    "Harvard's resume guide as a layout: education first, a ruled heading above each section, no bullet marks, and no colour. The most conservative page in the set.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  headerRule: true,
  entryStyle: "split",
  bulletStyle: "none",
}

export const billRyan: ResumeLayoutSpec = {
  ...base,
  id: "bill-ryan",
  name: "Bill Ryan",
  forWhom: "The clean sb2nov sibling that Indian placement cells pass around.",
  summary:
    "The billryan/resume shape. Ruled headings, employer and dates on one line, dot bullets, and a header that stays out of the way.",
  order: standardOrder,
  headingCaps: true,
  headingStyle: "rule",
  entryStyle: "split",
  bulletStyle: "dot",
}

export const plasmati: ResumeLayoutSpec = {
  ...base,
  id: "plasmati",
  name: "Plasmati",
  forWhom: "A quiet European CV for research and long project lists.",
  summary:
    "Plasmati CV's restrained page: plain headings, a rule under the header, and one line per role. No colour anywhere.",
  order: standardOrder,
  headlineStyle: "italic",
  headingStyle: "plain",
  headerRule: true,
  entryStyle: "inline",
  bulletStyle: "dash",
}

export const mrzool: ResumeLayoutSpec = {
  ...base,
  id: "mrzool",
  name: "mrzool",
  forWhom: "A typeset one-pager with dates inline and dot bullets.",
  summary:
    "The cv-boilerplate look: centred header, ruled headings in sentence case, role and dates on one line, dot bullets. Reads like a printed page.",
  order: standardOrder,
  headerAlign: "centred",
  headlineStyle: "italic",
  contactSeparator: "dot",
  headingCaps: false,
  headingStyle: "rule",
  entryStyle: "inline",
  bulletStyle: "dot",
}

export const yale: ResumeLayoutSpec = {
  ...base,
  id: "yale",
  name: "Yale",
  forWhom: "The Yale guide shape: education first, ruled headings, plain bullets.",
  summary:
    "Yale's resume guide as a page: centred name, education first, a rule above every heading, and dot bullets. Conservative enough for any campus recruiter.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "rule",
  headerRule: true,
  entryStyle: "split",
  bulletStyle: "dot",
}

export const mit: ResumeLayoutSpec = {
  ...base,
  id: "mit",
  name: "MIT",
  forWhom: "The MIT guide shape: no colour, no marks, headings in plain text.",
  summary:
    "MIT's career guide as a layout. Plain heading words, one line per role and date, no bullet marks, and nothing decorative anywhere.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  nameStyle: "centred",
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "plain",
  entryStyle: "split",
  bulletStyle: "none",
}

export const treyHunner: ResumeLayoutSpec = {
  ...base,
  id: "trey-hunner",
  name: "Trey Hunner",
  forWhom: "A typeset two-column page where the rail holds contact and skills.",
  summary:
    "Trey Hunner's LaTeX resume: a narrow untinted rail for contact, skills and education, and a wide column for the work. Dense, and out of order for a parser.",
  columns: 2,
  atsClean: false,
  rail: ["skills", "education"],
  order: standardOrder,
  nameStyle: "left",
  headingCaps: true,
  headingStyle: "rule",
  entryStyle: "inline",
  bulletStyle: "dot",
  railWidth: 0.3,
}

export const kieranHealy: ResumeLayoutSpec = {
  ...base,
  id: "kieran-healy",
  name: "Kieran Healy",
  forWhom: "The pandoc resume: a quiet header, ruled headings, long bullet runs.",
  summary:
    "The kjhealy pandoc resume as a page. A rule under the header, ruled headings, two-part entries and long dot bullets. Made for research and long lists.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headlineStyle: "italic",
  contactSeparator: "dot",
  headingCaps: true,
  headingStyle: "rule",
  headerRule: true,
  entryStyle: "stacked",
  bulletStyle: "dot",
}

export const iitBombay: ResumeLayoutSpec = {
  ...base,
  id: "iit-bombay",
  name: "IIT Bombay",
  forWhom: "The one-pager an IIT or NIT recruiter has already read four hundred times.",
  summary:
    "Name centred, then board, score and degree as a block at the top, then work. The most recognised resume shape in India, set larger than everything else.",
  order: ["education", "experience", "projects", "skills", "highlights"],
  headlineFirst: false,
  nameStyle: "centred",
  headerAlign: "centred",
  headlineStyle: "bold",
  contactSeparator: "bar",
  headingCaps: true,
  headingStyle: "plain",
  entryStyle: "split",
  bulletStyle: "none",
}