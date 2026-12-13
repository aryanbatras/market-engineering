"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { sheetFitStyles } from "./sheet-fit.styles"

const sheetWidth = 794
const sheetHeight = 1123
const framePad = 48

export const SheetFit = ({ children }: { children: ReactNode }) => {
  const host = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const element = host.current
    if (element === null) return

    const update = (): void => {
      const available = element.clientWidth
      if (available <= 0) return
      setScale(Math.min(1, available / (sheetWidth + framePad)))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={sheetFitStyles.host}
      ref={host}
      style={{ height: `${Math.round((sheetHeight + framePad) * scale)}px` }}
    >
      <div className={sheetFitStyles.canvas} style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
