"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { CellFigure } from "@/components/CellFigure";
import { LineIcon } from "@/components/LineIcon";
import { SketchPad } from "@/components/SketchPad";
import { ToolPills } from "@/components/tools/ToolPills";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { TutorPanel } from "@/components/tutor/TutorPanel";
import type { Tutor } from "@/components/tutor/useTutor";
import { VizPane } from "@/components/VizPane";
import { chaptersFor } from "@/lib/curriculum";
import { notesForBeat } from "@/lib/notes";
import type { LessonBeat, TopicPack } from "@/lib/types";
import { BoardFigure } from "./BoardFigure";

/** The live board: a picture that draws itself, handwritten notes, and the tutor beside it. */
export function LessonBoard({ tutor, pack, beat }: { tutor: Tutor; pack: TopicPack; beat: LessonBeat }) {
  const { state, goToStep } = tutor;
  const [panelOpen, setPanelOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [round, setRound] = useState(0);
  const [sound, setSound] = useState(false);
  const [input, setInput] = useState("");

  const notes = notesForBeat(beat, pack.topic);
  const noteLines = [...notes.bullets, notes.example ? `e.g. ${notes.example}` : ""].filter(Boolean);
  const total = pack.beats.length;
  const step = state.lessonStep;
  const percent = Math.round(((step + (drawn ? 1 : 0)) / total) * 100);
  const drawKey = `${pack.id}|${step}|${state.viz}|${round}`;
  const confirming = state.phase === "confirm-path";
  const inCheck = state.phase === "mcq";
  // The notes would give the answers away during a check.
  const title = inCheck ? "Question time" : notes.title;
  const lines = inCheck ? ["Answer in the tutor panel.", "I will go over any idea you miss."] : noteLines;
  const spoken = [title, ...lines].join(". ");
  const inQuestions = state.phase === "mcq" || state.phase === "repair";
  const chapterHref = `/chapter/${pack.classLevel}/${encodeURIComponent(pack.subject)}/${pack.chapter}`;
  const nextChapter = chaptersFor(pack.classLevel, pack.subject).find((item) => item.number === pack.chapter + 1);

  useEffect(() => {
    setPanelOpen(window.matchMedia("(min-width: 1180px)").matches);
  }, []);

  useEffect(() => {
    if (inQuestions) setPanelOpen(true);
  }, [inQuestions]);

  useEffect(() => {
    setDrawn(false);
    setPaused(false);
  }, [drawKey]);

  useEffect(() => {
    if (!sound || confirming || !("speechSynthesis" in window)) return;
    const speech = new SpeechSynthesisUtterance(spoken);
    speech.lang = "en-IN";
    speech.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
    return () => window.speechSynthesis.cancel();
  }, [sound, spoken, round, confirming]);

  useEffect(() => {
    if (!sound || !("speechSynthesis" in window)) return;
    if (paused) window.speechSynthesis.pause();
    else window.speechSynthesis.resume();
  }, [paused, sound]);

  function ask(event: FormEvent) {
    event.preventDefault();
    if (!input.trim() || tutor.busy) return;
    setPanelOpen(true);
    tutor.send(input);
    setInput("");
  }

  const status = confirming ? "Getting ready" : inCheck ? "Short check" : paused ? "Paused" : drawn ? "Your turn" : "Drawing";
  const caption = confirming
    ? "Choose how you want to start."
    : inCheck
      ? "Take your time. There is no clock."
      : drawn
      ? "Ask a doubt, or go to the next step."
      : `${beat.title}…`;

  return (
    <main className={`lesson ${panelOpen ? "has-panel" : ""}`}>
      <div className="lesson-main">
        <header className="lesson-bar">
          <Link className="round-btn" href={chapterHref} aria-label="Back to the chapter">
            <LineIcon name="back" />
          </Link>
          <div className="lesson-title">
            <h1>{pack.chapterName}</h1>
            <p>
              Class {pack.classLevel} {pack.subject} · Chapter {pack.chapter}
            </p>
          </div>
          <div
            className="lesson-progress"
            role="progressbar"
            aria-label="Lesson progress"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
          <b className="lesson-percent">{percent}%</b>
          {!panelOpen && (
            <button type="button" className="round-btn" onClick={() => setPanelOpen(true)} aria-label="Show the tutor panel">
              <LineIcon name="panel" />
            </button>
          )}
        </header>

        <ToolPills pack={pack} active="explainer" />

        <div className="board" data-paused={paused ? "yes" : "no"}>
          {confirming ? (
            <div className="board-choice">
              <h2>Have you studied this before?</h2>
              <p>You have opened {pack.topic} here before. Start again, or take a short check first.</p>
              <button type="button" className="btn btn-primary" onClick={() => goToStep(0)}>
                Teach me from the start
              </button>
              <button type="button" className="btn btn-outline" onClick={tutor.quiz}>
                Check what I remember
              </button>
              <Link className="btn btn-outline" href={chapterHref}>
                Back to the chapter
              </Link>
            </div>
          ) : (
            <>
              <nav className="board-steps" aria-label="Lesson steps">
                {pack.beats.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    className={index === step ? "is-on" : index < step ? "is-past" : ""}
                    aria-current={index === step ? "step" : undefined}
                    onClick={() => goToStep(index)}
                  >
                    <b>{index + 1}</b>
                    <span>{item.title}</span>
                  </button>
                ))}
              </nav>
              <div className="board-sheet">
                <BoardFigure drawKey={drawKey} paused={paused} onDone={() => setDrawn(true)}>
                  {pack.id === "c9-02" ? (
                    <CellFigure key={drawKey} lessonStep={step} focusHint={state.viz} />
                  ) : (
                    <VizPane key={drawKey} kind={pack.vizKind} stage={state.viz} title={pack.topic} topicId={pack.id} />
                  )}
                </BoardFigure>
                <section className="board-notes" key={`notes-${step}-${round}-${inCheck}`} aria-label="Notes">
                  <h2>{title}</h2>
                  <ul>
                    {lines.map((line, index) => (
                      <li key={line} style={{ animationDelay: `${0.5 + index * 1.5}s` }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
              {pack.classLevel === 9 && (
                <details className="board-sketch">
                  <summary>Draw it yourself, one line at a time</summary>
                  <SketchPad topicId={pack.id} lessonStep={step} />
                </details>
              )}
              {step === total - 1 && (
                <div className="board-next">
                  <p>
                    <strong>Exam tip.</strong> {pack.examTip}
                  </p>
                  {pack.classLevel === 9 && (
                    <Link className="btn btn-outline" href={`/marking/9/Science/${pack.chapter}`}>
                      How this answer earns marks
                    </Link>
                  )}
                  {nextChapter && pack.classLevel <= 10 && (
                    <Link
                      className="btn btn-outline"
                      href={`/chapter/${nextChapter.classLevel}/${encodeURIComponent(nextChapter.subject)}/${nextChapter.number}`}
                    >
                      Next chapter
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        <div className="dock">
          <TutorAvatar bust />
          <div className="dock-main">
            <div className="dock-status">
              <span className="status-pill">{status}</span>
              <button
                type="button"
                className="icon-btn"
                aria-pressed={sound}
                aria-label={sound ? "Stop reading the notes aloud" : "Read the notes aloud"}
                onClick={() => setSound((value) => !value)}
              >
                <LineIcon name={sound ? "sound" : "mute"} />
              </button>
              <p>{caption}</p>
            </div>
            {!panelOpen && (
              <form onSubmit={ask} className="dock-ask">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  aria-label="Type your doubt"
                  placeholder="Type your doubt"
                />
                <button type="submit" className="round-btn is-send" disabled={tutor.busy || !input.trim()} aria-label="Send">
                  <LineIcon name="up" />
                </button>
              </form>
            )}
          </div>
          {!confirming && !inCheck && (
            <div className="dock-controls">
              <button type="button" className="round-btn" onClick={() => goToStep(step - 1)} disabled={step === 0} aria-label="Previous step">
                <LineIcon name="back" />
              </button>
              <button
                type="button"
                className="round-btn"
                onClick={() => (drawn ? setRound((value) => value + 1) : setPaused((value) => !value))}
                aria-label={drawn ? "Draw it again" : paused ? "Play" : "Pause"}
              >
                <LineIcon name={drawn ? "replay" : paused ? "play" : "pause"} />
              </button>
              {step < total - 1 ? (
                <button type="button" className="btn btn-primary" onClick={() => goToStep(step + 1)}>
                  Next
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={tutor.quiz} disabled={tutor.busy}>
                  Quiz me
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {panelOpen && (
        <aside className="lesson-side">
          <TutorPanel tutor={tutor} onClose={() => setPanelOpen(false)} />
        </aside>
      )}
    </main>
  );
}
