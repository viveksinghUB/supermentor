"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Lang, RichChapter } from "@/lib/chapters/types";
import { LineIcon } from "@/components/LineIcon";
import { ToolPills } from "@/components/tools/ToolPills";
import { addSession } from "@/lib/progress";
import type { ChapterRef, TopicPack } from "@/lib/types";
import { BlockView, QuickCheck } from "./Blocks";
import { Figure } from "./figures";
import { LangSwitch } from "./LangScope";
import { useText } from "./lang";
import { Rich } from "./Rich";
import styles from "./chapter.module.css";

const REVISE = "revise";

function readDone(key: string): string[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function ChapterReader({
  chapter,
  rich,
  pack,
  lang,
  onLang,
  aside,
  own,
}: {
  chapter: ChapterRef;
  rich: RichChapter;
  /** The written chapter's tools, tutor and test. A course from a student's PDF has none. */
  pack?: TopicPack;
  lang: Lang;
  onLang?: (lang: Lang) => void;
  /** Right-hand column on wide screens, and below the chapter on phones. Made for a tutor panel. */
  aside?: ReactNode;
  /** Set for a course made from a student's PDF. */
  own?: { label: string; note: string; testHref: string; questions: number };
}) {
  const t = useText();
  const name = rich.name ?? chapter.name;
  const subject = rich.subjectName ?? chapter.subject;
  const key = `supermentor.reader.v1:${rich.id}`;
  const parts = [...rich.sections.map(({ id, title }) => ({ id, title })), { id: REVISE, title: t("Revise and test", "दोहराइए और जाँचिए") }];
  const [partId, setPartId] = useState(parts[0].id);
  const [done, setDone] = useState<string[]>([]);
  const top = useRef<HTMLHeadingElement>(null);

  const ids = parts.map((part) => part.id).join("|");
  const index = Math.max(0, parts.findIndex((part) => part.id === partId));
  const section = rich.sections[index];
  const next = parts[index + 1];

  // The address holds the open part, so Back, refresh and shared links all work.
  useEffect(() => {
    const follow = () => {
      const wanted = window.location.hash.slice(1);
      setPartId(ids.split("|").includes(wanted) ? wanted : ids.split("|")[0]);
    };
    follow();
    setDone(readDone(key));
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [ids, key]);

  const moved = useRef(false);
  useEffect(() => {
    document.querySelector(`.${styles.pills} [aria-current]`)?.scrollIntoView({ block: "nearest", inline: "center" });
    if (!moved.current) return;
    moved.current = false;
    top.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [partId]);

  const open = useCallback((id: string) => {
    moved.current = true;
    window.location.hash = id;
  }, []);

  function finish() {
    if (!section || !next) return;
    if (!done.includes(section.id)) {
      const all = [...done, section.id];
      setDone(all);
      window.localStorage.setItem(key, JSON.stringify(all));
      if (done.length === 0 && pack) {
        addSession({
          classLevel: chapter.classLevel,
          subject: chapter.subject,
          chapter: chapter.number,
          chapterName: chapter.name,
          topic: pack.topic,
          topicId: pack.id,
          kind: "explain",
        });
      }
    }
    open(next.id);
  }

  const base = `${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`;
  const read = rich.sections.filter((item) => done.includes(item.id)).length;

  return (
    <main className={styles.reader} data-aside={aside ? "yes" : undefined}>
      <header className={styles.head}>
        <Link
          className="round-btn"
          href={own ? "/courses" : `/chapters?class=${chapter.classLevel}&subject=${encodeURIComponent(chapter.subject)}`}
          aria-label={own ? t("Back to My courses", "मेरे कोर्स पर वापस") : t(`Back to Class ${chapter.classLevel} ${subject} chapters`, `कक्षा ${chapter.classLevel} ${subject} के अध्यायों पर वापस`)}
        >
          <LineIcon name="back" />
        </Link>
        <div>
          <h1>{own ? name : `${chapter.number}. ${name}`}</h1>
          <p>
            {own && `${own.label} · `}
            {own ? t(`${read} of ${rich.sections.length} parts read`, `${rich.sections.length} में से ${read} भाग पढ़े`) : t(
              `Class ${chapter.classLevel} ${subject} · ${read} of ${rich.sections.length} parts read`,
              `कक्षा ${chapter.classLevel} ${subject} · ${rich.sections.length} में से ${read} भाग पढ़े`,
            )}
          </p>
        </div>
        {onLang && <LangSwitch lang={lang} onChange={onLang} />}
      </header>

      {pack && <ToolPills pack={pack} />}
      {own && <p className={styles.ownNote}>{own.note}</p>}

      <nav className={styles.pills} aria-label={t("Parts of this chapter", "इस अध्याय के भाग")}>
        {parts.map((part, partIndex) => (
          <button
            key={part.id}
            type="button"
            aria-current={part.id === partId ? "step" : undefined}
            data-done={done.includes(part.id) || undefined}
            onClick={() => open(part.id)}
          >
            <span aria-hidden="true">{done.includes(part.id) ? "✓" : partIndex + 1}</span>
            {part.title}
            {done.includes(part.id) && <span className="sr-only"> {t("(read)", "(पढ़ लिया)")}</span>}
          </button>
        ))}
      </nav>

      <div className={styles.layout}>
        <article className={styles.article} key={partId}>
          {index === 0 && (
            <div className={styles.hero}>
              <Figure id={rich.hero} />
              <p><Rich>{rich.tagline}</Rich></p>
            </div>
          )}
          <div className={styles.page}>
          <p className="eyebrow">
            {section
              ? t(
                  `Part ${index + 1} of ${rich.sections.length} · ${section.minutes} min`,
                  `भाग ${index + 1} / ${rich.sections.length} · ${section.minutes} मिनट`,
                )
              : t("Last step", "आख़िरी चरण")}
          </p>
          <h2 ref={top} tabIndex={-1}>{parts[index].title}</h2>
          {section ? (
            <>
              <p className={styles.goal}>{t("By the end you can ", "")}<Rich>{section.goal}</Rich></p>
              {section.pages && (
                <p className={styles.fromPages}>
                  {section.pages[0] === section.pages[1]
                    ? t(`From page ${section.pages[0]} of your PDF. Keep it open for the pictures.`, `आपकी PDF के पृष्ठ ${section.pages[0]} से। चित्रों के लिए उसे खुला रखिए।`)
                    : t(`From pages ${section.pages[0]} to ${section.pages[1]} of your PDF. Keep it open for the pictures.`, `आपकी PDF के पृष्ठ ${section.pages[0]} से ${section.pages[1]} तक। चित्रों के लिए उसे खुला रखिए।`)}
                </p>
              )}
              {section.blocks.map((block, blockIndex) => <BlockView key={blockIndex} block={block} />)}
            </>
          ) : (
            <Revise rich={rich} />
          )}
          </div>
          {section && <QuickCheck checks={section.checks} />}

          <div className={styles.pager}>
            {index > 0 && (
              <button type="button" className="btn btn-outline" onClick={() => open(parts[index - 1].id)}>{t("Back", "पीछे")}</button>
            )}
            {next ? (
              <button type="button" className="btn btn-primary" onClick={finish}>{t("Next", "आगे")}: {next.title}</button>
            ) : own ? (
              own.questions > 0 && (
                <Link className="btn btn-primary" href={own.testHref}>
                  {t(`Take the ${own.questions}-question test`, `${own.questions} प्रश्नों की परीक्षा दीजिए`)}
                </Link>
              )
            ) : pack && (
              <>
                <Link className="btn btn-primary" href={`/practise/${base}`}>{t("Take the 10-question test", "10 प्रश्नों की परीक्षा दीजिए")}</Link>
                <Link className="btn btn-outline" href={`/bank?topic=${pack.id}`}>{t("Question bank", "प्रश्न बैंक (English)")}</Link>
                <Link className="btn btn-outline" href={`/session?topic=${pack.id}`}>{t("Ask the tutor", "ट्यूटर से पूछिए")}</Link>
              </>
            )}
          </div>
          {rich.book && (
            <p className={styles.source}>
              {t("Written and drawn for this app, following the topics of", "यह पाठ और इसके चित्र इसी ऐप के लिए बनाए गए हैं। विषय-क्रम इस पुस्तक के अनुसार है:")}{" "}
              <a href={rich.book.url} target="_blank" rel="noreferrer">{rich.book.label}</a>{t(".", "")}
            </p>
          )}
        </article>
        {aside && <aside className={styles.aside}>{aside}</aside>}
      </div>
    </main>
  );
}

function Revise({ rich }: { rich: RichChapter }) {
  const t = useText();
  const [hidden, setHidden] = useState(false);
  const [peeked, setPeeked] = useState<string[]>([]);
  return (
    <>
      {rich.formulas.length > 0 && (
        <>
          <div className={styles.reviseHead}>
            <h3>{t("Formula sheet", "सूत्र सूची")}</h3>
            <button
              type="button"
              className="chip"
              aria-pressed={hidden}
              onClick={() => {
                setHidden(!hidden);
                setPeeked([]);
              }}
            >
              {hidden ? t("Show all", "सब दिखाइए") : t("Hide and recall", "छिपाकर याद कीजिए")}
            </button>
          </div>
          <ul className={styles.sheet}>
            {rich.formulas.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                {hidden && !peeked.includes(item.label) ? (
                  <button type="button" className="chip" onClick={() => setPeeked([...peeked, item.label])}>{t("Reveal", "दिखाइए")}</button>
                ) : (
                  <strong><Rich>{item.formula}</Rich></strong>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      <h3>{t("The chapter in short", "अध्याय संक्षेप में")}</h3>
      <ul className={styles.list}>{rich.recap.map((item) => <li key={item}><Rich>{item}</Rich></li>)}</ul>
      <aside className={styles.callout} data-tone="exam">
        <p className={styles.calloutTag}>{t("In the exam", "परीक्षा में")}</p>
        <h3>{t("Where marks are lost", "अंक कहाँ कटते हैं")}</h3>
        <ul className={styles.list}>{rich.examTips.map((item) => <li key={item}><Rich>{item}</Rich></li>)}</ul>
      </aside>
    </>
  );
}
