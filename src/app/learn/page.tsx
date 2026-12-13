import type { Metadata } from "next"
import Link from "next/link"
import { ProsePage } from "@presentation/portfolio/marketing/page"
import { pageStyles } from "@presentation/portfolio/marketing/page.styles"

export const metadata: Metadata = {
  title: "Learn to write a resume",
  description: "Seven short lessons on what a recruiter and a parser do with your resume.",
}

const lessons = [
  {
    title: "A recruiter reads for seven seconds",
    body: "The first pass is a scan for role, company, dates and skills. Put those where the eye lands: the top third of the page. A summary that says you are passionate uses the only space you have to say what you built.",
  },
  {
    title: "One page, until it is not",
    body: "A student resume is one page. If it spills, cut the oldest bullet, not the spacing. Compress the page in the Size panel before you delete work you need.",
  },
  {
    title: "A bullet is a number",
    body: "Start with a verb, then say what changed. \"Cut reconciliation time from 95 minutes to 6\" is a bullet. \"Worked on reconciliation\" is a job description.",
  },
  {
    title: "Write what a parser can read",
    body: "A parser reads text, in order. Two columns can come out scrambled. Tables, icons and images come out empty. The ATS check in the compiler reads your PDF the same way and tells you what it found.",
  },
  {
    title: "Match the words in the posting",
    body: "If the posting says PostgreSQL consistently, write PostgreSQL, not Postgres. A parser matches tokens, not intentions. Read the posting twice and copy its nouns.",
  },
  {
    title: "Projects are experience",
    body: "No internship is not an empty resume. A project with a real user, a number and a trade-off you made reads better than a list of course names.",
  },
  {
    title: "Keep the source, not the PDF",
    body: "Keep the YAML next to the PDF. Next year the layout is wrong for a different job, and a document you can re-typeset in a minute is worth more than a file you cannot edit.",
  },
]

const LearnPage = () => (
  <ProsePage
    lead="Seven short lessons. Read them once, then open the compiler and change one thing on your resume."
    title="Learn to write a resume"
  >
    <ol className={pageStyles.list}>
      {lessons.map((lesson, index) => (
        <li className={pageStyles.section} key={lesson.title}>
          <p className={pageStyles.creditMeta}>{index + 1}</p>
          <p className={pageStyles.sectionTitle}>{lesson.title}</p>
          <p className={pageStyles.paragraph}>{lesson.body}</p>
        </li>
      ))}
    </ol>
    <p className={pageStyles.paragraph}>
      <Link className={pageStyles.paragraphLink} href="/resume">
        Open the compiler
      </Link>{" "}
      and put one lesson into your document.
    </p>
  </ProsePage>
)

export default LearnPage
