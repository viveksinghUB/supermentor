import type { PDFDocumentProxy } from "pdfjs-dist";

export type OpenedPdf = { doc: PDFDocumentProxy; pages: number; ratio: number; close: () => void };
export type PdfProblem = "not-pdf" | "zip" | "locked" | "broken";

export class PdfError extends Error {
  constructor(readonly problem: PdfProblem) {
    super(problem);
  }
}

/** Opens a PDF inside the browser. Nothing is sent to a server. */
export async function openPdf(data: ArrayBuffer): Promise<OpenedPdf> {
  // The PDF mark may follow a few stray bytes, so look through the first 1 KB.
  const start = new TextDecoder("latin1").decode(data.slice(0, 1024));
  if (!start.includes("%PDF-")) throw new PdfError(start.startsWith("PK") ? "zip" : "not-pdf");

  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
  const task = pdfjs.getDocument({
    data: data.slice(0), // pdf.js takes the buffer over, and the caller may still need it
    cMapUrl: "/pdfjs/cmaps/",
    standardFontDataUrl: "/pdfjs/standard_fonts/",
    wasmUrl: "/pdfjs/wasm/",
  });
  try {
    const doc = await task.promise;
    const view = (await doc.getPage(1)).getViewport({ scale: 1 });
    return { doc, pages: doc.numPages, ratio: view.width / view.height, close: () => void task.destroy() };
  } catch (error) {
    void task.destroy();
    throw new PdfError((error as Error)?.name === "PasswordException" ? "locked" : "broken");
  }
}
