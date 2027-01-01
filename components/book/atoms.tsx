import type { ReactNode } from "react";
import { BlockView } from "@/components/chapter/Blocks";
import { Figure } from "@/components/chapter/figures";
import { Rich } from "@/components/chapter/Rich";
import type { Block, Lang, RichChapter } from "@/lib/chapters/types";
import type { ChapterRef } from "@/lib/types";
import styles from "./book.module.css";

export type PageLinks = { pageOf: (key: string) => number | undefined; go: (key: string) => void };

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

function blockAtoms(block: Block, key: string, t: Text): Atom[] {
  const one = (part: Block, index: number, keep = false): Atom => ({ key: `${key}.${index}`, keep, render: () => <BlockView block={part} /> });
  switch (block.type) {
    case "text":
      return block.body.map((line, index) => one({ type: "text", body: [line] }, index));
    case "worked":
      // On paper a worked example shows every step, and may run on to the next page.
      return [
        {
          key: `${key}.q`,
          keep: true,
          render: () => (
            <div className={styles.worked} data-part="top">
              <p className={styles.tag}>{t("Worked example", "हल किया हुआ उदाहरण")}</p>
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
              <p><strong>{index + 1}.</strong> <Rich>{step.say}</Rich></p>
              {step.work && <p className={styles.work}><Rich>{step.work}</Rich></p>}
            </div>
          ),
        })),
        {
          key: `${key}.a`,
          render: () => (
            <div className={styles.worked} data-part="end">
              <p><strong>{t("Answer:", "उत्तर:")}</strong> <Rich>{block.answer}</Rich></p>
            </div>
          ),
        },
      ];
    default:
      return [one(block, 0)];
  }
}

/** The whole chapter as a run of atoms: cover, contents, parts, then the revision pages. */
export function chapterAtoms(chapter: ChapterRef, rich: RichChapter, lang: Lang, href: string): Atom[] {
  const t: Text = (en, hi) => (lang === "hi" ? hi : en);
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
          <p>{t(`Class ${chapter.classLevel} · ${subject}`, `कक्षा ${chapter.classLevel} · ${subject}`)}</p>
          <h2>{name}</h2>
          <div className={styles.coverArt}><Figure id={rich.hero} /></div>
          <p><Rich>{rich.tagline}</Rich></p>
          <small>{t("A RajSchoolSuperMentor chapter", "RajSchoolSuperMentor का अध्याय")}</small>
        </div>
      ),
    },
    {
      key: "contents",
      fresh: true,
      render: ({ pageOf, go }) => (
        <nav className={styles.contents} aria-label={t("Contents", "विषय-सूची")}>
          <h2>{t("Contents", "विषय-सूची")}</h2>
          <ol>
            {parts.map((part) => (
              <li key={part.id}>
                <button type="button" onClick={() => go(part.id)}>
                  <span>{part.title}</span>
                  <span>{pageOf(part.id) ?? ""}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className={styles.source}>
            {t("Written and drawn for this app, following the topics of", "यह पाठ और इसके चित्र इसी ऐप के लिए बनाए गए हैं। विषय-क्रम इस पुस्तक के अनुसार है:")}{" "}
            <a href={rich.book.url} target="_blank" rel="noreferrer">{rich.book.label}</a>{t(". This is not the NCERT textbook.", "। यह NCERT की पाठ्यपुस्तक नहीं है।")}
          </p>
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
          </header>
        ),
      },
      ...section.blocks.flatMap((block, blockIndex) => blockAtoms(block, `${section.id}.${blockIndex}`, t)),
      {
        key: `${section.id}.check`,
        render: () => (
          <p className={styles.toCheck}>
            <a href={`${href}#${section.id}`}>{t(`Try the quick check for part ${index + 1}`, `भाग ${index + 1} की झटपट जाँच कीजिए`)}</a>
          </p>
        ),
      },
    ]),
    {
      key: "revise",
      fresh: true,
      keep: true,
      render: () => <header className={styles.opener}><h2>{t("Formula sheet", "सूत्र सूची")}</h2></header>,
    },
    ...rich.formulas.map((item, index): Atom => ({
      key: `revise.f${index}`,
      render: () => <p className={styles.formulaRow}><span>{item.label}</span><strong><Rich>{item.formula}</Rich></strong></p>,
    })),
    { key: "revise.recap", keep: true, render: () => <h3 className={styles.subhead}>{t("The chapter in short", "अध्याय संक्षेप में")}</h3> },
    ...rich.recap.map((item, index): Atom => ({ key: `revise.r${index}`, render: () => <p className={styles.point}><Rich>{item}</Rich></p> })),
    { key: "revise.exam", keep: true, render: () => <h3 className={styles.subhead}>{t("Where marks are lost in the exam", "परीक्षा में अंक कहाँ कटते हैं")}</h3> },
    ...rich.examTips.map((item, index): Atom => ({ key: `revise.e${index}`, render: () => <p className={styles.point}><Rich>{item}</Rich></p> })),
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
