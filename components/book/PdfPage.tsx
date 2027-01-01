"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import styles from "./book.module.css";

/** One PDF page drawn to fit `width`, times `zoom`. A zoomed page scrolls inside the book. */
export function PdfPage({ doc, index, width, height, zoom, label }: {
  doc: PDFDocumentProxy;
  index: number;
  width: number;
  height: number;
  zoom: number;
  label: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"drawing" | "ready" | "failed">("drawing");

  useEffect(() => {
    let task: RenderTask | undefined;
    let closed = false;
    (async () => {
      const page = await doc.getPage(index + 1);
      const node = canvas.current;
      if (closed || !node) return;
      const size = page.getViewport({ scale: 1 });
      // Pages can differ in size, so each one is fitted inside the same sheet.
      const fit = Math.min(width / size.width, height / size.height) * zoom;
      const viewport = page.getViewport({ scale: fit * Math.min(window.devicePixelRatio || 1, 2) });
      const sheet = document.createElement("canvas");
      sheet.width = Math.floor(viewport.width);
      sheet.height = Math.floor(viewport.height);
      task = page.render({ canvas: sheet, viewport });
      await task.promise;
      if (closed) return;
      // Copied over once complete, so a new zoom never shows a half-drawn page.
      node.width = sheet.width;
      node.height = sheet.height;
      node.style.width = `${size.width * fit}px`;
      node.style.height = `${size.height * fit}px`;
      node.getContext("2d")?.drawImage(sheet, 0, 0);
      setState("ready");
    })().catch(() => {
      if (!closed) setState("failed");
    });
    return () => {
      closed = true;
      task?.cancel();
    };
  }, [doc, index, width, height, zoom]);

  return (
    <div className={styles.pdfPage} data-zoomed={zoom > 1 || undefined} tabIndex={zoom > 1 ? 0 : undefined}>
      <canvas ref={canvas} role="img" aria-label={label} />
      {state === "failed" && <p className={styles.problem}>This page could not be drawn.</p>}
    </div>
  );
}
