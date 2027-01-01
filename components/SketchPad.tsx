"use client";

import { useEffect, useState, type ReactNode } from "react";
import { sketchFor } from "@/lib/sketches";

export function SketchPad({ topicId, lessonStep }: { topicId: string; lessonStep: number }) {
  const script = sketchFor(topicId);
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [topicId, lessonStep]);

  if (!script) return null;

  const current = script.steps[Math.min(step, script.steps.length - 1)];
  const shown = new Set(script.steps.slice(0, step + 1).flatMap((item) => item.marks));

  return (
    <section className="card sketch-pad" id="lesson-sketch">
      <div className="viz-head">
        <p className="eyebrow">Sketch</p>
        <h2>{script.title}</h2>
      </div>
      <div className="sketch-board" key={`${topicId}-${lessonStep}-${step}`}>
        <SketchFigure topicId={topicId} shown={shown} />
      </div>
      <p className="sketch-caption">{current.caption}</p>
      <div className="viz-controls">
        <button type="button" className="chip" onClick={() => setStep(0)}>
          Start the sketch again
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setStep((value) => Math.min(script.steps.length - 1, value + 1))}
          disabled={step >= script.steps.length - 1}
        >
          Draw the next step
        </button>
      </div>
      <p className="viz-note">
        Step {step + 1} of {script.steps.length}
      </p>
    </section>
  );
}

function SketchFigure({ topicId, shown }: { topicId: string; shown: Set<string> }) {
  return (
    <svg viewBox="0 0 520 250" role="img" aria-label="Step-by-step sketch" className="viz-svg">
      <rect width="520" height="250" rx="16" fill="#f7f1e4" />
      {topicId === "c9-01" && <MethodSketch shown={shown} />}
      {topicId === "c9-02" && <CellSketch shown={shown} />}
      {topicId === "c9-03" && <TissueSketch shown={shown} />}
      {topicId === "c9-04" && <MotionSketch shown={shown} />}
      {topicId === "c9-05" && <MixtureSketch shown={shown} />}
      {topicId === "c9-06" && <ForceSketch shown={shown} />}
      {topicId === "c9-07" && <WorkSketch shown={shown} />}
      {topicId === "c9-08" && <AtomSketch shown={shown} />}
      {topicId === "c9-09" && <FormulaSketch shown={shown} />}
      {topicId === "c9-10" && <SoundSketch shown={shown} />}
      {topicId === "c9-11" && <ReproSketch shown={shown} />}
      {topicId === "c9-12" && <ClassifySketch shown={shown} />}
      {topicId === "c9-13" && <CycleSketch shown={shown} />}
    </svg>
  );
}

function Ink({ show, children }: { show: boolean; children: ReactNode }) {
  if (!show) return null;
  return <g className="sketch-ink">{children}</g>;
}

function MethodSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("observe")}>
        <circle cx="80" cy="120" r="28" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="80" y="125" textAnchor="middle" fontSize="12">Observe</text>
      </Ink>
      <Ink show={shown.has("question")}>
        <path d="M112 120 H150" stroke="#1c2430" strokeWidth="2" />
        <rect x="150" y="92" width="90" height="56" rx="8" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="195" y="125" textAnchor="middle" fontSize="12">Question</text>
      </Ink>
      <Ink show={shown.has("change")}>
        <path d="M244 120 H282" stroke="#1c2430" strokeWidth="2" />
        <rect x="282" y="92" width="90" height="56" rx="8" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="327" y="125" textAnchor="middle" fontSize="12">One change</text>
      </Ink>
      <Ink show={shown.has("conclude")}>
        <path d="M376 120 H414" stroke="#1c2430" strokeWidth="2" />
        <rect x="414" y="92" width="86" height="56" rx="8" fill="#fff" stroke="#0f766e" strokeWidth="2" />
        <text x="457" y="125" textAnchor="middle" fontSize="12">Conclude</text>
      </Ink>
    </>
  );
}

function CellSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("wall")}>
        <rect x="120" y="36" width="280" height="180" rx="18" fill="#e7f3f1" stroke="#0f766e" strokeWidth="6" />
        <text x="260" y="28" textAnchor="middle" fontSize="12">Cell wall</text>
      </Ink>
      <Ink show={shown.has("membrane")}>
        <rect x="138" y="52" width="244" height="148" rx="14" fill="#fffdf8" stroke="#1c2430" strokeWidth="2" />
        <text x="168" y="72" fontSize="12">Membrane</text>
      </Ink>
      <Ink show={shown.has("nucleus")}>
        <circle cx="230" cy="128" r="28" fill="#d7e4f5" stroke="#1c2430" strokeWidth="2" />
        <text x="230" y="132" textAnchor="middle" fontSize="12">Nucleus</text>
      </Ink>
      <Ink show={shown.has("plastid")}>
        <ellipse cx="320" cy="100" rx="22" ry="12" fill="#7dba6a" />
        <ellipse cx="338" cy="132" rx="22" ry="12" fill="#7dba6a" />
        <text x="360" y="168" fontSize="12">Chloroplast</text>
      </Ink>
      <Ink show={shown.has("vacuole")}>
        <ellipse cx="250" cy="168" rx="48" ry="20" fill="#e7f6f8" stroke="#0f766e" />
        <text x="250" y="172" textAnchor="middle" fontSize="12">Vacuole</text>
      </Ink>
    </>
  );
}

function TissueSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("one")}>
        <circle cx="70" cy="120" r="22" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="70" y="160" textAnchor="middle" fontSize="12">One cell</text>
      </Ink>
      <Ink show={shown.has("group")}>
        {[0, 1, 2].map((index) => (
          <circle key={index} cx={150 + index * 28} cy="120" r="16" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        ))}
        <text x="178" y="160" textAnchor="middle" fontSize="12">A tissue</text>
      </Ink>
      <Ink show={shown.has("xylem")}>
        <rect x="280" y="50" width="28" height="140" rx="8" fill="#d7e4f5" stroke="#1c2430" />
        <rect x="316" y="50" width="28" height="140" rx="8" fill="#d7e4f5" stroke="#1c2430" />
        <text x="312" y="210" textAnchor="middle" fontSize="12">Xylem</text>
      </Ink>
      <Ink show={shown.has("phloem")}>
        <rect x="380" y="50" width="28" height="140" rx="8" fill="#e7f3f1" stroke="#0f766e" />
        <rect x="416" y="50" width="28" height="140" rx="8" fill="#e7f3f1" stroke="#0f766e" />
        <text x="412" y="210" textAnchor="middle" fontSize="12">Phloem</text>
      </Ink>
    </>
  );
}

function MotionSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("points")}>
        <circle cx="70" cy="170" r="6" fill="#0f766e" />
        <circle cx="430" cy="170" r="6" fill="#0f766e" />
        <text x="70" y="198" textAnchor="middle" fontSize="12">Start</text>
        <text x="430" y="198" textAnchor="middle" fontSize="12">Finish</text>
      </Ink>
      <Ink show={shown.has("path")}>
        <path d="M70 170 C140 40, 320 40, 430 170" fill="none" stroke="#a16207" strokeWidth="3" />
        <text x="250" y="58" textAnchor="middle" fontSize="12">Distance is the path</text>
      </Ink>
      <Ink show={shown.has("shift")}>
        <path d="M70 170 H430" stroke="#0f766e" strokeWidth="3" />
        <text x="250" y="160" textAnchor="middle" fontSize="12">Displacement</text>
      </Ink>
      <Ink show={shown.has("return")}>
        <text x="250" y="230" textAnchor="middle" fontSize="12">Back at the start: displacement can be zero</text>
      </Ink>
    </>
  );
}

function MixtureSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("mix")}>
        <rect x="40" y="50" width="90" height="140" rx="8" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <circle cx="70" cy="150" r="8" fill="#a16207" />
        <circle cx="96" cy="160" r="8" fill="#a16207" />
        <text x="85" y="210" textAnchor="middle" fontSize="12">Mixture</text>
      </Ink>
      <Ink show={shown.has("filter")}>
        <path d="M180 60 L250 60 L228 120 L202 120 Z" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="215" y="160" textAnchor="middle" fontSize="12">Filter sand</text>
      </Ink>
      <Ink show={shown.has("evaporate")}>
        <ellipse cx="340" cy="150" rx="50" ry="16" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="340" y="190" textAnchor="middle" fontSize="12">Salt stays</text>
      </Ink>
      <Ink show={shown.has("choose")}>
        <text x="430" y="120" textAnchor="middle" fontSize="12">Choose by</text>
        <text x="430" y="140" textAnchor="middle" fontSize="12">the difference</text>
      </Ink>
    </>
  );
}

function ForceSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("rest")}>
        <rect x="60" y="110" width="70" height="46" rx="6" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="95" y="180" textAnchor="middle" fontSize="12">At rest</text>
      </Ink>
      <Ink show={shown.has("push")}>
        <path d="M150 132 H210" stroke="#0f766e" strokeWidth="4" />
        <path d="M200 122 L216 132 L200 142" fill="none" stroke="#0f766e" strokeWidth="4" />
        <text x="180" y="110" textAnchor="middle" fontSize="12">Net force</text>
      </Ink>
      <Ink show={shown.has("formula")}>
        <text x="300" y="120" fontSize="22">F = ma</text>
        <text x="300" y="150" fontSize="12">newton</text>
      </Ink>
      <Ink show={shown.has("pair")}>
        <text x="300" y="190" fontSize="12">Action and reaction</text>
        <text x="300" y="210" fontSize="12">on two objects</text>
      </Ink>
    </>
  );
}

function WorkSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("force")}>
        <rect x="80" y="90" width="54" height="70" rx="6" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="107" y="180" textAnchor="middle" fontSize="12">Bag</text>
      </Ink>
      <Ink show={shown.has("hold")}>
        <text x="200" y="110" fontSize="13">Held still</text>
        <text x="200" y="132" fontSize="13">displacement 0</text>
        <text x="200" y="154" fontSize="13">work 0</text>
      </Ink>
      <Ink show={shown.has("move")}>
        <path d="M250 125 H340" stroke="#0f766e" strokeWidth="3" />
        <rect x="350" y="90" width="54" height="70" rx="6" fill="#e7f3f1" stroke="#0f766e" strokeWidth="2" />
        <text x="377" y="180" textAnchor="middle" fontSize="12">Moved</text>
        <text x="300" y="70" textAnchor="middle" fontSize="12">W = Fs</text>
      </Ink>
      <Ink show={shown.has("power")}>
        <text x="430" y="125" fontSize="16">P = W/t</text>
      </Ink>
    </>
  );
}

function AtomSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("solid")}>
        <circle cx="70" cy="120" r="28" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="70" y="170" textAnchor="middle" fontSize="12">Solid atom</text>
      </Ink>
      <Ink show={shown.has("thomson")}>
        <circle cx="180" cy="120" r="32" fill="#f4d7a8" stroke="#1c2430" strokeWidth="2" />
        <circle cx="168" cy="110" r="5" fill="#1c2430" />
        <circle cx="190" cy="128" r="5" fill="#1c2430" />
        <text x="180" y="175" textAnchor="middle" fontSize="12">Electrons</text>
      </Ink>
      <Ink show={shown.has("foil")}>
        <path d="M240 70 V170" stroke="#1c2430" strokeWidth="3" />
        <path d="M250 120 H310" stroke="#0f766e" strokeWidth="2" />
        <text x="280" y="190" textAnchor="middle" fontSize="12">Most pass</text>
      </Ink>
      <Ink show={shown.has("nucleus")}>
        <circle cx="400" cy="120" r="40" fill="none" stroke="#0f766e" strokeWidth="2" />
        <circle cx="400" cy="120" r="10" fill="#a16207" />
        <text x="400" y="185" textAnchor="middle" fontSize="12">Nucleus</text>
      </Ink>
    </>
  );
}

function FormulaSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("symbols")}>
        <text x="120" y="120" textAnchor="middle" fontSize="28">Ca</text>
        <text x="240" y="120" textAnchor="middle" fontSize="28">Cl</text>
      </Ink>
      <Ink show={shown.has("valency")}>
        <text x="120" y="155" textAnchor="middle" fontSize="14">valency 2</text>
        <text x="240" y="155" textAnchor="middle" fontSize="14">valency 1</text>
      </Ink>
      <Ink show={shown.has("cross")}>
        <path d="M150 90 L220 150" stroke="#0f766e" strokeWidth="2" />
        <path d="M210 90 L140 150" stroke="#0f766e" strokeWidth="2" />
        <text x="360" y="120" fontSize="28">CaCl2</text>
      </Ink>
      <Ink show={shown.has("check")}>
        <text x="260" y="210" textAnchor="middle" fontSize="13">Simplest whole-number ratio</text>
      </Ink>
    </>
  );
}

