"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Rich } from "@/components/chapter/Rich";
import { LineIcon } from "@/components/LineIcon";
import { ToolDialog } from "@/components/tools/ToolDialog";
import { ToolIcon } from "@/components/tools/ToolIcon";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { tidyAnswer } from "@/lib/ai/tidy";
import { splitAnswer, type Pointer } from "@/lib/mentor/chat";
import { chapterStatus, readWork, setClassLevel, type WorkStore } from "@/lib/progress";
import { homeTools, toolById, toolHref, type Tool, type ToolId } from "@/lib/tools";
import styles from "./mentor.module.css";
import { useMentor } from "./useMentor";

const NEXT_STEPS: { id: ToolId; label: string }[] = [
  { id: "explainer", label: "See it on the board" },
  { id: "flashcards", label: "Flashcards" },
  { id: "quiz", label: "Quiz me" },
];

/** The home page: one chat box, with the study tools as its options. */
export function MentorHome() {
  const [classLevel, setClass] = useState(10);
  const [last, setLast] = useState<WorkStore["last"]>();
  const [percent, setPercent] = useState(0);
  const [tool, setTool] = useState<Tool | null>(null);
  const [input, setInput] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const pinned = useRef(true);
  const chat = useMentor(classLevel);
  const { messages, busy } = chat;
  const empty = messages.length === 0;

  useEffect(() => {
    const work = readWork();
    setClass(work.classLevel);
    if (work.last) {
      setLast(work.last);
      setPercent(chapterStatus(work.last.classLevel, work.last.subject, work.last.chapter).percent);
    }
    // On a phone this would open the keyboard over the page.
    if (window.matchMedia("(hover: hover) and (min-width: 861px)").matches) box.current?.focus();
  }, []);

  // Follow the answer as it is written, unless the student has scrolled up to read.
  useEffect(() => {
    if (pinned.current && scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  }, [input]);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!input.trim() || busy) return;
    pinned.current = true;
    chat.send(input);
    setInput("");
  }

  return (
    <main className={`${styles.home} ${empty ? styles.isEmpty : ""}`}>
      {empty ? (
        <div className={styles.hello}>
          <span className={styles.face}><TutorAvatar /></span>
          <h1>Ask SuperMentor anything</h1>
          <p>A doubt, a tricky sum, or an idea you want to talk through.</p>
        </div>
      ) : (
        <>
          <header className={styles.top}>
            <h1>SuperMentor</h1>
            <button
              type="button"
              className="chip"
              onClick={() => {
                chat.clear();
                box.current?.focus();
              }}
            >
              <LineIcon name="plus" size={16} /> New chat
            </button>
          </header>
          <div
            className={styles.scroll}
            ref={scroller}
            onScroll={(event) => {
              const { scrollHeight, scrollTop, clientHeight } = event.currentTarget;
              pinned.current = scrollHeight - scrollTop - clientHeight < 60;
            }}
          >
            <div className={styles.talk} role="log" aria-label="Chat with SuperMentor" aria-busy={busy}>
              {messages.map((message, index) => {
                if (message.role === "student") return <p key={message.id} className={styles.mine}>{message.text}</p>;
                if (message.role === "system") return <p key={message.id} className={styles.note}>{message.text}</p>;
                const { text, pointer } = splitAnswer(message.text);
                const writing = busy && index === messages.length - 1;
                return (
                  <div key={message.id} className={styles.answer}>
                    <span className={styles.smallFace}><TutorAvatar /></span>
                    <div>
                      <div className={styles.words}><Rich>{tidyAnswer(text)}</Rich></div>
                      {!writing && !pointer.help && <NextSteps pointer={pointer} />}
                    </div>
                  </div>
                );
              })}
              {busy && messages.at(-1)?.role === "student" && (
                <div className={styles.answer}>
                  <span className={styles.smallFace}><TutorAvatar /></span>
                  <p className={`is-typing ${styles.typing}`} aria-label="SuperMentor is thinking"><i /><i /><i /></p>
                </div>
              )}
              {chat.failed && !busy && (
                <button type="button" className={`chip ${styles.retry}`} onClick={chat.retry}>
                  <LineIcon name="replay" size={16} /> Try again
                </button>
              )}
              {chat.unsafe && <HelpCard />}
            </div>
          </div>
        </>
      )}

      <div className={styles.foot}>
        <form className={styles.box} onSubmit={submit}>
          <textarea
            ref={box}
            rows={1}
            maxLength={2000}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                submit();
              }
            }}
            aria-label="Message SuperMentor"
            placeholder="Ask or discuss anything"
          />
          <div className={styles.boxRow}>
            <label>
              <span className="sr-only">Your class</span>
              <select
                value={classLevel}
                onChange={(event) => {
                  const level = Number(event.target.value);
                  setClass(level);
                  setClassLevel(level);
                }}
              >
                {[9, 10, 11, 12].map((level) => (
                  <option key={level} value={level}>Class {level}</option>
                ))}
              </select>
            </label>
            {busy ? (
              <button type="button" className="round-btn is-send" onClick={chat.stop} aria-label="Stop the answer">
                <span className={styles.stop} />
              </button>
            ) : (
              <button type="submit" className="round-btn is-send" disabled={!input.trim()} aria-label="Send">
                <LineIcon name="up" />
              </button>
            )}
          </div>
        </form>

        <nav className={styles.tools} aria-label="Study tools">
          {homeTools(classLevel).map((item) =>
            item.page ? (
              <Link key={item.id} className="chip" href={item.page}>
                <ToolIcon id={item.id} size={22} /> {item.name}
              </Link>
            ) : (
              <button key={item.id} type="button" className="chip" onClick={() => setTool(item)}>
                <ToolIcon id={item.id} size={22} /> {item.name}
              </button>
            ),
          )}
          <Link className="chip" href="/tools">
            <ToolIcon id="all" size={22} /> All tools
          </Link>
        </nav>

        {empty && last && (
          <Link
            className={styles.resume}
            href={`/chapter/${last.classLevel}/${encodeURIComponent(last.subject)}/${last.chapter}`}
          >
            <span>
              Continue <strong>{last.chapterName}</strong>
              {percent > 0 && `, ${percent}% done`}
            </span>
            <LineIcon name="right" size={16} />
          </Link>
        )}
        <p className={styles.small}>SuperMentor is an AI and can make mistakes. Leave out names and phone numbers.</p>
      </div>

      {tool && (
        <ToolDialog
          tool={tool}
          classLevel={classLevel}
          subject={last?.classLevel === classLevel ? last.subject : undefined}
          onClose={() => setTool(null)}
        />
      )}
    </main>
  );
}

