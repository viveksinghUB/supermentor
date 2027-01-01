import Link from "next/link";
import type { ReactNode } from "react";
import { BlockView } from "@/components/chapter/Blocks";
import { Figure } from "@/components/chapter/figures";
import { Rich } from "@/components/chapter/Rich";
import type { Block, Lang, RichChapter } from "@/lib/chapters/types";
import type { ChapterRef } from "@/lib/types";
import { AskButton, FormulaRow, PageCheck, RecallSwitch, ShowAll, Step } from "./live";
import styles from "./book.module.css";

export type PageLinks = {
  pageOf: (key: string) => number | undefined;
  go: (key: string) => void;
  /** Parts the student has read to the end. */
  done: string[];
};

/** Where to go after the last page. */
export type NextLink = { href: string; label: string; primary?: boolean };

/** The smallest piece that stays whole on a page. */
export type Atom = {
  key: string;
  render: (links: PageLinks) => ReactNode;
  /** Starts a new page. */
  fresh?: boolean;
  /** Never the last thing on a page: a heading stays with what follows. */
  keep?: boolean;
  /** Fills a whole page, like the cover. */
  full?: boolean;
};

type Text = (en: string, hi: string) => string;

/** Where a part of a student's own course comes from. The course has none of the book's pictures. */
function fromPages([from, to]: [number, number], t: Text) {
  return from === to
    ? t(`From page ${from} of your PDF. Keep it open for the pictures.`, `आपकी PDF के पृष्ठ ${from} से। चित्रों के लिए उसे खुला रखिए।`)
    : t(`From pages ${from} to ${to} of your PDF. Keep it open for the pictures.`, `आपकी PDF के पृष्ठ ${from} से ${to} तक। चित्रों के लिए उसे खुला रखिए।`);
}

function blockAtoms(block: Block, key: string, t: Text): Atom[] {
  const one = (part: Block, index: number, keep = false): Atom => ({ key: `${key}.${index}`, keep, render: () => <BlockView block={part} /> });
  switch (block.type) {
    case "text":
      return block.body.map((line, index) => one({ type: "text", body: [line] }, index));
    case "worked":
      // Each step is its own piece, so a long example may run on to the next page.
      return [
        {
          key: `${key}.q`,
          keep: true,
          render: () => (
            <div className={styles.worked} data-part="top">
              <div className={styles.tagRow}>
                <p className={styles.tag}>{t("Worked example", "हल किया हुआ उदाहरण")}</p>
                <ShowAll id={key} count={block.steps.length + 1} />
              </div>
              <h3>{block.title}</h3>
              <p><Rich>{block.question}</Rich></p>
              {block.figure && <Figure id={block.figure} />}
            </div>
          ),
        },
        ...block.steps.map((step, index): Atom => ({
          key: `${key}.${index}`,
          keep: index === block.steps.length - 1,
          render: () => (
            <div className={styles.worked}>
              <Step id={key} index={index}>
                <p><strong>{index + 1}.</strong> <Rich>{step.say}</Rich></p>
                {step.work && <p className={styles.work}><Rich>{step.work}</Rich></p>}
              </Step>
            </div>
          ),
        })),
        {
          key: `${key}.a`,
          render: () => (
            <div className={styles.worked} data-part="end">
              <Step id={key} index={block.steps.length} last>
                <p><strong>{t("Answer:", "उत्तर:")}</strong> <Rich>{block.answer}</Rich></p>
              </Step>
            </div>
          ),
        },
      ];
    default:
      return [one(block, 0)];
  }
}