function SoundSketch({ shown }: { shown: Set<string> }) {
  const wave = Array.from({ length: 28 }, (_, index) => {
    const x = 40 + index * 14;
    const y = 120 + Math.sin(index / 1.6) * 28;
    return `${x},${y}`;
  }).join(" ");
  return (
    <>
      <Ink show={shown.has("source")}>
        <circle cx="50" cy="120" r="16" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="50" y="160" textAnchor="middle" fontSize="12">Vibration</text>
      </Ink>
      <Ink show={shown.has("medium")}>
        <text x="250" y="48" textAnchor="middle" fontSize="13">Needs air, water, or a solid</text>
      </Ink>
      <Ink show={shown.has("wave")}>
        <polyline points={wave} fill="none" stroke="#0f766e" strokeWidth="3" />
        <text x="250" y="190" textAnchor="middle" fontSize="12">Closer waves, higher pitch</text>
      </Ink>
      <Ink show={shown.has("formula")}>
        <text x="250" y="220" textAnchor="middle" fontSize="16">v = fλ</text>
      </Ink>
    </>
  );
}

function ReproSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("species")}>
        <text x="260" y="40" textAnchor="middle" fontSize="13">The species continues</text>
      </Ink>
      <Ink show={shown.has("one")}>
        <circle cx="90" cy="120" r="28" fill="#e7f3f1" stroke="#0f766e" strokeWidth="2" />
        <text x="90" y="125" textAnchor="middle" fontSize="12">One</text>
        <text x="90" y="170" textAnchor="middle" fontSize="12">Amoeba</text>
      </Ink>
      <Ink show={shown.has("two")}>
        <circle cx="220" cy="120" r="24" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <circle cx="280" cy="120" r="24" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="250" y="170" textAnchor="middle" fontSize="12">Two parents</text>
      </Ink>
      <Ink show={shown.has("flower")}>
        <circle cx="400" cy="120" r="26" fill="#f4d7a8" stroke="#a16207" strokeWidth="2" />
        <text x="400" y="125" textAnchor="middle" fontSize="12">Flower</text>
        <text x="400" y="170" textAnchor="middle" fontSize="12">Pollination</text>
      </Ink>
    </>
  );
}

function ClassifySketch({ shown }: { shown: Set<string> }) {
  const kingdoms = ["Monera", "Protista", "Fungi", "Plantae", "Animalia"];
  return (
    <>
      <Ink show={shown.has("many")}>
        <text x="260" y="40" textAnchor="middle" fontSize="13">Many kinds of organisms</text>
      </Ink>
      <Ink show={shown.has("groups")}>
        <text x="260" y="68" textAnchor="middle" fontSize="13">Grouped by shared features</text>
      </Ink>
      <Ink show={shown.has("kingdoms")}>
        {kingdoms.map((name, index) => (
          <g key={name}>
            <rect x={28 + index * 98} y="90" width="88" height="54" rx="8" fill="#fff" stroke="#0f766e" strokeWidth="2" />
            <text x={72 + index * 98} y="122" textAnchor="middle" fontSize="12">{name}</text>
          </g>
        ))}
      </Ink>
      <Ink show={shown.has("name")}>
        <text x="260" y="190" textAnchor="middle" fontSize="14">Homo sapiens</text>
        <text x="260" y="214" textAnchor="middle" fontSize="12">Species is the basic unit</text>
      </Ink>
    </>
  );
}

function CycleSketch({ shown }: { shown: Set<string> }) {
  return (
    <>
      <Ink show={shown.has("limited")}>
        <text x="260" y="36" textAnchor="middle" fontSize="13">Materials are reused</text>
      </Ink>
      <Ink show={shown.has("water")}>
        <circle cx="120" cy="130" r="36" fill="#fff" stroke="#0f766e" strokeWidth="2" />
        <text x="120" y="126" textAnchor="middle" fontSize="12">Sea</text>
        <text x="120" y="142" textAnchor="middle" fontSize="12">to rain</text>
      </Ink>
      <Ink show={shown.has("carbon")}>
        <circle cx="260" cy="130" r="36" fill="#fff" stroke="#1c2430" strokeWidth="2" />
        <text x="260" y="126" textAnchor="middle" fontSize="12">Plant takes</text>
        <text x="260" y="142" textAnchor="middle" fontSize="12">CO2</text>
      </Ink>
      <Ink show={shown.has("system")}>
        <circle cx="400" cy="130" r="36" fill="#fff" stroke="#a16207" strokeWidth="2" />
        <text x="400" y="126" textAnchor="middle" fontSize="12">One change</text>
        <text x="400" y="142" textAnchor="middle" fontSize="12">affects all</text>
      </Ink>
    </>
  );
}
