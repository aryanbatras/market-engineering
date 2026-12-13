"use client"

import { useState } from "react"
import { LuClipboardPaste } from "react-icons/lu"
import { Button } from "@presentation/core/design/button"

const readClipboard = async (): Promise<string> => {
  const timeout = new Promise<string>((resolve) => window.setTimeout(() => resolve(""), 1200))
  try {
    return await Promise.race([navigator.clipboard.readText(), timeout])
  } catch {
    return ""
  }
}

export const PasteButton = ({
  label,
  onPaste,
}: {
  label: string
  onPaste: (text: string) => void
}) => {
  const [state, setState] = useState<"idle" | "done" | "manual">("idle")

  const reset = () => window.setTimeout(() => setState("idle"), 2600)

  return (
    <Button
      intent="ghost"
      onClick={() => {
        void readClipboard().then((text) => {
          if (text.length === 0) {
            setState("manual")
            reset()
            return
          }
          onPaste(text)
          setState("done")
          reset()
        })
      }}
      size="small"
    >
      <LuClipboardPaste size={14} strokeWidth={1.5} />
      {state === "done" ? `${label}d` : state === "manual" ? "Press ⌘V" : label}
    </Button>
  )
}