/** The whole chapter as a run of atoms: cover, contents, parts, then the revision pages. */
export function chapterAtoms(chapter: ChapterRef, rich: RichChapter, lang: Lang, next: NextLink[], label?: string): Atom[] {
  const t: Text = (en, hi) => (lang === "hi" ? hi : en);
  const credit = Boolean(rich.book);
  const name = rich.name ?? chapter.name;
  const subject = rich.subjectName ?? chapter.subject;
  const parts = [...rich.sections.map(({ id, title }) => ({ id, title })), { id: "revise", title: t("Revise", "दोहराइए") }];

  return [
    {
      key: "cover",
      fresh: true,
      full: true,
      render: () => (
        <div className={styles.cover}>
          <p>{label ?? t(`Class ${chapter.classLevel} · ${subject}`, `कक्षा ${chapter.classLevel} · ${subject}`)}</p>
          <h2>{name}</h2>
          {rich.hero && <div className={styles.coverArt}><Figure id={rich.hero} /></div>}
          <p><Rich>{rich.tagline}</Rich></p>
          {credit && <small>{t("A RajSchoolSuperMentor chapter", "RajSchoolSuperMentor का अध्याय")}</small>}
        </div>
      ),
    },
    {
      key: "contents",
      fresh: true,
      render: ({ pageOf, go, done }) => (
        <nav className={styles.contents} aria-label={t("Contents", "विषय-सूची")}>
          <h2>{t("Contents", "विषय-सूची")}</h2>
          <ol>
            {parts.map((part) => (
              <li key={part.id}>
                <button type="button" onClick={() => go(part.id)}>
                  <span>
                    {part.title}
                    {done.includes(part.id) && <span className={styles.read}> ✓<span className="sr-only"> {t("read", "पढ़ लिया")}</span></span>}
                  </span>
                  <span>{pageOf(part.id) ?? ""}</span>
                </button>
              </li>
            ))}
          </ol>
          {rich.book && (
            <p className={styles.source}>
              {t("Written and drawn for this app, following the topics of", "यह पाठ और इसके चित्र इसी ऐप के लिए बनाए गए हैं। विषय-क्रम इस पुस्तक के अनुसार है:")}{" "}
              <a href={rich.book.url} target="_blank" rel="noreferrer">{rich.book.label}</a>{t(". This is not the NCERT textbook.", "। यह NCERT की पाठ्यपुस्तक नहीं है।")}
            </p>
          )}
        </nav>
      ),
    },
    ...rich.sections.flatMap((section, index): Atom[] => [
      {
        key: section.id,
        fresh: true,
        keep: true,
        render: () => (
          <header className={styles.opener}>
            <p className={styles.tag}>{t(`Part ${index + 1}`, `भाग ${index + 1}`)}</p>
            <h2>{section.title}</h2>
            <p>{t("By the end you can ", "")}<Rich>{section.goal}</Rich></p>
            {section.pages && <p className={styles.fromPages}>{fromPages(section.pages, t)}</p>}
          </header>
        ),
      },
      ...section.blocks.flatMap((block, blockIndex) => blockAtoms(block, `${section.id}.${blockIndex}`, t)),
      ...section.checks.map((check, number): Atom => ({
        key: `${section.id}.c${number}`,
        render: () => <PageCheck check={check} id={`${section.id}.c${number}`} number={number + 1} of={section.checks.length} />,
      })),
    ]),
    {
      key: "revise",
      fresh: true,
      keep: true,
      render: () => !rich.formulas.length ? <header className={styles.opener}><h2>{t("Revise", "दोहराइए")}</h2></header> : (
        <header className={`${styles.opener} ${styles.tagRow}`}>
          <h2>{t("Formula sheet", "सूत्र सूची")}</h2>
          <RecallSwitch />
        </header>
      ),
    },
    ...rich.formulas.map((item, index): Atom => ({
      key: `revise.f${index}`,
      render: () => <FormulaRow id={`revise.f${index}`} label={item.label} formula={item.formula} />,
    })),
    ...(rich.recap.length ? [{ key: "revise.recap", keep: true, render: () => <h3 className={styles.subhead}>{t("The chapter in short", "अध्याय संक्षेप में")}</h3> }] : []),
    ...rich.recap.map((item, index): Atom => ({ key: `revise.r${index}`, render: () => <p className={styles.point}><Rich>{item}</Rich></p> })),
    ...(rich.examTips.length ? [{ key: "revise.exam", keep: true, render: () => <h3 className={styles.subhead}>{t("Where marks are lost in the exam", "परीक्षा में अंक कहाँ कटते हैं")}</h3> }] : []),
    ...rich.examTips.map((item, index): Atom => ({ key: `revise.e${index}`, render: () => <p className={styles.point}><Rich>{item}</Rich></p> })),
    ...(next.length
      ? [{
          key: "revise.next",
          render: () => (
            <section className={styles.next}>
              <h3>{t("Now test yourself", "अब ख़ुद को परखिए")}</h3>
              <div>
                {next.map((link) => <Link key={link.href} className={`btn ${link.primary ? "btn-primary" : "btn-outline"}`} href={link.href}>{link.label}</Link>)}
                <AskButton />
              </div>
            </section>
          ),
        }]
      : []),
  ];
}

export type PlacedAtom = { index: number; zoom: number };

/** Sizes a piece may be printed at. A slightly smaller one is used to fill a page, the smallest only when a page cannot hold more. */
export const ZOOMS = [1, 0.86, 0.72];
const SNUG = 2;

/** Fills pages in order. `heights[size][index]` is the measured height of a piece at each of ZOOMS. */
export function paginate(atoms: Atom[], heights: number[][], room: number): PlacedAtom[][] {
  const pages: PlacedAtom[][] = [];
  let left = 0;
  let index = 0;
  while (index < atoms.length) {
    // A heading and what follows it move as one group.
    let end = index;
    while (atoms[end].keep && end + 1 < atoms.length && !atoms[end + 1].fresh) end += 1;
    const group = atoms.slice(index, end + 1).map((_, offset) => index + offset);
    const totals = heights.map((size) => group.reduce((sum, item) => sum + size[item], 0));
    const here = pages.length && !atoms[index].fresh ? totals.slice(0, SNUG).findIndex((total) => total <= left) : -1;
    let size = here;
    if (here < 0) {
      pages.push([]);
      left = room;
      size = totals.findIndex((total) => total <= room);
      if (size < 0) size = ZOOMS.length - 1; // still too tall, so this page scrolls
    }
    group.forEach((item) => pages[pages.length - 1].push({ index: item, zoom: ZOOMS[size] }));
    left -= totals[size];
    index = end + 1;
  }
  return pages;
}
