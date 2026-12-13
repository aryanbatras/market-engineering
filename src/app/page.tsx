import type { Metadata } from "next"
import Link from "next/link"
import { resumePage as s } from "@presentation/resume/engineering/page.styles"

export const metadata: Metadata = {
  title: "Resume Automation System",
  description:
    "A YAML resume compiler: schema validation, deterministic layout, LaTeX and PDF output, and a check on the text an applicant tracking system reads.",
  openGraph: {
    type: "website",
    title: "Resume Automation System",
    description:
      "One YAML document, validated and typeset, with an ATS check on the compiled PDF.",
  },
}

const sample = `portfolioVersion: 1
identity:
  name: Aryan Batra
  headline: Full-stack engineer
  email: aryan@aryanbatras.com
  location: Jammu, India
  summary: Builds software that removes a repeated job.
links:
  - platform: github
    label: github.com/aryanbatras
    url: https://github.com/aryanbatras
experience:
  - organisation: Example
    role: Software engineer
    location: Remote
    start: 2026-01
    current: true
    highlights:
      - Cut reconciliation time from 95 minutes to 6.`

const steps = [
  {
    title: "One YAML document",
    body: "A name, an optional headline, up to ten contact lines, a summary, and up to ten sections. Sections are typed: experience, education, projects, skills, or highlights. Each entry carries a title, organisation, dates, an optional meta line, a summary, and up to twelve bullets.",
  },
  {
    title: "Validation before typesetting",
    body: "A Zod schema rejects the wrong shape before any layout work starts. String limits and bullet limits keep the source inside a readable page. A YAML parse error is reported as a parse error, not as a blank PDF.",
  },
  {
    title: "A layout, not a template screenshot",
    body: "The document is normalised into name, contact, heading, entry, and skill blocks. A layout spec decides column count, section order, heading style, entry split, bullet style, and the side rail. The same spec drives every output.",
  },
  {
    title: "LaTeX and PDF from one layout",
    body: "The LaTeX composer and the direct PDF composer both consume the built layout. They cannot disagree about content because neither reads the YAML again. The compiler is deterministic: the same document and spec produce the same bytes.",
  },
  {
    title: "The ATS check reads the artefact",
    body: "Text is extracted from the compiled PDF and inspected. The checks look for a name in the first lines, an email a parser can isolate, dates on the role line, ligature glyphs that break keyword search, headings that survive as words, and column orders that scramble the reading sequence.",
  },
]

const checks = [
  {
    title: "Name first",
    body: "The name must appear in the first three lines of extracted text, above everything else.",
  },
  {
    title: "Clean email",
    body: "The email must be findable as a token, not glued to a label or punctuation.",
  },
  {
    title: "Dates attached",
    body: "A role and its dates must extract on the same line, so a parser does not orphan the date.",
  },
  {
    title: "No ligature glyphs",
    body: "Words like office and profile must extract as letters. A single fi glyph fails a keyword search.",
  },
  {
    title: "Plain headings",
    body: "Section headings must appear as readable text, not graphics or styled lettering.",
  },
  {
    title: "Reading order",
    body: "Two-column layouts can extract one column before the other. The check reports when that reorders sections.",
  },
]

const ResumePage = () => (
  <div className={s.body}>
    <header className={s.header}>
      <div className={s.headerInner}>
        <Link className={s.wordmark} href="/">
          Resume Automation System
        </Link>
        <div className={s.headerMeta}>
          <Link className={s.headerLink} href="/resume">
            Compiler
          </Link>
          <Link className={s.headerLink} href="/resume/templates">
            Layouts
          </Link>
          <Link className={s.headerLink} href="/pricing">
            Pricing
          </Link>
          <a className={s.headerLink} href="https://aryanbatras.com" target="_blank" rel="noopener noreferrer">
            aryanbatras.com <span aria-hidden="true">↗</span>
          </a>
          <a
            className={s.headerLink}
            href="https://github.com/aryanbatras/market-engineering"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>

    <main className={s.main}>
      <header className={s.intro}>
        <p className={s.status}>In progress</p>
        <h1 className={s.title}>A resume compiler, not a resume builder.</h1>
        <p className={s.lead}>
          You write one YAML document. The system validates it, typesets it to
          LaTeX and PDF, and reports what an applicant tracking system will
          actually read. Fourteen layouts, continuous page controls, and no
          model in the render path.
        </p>
        <div className={s.actions}>
          <Link className={s.primary} href="/resume">
            Open the compiler
          </Link>
          <Link className={s.secondary} href="/start">
            Start building
          </Link>
          <a
            className={s.secondary}
            href="https://github.com/aryanbatras/market-engineering"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the source <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className={s.section} aria-labelledby="document">
        <h2 className={s.sectionTitle} id="document">
          The document
        </h2>
        <div className={s.sectionBody}>
          <p>
            A resume is a file, not a form. It can be versioned, reviewed,
            diffed, generated by a model, or moved to another machine. The schema
            is the contract: if the shape is wrong, nothing is typeset.
          </p>
          <pre className={s.code} style={{ overflowX: "auto" }}>
            <code>{sample}</code>
          </pre>
        </div>
      </section>

      <section className={s.section} aria-labelledby="pipeline">
        <h2 className={s.sectionTitle} id="pipeline">
          The pipeline
        </h2>
        <ol className={s.steps}>
          {steps.map((step, index) => (
            <li className={s.step} key={step.title}>
              <span className={s.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className={s.stepTitle}>{step.title}</p>
                <p className={s.stepBody}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section} aria-labelledby="checks">
        <h2 className={s.sectionTitle} id="checks">
          What the ATS check reads
        </h2>
        <div className={s.checks}>
          {checks.map((check) => (
            <div className={s.check} key={check.title}>
              <p className={s.checkTitle}>{check.title}</p>
              <p className={s.checkBody}>{check.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.section} aria-labelledby="different">
        <h2 className={s.sectionTitle} id="different">
          How it differs
        </h2>
        <ul className={s.list}>
          <li>
            <strong>The source is a file you own.</strong> A hosted builder keeps
            your resume in its database. This keeps it in your repository.
          </li>
          <li>
            <strong>The check reads the PDF.</strong> ATS advice usually describes
            a document. This extracts the text from the compiled file and reports
            what a parser would see.
          </li>
          <li>
            <strong>One layout, two outputs.</strong> LaTeX source and PDF come
            from the same built layout, so the editable source and the delivered
            file cannot disagree.
          </li>
          <li>
            <strong>No AI in the render path.</strong> A model can help write the
            YAML. It does not decide the layout or the output.
          </li>
        </ul>
      </section>

      <section className={s.section} aria-labelledby="status">
        <h2 className={s.sectionTitle} id="status">
          Status
        </h2>
        <div className={s.sectionBody}>
          <p>
            The schema, the layout builder, the LaTeX output, the PDF compiler,
            the editor, the layout gallery and the ATS check all run. Fourteen
            layouts ship. A resume compiles on this site, or on your own machine
            with <code>npm run resume:serve</code>.
          </p>
          <p>
            Accounts, publishing and payments are built on the existing product
            pages. The compiler stays usable without an account.
          </p>
        </div>
      </section>
    </main>

    <footer className={s.footer}>
      <div className={s.footerInner}>
        <span>© {new Date().getFullYear()} Aryan Batra</span>
        <a className={s.headerLink} href="https://aryanbatras.com" target="_blank" rel="noopener noreferrer">
          aryanbatras.com <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  </div>
)

export default ResumePage
