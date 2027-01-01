"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { LineIcon } from "@/components/LineIcon";
import { fetchName, messageOf, sendAction } from "@/lib/forum/client";
import { LIMITS } from "@/lib/forum/rules";
import { FORUM_CLASSES, FORUM_SUBJECTS } from "@/lib/forum/types";
import { readWork } from "@/lib/progress";
import { Rules, SavedNote } from "./parts";
import styles from "./forum.module.css";

export function AskForm({ shared }: { shared: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [classLevel, setClassLevel] = useState(10);
  const [subject, setSubject] = useState<string>("Maths");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setClassLevel(readWork().classLevel);
    fetchName(shared).then(setName, (reason) => setError(messageOf(reason)));
  }, [shared]);

  async function post(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { id } = await sendAction(shared, { action: "ask", title, body, classLevel, subject });
      router.push(`/forum/${id}`);
    } catch (reason) {
      setError(messageOf(reason));
      setBusy(false);
    }
  }

  return (
    <main className={`page page-enter ${styles.narrow}`}>
      <header className="page-bar">
        <Link className="round-btn" href="/forum" aria-label="Back to the discussions"><LineIcon name="back" /></Link>
        <h1>Ask a question</h1>
      </header>
      <SavedNote shared={shared} />
      <form className={styles.form} onSubmit={post}>
        <label className={styles.field}>
          <span>Your question</span>
          <input
            value={title}
            maxLength={LIMITS.title[1]}
            required
            placeholder="Why does a convex mirror always make a small image?"
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <div className={styles.pair}>
          <label className={styles.field}>
            <span>Class</span>
            <select value={classLevel} onChange={(event) => setClassLevel(Number(event.target.value))}>
              {FORUM_CLASSES.map((level) => <option key={level} value={level}>Class {level}</option>)}
            </select>
          </label>
          <label className={styles.field}>
            <span>Subject</span>
            <select value={subject} onChange={(event) => setSubject(event.target.value)}>
              {FORUM_SUBJECTS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <label className={styles.field}>
          <span>Details, if you want to add any</span>
          <textarea
            rows={6}
            value={body}
            maxLength={LIMITS.question[1]}
            placeholder="What have you tried, and where did you get stuck?"
            onChange={(event) => setBody(event.target.value)}
          />
        </label>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <div className={styles.send}>
          <button className="btn btn-primary" disabled={busy}>{busy ? "Posting…" : "Post question"}</button>
          {name && <p className="muted">You will post as <strong>{name}</strong>, a made-up name.</p>}
        </div>
      </form>
      <section className={styles.care}>
        <h2>Before you post</h2>
        <Rules />
      </section>
    </main>
  );
}
