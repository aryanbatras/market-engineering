import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { ResumeMetrics } from "@application/resume/resume-metrics"

export type ResumeVariant = {
  id: string
  name: string
  layoutId: string
  metrics: ResumeMetrics | null
  updatedAt: string
}

const root = join(process.cwd(), ".resume-data")

const path = (documentId: string): string => join(root, `${documentId}.variants.json`)

export const listVariants = async (documentId: string): Promise<ResumeVariant[]> => {
  try {
    return JSON.parse(await readFile(path(documentId), "utf8")) as ResumeVariant[]
  } catch {
    return []
  }
}

export const saveVariant = async (
  documentId: string,
  variant: Omit<ResumeVariant, "id" | "updatedAt">,
): Promise<ResumeVariant> => {
  await mkdir(root, { recursive: true })
  const variants = await listVariants(documentId)
  const id = variant.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
  const stored: ResumeVariant = {
    ...variant,
    id: id.length > 0 ? id : `variant-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  }
  const next = [...variants.filter((entry) => entry.id !== stored.id), stored]
  await writeFile(path(documentId), JSON.stringify(next, null, 2), "utf8")
  return stored
}

export const removeVariant = async (documentId: string, variantId: string): Promise<void> => {
  const variants = await listVariants(documentId)
  await writeFile(
    path(documentId),
    JSON.stringify(
      variants.filter((entry) => entry.id !== variantId),
      null,
      2,
    ),
    "utf8",
  )
}
