import { Fragment } from "react"
import { emphasisStyles } from "./emphasis.styles"

export const Emphasis = ({ text }: { text: string }) => (
  <>
    {text.split("**").map((part, index) =>
      index % 2 === 1 ? (
        <strong key={index} className={emphasisStyles.strong}>
          {part}
        </strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )}
  </>
)
