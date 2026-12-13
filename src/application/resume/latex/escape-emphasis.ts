import { escapeTex } from "./escape-tex"

export const escapeEmphasis = (input: string): string =>
  input
    .split("**")
    .map((part, index) =>
      index % 2 === 1 ? `\\textbf{${escapeTex(part)}}` : escapeTex(part),
    )
    .join("")
