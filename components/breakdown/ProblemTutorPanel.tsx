"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Rich } from "@/components/chapter/Rich";
import { LineIcon } from "@/components/LineIcon";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { tidyAnswer } from "@/lib/ai/tidy";
import type { Place } from "@/lib/breakdown/ask";
import styles from "./breakdown.module.css";
import type { ProblemTutor } from "./useProblemTutor";

type Props = { tutor: ProblemTutor; subject: string; place: Place; onClose: () => void };

/** The tutor beside a problem. It always knows which part or practice problem is open. */
export function ProblemTutorPanel({ tutor, subject, place, onClose }: Props) {
  const { messages, busy, send } = tutor;
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const empty = messages.length === 0;
  const where = place.practice === null ? `part ${place.part + 1}` : `practice ${place.practice + 1}`;

  useEffect(() => {
    if (messages.length && scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages]);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!input.trim() || busy) return;
    void send("question", place, input.trim());
    setInput("");
  }

  const actions = [
    { ask: "problem", name: "Break the problem", note: "What it asks, and a plan", icon: "grid", tone: "blue" },
    { ask: "smaller", name: `Break ${where}`, note: "Into the smallest moves", icon: "lines", tone: "violet" },
    { ask: "solution", name: "Explain solution", note: "Start to end, simply", icon: "bulb", tone: "amber" },
    { ask: "hint", name: `Hint for ${where}`, note: "Without the answer", icon: "check", tone: "green" },
  ] as const;

  return (
    <section className="tutor-panel" aria-label="Ask about this problem">
      <header className="tutor-head">
        <span className="tutor-photo"><TutorAvatar /></span>
        <span>
          <strong>SuperMentor</strong>
          <span>Your {subject} tutor</span>
        </span>
        <button type="button" className={`round-btn ${styles.sheetOnly}`} onClick={onClose} aria-label="Hide the tutor panel">
          <LineIcon name="down" />
        </button>
      </header>

      <div className="tutor-body" ref={scroller} aria-live="polite" aria-busy={busy}>
        {empty ? (
          <div className="tutor-welcome">
            <h2>Stuck anywhere?</h2>
            <p>I can break the problem or any part of the solution into smaller moves.</p>
          </div>
        ) : (
          messages.map((message) => (
            <p key={message.id} className={`bubble is-${message.role}`}>
              {message.ai ? <Rich>{tidyAnswer(message.text)}</Rich> : message.text}
            </p>
          ))
        )}
        {busy && messages.at(-1)?.role === "student" && (
          <p className="bubble is-mentor is-typing" aria-label="Your tutor is answering"><i /><i /><i /></p>
        )}
      </div>

      <div className={`tutor-actions ${empty ? "" : "is-small"}`}>
        {actions.map((action) => (
          <button key={action.ask} type="button" disabled={busy} onClick={() => void send(action.ask, place, action.name)}>
            <span className={`tone tone-${action.tone}`}><LineIcon name={action.icon} /></span>
            <span>
              <strong>{action.name}</strong>
              <span>{action.note}</span>
            </span>
          </button>
        ))}
      </div>

      <form className="tutor-ask" onSubmit={submit}>
        <textarea
          rows={2}
          maxLength={2000}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          aria-label="Ask anything about this problem"
          placeholder="Ask anything about this problem"
        />
        <button type="submit" className="round-btn is-send" disabled={busy || !input.trim()} aria-label="Send">
          <LineIcon name="up" />
        </button>
      </form>
      <p className="tutor-note">Your tutor is an AI and can make mistakes. Leave out names and phone numbers.</p>
    </section>
  );
}
