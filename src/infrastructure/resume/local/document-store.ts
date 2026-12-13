import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"

const root = join(process.cwd(), ".resume-data")

export type StoredDocument = {
  id: string
  name: string
  updatedAt: string
}

const idFor = (name: string): string => {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
  return slug.length > 0 ? slug : `resume-${Date.now()}`
}

const yamlPath = (id: string): string => join(root, `${idFor(id)}.yaml`)
const metaPath = (id: string): string => join(root, `${idFor(id)}.json`)

export const listDocuments = async (): Promise<StoredDocument[]> => {
  try {
    const files = await readdir(root)
    const ids = files.filter((file) => file.endsWith(".yaml")).map((file) => file.slice(0, -5))
    const documents = await Promise.all(
      ids.map(async (id) => {
        try {
          const meta = JSON.parse(await readFile(metaPath(id), "utf8")) as {
            name?: string
            updatedAt?: string
          }
          return { id, name: meta.name ?? id, updatedAt: meta.updatedAt ?? "" }
        } catch {
          return { id, name: id, updatedAt: "" }
        }
      }),
    )
    return documents.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  } catch {
    return []
  }
}

export const saveDocument = async (name: string, source: string): Promise<StoredDocument> => {
  await mkdir(root, { recursive: true })
  const id = idFor(name)
  const updatedAt = new Date().toISOString()
  await writeFile(yamlPath(id), source, "utf8")
  await writeFile(metaPath(id), JSON.stringify({ name, updatedAt }), "utf8")
  return { id, name, updatedAt }
}

export const readDocument = async (id: string): Promise<string | null> => {
  try {
    return await readFile(yamlPath(id), "utf8")
  } catch {
    return null
  }
}

export const removeDocument = async (id: string): Promise<void> => {
  await rm(yamlPath(id), { force: true })
  await rm(metaPath(id), { force: true })
}
