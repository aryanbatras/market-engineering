import { extractText, getDocumentProxy } from "unpdf"

export const readLocalPdfText = async (pdf: Uint8Array<ArrayBuffer>): Promise<string> => {
  const document = await getDocumentProxy(new Uint8Array(pdf))
  const result = await extractText(document, { mergePages: false })
  return (result as { text: string[] }).text.join("\n")
}
