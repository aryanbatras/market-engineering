import type { Metadata } from "next"
import Link from "next/link"
import { ProsePage } from "@presentation/portfolio/marketing/page"
import { pageStyles } from "@presentation/portfolio/marketing/page.styles"

export const metadata: Metadata = {
  title: "Examples",
  description: "Three resumes that work, and the reason each one works.",
}

const examples = [
  {
    name: "The second-year student",
    for: "One project, one hackathon, no internship yet.",
    body: "Education first, then the project with the largest number attached, then a short skills line. Two bullets per project and no summary. The page is half full, and that is honest.",
    layout: "simple",
  },
  {
    name: "The summer intern",
    for: "One internship, three projects, applying for a second.",
    body: "Experience first with three bullets each. Every bullet carries a number the intern can defend in an interview. Skills sit at the bottom because the experience already proves them.",
    layout: "jakes-resume",
  },
  {
    name: "The final-year engineer",
    for: "Two internships and a product people use.",
    body: "Experience, then projects with the product at the top. A one-line summary above the fold, because the reader now needs to know which engineer you are before the dates.",
    layout: "deedy",
  },
]

const ExamplesPage = () => (
  <ProsePage
    lead="Three shapes for three stages. Open any of them in the compiler and replace the content."
    title="Examples"
  >
    <div className={pageStyles.grid}>
      {examples.map((example) => (
        <div className={pageStyles.card} key={example.name}>
          <p className={pageStyles.cardName}>{example.name}</p>
          <p className={pageStyles.cardFor}>{example.for}</p>
          <p className={pageStyles.cardBody}>{example.body}</p>
          <p className={pageStyles.cardList}>Layout: {example.layout}</p>
        </div>
      ))}
    </div>
    <p className={pageStyles.paragraph}>
      <Link className={pageStyles.paragraphLink} href="/resume">
        Open the compiler
      </Link>{" "}
      and start from the Simple Resume layout.
    </p>
  </ProsePage>
)

export default ExamplesPage
