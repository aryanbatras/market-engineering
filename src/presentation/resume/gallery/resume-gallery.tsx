"use client"

import { useMemo } from "react"
import Link from "next/link"
import { resumeLayoutSpecs, defaultResumeSkin } from "@application/resume/resume-registry"
import { renderResume } from "@application/resume/render-resume"
import { describeLayoutDifference } from "@application/resume/describe-layout"
import { simpleResume } from "@application/resume/resume-layouts"
import { aryanBatraYaml } from "@application/resume/sample/aryan-batra"
import { resumeParseResult } from "@application/resume/sample/parse-document"
import { sampleDocument } from "@application/resume/sample/sample-portfolio"
import { DocumentSheet } from "@presentation/resume/components/document-sheet"

import { galleryStyles } from "./resume-gallery.styles"

const parsed = resumeParseResult(aryanBatraYaml)
const sample = parsed.ok ? parsed.data : sampleDocument()

const ordered = [
  simpleResume,
  ...resumeLayoutSpecs.filter((spec) => spec.id !== simpleResume.id),
]

const cards = ordered.map((spec) => ({
  spec,
  layout: renderResume(sample, spec, defaultResumeSkin).layout,
  note: describeLayoutDifference(spec),
}))

const LayoutGallery = () => {
  const preview = useMemo(() => cards, [])

  return (
    <div className={galleryStyles.shell}>
      <div className={galleryStyles.bar}>
        <div className={galleryStyles.barInner}>
          <Link className={galleryStyles.brand} href="/">
            Resume
          </Link>
          <span className={galleryStyles.crumb}>Templates</span>
        </div>
      </div>

      <div className={galleryStyles.page}>
        <div className={galleryStyles.head}>
          <h1 className={galleryStyles.title}>Resume templates</h1>
          <p className={galleryStyles.lead}>
            The standard one-pagers, previewed with a real resume rather than lorem ipsum. Most
            read cleanly in a parser. Two are two-column, reorder what a machine sees, and say so
            before you pick one. Click one and the editor opens with it loaded.
          </p>
        </div>

        <div className={galleryStyles.grid}>
          {preview.map((card) => (
            <Link className={galleryStyles.item} href={`/resume?layout=${card.spec.id}`} key={card.spec.id}>
              <div className={galleryStyles.frame}>
                <div className={galleryStyles.canvas}>
                  <DocumentSheet layout={card.layout} skin={defaultResumeSkin} spec={card.spec} />
                </div>
              </div>
              <div className={galleryStyles.foot}>
                <span className={galleryStyles.name}>{card.spec.name}</span>
                <span className={galleryStyles.meta}>{card.note}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export const ResumeGallery = LayoutGallery