"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { callForum, messageOf } from "@/lib/forum/client";
import { ForumError } from "@/lib/forum/core";
import type { PostView, ThreadView } from "@/lib/forum/types";
import { Byline } from "./parts";
import styles from "./forum.module.css";

export function ReviewQueue() {
  const [threads, setThreads] = useState<ThreadView[] | "locked" | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setThreads((await callForum<{ threads: ThreadView[] }>("?review")).threads);
    } catch (reason) {
      if (reason instanceof ForumError && reason.status === 403) setThreads("locked");
      else setError(messageOf(reason));
    }
  }, []);
  useEffect(() => void load(), [load]);

  async function send(body: unknown) {
    setBusy(true);
    setError("");
    try {
      await callForum("", body);
      await load();
    } catch (reason) {
      setError(messageOf(reason));
    } finally {
      setBusy(false);
    }
  }

  function unlock(event: FormEvent) {
    event.preventDefault();
    void send({ action: "moderate", code });
  }

  const problem = error && <p className={styles.error} role="alert">{error}</p>;
  return (
    <main className={`page page-enter ${styles.narrow}`}>
      <h1>Check reported posts</h1>
      <p className="lead">A post is hidden from everyone once two students report it. Keep it to show it again, or remove it for good.</p>
      {threads === "locked" ? (
        <form className={styles.form} onSubmit={unlock}>
          <label className={styles.field}>
            <span>Moderator code</span>
            <input type="password" autoComplete="off" required value={code} onChange={(event) => setCode(event.target.value)} />
          </label>
          {problem}
          <div className={styles.send}><button className="btn btn-primary" disabled={busy}>Open</button></div>
        </form>
      ) : (
        <>
          {problem}
          {threads === null && !error && <p className={styles.empty} role="status">Opening the reports…</p>}
          {threads?.length === 0 && <p className={styles.empty}>Nothing to check. No post is waiting.</p>}
          <ul className={styles.list}>
            {threads?.flatMap((thread) =>
              [thread.question, ...thread.answers]
                .filter((post) => post.reports.length > 0)
                .map((post) => (
                  <li key={post.id} className={styles.report}>
                    <Reported thread={thread} post={post} busy={busy} onSend={send} />
                  </li>
                )),
            )}
          </ul>
        </>
      )}
    </main>
  );
}

type ReportedProps = { thread: ThreadView; post: PostView; busy: boolean; onSend: (body: unknown) => void };

function Reported({ thread, post, busy, onSend }: ReportedProps) {
  const isQuestion = post.id === thread.id;
  const reasons = [...new Set(post.reports)];
  const at = { id: thread.id, post: post.id };
  return (
    <>
      <p className={styles.tags}>{isQuestion ? "Question" : "Answer to"}</p>
      <h2><Link href={`/forum/${thread.id}`}>{thread.title}</Link></h2>
      {post.body && <p className={styles.body}>{post.body}</p>}
      <Byline by={post.by} at={post.at} sample={post.sample} />
      <p className={styles.reasons}>
        {post.reports.length} {post.reports.length === 1 ? "report" : "reports"}: {reasons.join(", ")}.{" "}
        {post.state === "checking" ? "Hidden from students now." : "Students can still see it."}
      </p>
      <div className={styles.send}>
        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => onSend({ action: "delete", ...at })}>
          {isQuestion ? "Remove question and answers" : "Remove answer"}
        </button>
        <button type="button" className="btn btn-outline" disabled={busy} onClick={() => onSend({ action: "keep", ...at })}>
          Keep it
        </button>
      </div>
    </>
  );
}
