import { yamlEditorColors } from "./yaml-editor-colors"

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

const span = (color: string, text: string): string =>
  `<span style="color:${color}">${text}</span>`

const highlightLine = (line: string): string => {
  if (/^\s*#/.test(line)) return span(yamlEditorColors.comment, line)
  const head = line
    .replace(/^(\s*)(-\s)/, (_, pad: string) => `${pad}${span(yamlEditorColors.punct, "- ")}`)
    .replace(
      /^(\s*)([A-Za-z0-9_.-]+)(:)/,
      (_, pad: string, key: string) =>
        `${pad}${span(yamlEditorColors.key, key)}${span(yamlEditorColors.punct, ":")}`,
    )
  const withStrings = head.replace(
    /(&quot;.*?&quot;|'[^']*')/g,
    (match) => span(yamlEditorColors.string, match),
  )
  return withStrings.replace(/\s#.*$/, (match) => span(yamlEditorColors.comment, match))
}

export const highlightYaml = (source: string): string =>
  escapeHtml(source).split("\n").map(highlightLine).join("\n")
