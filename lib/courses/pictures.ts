import type { PDFDocumentProxy } from "pdfjs-dist";
import type { PagePicture } from "./types";

/** Pictures travel as base64 in one request, and Vercel refuses a request over 4.5 MB. */
const MOST_LETTERS = 4_000_000;

/** Draws one page on white, as a JPEG of about the given width. Returns a data address. */
export async function drawPage(doc: PDFDocumentProxy, number: number, width: number, quality: number) {
  const page = await doc.getPage(number);
  const size = page.getViewport({ scale: 1 });
  // A very tall page is held to the height of a normal one, so its cost stays normal too.
  const viewport = page.getViewport({ scale: Math.min(width / size.width, (width * 1.5) / size.height) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  await page.render({ canvas, viewport, background: "#fff" }).promise;
  const picture = canvas.toDataURL("image/jpeg", quality);
  canvas.width = 0; // Phones keep the memory otherwise.
  page.cleanup();
  return picture;
}

/** The pages from..to as pictures that fit one request. Detailed pages are drawn again, smaller, until they fit. */
export async function drawPages(doc: PDFDocumentProxy, from: number, to: number, width: number): Promise<PagePicture[]> {
  const most = MOST_LETTERS / (to - from + 1);
  const pages: PagePicture[] = [];
  for (let page = from; page <= to; page += 1) {
    let jpeg = "";
    for (const [shrink, quality] of [[1, 0.8], [1, 0.6], [0.85, 0.5], [0.7, 0.4], [0.5, 0.3]]) {
      jpeg = (await drawPage(doc, page, width * shrink, quality)).split(",")[1] ?? "";
      if (jpeg.length <= most) break;
    }
    pages.push({ page, jpeg });
  }
  return pages;
}

export type Bookmark = { title: string; from: number; to: number };

/** The PDF's own list of chapters, if it has one, with the pages of each. */
export async function readBookmarks(doc: PDFDocumentProxy): Promise<Bookmark[]> {
  try {
    let items = await doc.getOutline();
    // Some books keep every chapter under one entry for the book.
    if (items?.length === 1 && items[0].items.length > 1) items = items[0].items;
    const starts: { title: string; from: number }[] = [];
    for (const item of items ?? []) {
      const dest = typeof item.dest === "string" ? await doc.getDestination(item.dest) : item.dest;
      if (!dest?.[0] || !item.title.trim()) continue;
      const index = typeof dest[0] === "number" ? dest[0] : await doc.getPageIndex(dest[0]);
      starts.push({ title: item.title.trim(), from: index + 1 });
    }
    starts.sort((a, b) => a.from - b.from);
    return starts.map((item, index) => ({ ...item, to: Math.max(item.from, (starts[index + 1]?.from ?? doc.numPages + 1) - 1) }));
  } catch {
    return []; // Broken bookmarks only mean that the student types the pages.
  }
}
