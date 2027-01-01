"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useText } from "@/components/chapter/lang";
import { readPlace, savePlace } from "@/lib/books";
import type { Lang, RichChapter } from "@/lib/chapters/types";
import type { ChapterRef } from "@/lib/types";
import { chapterAtoms, paginate, ZOOMS, type NextLink, type PageLinks, type PlacedAtom } from "./atoms";
import { BookStage, type Sheet } from "./BookStage";
import { spreadStart } from "./FlipBook";
import styles from "./book.module.css";

type Layout = { sheet: Sheet; pages: PlacedAtom[][] };
const NO_LINKS: PageLinks = { pageOf: () => 0, go: () => {}, done: [] };

type Props = {
  chapter: ChapterRef;
  rich: RichChapter;
  lang: Lang;
  next: NextLink[];
  /** Printed on the cover in place of the class and subject. */
  label?: string;
  done: string[];
  /** The pieces now on show, whenever that changes. */
  onView: (keys: string[]) => void;
};

/** A written chapter, laid out as book pages for whatever screen it is on. */
export function ChapterBook(props: Props) {
  return (
    <BookStage ratio={0.72} fill>
      {(sheet, frame) => <Pages key={props.lang} sheet={sheet} frame={frame} {...props} />}
    </BookStage>
  );
}

function Pages({ chapter, rich, lang, next, label, done, onView, sheet, frame }: Props & {
  sheet: Sheet;
  frame: Parameters<Parameters<typeof BookStage>[0]["children"]>[1];
}) {
  const t = useText();
  const atoms = useMemo(() => chapterAtoms(chapter, rich, lang, next, label), [chapter, rich, lang, next, label]);
  const measure = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [place, setPlace] = useState("cover");

  // An address such as #ratios opens that part. Otherwise the book opens where the student stopped.
  useEffect(() => {
    const follow = () => {
      const wanted = decodeURIComponent(window.location.hash.slice(1));
      if (!rich.sections.some((section) => section.id === wanted) && wanted !== "revise") return false;
      setPlace(wanted);
      return true;
    };
    const stored = readPlace(rich.id);
    if (!follow() && stored) setPlace(stored);
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [rich]);

  // Measures every piece at this page size, and again when a font arrives.
  useEffect(() => {
    let closed = false;
    const run = () => {
      const box = measure.current;
      if (closed || !box) return;
      const body = box.firstElementChild as HTMLElement;
      const pieces = [...body.children] as HTMLElement[];
      const heights = ZOOMS.map((zoom) => {
        pieces.forEach((piece) => ((piece.firstElementChild as HTMLElement).style.zoom = String(zoom)));
        return pieces.map((piece) => piece.getBoundingClientRect().height);
      });
      setLayout({ sheet, pages: paginate(atoms, heights, body.clientHeight) });
    };
    document.fonts.ready.then(run);
    document.fonts.addEventListener("loadingdone", run);
    return () => {
      closed = true;
      document.fonts.removeEventListener("loadingdone", run);
    };
  }, [atoms, sheet]);

  const pageOf = (key: string) => {
    const at = atoms.findIndex((atom) => atom.key === key);
    const found = layout?.pages.findIndex((page) => page.some((item) => item.index === at)) ?? -1;
    return at < 0 || found < 0 ? undefined : found;
  };
  const open = (key: string) => {
    setPlace(key);
    savePlace(rich.id, key);
  };
  const links: PageLinks = { pageOf, go: open, done };
  const firstOf = (page: number) => atoms[layout?.pages[page]?.[0]?.index ?? 0].key;

  const start = spreadStart(pageOf(place) ?? 0, sheet.spread);
  const view = [start, ...(sheet.spread ? [start + 1] : [])]
    .flatMap((page) => layout?.pages[page] ?? [])
    .map((item) => atoms[item.index].key)
    .join("|");
  useEffect(() => onView(view ? view.split("|") : []), [view, onView]);

  return (
    <>
      <div ref={measure} className={styles.measure} style={{ width: sheet.width, height: sheet.height }} aria-hidden="true" inert>
        <div className={styles.paperBody}>
          {atoms.map((atom) => <div key={atom.key} className={styles.atom}><div className={styles.atom}>{atom.full ? null : atom.render(NO_LINKS)}</div></div>)}
        </div>
      </div>
      {layout &&
        frame({
          id: `${layout.sheet.width}x${layout.sheet.height}x${layout.pages.length}`,
          count: layout.pages.length,
          page: pageOf(place) ?? 0,
          onPage: (page) => open(firstOf(page)),
          renderPage: (page) => {
            const items = layout.pages[page];
            const full = items.length === 1 && atoms[items[0].index].full;
            if (full) return atoms[items[0].index].render(links);
            return (
              <div className={styles.paper}>
                <div className={styles.paperBody}>
                  {items.map(({ index, zoom }) => (
                    <div key={atoms[index].key} className={styles.atom} style={zoom < 1 ? { zoom } : undefined}>
                      {atoms[index].render(links)}
                    </div>
                  ))}
                </div>
                <p className={styles.folio}>{page}</p>
              </div>
            );
          },
          pageName: (page) => (page === 0 ? t("Cover", "आवरण") : t(`Page ${page} of ${layout.pages.length - 1}`, `पृष्ठ ${page} / ${layout.pages.length - 1}`)),
          contents: 1,
        })}
      {!layout && <p className={styles.wait}>{t("Opening the book…", "पुस्तक खुल रही है…")}</p>}
    </>
  );
}
