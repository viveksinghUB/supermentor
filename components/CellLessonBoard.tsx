"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { notesForBeat } from "@/lib/notes";
import type { TopicPack } from "@/lib/types";

type BoardProps = {
  pack: TopicPack;
  lessonStep: number;
  focusHint: string | null;
  onStep: (step: number) => void;
  input: string;
  setInput: (value: string) => void;
  onAsk: (event: FormEvent) => void;
  busy: boolean;
  question?: string;
  answer?: string;
};

const VIEWS: Record<string, string> = {
  cork: "0 0 960 440",
  plant: "168 18 348 368",
  animal: "500 30 430 390",
  chloro: "248 64 236 200",
  nucleus: "198 62 220 190",
  parts: "168 18 348 368",
};

const STEP_FOCUS = ["cork", "plant", "chloro", "nucleus"] as const;

function focusForViz(viz: string | null, step: number) {
  if (viz === "compare") return "plant";
  if (viz === "chloroplast") return "chloro";
  if (viz === "parts") return "nucleus";
  if (viz === "overview") return "cork";
  return STEP_FOCUS[Math.min(step, STEP_FOCUS.length - 1)];
}

export function CellLessonBoard({
  pack,
  lessonStep,
  focusHint,
  onStep,
  input,
  setInput,
  onAsk,
  busy,
  question,
  answer,
}: BoardProps) {
  const beat = pack.beats[Math.min(lessonStep, pack.beats.length - 1)];
  const notes = notesForBeat(beat, pack.topic);
  const lines = useMemo(
    () => [...notes.bullets, notes.example].filter(Boolean),
    [notes.bullets, notes.example],
  );
  const [written, setWritten] = useState(0);
  const [clean, setClean] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [focus, setFocus] = useState<string>(STEP_FOCUS[0]);
  const reduceMotion = useRef(false);
  const scrolledOnce = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    setWritten(0);
    setClean(false);
    setDrawn(reduceMotion.current);
    setFocus(STEP_FOCUS[Math.min(lessonStep, STEP_FOCUS.length - 1)]);
    if (reduceMotion.current) {
      setWritten(lines.length);
      setClean(true);
      return;
    }
    let count = 0;
    const write = window.setInterval(() => {
      count += 1;
      setWritten(count);
      if (count >= lines.length) window.clearInterval(write);
    }, 700);
    const settle = window.setTimeout(() => setClean(true), 700 * Math.max(lines.length, 1) + 500);
    const draw = window.setTimeout(() => setDrawn(true), 400);
    return () => {
      window.clearInterval(write);
      window.clearTimeout(settle);
      window.clearTimeout(draw);
    };
  }, [lessonStep, lines.length]);

  useEffect(() => {
    if (!focusHint) return;
    setFocus(focusForViz(focusHint, lessonStep));
  }, [focusHint, lessonStep]);

  useEffect(() => {
    if (lessonStep !== 1 || reduceMotion.current) return;
    const pan = window.setTimeout(() => setFocus("animal"), 2200);
    return () => window.clearTimeout(pan);
  }, [lessonStep, drawn]);

  const targetView = VIEWS[focus] ?? VIEWS.cork;
  const [view, setView] = useState(targetView);

  useEffect(() => {
    if (reduceMotion.current) {
      setView(targetView);
      return;
    }
    const from = view.split(" ").map(Number);
    const to = targetView.split(" ").map(Number);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      const eased = 1 - (1 - t) * (1 - t);
      setView(from.map((value, index) => value + (to[index] - value) * eased).join(" "));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
    // Pan whenever the taught part changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetView]);

  useEffect(() => {
    if (!scrolledOnce.current) {
      scrolledOnce.current = true;
      return;
    }
    document.getElementById("cell-board-head")?.scrollIntoView({
      block: "start",
      behavior: reduceMotion.current ? "auto" : "smooth",
    });
  }, [focus, lessonStep]);

  return (
    <section className="cell-board" data-focus={focus} data-drawn={drawn ? "yes" : "no"} data-clean={clean ? "yes" : "no"}>
      <div className="cell-board-head" id="cell-board-head">
        <div>
          <p className="eyebrow">Class 9 Science · Chapter 2</p>
          <h1>Cell: The Building Block of Life</h1>
          <p>{beat.title}</p>
        </div>
        <div className="cell-board-steps">
          {pack.beats.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={`chip ${index === lessonStep ? "chip-on" : ""}`}
              onClick={() => onStep(index)}
            >
              {index + 1}. {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="cell-stage" id="cell-stage">
        <svg className="cell-figure" viewBox={view} role="img" aria-label="Plant cell and animal cell">
          <rect width="960" height="440" fill="#f7fbfe" />
          <CorkCells active={lessonStep === 0} drawn={drawn || lessonStep > 0} />
          <PlantCell drawn={drawn || lessonStep > 0} highlight={focus} light={lessonStep === 2} />
          <AnimalCell drawn={drawn || lessonStep > 0} highlight={focus === "animal"} />
        </svg>
        <p className="cell-focus-label">
          {focus === "cork" && "Looking at the cork boxes Hooke drew."}
          {focus === "plant" && "Looking at the plant cell."}
          {focus === "animal" && "Looking at the animal cell."}
          {focus === "chloro" && "Looking at the chloroplast."}
          {focus === "nucleus" && "Looking at the nucleus."}
          {focus === "parts" && "Looking at the parts of the cell."}
        </p>
      </div>

      <div className="cell-notes" aria-live="polite">
        <p className="eyebrow">Notes</p>
        <h2>{notes.title}</h2>
        <ul>
          {lines.slice(0, written).map((line) => (
            <li key={line} className={clean ? "is-clean" : "is-hand"}>
              {line}
            </li>
          ))}
        </ul>
      </div>

      <div className="cell-board-nav">
        <button type="button" className="chip" onClick={() => onStep(lessonStep - 1)} disabled={lessonStep === 0}>
          Previous part
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onStep(lessonStep + 1)}
          disabled={lessonStep >= pack.beats.length - 1}
        >
          Next part
        </button>
        <button type="button" className="chip" onClick={() => setFocus(STEP_FOCUS[Math.min(lessonStep, STEP_FOCUS.length - 1)])}>
          Look at this part
        </button>
      </div>

      <div className="cell-doubt">
        <p className="eyebrow">Ask about this part</p>
        {question && answer && (
          <div className="cell-answer">
            <p className="cell-question">{question}</p>
            <p>{answer}</p>
          </div>
        )}
        <form onSubmit={onAsk} className="cell-ask">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Ask a question"
            placeholder="Ask why a part is there, or what it does"
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            Ask
          </button>
        </form>
      </div>
    </section>
  );
}

function CorkCells({ active, drawn }: { active: boolean; drawn: boolean }) {
  return (
    <g className={drawn ? "is-drawn" : ""} opacity={active ? 1 : 0.35}>
      {[0, 1, 2].map((col) =>
        [0, 1, 2].map((row) => (
          <rect
            key={`${col}-${row}`}
            className="draw-line"
            x={36 + col * 42}
            y={70 + row * 42}
            width="34"
            height="34"
            rx="4"
            fill="#fff"
            stroke="#1f4f86"
            strokeWidth="2"
          />
        )),
      )}
      <text x="84" y="220" textAnchor="middle" fontSize="14" fill="#1b2430">
        Cork boxes
      </text>
    </g>
  );
}

function PlantCell({ drawn, highlight, light }: { drawn: boolean; highlight: string; light: boolean }) {
  const chloroOn = highlight === "chloro" || light;
  const nucleusOn = highlight === "nucleus" || highlight === "parts";
  return (
    <g className={drawn ? "is-drawn" : ""}>
      <rect className="draw-line" data-part="wall" x="196" y="48" width="292" height="292" rx="28" fill="#e7f4ea" stroke="#1f6f62" strokeWidth="8" />
      <rect className="draw-line" data-part="membrane" x="214" y="66" width="256" height="256" rx="20" fill="#f4fbf6" stroke="#1b2430" strokeWidth="2" />
      <ellipse
        className="draw-line"
        data-part="vacuole"
        cx="312"
        cy="248"
        rx="50"
        ry="28"
        fill="#e7f6f8"
        stroke="#1f4f86"
        strokeWidth="2"
      />
      <circle className={`draw-line ${nucleusOn ? "part-on" : ""}`} data-part="nucleus" cx="286" cy="142" r="28" fill="#d7e4f5" stroke="#1f4f86" strokeWidth="3" />
      <circle className="draw-line" cx="286" cy="142" r="9" fill="#1f4f86" stroke="#1f4f86" strokeWidth="2" />
      <ellipse className={`draw-line ${chloroOn ? "part-on chloro-live" : ""}`} data-part="chloroplast" cx="404" cy="132" rx="26" ry="14" fill="#3f9a4a" stroke="#2f7d3c" strokeWidth="2" />
      <ellipse className={`draw-line ${chloroOn ? "part-on chloro-live" : ""}`} data-part="chloroplast" cx="410" cy="178" rx="26" ry="14" fill="#2f7d3c" stroke="#1f6f32" strokeWidth="2" />
      {light && (
        <g className="light-rays">
          <path d="M500 72 L426 120" stroke="#c9841a" strokeWidth="3" />
          <path d="M512 110 L434 134" stroke="#c9841a" strokeWidth="3" />
          <path d="M518 156 L440 172" stroke="#c9841a" strokeWidth="3" />
        </g>
      )}
      <text x="342" y="34" textAnchor="middle" fontSize="16" fill="#1b2430">Plant cell</text>
      <text className="cell-label" data-label="wall" x="342" y="362" textAnchor="middle" fontSize="13" fill="#1b2430">Cell wall</text>
      <text className="cell-label" data-label="membrane" x="348" y="96" textAnchor="middle" fontSize="12" fill="#1b2430">Membrane</text>
      <text className="cell-label" data-label="nucleus" x="286" y="98" textAnchor="middle" fontSize="12" fill="#1b2430">Nucleus</text>
      <text className="cell-label" data-label="chloroplast" x="407" y="216" textAnchor="middle" fontSize="12" fill="#1b2430">Chloroplast</text>
      <text className="cell-label" data-label="vacuole" x="312" y="298" textAnchor="middle" fontSize="12" fill="#1b2430">Vacuole</text>
    </g>
  );
}

function AnimalCell({ drawn, highlight }: { drawn: boolean; highlight: boolean }) {
  return (
    <g className={`${drawn ? "is-drawn" : ""} ${highlight ? "part-on" : ""}`}>
      <ellipse className="draw-line" cx="720" cy="220" rx="150" ry="120" fill="#f8f1ea" stroke="#8a4b32" strokeWidth="4" />
      <circle className="draw-line" cx="700" cy="210" r="34" fill="#f0d2c4" stroke="#8a4b32" strokeWidth="3" />
      <circle className="draw-line" cx="700" cy="210" r="11" fill="#8a4b32" stroke="#8a4b32" strokeWidth="2" />
      <ellipse className="draw-line" cx="780" cy="250" rx="22" ry="12" fill="#c9841a" stroke="#8a5a12" strokeWidth="2" />
      <text x="720" y="70" textAnchor="middle" fontSize="16" fill="#1b2430">Animal cell</text>
      <text className="cell-label" x="700" y="268" textAnchor="middle" fontSize="12" fill="#1b2430">Nucleus</text>
      <text className="cell-label" x="792" y="286" textAnchor="middle" fontSize="12" fill="#1b2430">Mitochondrion</text>
      <text x="720" y="370" textAnchor="middle" fontSize="13" fill="#5d6b7c">No cell wall</text>
    </g>
  );
}

