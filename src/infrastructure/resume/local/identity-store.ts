import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import {
  emptyResumeIdentity,
  type ResumeIdentity,
} from "@application/resume/resume-identity"

const path = join(process.cwd(), ".resume-data", "identity.json")

export const readIdentity = async (): Promise<ResumeIdentity | null> => {
  try {
    const stored = JSON.parse(await readFile(path, "utf8")) as Partial<ResumeIdentity>
    return { ...emptyResumeIdentity, ...stored }
  } catch {
    return null
  }
}

export const saveIdentity = async (identity: ResumeIdentity): Promise<ResumeIdentity> => {
  await mkdir(join(process.cwd(), ".resume-data"), { recursive: true })
  const merged = { ...emptyResumeIdentity, ...identity }
  await writeFile(path, JSON.stringify(merged, null, 2), "utf8")
  return merged
}
