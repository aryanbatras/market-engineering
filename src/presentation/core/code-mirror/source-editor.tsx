"use client"

import { useEffect, useRef } from "react"
import type { RefObject } from "react"
import type { ReactCodeMirrorRef } from "@uiw/react-codemirror"
import { highlightYaml } from "./highlight-yaml"
import { editorStyles } from "./yaml-editor.styles"

type SourceEditorProps = {
  value?: string
  editable: boolean
  onChange?: (value: string) => void
  editorRef: RefObject<ReactCodeMirrorRef | null>
}

export const SourceEditor = ({ value, editable, onChange, editorRef }: SourceEditorProps) => {
  void editorRef
  const viewRef = useRef<HTMLPreElement>(null)
  const areaRef = useRef<HTMLTextAreaElement>(null)
  const text = value ?? ""

  useEffect(() => {
    const area = areaRef.current
    const view = viewRef.current
    if (area === null || view === null) return

    const sync = (): void => {
      view.scrollTop = area.scrollTop
      view.scrollLeft = area.scrollLeft
    }

    area.addEventListener("scroll", sync, { passive: true })
    return () => area.removeEventListener("scroll", sync)
  }, [])

  return (
    <div className={editorStyles.shell}>
      <div className={editorStyles.frame}>
        <pre
          aria-hidden
          className={editorStyles.view}
          ref={viewRef}
          dangerouslySetInnerHTML={{ __html: `${highlightYaml(text)}\n` }}
        />
        <textarea
          aria-label="YAML source"
          className={editorStyles.area}
          onChange={(event) => onChange?.(event.target.value)}
          readOnly={!editable}
          ref={areaRef}
          spellCheck={false}
          value={text}
        />
      </div>
    </div>
  )
}
