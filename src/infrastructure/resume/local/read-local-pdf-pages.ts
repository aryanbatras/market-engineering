import { getDocumentProxy } from "unpdf"

export const readLocalPdfPages = async (pdf: Uint8Array<ArrayBuffer>): Promise<number> => {
  const document = await getDocumentProxy(new Uint8Array(pdf))
  return document.numPages
}
