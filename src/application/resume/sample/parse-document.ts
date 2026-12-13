import { parsePortfolioText } from "@application/portfolio/parse-portfolio"
import type { ParseResult } from "@application/portfolio/parse-portfolio"
import { aryanBatraYaml } from "./aryan-batra"

export const resumeParseResult = (text: string): ParseResult => parsePortfolioText(text)

export const initialResumeYaml = aryanBatraYaml
