"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Rich } from "@/components/chapter/Rich";
import { LineIcon } from "@/components/LineIcon";
import { tidyAnswer } from "@/lib/ai/tidy";
import { TutorAvatar } from "./TutorAvatar";
import { useTutor, type Tutor } from "./useTutor";

/** The tutor panel for a page that does not need to follow the conversation itself. */
export function ChapterTutor({ topicId }: { topicId: string }) {
  const tutor = useTutor(topicId, { record: false });
  return <TutorPanel tutor={tutor} />;
}

export function TutorPanel({ tutor, onClose }: { tutor: Tutor; onClose?: () => void }) {
  const { pack, messages, suggestions, busy, currentMcq } = tutor;
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length && scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages, currentMcq]);

  if (!pack) return null;

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!input.trim() || busy) return;
    tutor.send(input);
    setInput("");
  }

  const actions = [
    { name: "Explain", note: tutor.onPage ? "The open page" : "This step in full", icon: "bulb", tone: "amber", run: tutor.explain },
    { name: "Ask Doubt", note: "In your own words", icon: "doubt", tone: "blue", run: () => inputRef.current?.focus() },
    { name: "Summarize", note: "The key ideas", icon: "lines", tone: "violet", run: tutor.summarize },
    { name: "Quiz me", note: "Test what you know", icon: "check", tone: "green", run: tutor.quiz },
  ] as const;

  const empty = messages.length === 0;
  const practiseHref =
    pack.classLevel <= 10
      ? `/practise/${pack.classLevel}/${encodeURIComponent(pack.subject)}/${pack.chapter}`
      : `/bank?topic=${pack.id}`;

  return (
    <section className="tutor-panel" aria-label="Ask your tutor">
      <header className="tutor-head">
        <span className="tutor-photo">
          <TutorAvatar />
        </span>
        <span>
          <strong>SuperMentor</strong>
          <span>Your {pack.subject} tutor</span>
        </span>
        {onClose && (
          <button type="button" className="round-btn" onClick={onClose} aria-label="Hide the tutor panel">
            <LineIcon name="down" />
          </button>
        )}
      </header>

      <div className="tutor-body" ref={scroller} aria-live="polite" aria-busy={busy}>
        {empty ? (
          <div className="tutor-welcome">
            <h2>{tutor.onPage ? "How can I help with this page?" : "How can I help with this chapter?"}</h2>
            <p>Pick one, or ask your own question below.</p>
          </div>
        ) : (
          messages.map((message, index) => {
            const live = index === messages.length - 1 && currentMcq;
            const text = live ? message.text.replace(/\n\nA\. [\s\S]*$/, "") : message.text;
            return (
              <p key={message.id} className={`bubble is-${message.role}`}>
                {message.ai ? <Rich>{tidyAnswer(text)}</Rich> : text}
              </p>
            );
          })
        )}
        {currentMcq && !busy && (
          <div className="option-list">
            {currentMcq.options.map((option, index) => {
              const letter = String.fromCharCode(65 + index);
              return (
                <button key={option} type="button" className="option" onClick={() => tutor.send(letter)}>
                  <b>{letter}</b>
                  {option}
                </button>
              );
            })}
          </div>
        )}
        {busy && !messages.at(-1)?.ai && <p className="bubble is-mentor is-typing" aria-label="Your tutor is answering"><i /><i /><i /></p>}
        {!empty && !currentMcq && !busy && (
          <div className="tutor-chips">
            {suggestions
              .filter((item) => item !== "Next" && item !== "Ask a follow-up")
              .map((item) => {
                if (/practise/i.test(item)) return <Link key={item} className="chip" href={practiseHref}>{item}</Link>;
                if (/weak spots/i.test(item)) return <Link key={item} className="chip" href="/progress">{item}</Link>;
                if (/chapters/i.test(item)) return <Link key={item} className="chip" href="/chapters">{item}</Link>;
                return (
                  <button key={item} type="button" className="chip" onClick={() => tutor.send(item)}>
                    {item}
                  </button>
                );
              })}
          </div>
        )}
      </div>

      {!currentMcq && (
        <div className={`tutor-actions ${empty ? "" : "is-small"}`}>
          {actions.map((action) => (
            <button key={action.name} type="button" onClick={action.run} disabled={busy}>
              <span className={`tone tone-${action.tone}`}>
                <LineIcon name={action.icon} />
              </span>
              <span>
                <strong>{action.name}</strong>
                <span>{action.note}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      <form className="tutor-ask" onSubmit={submit}>
        <textarea
          ref={inputRef}
          rows={2}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          aria-label="Ask anything about this chapter"
          placeholder="Ask anything about this chapter"
        />
        <button type="submit" className="round-btn is-send" disabled={busy || !input.trim()} aria-label="Send">
          <LineIcon name="up" />
        </button>
      </form>
      <p className="tutor-note">Your tutor is an AI and can make mistakes. Leave out names and phone numbers.</p>
    </section>
  );
}
