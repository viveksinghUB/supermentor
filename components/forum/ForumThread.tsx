"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { LineIcon } from "@/components/LineIcon";
import { fetchThread, messageOf, sendAction } from "@/lib/forum/client";
import { LIMITS } from "@/lib/forum/rules";
import type { ForumAction, ThreadView } from "@/lib/forum/types";
import { Rules, SavedNote } from "./parts";
import { PostCard } from "./PostCard";
import styles from "./forum.module.css";

export function ForumThread({ id, shared }: { id: string; shared: boolean }) {
  const router = useRouter();
  const [thread, setThread] = useState<ThreadView | null | undefined>();
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<{ on: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    setError(null);
    fetchThread(shared, id).then(
      (found) => {
        setThread(found.thread);
        setName(found.name);
      },
      (reason) => setError({ on: "page", text: messageOf(reason) }),
    );
  }, [shared, id]);
  useEffect(load, [load]);

  async function send(input: ForumAction, on: string) {
    setBusy(true);
    setError(null);
    try {
      const result = await sendAction(shared, input);
      if (!result.thread) router.push("/forum");
      else setThread(result.thread);
      return true;
    } catch (reason) {
      setError({ on, text: messageOf(reason) });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function postAnswer(event: FormEvent) {
    event.preventDefault();
    if (await send({ action: "answer", id, body: answer }, "answer")) setAnswer("");
  }

  const problem = (on: string) => error?.on === on && <p className={styles.error} role="alert">{error.text}</p>;
  const act = (input: ForumAction) => void send(input, "post" in input ? input.post : "answer");

  const back = (
    <Link className={`crumb ${styles.back}`} href="/forum"><LineIcon name="back" size={16} /> All discussions</Link>
  );

  if (!thread) {
    return (
      <main className={`page page-enter ${styles.narrow}`}>
        {back}
        {error ? (
          <div className={styles.empty} role="alert">
            <p>{error.text}</p>
            <button type="button" className="btn btn-outline" onClick={load}>Try again</button>
          </div>
        ) : thread === undefined ? (
          <p className={styles.empty} role="status">Opening the question…</p>
        ) : (
          <p className={styles.empty}>
            This question is not here. It may have been deleted{shared ? "." : ", or it was asked in another browser."}
          </p>
        )}
      </main>
    );
  }

  const { question, answers, moderator } = thread;
  const open = question.state === "shown" || moderator;
  return (
    <main className={`page page-enter ${styles.narrow}`}>
      {back}
      <SavedNote shared={shared} />
      <article className={styles.question}>
        {open && (
          <>
            <p className={styles.tags}>Class {thread.classLevel} · {thread.subject}</p>
            <h1>{thread.title}</h1>
          </>
        )}
        <PostCard post={question} threadId={id} moderator={moderator} busy={busy} onAct={act} />
        {problem(question.id)}
      </article>

      {open && (
        <>
          <h2 className={styles.heading}>
            {answers.length === 0 ? "No answers yet" : `${answers.length} ${answers.length === 1 ? "answer" : "answers"}`}
          </h2>
          <ol className={styles.answers}>
            {answers.map((post) => (
              <li key={post.id} className={post.best ? styles.isBest : undefined}>
                <PostCard post={post} threadId={id} canChoose={question.mine} moderator={moderator} busy={busy} onAct={act} />
                {problem(post.id)}
              </li>
            ))}
          </ol>
        </>
      )}

      {question.state === "shown" && (
        <form className={styles.form} onSubmit={postAnswer}>
          <label className={styles.field}>
            <span>Your answer</span>
            <textarea
              rows={5}
              required
              value={answer}
              maxLength={LIMITS.answer[1]}
              placeholder="Explain it the way you would to a friend."
              onChange={(event) => setAnswer(event.target.value)}
            />
          </label>
          {problem("answer")}
          <div className={styles.send}>
            <button className="btn btn-primary" disabled={busy}>Post answer</button>
            {name && <p className="muted">You will post as <strong>{name}</strong>, a made-up name.</p>}
          </div>
          <details className={styles.more}>
            <summary>Forum rules</summary>
            <Rules />
          </details>
        </form>
      )}
    </main>
  );
}
