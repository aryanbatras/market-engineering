"use client"

import { useEffect, useRef } from "react"
import { pdfPagesStyles } from "./pdf-pages.styles"

type PdfPagesProps = {
  bytes: Uint8Array | null
  label: string
}

export const PdfPages = ({ bytes, label }: PdfPagesProps) => {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = host.current
    if (mount === null) return
    mount.replaceChildren()
    if (bytes === null || bytes.byteLength === 0) return

    let stopped = false
    let destroy: (() => Promise<void>) | null = null

    const draw = async () => {
      const pdfjs = await import("pdfjs-dist")
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs"
      const pdf = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise
      destroy = () => pdf.destroy()
      const width = Math.min(mount.clientWidth, 820)
      const ratio = window.devicePixelRatio > 1 ? 2 : 1

      for (let index = 1; index <= pdf.numPages; index += 1) {
        if (stopped) return
        const page = await pdf.getPage(index)
        const base = page.getViewport({ scale: 1 })
        const viewport = page.getViewport({ scale: (width / base.width) * ratio })
        const sheet = document.createElement("div")
        sheet.className = pdfPagesStyles.sheet
        const canvas = document.createElement("canvas")
        canvas.className = pdfPagesStyles.canvas
        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)
        canvas.setAttribute("role", "img")
        canvas.setAttribute("aria-label", `${label}, page ${index} of ${pdf.numPages}`)
        sheet.appendChild(canvas)
        mount.appendChild(sheet)
        const context = canvas.getContext("2d")
        if (context === null) return
        await page.render({ canvas, canvasContext: context, viewport }).promise
      }
    }

    void draw().catch(() => {
      if (stopped) return
      mount.replaceChildren()
      const note = document.createElement("p")
      note.className = pdfPagesStyles.failed
      note.textContent = "The page is built, but this browser could not draw it. Use Download PDF."
      mount.appendChild(note)
    })

    return () => {
      stopped = true
      void destroy?.()
    }
  }, [bytes, label])

  return <div className={pdfPagesStyles.stack} ref={host} />
}
