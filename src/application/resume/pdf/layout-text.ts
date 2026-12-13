import type { ResumeBlock, ResumeLayout } from "../resume-layout"
import { plainText } from "./plain-text"

const blockText = (block: ResumeBlock): string[] => {
  switch (block.kind) {
    case "name":
    case "note":
      return [plainText(block.text)]
    case "contact":
      return [block.items.join(" | ")]
    case "heading":
      return [block.text]
    case "entry": {
      const heading =
        block.style === "stacked"
          ? [
              [block.organisation, block.meta].filter(Boolean).join(" "),
              [block.title, block.dates].filter(Boolean).join(" "),
            ]
          : [[block.title, block.organisation, block.dates].filter(Boolean).join(" "), block.meta]

      return [
        ...heading,
        plainText(block.summary),
        ...block.bullets.map((bullet) => plainText(bullet)),
      ].filter((line) => line.length > 0)
    }
    case "skills":
      return block.groups.map((group) =>
        group.label.length > 0 ? `${group.label}: ${group.items.join(", ")}` : group.items.join(", "),
      )
  }
}

export const layoutText = (layout: ResumeLayout): string =>
  layout.blocks.flatMap(blockText).join("\n")
