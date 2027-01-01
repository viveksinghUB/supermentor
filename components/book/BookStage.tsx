"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LineIcon } from "@/components/LineIcon";
import { useText } from "@/components/chapter/lang";
import { FlipBook, spreadStart, turnTarget } from "./FlipBook";
import styles from "./book.module.css";

export type Sheet = { width: number; height: number; spread: boolean };

export type Book = {
  /** Changes whenever the pages are laid out again. */
  id: string;
  count: number;
  page: number;
  onPage: (page: number) => void;
  renderPage: (index: number) => ReactNode;
  pageName: (page: number) => string;
  /** Page that holds the contents, if there is one. */
  contents?: number;
  swipe?: boolean;
  /** Extra buttons for the bar under the book. */
  tools?: ReactNode;
};

const SPREAD_FROM = 760;

/** Works out the page size for this screen, and adds the buttons, keys and full screen around a book. */
export function BookStage({
  ratio,
  fill,
  children,
}: {
  /** Page width divided by its height. */
  ratio: number;
  /** On a phone, use the whole screen instead of keeping the ratio. */
  fill?: boolean;
  children: (sheet: Sheet, frame: (book: Book) => ReactNode) => ReactNode;
}) {
  const t = useText();
  const root = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const current = useRef<Book | null>(null);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);

  useEffect(() => {
    const node = desk.current;
    if (!node) return;
    const size = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      const spread = width >= SPREAD_FROM;
      const room = spread ? (width - 24) / 2 : width;
      const fit = Math.min(room, height * ratio);
      const next = {
        width: Math.floor(!spread && fill ? Math.min(room, height) : fit),
        height: Math.floor(!spread && fill ? height : fit / ratio),
        spread,
      };
      setSheet((old) => (old && old.width === next.width && old.height === next.height && old.spread === spread ? old : next));
    };
    size();
    const watch = new ResizeObserver(size);
    watch.observe(node);
    return () => watch.disconnect();
  }, [ratio, fill]);

  useEffect(() => {
    setCanFull(document.fullscreenEnabled);
    const changed = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const book = current.current;
      if (!book || !sheet || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if ((event.target as Element).closest?.("input, select, textarea, [role=region], [data-zoomed]")) return;
      const by = event.key === "ArrowRight" || event.key === "PageDown" ? 1 : event.key === "ArrowLeft" || event.key === "PageUp" ? -1 : 0;
      if (!by) return;
      const target = turnTarget(book.page, by, book.count, sheet.spread);
      event.preventDefault();
      if (target !== null) book.onPage(target);
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [sheet]);

  useEffect(() => () => void (current.current = null), []);

  const frame = (book: Book) => {
    if (!sheet) return null;
    current.current = book;
    const back = turnTarget(book.page, -1, book.count, sheet.spread);
    const next = turnTarget(book.page, 1, book.count, sheet.spread);
    const start = spreadStart(book.page, sheet.spread);
    const names = [start, ...(sheet.spread ? [start + 1] : [])].filter((page) => page >= 0 && page < book.count).map(book.pageName);
    return (
      <>
        <FlipBook
          key={`${book.id}${sheet.spread}`}
          count={book.count}
          page={book.page}
          onPage={book.onPage}
          spread={sheet.spread}
          width={sheet.width}
          height={sheet.height}
          swipe={book.swipe}
          renderPage={book.renderPage}
        />
        <div className={styles.bar}>
          <button type="button" className="round-btn" disabled={back === null} onClick={() => back !== null && book.onPage(back)} aria-label={t("Previous page", "पिछला पृष्ठ")}>
            <LineIcon name="back" />
          </button>
          <input
            type="range"
            min={0}
            max={book.count - 1}
            value={book.page}
            onChange={(event) => book.onPage(Number(event.target.value))}
            aria-label={t("Go to page", "पृष्ठ पर जाइए")}
            aria-valuetext={book.pageName(book.page)}
          />
          <span aria-live="polite">{names.join(" · ")}</span>
          <div className={styles.barTools}>
            {book.contents !== undefined && (
              <button type="button" className="chip" onClick={() => book.onPage(book.contents!)}>{t("Contents", "विषय-सूची")}</button>
            )}
            {book.tools}
            {canFull && (
              <button type="button" className={`chip ${styles.fullButton}`} onClick={() => void (full ? document.exitFullscreen() : root.current?.requestFullscreen())}>
                {full ? t("Exit full screen", "पूरी स्क्रीन बंद") : t("Full screen", "पूरी स्क्रीन")}
              </button>
            )}
          </div>
          <button type="button" className="round-btn" disabled={next === null} onClick={() => next !== null && book.onPage(next)} aria-label={t("Next page", "अगला पृष्ठ")}>
            <LineIcon name="right" />
          </button>
        </div>
      </>
    );
  };

  return (
    <div ref={root} className={styles.stage}>
      <div ref={desk} className={styles.desk} />
      {sheet && children(sheet, frame)}
    </div>
  );
}
