"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RichChapter } from "@/lib/chapters/types";
import { addSession } from "@/lib/progress";
import type { ChapterRef, TopicPack } from "@/lib/types";
import { BlockView, QuickCheck } from "./Blocks";
import { Figure } from "./figures";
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

export function ChapterReader({ chapter, rich, pack }: { chapter: ChapterRef; rich: RichChapter; pack: TopicPack }) {
  const key = `supermentor.reader.v1:${rich.id}`;
  const parts = [...rich.sections.map(({ id, title }) => ({ id, title })), { id: REVISE, title: "Revise and test" }];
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
      if (done.length === 0) {
        addSession({
          classLevel: chapter.classLevel,
          subject: chapter.subject,
          chapter: chapter.number,
          chapterName: chapter.name,
          topic: section.title,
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
    <main className={styles.reader}>
      <p className="crumb">
        <Link href={`/shelf?class=${chapter.classLevel}`}>Class {chapter.classLevel}</Link>
        <span> · </span>
        <Link href={`/chapters?class=${chapter.classLevel}&subject=${encodeURIComponent(chapter.subject)}`}>{chapter.subject}</Link>
        <span> · </span>
        <span>Chapter {chapter.number}</span>
      </p>

      {index === 0 ? (
        <header className={styles.hero}>
          <div>
            <h1>{chapter.name}</h1>
            <p><Rich>{rich.tagline}</Rich></p>
            <p className="muted">
              {rich.sections.length} parts · about {rich.sections.reduce((sum, item) => sum + item.minutes, 0)} minutes
            </p>
          </div>
          <Figure id={rich.hero} />
        </header>
      ) : (
        <h1 className={styles.smallTitle}>{chapter.name}</h1>
      )}

      <div className={styles.layout}>
        <nav className={styles.outline} aria-label="Parts of this chapter">
          <p>{read} of {rich.sections.length} parts read</p>
          <div className={styles.progress}><span style={{ width: `${(read / rich.sections.length) * 100}%` }} /></div>
          <ol>
            {parts.map((part, partIndex) => (
              <li key={part.id}>
                <button
                  type="button"
                  aria-current={part.id === partId ? "step" : undefined}
                  data-done={done.includes(part.id) || undefined}
                  onClick={() => open(part.id)}
                >
                  <span aria-hidden="true">{done.includes(part.id) ? "✓" : partIndex + 1}</span>
                  <span>{part.title}{done.includes(part.id) && <span className="sr-only"> (read)</span>}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article className={styles.article} key={partId}>
          <p className="eyebrow">
            {section ? `Part ${index + 1} of ${rich.sections.length} · ${section.minutes} min` : "Last step"}
          </p>
          <h2 ref={top} tabIndex={-1}>{parts[index].title}</h2>
          {section ? (
            <>
              <p className={styles.goal}>By the end you can <Rich>{section.goal}</Rich></p>
              {section.blocks.map((block, blockIndex) => <BlockView key={blockIndex} block={block} />)}
              <QuickCheck checks={section.checks} />
            </>
          ) : (
            <Revise rich={rich} />
          )}

          <div className={styles.pager}>
            {index > 0 && (
              <button type="button" className="btn btn-outline" onClick={() => open(parts[index - 1].id)}>Back</button>
            )}
            {next ? (
              <button type="button" className="btn btn-primary" onClick={finish}>Next: {next.title}</button>
            ) : (
              <>
                <Link className="btn btn-primary" href={`/practise/${base}`}>Take the 10-question test</Link>
                <Link className="btn btn-outline" href={`/bank?topic=${pack.id}`}>Question bank</Link>
                <Link className="btn btn-outline" href={`/session?topic=${pack.id}`}>Ask the tutor</Link>
              </>
            )}
          </div>
          <p className={styles.source}>
            Written and drawn for this app, following the topics of{" "}
            <a href={rich.book.url} target="_blank" rel="noreferrer">{rich.book.label}</a>.
          </p>
        </article>
      </div>
    </main>
  );
}

function Revise({ rich }: { rich: RichChapter }) {
  const [hidden, setHidden] = useState(false);
  const [peeked, setPeeked] = useState<string[]>([]);
  return (
    <>
      <div className={styles.reviseHead}>
        <h3>Formula sheet</h3>
        <button
          type="button"
          className="chip"
          aria-pressed={hidden}
          onClick={() => {
            setHidden(!hidden);
            setPeeked([]);
          }}
        >
          {hidden ? "Show all" : "Hide and recall"}
        </button>
      </div>
      <ul className={styles.sheet}>
        {rich.formulas.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            {hidden && !peeked.includes(item.label) ? (
              <button type="button" className="chip" onClick={() => setPeeked([...peeked, item.label])}>Reveal</button>
            ) : (
              <strong><Rich>{item.formula}</Rich></strong>
            )}
          </li>
        ))}
      </ul>
      <h3>The chapter in short</h3>
      <ul className={styles.list}>{rich.recap.map((item) => <li key={item}><Rich>{item}</Rich></li>)}</ul>
      <aside className={styles.callout} data-tone="exam">
        <p className={styles.calloutTag}>In the exam</p>
        <h3>Where marks are lost</h3>
        <ul className={styles.list}>{rich.examTips.map((item) => <li key={item}><Rich>{item}</Rich></li>)}</ul>
      </aside>
    </>
  );
}