/** The lesson and tools that fit an answer, already open at the right chapter. */
function NextSteps({ pointer: { chapter, breakdown } }: { pointer: Pointer }) {
  if (!chapter && !breakdown) return null;
  return (
    <div className={styles.next}>
      {chapter && (
        <>
          <p>
            From{" "}
            <Link href={`/chapter/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`}>
              {chapter.name}
            </Link>
            , Class {chapter.classLevel}
          </p>
          {NEXT_STEPS.map(({ id, label }) => (
            <Link key={id} className="chip" href={toolHref(id, chapter, chapter.topicId)}>
              <ToolIcon id={id} size={20} /> {label}
            </Link>
          ))}
        </>
      )}
      {breakdown && (
        <Link className="chip" href="/breakdown">
          <ToolIcon id="breakdown" size={20} /> {toolById("breakdown")?.name}
        </Link>
      )}
    </div>
  );
}

function HelpCard() {
  return (
    <aside className={styles.help} aria-label="People you can talk to now">
      <strong>You don’t have to handle this alone.</strong>
      <p>Please talk to an adult you trust today. These calls are free, at any hour:</p>
      <ul>
        <li><a href="tel:1098">1098</a> Childline, for anyone under 18</li>
        <li><a href="tel:14416">14416</a> Tele-MANAS, to talk to a counsellor</li>
        <li><a href="tel:112">112</a> if you are in danger right now</li>
      </ul>
    </aside>
  );
}
