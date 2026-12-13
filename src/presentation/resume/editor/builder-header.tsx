"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { LuDownload } from "react-icons/lu"
import { Button } from "@presentation/core/design/button"
import { LayoutPicker } from "@presentation/resume/components/layout-picker"
import { resumeLayoutSpecs } from "@application/resume/resume-registry"
import { editorStyles } from "./resume-editor.styles"

type BuilderHeaderProps = {
  busy: boolean
  canExport: boolean
  controls: ReactNode
  layoutId: string
  onDownloadPdf: () => void
  onDownloadTex: () => void
  onLayout: (id: string) => void
  onSignIn: () => void
  signedIn: boolean
}

export const BuilderHeader = ({
  busy,
  canExport,
  controls,
  layoutId,
  onDownloadPdf,
  onDownloadTex,
  onLayout,
  onSignIn,
  signedIn,
}: BuilderHeaderProps) => (
  <div className={editorStyles.bar}>
    <div className={editorStyles.barInner}>
      <div className={editorStyles.barLeft}>
        <Link className={editorStyles.brand} href="/">
          Resume
        </Link>
        <span aria-hidden className={editorStyles.brandRule} />
        <LayoutPicker layoutId={layoutId} onSelect={onLayout} specs={resumeLayoutSpecs} />
        {controls}
      </div>

      <div className={editorStyles.actionRow}>
        <Button intent="ghost" disabled={!canExport} onClick={onDownloadTex} size="small">
          LaTeX
        </Button>

        <Link className={editorStyles.quietLink} href="/builder">
          Portfolio
        </Link>

        {signedIn ? (
          <Link className={editorStyles.quietLink} href="/dashboard">
            Account
          </Link>
        ) : (
          <Button intent="ghost" onClick={onSignIn} size="small">
            Sign in
          </Button>
        )}

        <Button disabled={!canExport || busy} intent="primary" onClick={onDownloadPdf} size="small">
          <LuDownload size={16} strokeWidth={1.5} />
          {busy ? "Preparing" : "Download PDF"}
        </Button>
      </div>
    </div>
  </div>
)
