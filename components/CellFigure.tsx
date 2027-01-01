"use client";

import { useEffect, useState } from "react";

const VIEWS: Record<string, string> = {
  cork: "0 0 960 440",
  plant: "168 18 348 368",
  animal: "500 30 430 390",
  chloro: "248 64 236 200",
  nucleus: "198 62 220 190",
};

const STEP_FOCUS = ["cork", "plant", "chloro", "nucleus"] as const;

function focusForViz(viz: string | null, step: number) {
  if (viz === "compare") return "plant";
  if (viz === "chloroplast") return "chloro";
  if (viz === "parts") return "nucleus";
  if (viz === "overview") return "cork";
  return STEP_FOCUS[Math.min(step, STEP_FOCUS.length - 1)];
}

/** Class 9 cell picture. The view pans to the part being taught; the board draws the lines. */
export function CellFigure({ lessonStep, focusHint }: { lessonStep: number; focusHint: string }) {
  const [focus, setFocus] = useState<string>(() => focusForViz(focusHint, lessonStep));
  const targetView = VIEWS[focus] ?? VIEWS.cork;
  const [view, setView] = useState(targetView);

  useEffect(() => {
    if (focus !== "plant" || lessonStep !== 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pan = window.setTimeout(() => setFocus("animal"), 3600);
    return () => window.clearTimeout(pan);
  }, [focus, lessonStep]);

  useEffect(() => {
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

  return (
    <div className="cell-stage">
      <svg className="viz-svg" viewBox={view} role="img" aria-label="Plant cell and animal cell">
        <rect width="960" height="440" fill="none" />
        <CorkCells active={lessonStep === 0} />
        <PlantCell highlight={focus} light={lessonStep === 2} />
        <AnimalCell highlight={focus === "animal"} />
      </svg>
      <p className="viz-note">
        {focus === "cork" && "Looking at the cork boxes Hooke drew."}
        {focus === "plant" && "Looking at the plant cell."}
        {focus === "animal" && "Looking at the animal cell."}
        {focus === "chloro" && "Looking at the chloroplast."}
        {focus === "nucleus" && "Looking at the nucleus."}
      </p>
      <div className="viz-controls">
        {[["cork", "Cork"], ["plant", "Plant cell"], ["animal", "Animal cell"], ["chloro", "Chloroplast"], ["nucleus", "Nucleus"]].map(([id, label]) => (
          <button key={id} type="button" className={`chip ${focus === id ? "chip-on" : ""}`} onClick={() => setFocus(id)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function CorkCells({ active }: { active: boolean }) {
  return (
    <g opacity={active ? 1 : 0.35}>
      {[0, 1, 2].map((col) =>
        [0, 1, 2].map((row) => (
          <rect
            key={`${col}-${row}`}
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

function PlantCell({ highlight, light }: { highlight: string; light: boolean }) {
  const chloroOn = highlight === "chloro" || light;
  const nucleusOn = highlight === "nucleus" || highlight === "parts";
  return (
    <g>
      <rect data-part="wall" x="196" y="48" width="292" height="292" rx="28" fill="#e7f4ea" stroke="#1f6f62" strokeWidth="8" />
      <rect data-part="membrane" x="214" y="66" width="256" height="256" rx="20" fill="#f4fbf6" stroke="#1b2430" strokeWidth="2" />
      <ellipse
        data-part="vacuole"
        cx="312"
        cy="248"
        rx="50"
        ry="28"
        fill="#e7f6f8"
        stroke="#1f4f86"
        strokeWidth="2"
      />
      <circle className={`${nucleusOn ? "part-on" : ""}`} data-part="nucleus" cx="286" cy="142" r="28" fill="#d7e4f5" stroke="#1f4f86" strokeWidth="3" />
      <circle cx="286" cy="142" r="9" fill="#1f4f86" stroke="#1f4f86" strokeWidth="2" />
      <ellipse className={`${chloroOn ? "part-on chloro-live" : ""}`} data-part="chloroplast" cx="404" cy="132" rx="26" ry="14" fill="#3f9a4a" stroke="#2f7d3c" strokeWidth="2" />
      <ellipse className={`${chloroOn ? "part-on chloro-live" : ""}`} data-part="chloroplast" cx="410" cy="178" rx="26" ry="14" fill="#2f7d3c" stroke="#1f6f32" strokeWidth="2" />
      {light && (
        <g className="light-rays">
          <path d="M500 72 L426 120" stroke="#c9841a" strokeWidth="3" />
          <path d="M512 110 L434 134" stroke="#c9841a" strokeWidth="3" />
          <path d="M518 156 L440 172" stroke="#c9841a" strokeWidth="3" />
        </g>
      )}
      <text x="342" y="34" textAnchor="middle" fontSize="16" fill="#1b2430">Plant cell</text>
      <text data-label="wall" x="342" y="362" textAnchor="middle" fontSize="13" fill="#1b2430">Cell wall</text>
      <text data-label="membrane" x="348" y="96" textAnchor="middle" fontSize="12" fill="#1b2430">Membrane</text>
      <text data-label="nucleus" x="286" y="98" textAnchor="middle" fontSize="12" fill="#1b2430">Nucleus</text>
      <text data-label="chloroplast" x="407" y="216" textAnchor="middle" fontSize="12" fill="#1b2430">Chloroplast</text>
      <text data-label="vacuole" x="312" y="298" textAnchor="middle" fontSize="12" fill="#1b2430">Vacuole</text>
    </g>
  );
}

function AnimalCell({ highlight }: { highlight: boolean }) {
  return (
    <g className={highlight ? "part-on" : ""}>
      <ellipse cx="720" cy="220" rx="150" ry="120" fill="#f8f1ea" stroke="#8a4b32" strokeWidth="4" />
      <circle cx="700" cy="210" r="34" fill="#f0d2c4" stroke="#8a4b32" strokeWidth="3" />
      <circle cx="700" cy="210" r="11" fill="#8a4b32" stroke="#8a4b32" strokeWidth="2" />
      <ellipse cx="780" cy="250" rx="22" ry="12" fill="#c9841a" stroke="#8a5a12" strokeWidth="2" />
      <text x="720" y="70" textAnchor="middle" fontSize="16" fill="#1b2430">Animal cell</text>
      <text x="700" y="268" textAnchor="middle" fontSize="12" fill="#1b2430">Nucleus</text>
      <text x="792" y="286" textAnchor="middle" fontSize="12" fill="#1b2430">Mitochondrion</text>
      <text x="720" y="370" textAnchor="middle" fontSize="13" fill="#5d6b7c">No cell wall</text>
    </g>
  );
}

