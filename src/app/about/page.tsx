import type { Metadata } from "next"
import Link from "next/link"
import { ProsePage } from "@presentation/portfolio/marketing/page"
import { pageStyles } from "@presentation/portfolio/marketing/page.styles"

export const metadata: Metadata = {
  title: "About",
  description:
    "A resume compiler that runs on your machine. Open source, no account needed, no upload.",
}

const AboutPage = () => (
  <ProsePage
    lead="A resume is a file you own. This system treats it that way."
    title="About"
  >
    <div className={pageStyles.prose}>
      <p className={pageStyles.paragraph}>
        Most resume builders keep your document in their database and show you a picture of a page.
        This one keeps the document in a YAML file on your machine and compiles it with your own TeX
        engine. The browser sends the file to a local server, and the server returns the PDF your
        engine wrote.
      </p>
      <p className={pageStyles.paragraph}>
        That shape has three consequences. Your resume works when the website is down. The layout is
        the LaTeX, so what you see is what you send. And the source is text, so it can be versioned,
        reviewed and diffed like code.
      </p>
      <p className={pageStyles.sectionTitle}>Why local</p>
      <p className={pageStyles.paragraph}>
        A live preview in a browser is a sketch of a document. It reflows at a different width, in a
        different font, with a different idea of where a page ends. A student who trusts it discovers
        the second page after they send it. So the preview here is the real compiled page, drawn from
        the real PDF.
      </p>
      <p className={pageStyles.sectionTitle}>Open source</p>
      <p className={pageStyles.paragraph}>
        The layouts are named after the projects people already search for: Jake&apos;s Resume, Deedy
        CV, AltaCV, ModernCV. There is no invented template name and no paywall on a layout. Read the
        source, change a layout, or run the whole thing yourself.
      </p>
      <p className={pageStyles.paragraph}>
        <Link className={pageStyles.paragraphLink} href="/resume">
          Open the compiler
        </Link>{" "}
        or{" "}
        <Link className={pageStyles.paragraphLink} href="/learn">
          read the lessons
        </Link>
        .
      </p>
    </div>
  </ProsePage>
)

export default AboutPage
