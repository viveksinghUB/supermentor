"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LineIcon } from "@/components/LineIcon";
import { fetchRows, messageOf } from "@/lib/forum/client";
import { FORUM_CLASSES, FORUM_SUBJECTS, type Row } from "@/lib/forum/types";
import { Byline, Rules, SavedNote } from "./parts";
import styles from "./forum.module.css";

const ORDERS = [
  { id: "new", label: "Newest" },
  { id: "liked", label: "Most liked" },
  { id: "open", label: "Needs an answer" },
] as const;
const PAGE = 20;

export function ForumList({ shared }: { shared: boolean }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [find, setFind] = useState("");
  const [classLevel, setClassLevel] = useState(0);
  const [subject, setSubject] = useState("");
  const [order, setOrder] = useState<(typeof ORDERS)[number]["id"]>("new");
  const [shown, setShown] = useState(PAGE);

  const load = useCallback(() => {
    setError("");
    fetchRows(shared).then(setRows, (reason) => setError(messageOf(reason)));
  }, [shared]);
  useEffect(load, [load]);

  const matches = useMemo(() => {
    const words = find.toLowerCase().split(/\s+/).filter(Boolean);
    const found = (rows ?? []).filter((row) => {
      const text = `${row.title} ${row.excerpt} ${row.subject}`.toLowerCase();
      return (
        (!classLevel || row.classLevel === classLevel) &&
        (!subject || row.subject === subject) &&
        (order !== "open" || row.answers === 0) &&
        words.every((word) => text.includes(word))
      );
    });
    return order === "liked" ? found.sort((a, b) => b.likes - b.dislikes - (a.likes - a.dislikes)) : found;
  }, [rows, find, classLevel, subject, order]);

  return (
    <main className="page page-enter">
      <header className={styles.top}>
        <div>
          <h1>Discussion forum</h1>
          <p className="lead">Ask a doubt, or help another student with theirs.</p>
        </div>
        <Link className="btn btn-primary" href="/forum/ask">Ask a question</Link>
      </header>
      <SavedNote shared={shared} />

      <div className={styles.filters}>
        <label className={styles.search}>
          <span className="sr-only">Search questions</span>
          <LineIcon name="search" />
          <input type="search" value={find} placeholder="Search questions" onChange={(event) => setFind(event.target.value)} />
        </label>
        <select aria-label="Class" value={classLevel} onChange={(event) => setClassLevel(Number(event.target.value))}>
          <option value={0}>All classes</option>
          {FORUM_CLASSES.map((level) => <option key={level} value={level}>Class {level}</option>)}
        </select>
        <select aria-label="Subject" value={subject} onChange={(event) => setSubject(event.target.value)}>
          <option value="">All subjects</option>
          {FORUM_SUBJECTS.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className={styles.orders}>
        {ORDERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${order === item.id ? "chip-on" : ""}`}
            aria-pressed={order === item.id}
            onClick={() => setOrder(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error ? (
        <div className={styles.empty} role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-outline" onClick={load}>Try again</button>
        </div>
      ) : rows === null ? (
        <p className={styles.empty} role="status">Opening the discussions…</p>
      ) : matches.length === 0 ? (
        <div className={styles.empty}>
          <p>No questions match this yet.</p>
          <Link className="btn btn-outline" href="/forum/ask">Ask the first one</Link>
        </div>
      ) : (
        <ul className={styles.list}>
          {matches.slice(0, shown).map((row) => (
            <li key={row.id} className={styles.row}>
              <div className={styles.rowMain}>
                <p className={styles.tags}>Class {row.classLevel} · {row.subject}</p>
                <h2><Link href={`/forum/${row.id}`}>{row.title}</Link></h2>
                {row.excerpt && <p className={styles.excerpt}>{row.excerpt}</p>}
                <Byline by={row.by} at={row.at} sample={row.sample} />
              </div>
              <div className={styles.counts}>
                <span className={row.solved ? styles.solved : undefined}>
                  {row.solved && <LineIcon name="tick" size={16} />}
                  {row.answers} {row.answers === 1 ? "answer" : "answers"}
                </span>
                <span className={styles.thumbs}>
                  <span><LineIcon name="thumb" size={16} /><span className="sr-only">Likes: </span>{row.likes}</span>
                  <span><LineIcon name="thumb" size={16} /><span className="sr-only">Dislikes: </span>{row.dislikes}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {matches.length > shown && (
        <button type="button" className={`btn btn-outline ${styles.more}`} onClick={() => setShown(shown + PAGE)}>
          Show more questions
        </button>
      )}
      <section className={styles.care}>
        <h2>Keep it safe and kind</h2>
        <Rules />
      </section>
    </main>
  );
}
