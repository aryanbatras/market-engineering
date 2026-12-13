export const editorStyles = {
  shell: "bg-ground relative flex h-full min-h-0 overflow-hidden",
  host: "h-full min-h-0 w-full",
  frame: "relative h-full min-h-0 w-full",
  view: "pointer-events-none absolute inset-0 m-0 overflow-auto overscroll-contain whitespace-pre-wrap break-words px-6 py-5 font-mono text-[13px] leading-[1.75] text-[#0a0a0b]",
  area: "absolute inset-0 m-0 h-full w-full resize-none overflow-auto overscroll-contain whitespace-pre-wrap break-words border-0 bg-transparent px-6 py-5 font-mono text-[13px] leading-[1.75] text-transparent caret-[#0a0a0b] outline-none",
} as const
