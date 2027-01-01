"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useText } from "@/components/chapter/lang";
import { readPlace, savePlace } from "@/lib/books";
import type { Lang, RichChapter } from "@/lib/chapters/types";
import type { ChapterRef } from "@/lib/types";
import { chapterAtoms, paginate, ZOOMS, type PageLinks, type PlacedAtom } from "./atoms";
import { BookStage, type Sheet } from "./BookStage";
import styles from "./book.module.css";

type Layout = { sheet: Sheet; pages: PlacedAtom[][] };
const NO_LINKS: PageLinks = { pageOf: () => 0, go: () => {} };

/** The app's own chapter, laid out as book pages for whatever screen it is on. */
export function ChapterBook({ chapter, rich, lang }: { chapter: ChapterRef; rich: RichChapter; lang: Lang }) {
  return (
    <BookStage ratio={0.72} fill>
      {(sheet, frame) => <Pages key={lang} sheet={sheet} frame={frame} chapter={chapter} rich={rich} lang={lang} />}
    </BookStage>
  );
}

function Pages({ chapter, rich, lang, sheet, frame }: {
  chapter: ChapterRef;
  rich: RichChapter;
  lang: Lang;
  sheet: Sheet;
  frame: Parameters<Parameters<typeof BookStage>[0]["children"]>[1];
}) {
  const t = useText();
  const atoms = useMemo(
    () => chapterAtoms(chapter, rich, lang, `/chapter/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`),
    [chapter, rich, lang],
  );
  const measure = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [place, setPlace] = useState("cover");

  useEffect(() => {
    const stored = readPlace(rich.id);
    if (stored) setPlace(stored);
  }, [rich.id]);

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
  const links: PageLinks = { pageOf: (key) => pageOf(key), go: open };
  const firstOf = (page: number) => atoms[layout?.pages[page]?.[0]?.index ?? 0].key;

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
