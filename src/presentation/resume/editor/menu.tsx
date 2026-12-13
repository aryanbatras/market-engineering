"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { LuChevronDown } from "react-icons/lu"
import { editorStyles } from "./resume-editor.styles"

type MenuProps = {
  label: string
  children: ReactNode
  align?: "left" | "right"
  wide?: boolean
}

export const Menu = ({ label, children, align = "right", wide = false }: MenuProps) => {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (root.current !== null && !root.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const panel = wide ? editorStyles.menuWide : align === "left" ? editorStyles.menuLeft : editorStyles.menu

  return (
    <div className={editorStyles.menuRoot} ref={root}>
      <button
        aria-expanded={open}
        className={editorStyles.menuTrigger}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {label}
        <LuChevronDown size={13} strokeWidth={2} />
      </button>
      {open ? <div className={panel}>{children}</div> : null}
    </div>
  )
}
