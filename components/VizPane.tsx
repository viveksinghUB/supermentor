"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Figure } from "./chapter/figures";

type Props = {
  kind: string;
  stage: string;
  title: string;
  topicId?: string;
  compact?: boolean;
  companion?: boolean;
};

const captions: Record<string, string> = {
  "reaction:overview": "Atoms rearrange",
  "reaction:balance": "Count the atoms",
  "reaction:types": "Four kinds of change",
  "reaction:protect": "Rust and rancidity",
  "photosynthesis:overview": "A leaf making food",
  "photosynthesis:inputs": "What the leaf takes in",
  "photosynthesis:chloroplast": "Three events in order",
  "photosynthesis:water-split": "Water splits",
  "photosynthesis:equation": "The balanced equation",
  "photosynthesis:glucose": "Food made, energy released",
  "photosynthesis:stomata": "Pores on the leaf",
  "light:overview": "Light returns",
  "light:laws": "Angles from the normal",
  "light:mirror": "Concave and convex",
  "light:formula": "Mirror formula",
  "light:refraction": "Light bends at a surface",
  "light:lens": "Images in a lens",
  "trig:overview": "Name the sides",
  "trig:values": "Where 30°, 45° and 60° come from",
  "trig:sweep": "From 0° to 90°",
  "trig:identity": "Two squares that add to 1",
  "circuit:overview": "A closed path",
  "circuit:ohm": "Ohm’s law",
  "circuit:resist": "What changes resistance",
  "circuit:network": "Series and parallel",
  "cell:overview": "A living cell",
  "cell:compare": "Plant cell and animal cell",
  "cell:chloroplast": "The green body",
  "cell:parts": "Parts and their jobs",
  "cell:detail": "What the cell does",
  "motion:overview": "Path and straight change",
  "motion:speed": "Speed and velocity",
  "motion:graph": "Distance against time",
  "motion:accel": "Changing velocity",
  "motion:detail": "The next step",
  "atom:overview": "Why a model was needed",
  "atom:thomson": "Thomson’s model",
  "atom:rutherford": "The gold-foil result",
  "atom:bohr": "Fixed shells",
  "atom:detail": "How the formula is built",
  "acids:overview": "Acids and bases",
  "acids:detail": "The pH scale",
  "metals:overview": "Metal or non-metal",
  "metals:detail": "Who displaces whom",
  "carbon:overview": "Carbon shares electrons",
  "carbon:detail": "Chains and functional groups",
  "nerve:overview": "A message along a nerve",
  "nerve:detail": "Hormone or nerve",
  "heredity:overview": "Traits passed on",
  "heredity:detail": "A Punnett square",
  "eye:overview": "How the eye focuses",
  "eye:detail": "Short sight and long sight",
  "magnet:overview": "Current makes a field",
  "magnet:detail": "A stronger electromagnet",
  "environment:overview": "A food chain",
  "environment:detail": "What does not break down",
  "mixtures:overview": "Mixed, not combined",
  "mixtures:detail": "Choose a separation",
  "sound:overview": "A vibrating source",
  "sound:detail": "Loudness and pitch",
  "classify:overview": "Sorting living things",
  "classify:detail": "Five kingdoms",
  "cycles:overview": "Matter moves in cycles",
  "cycles:detail": "Water and carbon",
  "method:overview": "A question, then a test",
  "method:detail": "Change one thing",
  "solutions:overview": "Solute in a solvent",
  "solutions:detail": "More solute, higher concentration",
  "dna:overview": "DNA stores the message",
  "dna:detail": "Bases pair up",
  "force:overview": "A force changes motion",
  "force:detail": "Action and reaction",
  "work:overview": "Work needs displacement",
  "work:detail": "Energy and power",
  "formula:overview": "Valency decides the formula",
  "formula:detail": "Criss-cross the numbers",
  "tissue:overview": "Cells working as a tissue",
  "tissue:detail": "Plant and animal tissues",
  "repro:overview": "Why life continues",
  "repro:detail": "One parent or two",
  "laws:overview": "Force and acceleration",
  "laws:detail": "Equal and opposite",
};

export function companionStage(kind: string, stage: string, topicId?: string) {
  const resolved = resolveKind(kind, topicId);
  if (resolved === "acids") return "litmus";
  if (resolved === "nerve") return stage === "overview" ? "detail" : "overview";
  if (resolved === "photosynthesis" && stage === "overview") return "water-split";
  if (resolved === "photosynthesis" && stage === "water-split") return "overview";
  const other = stage === "overview" ? "detail" : "overview";
  if (captions[`${resolved}:${other}`] && other !== stage) return other;
  const fallback = Object.keys(captions).find((key) => key.startsWith(`${resolved}:`) && !key.endsWith(`:${stage}`));
  return fallback ? fallback.split(":")[1] : null;
}

export function VizPane({ kind, stage, title, topicId, compact, companion }: Props) {
  const resolved = resolveKind(kind, topicId);
  const caption =
    companion && resolved === "acids"
      ? "Litmus colours"
      : captions[`${resolved}:${stage}`] ?? captions[`${resolved}:overview`] ?? title;
  return (
    <section
      className={`card viz-pane ${compact ? "is-compact" : ""}`}
      aria-live="polite"
      data-viz-kind={resolved}
      data-viz-stage={companion && resolved === "acids" ? "litmus" : stage}
    >
      <div className="viz-head">
        <p className="eyebrow">{companion ? "Also look at" : "Diagram"}</p>
        <h2>{caption}</h2>
      </div>
      <div className="viz-stage" key={`${resolved}-${stage}-${companion ? "c" : "m"}`}>
        {companion && resolved === "acids" ? <Litmus /> : <Diagram kind={resolved} stage={stage} title={title} />}
      </div>
    </section>
  );
}

function Litmus() {
  return (
    <div>
      <Frame label="Litmus colours">
        <rect x="50" y="70" width="180" height="110" rx="12" fill="#F8D0D0" />
        <rect x="290" y="70" width="180" height="110" rx="12" fill="#C9D7F8" />
        <text x="140" y="120" textAnchor="middle" fontSize="16" fill="#102033">Acid</text>
        <text x="140" y="146" textAnchor="middle" fontSize="13" fill="#102033">blue litmus → red</text>
        <text x="380" y="120" textAnchor="middle" fontSize="16" fill="#102033">Base</text>
        <text x="380" y="146" textAnchor="middle" fontSize="13" fill="#102033">red litmus → blue</text>
      </Frame>
      <Note>Litmus shows the same split as the pH scale: acid on one side, base on the other.</Note>
    </div>
  );
}

function resolveKind(kind: string, topicId?: string) {
  const byTopic: Record<string, string> = {
    "c9-01": "method",
    "c9-03": "tissue",
    "c9-05": "mixtures",
    "c9-06": "force",
    "c9-07": "work",
    "c9-09": "formula",
    "c9-10": "sound",
    "c9-11": "repro",
    "c9-12": "classify",
    "c9-13": "cycles",
    "c10-02": "acids",
    "c10-03": "metals",
    "c10-04": "carbon",
    "c10-06": "nerve",
    "c10-07": "repro",
    "c10-08": "heredity",
    "c10-10": "eye",
    "c10-12": "magnet",
    "c10-13": "environment",
    "c11-phy": "laws",
    "c12-chem": "solutions",
    "c12-bio": "dna",
  };
  if (topicId && byTopic[topicId]) return byTopic[topicId];
  if (kind === "generic") return "method";
  return kind;
}

/** Stages drawn by the full chapters' own figures. */
const CHAPTER_FIGURES: Record<string, string> = {
  "light:refraction": "light-refraction",
  "light:lens": "light-lens-lab",
  "trig:overview": "trig-sides",
  "trig:values": "trig-halves",
  "trig:sweep": "trig-sweep",
  "trig:identity": "trig-identity",
};

function Diagram({ kind, stage, title }: { kind: string; stage: string; title: string }) {
  const figure = CHAPTER_FIGURES[`${kind}:${stage}`];
  if (figure) return <Figure id={figure} />;
  if (kind === "reaction") return <Reaction stage={stage} />;
  if (kind === "photosynthesis") return <Photosynthesis stage={stage} />;
  if (kind === "light") return <Light stage={stage} />;
  if (kind === "circuit") return <Circuit stage={stage} />;
  if (kind === "cell") return <Cell stage={stage} />;
  if (kind === "motion") return <Motion stage={stage} />;
  if (kind === "atom") return <Atom stage={stage} />;
  if (kind === "acids") return <Acids stage={stage} />;
  if (kind === "metals") return <Metals stage={stage} />;
  if (kind === "carbon") return <Carbon stage={stage} />;
  if (kind === "nerve") return <Nerve stage={stage} />;
  if (kind === "heredity") return <Heredity stage={stage} />;
  if (kind === "eye") return <Eye stage={stage} />;
  if (kind === "magnet") return <Magnet stage={stage} />;
  if (kind === "environment") return <Environment stage={stage} />;
  if (kind === "mixtures") return <Mixtures stage={stage} />;
  if (kind === "sound") return <Sound stage={stage} />;
  if (kind === "classify") return <Classify stage={stage} />;
  if (kind === "cycles") return <Cycles stage={stage} />;
  if (kind === "method") return <Method stage={stage} />;
  if (kind === "solutions") return <Solutions stage={stage} />;
  if (kind === "dna") return <Dna stage={stage} />;
  if (kind === "force") return <Force stage={stage} />;
  if (kind === "work") return <Work stage={stage} />;
  if (kind === "formula") return <Formula stage={stage} />;
  if (kind === "tissue") return <Tissue stage={stage} />;
  if (kind === "repro") return <Repro stage={stage} />;
  if (kind === "laws") return <Laws stage={stage} />;
  return <Method stage={stage} title={title} />;
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 520 250" role="img" aria-label={label} className="viz-svg">
      <rect width="520" height="250" rx="16" fill="#E7F6F8" />
      {children}
    </svg>
  );
}

function Controls({ children }: { children: ReactNode }) {
  return <div className="viz-controls">{children}</div>;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="viz-note">{children}</p>;
}

function Choice({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Controls>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`chip ${value === option ? "chip-on" : ""}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </Controls>
  );
}

function Reaction({ stage }: { stage: string }) {
  const [moved, setMoved] = useState(false);
  const [fe, setFe] = useState(1);
  const [water, setWater] = useState(1);
  const [kind, setKind] = useState("Combination");
  const [wet, setWet] = useState(false);
  const [nitrogen, setNitrogen] = useState(false);

  useEffect(() => {
    setMoved(false);
    setFe(1);
    setWater(1);
    setKind("Combination");
    setWet(stage === "protect");
    setNitrogen(false);
  }, [stage]);

  const leftFe = fe;
  const rightFe = 3;
  const leftO = water;
  const rightO = 4;
  const leftH = water * 2;
  const hydrogenOut = fe === 3 && water === 4 ? 4 : 1;
  const rightH = hydrogenOut * 2;
  const balanced = leftFe === rightFe && leftO === rightO && leftH === rightH;

  if (stage === "balance") {
    return (
      <div>
        <Frame label="Balancing iron and steam">
          <text x="260" y="36" textAnchor="middle" fontSize="16" fill="#102033">
            {fe}Fe + {water}H2O → Fe3O4 + {hydrogenOut}H2
          </text>
          {[
            ["Iron", leftFe, rightFe],
            ["Oxygen", leftO, rightO],
            ["Hydrogen", leftH, rightH],
          ].map((row, index) => (
            <g key={String(row[0])}>
              <text x="70" y={80 + index * 42} fontSize="14" fill="#102033">{row[0]}</text>
              <rect x="170" y={62 + index * 42} width={Number(row[1]) * 28} height="22" rx="6" fill="#1F4FD6" />
              <rect x="330" y={62 + index * 42} width={Number(row[2]) * 28} height="22" rx="6" fill="#1AA6B7" />
              <text x="170" y={100 + index * 42} fontSize="12" fill="#5B6B7C">left {row[1]}</text>
              <text x="330" y={100 + index * 42} fontSize="12" fill="#5B6B7C">right {row[2]}</text>
            </g>
          ))}
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setFe((n) => Math.min(4, n + 1))}>Add iron</button>
          <button type="button" className="chip" onClick={() => setWater((n) => Math.min(6, n + 1))}>Add water</button>
          <button type="button" className="chip" onClick={() => { setFe(3); setWater(4); }}>Show the balanced count</button>
        </Controls>
        <Note>
          {balanced
            ? "Iron, oxygen, and hydrogen now match. The balanced equation is 3Fe + 4H2O → Fe3O4 + 4H2."
            : "Change only the numbers in front. The bars match only when each atom count is the same on both sides."}
        </Note>
      </div>
    );
  }

  if (stage === "types") {
    const scenes: Record<string, { left: string; right: string; why: string }> = {
      Combination: { left: "CaO + H2O", right: "Ca(OH)2", why: "Two substances join into one product." },
      Decomposition: { left: "2FeSO4", right: "Fe2O3 + SO2 + SO3", why: "One reactant breaks into simpler products." },
      Displacement: { left: "Zn + CuSO4", right: "ZnSO4 + Cu", why: "Zinc is more reactive, so it pushes copper out." },
      "Double displacement": { left: "Na2SO4 + BaCl2", right: "BaSO4 + 2NaCl", why: "Ions swap partners. BaSO4 is a white precipitate." },
    };
    const scene = scenes[kind];
    return (
      <div>
        <Frame label="Types of chemical reactions">
          <rect x="28" y="70" width="190" height="90" rx="14" fill="#fff" stroke="#1F4FD6" />
          <rect x="302" y="70" width="190" height="90" rx="14" fill="#fff" stroke="#1AA6B7" />
          <text x="123" y="122" textAnchor="middle" fontSize="14" fill="#102033">{scene.left}</text>
          <text x="397" y="122" textAnchor="middle" fontSize="14" fill="#102033">{scene.right}</text>
          <text x="260" y="122" textAnchor="middle" fontSize="22" fill="#1F4FD6">→</text>
          <text x="260" y="200" textAnchor="middle" fontSize="14" fill="#102033">{kind}</text>
        </Frame>
        <Choice options={Object.keys(scenes)} value={kind} onChange={setKind} />
        <Note>{scene.why}</Note>
      </div>
    );
  }

  if (stage === "protect") {
    return (
      <div>
        <Frame label="Corrosion and rancidity">
          <rect x="40" y="70" width="180" height="110" rx="12" fill={wet ? "#C4513A" : "#8AA0B8"} />
          <text x="130" y="130" textAnchor="middle" fontSize="14" fill="white">{wet ? "Rust on iron" : "Dry iron"}</text>
          <rect x="300" y="70" width="180" height="110" rx="12" fill={nitrogen ? "#1F8A5B" : "#C9841A"} />
          <text x="390" y="122" textAnchor="middle" fontSize="14" fill="white">{nitrogen ? "Nitrogen pack" : "Oil in air"}</text>
          <text x="390" y="146" textAnchor="middle" fontSize="12" fill="white">{nitrogen ? "stays fresh" : "can turn rancid"}</text>
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setWet((value) => !value)}>{wet ? "Dry the iron" : "Add air and moisture"}</button>
          <button type="button" className="chip" onClick={() => setNitrogen((value) => !value)}>{nitrogen ? "Open to air" : "Flush with nitrogen"}</button>
        </Controls>
        <Note>Rust needs air and moisture. Rancidity is oxidation of fats. Nitrogen slows it because nitrogen does not support that oxidation.</Note>
      </div>
    );
  }

  const atoms = moved
    ? [
        [300, 90], [340, 90], [380, 110], [320, 140], [360, 150], [400, 140],
      ]
    : [
        [90, 90], [130, 90], [170, 110], [110, 140], [150, 150], [190, 140],
      ];
  return (
    <div>
      <Frame label="Atoms rearranging in a reaction">
        <text x="130" y="40" textAnchor="middle" fontSize="13" fill="#5B6B7C">Before</text>
        <text x="390" y="40" textAnchor="middle" fontSize="13" fill="#5B6B7C">After</text>
        {atoms.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="14" fill={index < 3 ? "#1F4FD6" : "#1AA6B7"} />
        ))}
        <text x="260" y="210" textAnchor="middle" fontSize="13" fill="#102033">6 atoms before, 6 atoms after</text>
      </Frame>
      <Controls>
        <button type="button" className="chip chip-on" onClick={() => setMoved((value) => !value)}>
          {moved ? "Return the atoms" : "Rearrange the atoms"}
        </button>
      </Controls>
      <Note>A reaction rearranges atoms. It does not create or destroy them, so the count stays the same.</Note>
    </div>
  );
}

function Photosynthesis({ stage }: { stage: string }) {
  const [light, setLight] = useState(true);
  const [part, setPart] = useState("Sunlight");
  const [event, setEvent] = useState(1);
  const [split, setSplit] = useState(stage === "water-split");
  const [piece, setPiece] = useState(0);
  const [mode, setMode] = useState("Photosynthesis");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setLight(true);
    setPart("Sunlight");
    setEvent(1);
    setSplit(stage === "water-split");
    setPiece(0);
    setMode("Photosynthesis");
    setOpen(true);
  }, [stage]);

  if (stage === "inputs") {
    const copy: Record<string, string> = {
      Sunlight: "Chlorophyll traps light. Light supplies energy. It does not become part of glucose.",
      "Carbon dioxide": "Carbon dioxide enters through stomata. Its carbon atoms become the carbon in glucose.",
      Water: "Water comes from the roots through xylem. It supplies hydrogen, and it is the source of the oxygen released.",
    };
    return (
      <div>
        <Frame label="Inputs of photosynthesis">
          <circle cx="80" cy="70" r={part === "Sunlight" ? 28 : 20} fill="#F2C14E" />
          <ellipse cx="260" cy="130" rx="90" ry="58" fill="#1AA6B7" />
          <text x="260" y="136" textAnchor="middle" fill="white" fontSize="14">Leaf</text>
          <text x="430" y="80" fontSize="13" fill={part === "Carbon dioxide" ? "#1F4FD6" : "#5B6B7C"}>CO2</text>
          <text x="70" y="200" fontSize="13" fill={part === "Water" ? "#1F4FD6" : "#5B6B7C"}>Water from roots</text>
        </Frame>
        <Choice options={["Sunlight", "Carbon dioxide", "Water"]} value={part} onChange={setPart} />
        <Note>{copy[part]}</Note>
      </div>
    );
  }

  if (stage === "chloroplast") {
    const lines = [
      "1. Chlorophyll absorbs light energy.",
      "2. Light energy becomes chemical energy, and water splits.",
      "3. Carbon dioxide is reduced to carbohydrate.",
    ];
    return (
      <div>
        <Frame label="Events inside a chloroplast">
          <ellipse cx="260" cy="120" rx="150" ry="70" fill="#1F8A5B" />
          <text x="260" y="116" textAnchor="middle" fill="white" fontSize="14">Chloroplast</text>
          <text x="260" y="140" textAnchor="middle" fill="white" fontSize="12">chlorophyll</text>
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">{lines[event - 1]}</text>
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setEvent((n) => (n === 3 ? 1 : n + 1))}>Next event</button>
        </Controls>
        <Note>The order matters. Light is caught first, water splits next, and only then is carbon dioxide turned into sugar.</Note>
      </div>
    );
  }

  if (stage === "water-split") {
    return (
      <div>
        <Frame label="Water splitting in photosynthesis">
          <ellipse cx="90" cy="120" rx="48" ry="32" fill="#1AA6B7" />
          <text x="90" y="124" textAnchor="middle" fill="white" fontSize="13">Leaf</text>
          <circle cx="200" cy="120" r="22" fill="#E7F6F8" stroke="#1F4FD6" strokeWidth="2" />
          <text x="200" y="125" textAnchor="middle" fontSize="13">H2O</text>
          <path d="M232 120 H268" stroke="#1F4FD6" strokeWidth="3" />
          <path d="M260 112 L272 120 L260 128" fill="none" stroke="#1F4FD6" strokeWidth="3" />
          <rect x="280" y="70" width="90" height="36" rx="8" fill={split ? "#1F4FD6" : "#E2E8F0"} />
          <text x="325" y="93" textAnchor="middle" fontSize="12" fill={split ? "white" : "#5B6B7C"}>H kept</text>
          <rect x="280" y="130" width="90" height="36" rx="8" fill={split ? "#1AA6B7" : "#E2E8F0"} />
          <text x="325" y="153" textAnchor="middle" fontSize="12" fill={split ? "white" : "#5B6B7C"}>O2 leaves</text>
          <circle cx="430" cy="148" r={split ? 16 : 8} fill="#F2C14E" />
          <text x="430" y="190" textAnchor="middle" fontSize="12">Sunlight</text>
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">
            {split ? "Oxygen comes from water, not from carbon dioxide." : "Tap to split water in light."}
          </text>
        </Frame>
        <Controls>
          <button type="button" className="chip chip-on" onClick={() => setSplit((value) => !value)}>
            {split ? "Reset" : "Split water"}
          </button>
        </Controls>
        <Note>Hydrogen is used to make glucose. Oxygen is leftover and leaves through stomata.</Note>
      </div>
    );
  }

  if (stage === "equation") {
    const bits = ["6CO2", "12H2O", "C6H12O6", "6O2", "6H2O"];
    return (
      <div>
        <Frame label="Photosynthesis equation">
          <text x="260" y="80" textAnchor="middle" fontSize="15" fill="#102033">
            {bits.slice(0, Math.max(1, piece)).join(piece > 2 ? " + " : " + ")}
            {piece >= 3 ? " → " : ""}
            {piece >= 3 ? bits.slice(2, piece).join(" + ") : ""}
          </text>
          <text x="260" y="140" textAnchor="middle" fontSize="13" fill="#5B6B7C">sunlight and chlorophyll</text>
          <text x="260" y="190" textAnchor="middle" fontSize="13" fill="#102033">
            {piece >= 5 ? "6 carbons need 6 CO2. Water used overall is 6 H2O." : "Build the equation one term at a time."}
          </text>
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setPiece((n) => Math.min(5, n + 1))}>Add the next term</button>
          <button type="button" className="chip" onClick={() => setPiece(0)}>Start again</button>
        </Controls>
        <Note>Class 10 writes 12 H2O on the left and 6 H2O on the right, so six water molecules are used.</Note>
      </div>
    );
  }

  if (stage === "glucose") {
    return (
      <div>
        <Frame label="Photosynthesis and respiration">
          <rect x="40" y="70" width="200" height="110" rx="14" fill={mode === "Photosynthesis" ? "#1AA6B7" : "#fff"} stroke="#1AA6B7" />
          <rect x="280" y="70" width="200" height="110" rx="14" fill={mode === "Respiration" ? "#1F4FD6" : "#fff"} stroke="#1F4FD6" />
          <text x="140" y="120" textAnchor="middle" fontSize="14" fill={mode === "Photosynthesis" ? "white" : "#102033"}>Chloroplast</text>
          <text x="140" y="144" textAnchor="middle" fontSize="12" fill={mode === "Photosynthesis" ? "white" : "#5B6B7C"}>stores energy</text>
          <text x="380" y="120" textAnchor="middle" fontSize="14" fill={mode === "Respiration" ? "white" : "#102033"}>Mitochondrion</text>
          <text x="380" y="144" textAnchor="middle" fontSize="12" fill={mode === "Respiration" ? "white" : "#5B6B7C"}>releases energy</text>
        </Frame>
        <Choice options={["Photosynthesis", "Respiration"]} value={mode} onChange={setMode} />
        <Note>
          {mode === "Photosynthesis"
            ? "Photosynthesis makes glucose and releases oxygen, mainly in light."
            : "Respiration breaks glucose and uses oxygen, day and night."}
        </Note>
      </div>
    );
  }

  if (stage === "stomata") {
    return (
      <div>
        <Frame label="Stomata on a leaf">
          <ellipse cx="260" cy="125" rx="40" ry={open ? 70 : 18} fill="#fff" stroke="#1F4FD6" strokeWidth="3" />
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">{open ? "Stoma open: CO2 in, O2 out" : "Stoma closed: water saved"}</text>
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setOpen((value) => !value)}>{open ? "Close the stoma" : "Open the stoma"}</button>
        </Controls>
        <Note>Guard cells open and close the pore. Desert plants close stomata by day to save water.</Note>
      </div>
    );
  }

  return (
    <div>
      <Frame label="Leaf in sunlight">
        <circle cx="70" cy="56" r="22" fill={light ? "#F2C14E" : "#D5DDE6"} />
        <ellipse cx="270" cy="130" rx="110" ry="64" fill={light ? "#1AA6B7" : "#8AA0B8"} />
        <text x="270" y="136" textAnchor="middle" fill="white" fontSize="14">Leaf</text>
        {light && <text x="430" y="100" fontSize="13" fill="#1F4FD6">O2 bubbles</text>}
        <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">
          {light ? "Light on: the plant makes glucose and releases oxygen." : "Light off: photosynthesis stops."}
        </text>
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setLight((value) => !value)}>{light ? "Turn light off" : "Turn light on"}</button>
      </Controls>
      <Note>Photo means light. Synthesis means putting together. The plant puts food together using light.</Note>
    </div>
  );
}

function Light({ stage }: { stage: string }) {
  const [angle, setAngle] = useState(40);
  const [mirror, setMirror] = useState("Concave");
  const [u, setU] = useState(30);
  useEffect(() => {
    setAngle(40);
    setMirror("Concave");
    setU(30);
  }, [stage]);

  const rad = (angle * Math.PI) / 180;
  const x1 = 260 - Math.sin(rad) * 120;
  const y1 = 150 + Math.cos(rad) * 80;
  const x2 = 260 + Math.sin(rad) * 120;

  if (stage === "mirror") {
    return (
      <div>
        <Frame label="Spherical mirrors">
          <path d={mirror === "Concave" ? "M300 40 Q220 125 300 210" : "M220 40 Q300 125 220 210"} fill="none" stroke="#1F4FD6" strokeWidth="4" />
          <line x1="40" y1="90" x2="250" y2="90" stroke="#C9841A" strokeWidth="3" />
          <line x1="40" y1="160" x2="250" y2="160" stroke="#C9841A" strokeWidth="3" />
          {mirror === "Concave" ? (
            <>
              <line x1="250" y1="90" x2="180" y2="125" stroke="#1AA6B7" strokeWidth="3" />
              <line x1="250" y1="160" x2="180" y2="125" stroke="#1AA6B7" strokeWidth="3" />
              <text x="160" y="125" fontSize="12" fill="#102033">F</text>
            </>
          ) : (
            <>
              <line x1="250" y1="90" x2="340" y2="60" stroke="#1AA6B7" strokeWidth="3" />
              <line x1="250" y1="160" x2="340" y2="190" stroke="#1AA6B7" strokeWidth="3" />
            </>
          )}
          <text x="260" y="232" textAnchor="middle" fontSize="13" fill="#102033">
            {mirror === "Concave" ? "Concave: parallel rays meet at F." : "Convex: rays spread and seem to come from behind."}
          </text>
        </Frame>
        <Choice options={["Concave", "Convex"]} value={mirror} onChange={setMirror} />
        <Note>{mirror === "Concave" ? "A concave mirror can form a real image on a screen." : "A convex rear-view mirror gives a wide, erect, smaller image."}</Note>
      </div>
    );
  }

  if (stage === "formula") {
    const f = 15;
    const v = Math.abs(1 / f - 1 / u) < 0.001 ? 999 : 1 / (1 / f - 1 / u);
    return (
      <div>
        <Frame label="Mirror formula">
          <text x="260" y="70" textAnchor="middle" fontSize="18" fill="#102033">1/v + 1/u = 1/f</text>
          <text x="260" y="120" textAnchor="middle" fontSize="14" fill="#102033">f = {f} cm, u = −{u} cm</text>
          <text x="260" y="160" textAnchor="middle" fontSize="14" fill="#1F4FD6">v ≈ {Number.isFinite(v) ? v.toFixed(1) : "very large"} cm</text>
          <text x="260" y="210" textAnchor="middle" fontSize="13" fill="#5B6B7C">Move the object and the image distance changes.</text>
        </Frame>
        <Controls>
          <label className="viz-slider">Object distance
            <input type="range" min="20" max="60" value={u} onChange={(event) => setU(Number(event.target.value))} />
          </label>
        </Controls>
        <Note>The formula uses signs. A real image for a concave mirror has a negative v in the usual school sign convention when u is negative.</Note>
      </div>
    );
  }

  return (
    <div>
      <Frame label="Law of reflection">
        <line x1="260" y1="30" x2="260" y2="210" stroke="#1F4FD6" strokeWidth="4" />
        <line x1="260" y1="150" x2="340" y2="50" stroke="#5B6B7C" strokeDasharray="4 4" />
        <line x1={x1} y1={y1} x2="260" y2="150" stroke="#C9841A" strokeWidth="3" />
        <line x1="260" y1="150" x2={x2} y2={y1} stroke="#1AA6B7" strokeWidth="3" />
        <text x="150" y="200" fontSize="12" fill="#102033">i = {angle}°</text>
        <text x="330" y="200" fontSize="12" fill="#102033">r = {angle}°</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Angle of incidence
          <input type="range" min="10" max="70" value={angle} onChange={(event) => setAngle(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>Angles are measured from the normal. When i changes, r changes with it, and the two stay equal.</Note>
    </div>
  );
}

function Circuit({ stage }: { stage: string }) {
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(3);
  const [length, setLength] = useState(2);
  const [area, setArea] = useState(2);
  const [parallel, setParallel] = useState(false);
  useEffect(() => {
    setVoltage(6);
    setResistance(3);
    setLength(2);
    setArea(2);
    setParallel(false);
  }, [stage]);

  if (stage === "resist") {
    const r = (length / area).toFixed(1);
    return (
      <div>
        <Frame label="Resistance of a wire">
          <rect x="80" y={120 - area * 8} width={length * 70} height={area * 16} rx="8" fill="#1AA6B7" />
          <text x="260" y="210" textAnchor="middle" fontSize="14" fill="#102033">R is larger when the wire is longer or thinner. R ≈ {r} Ω here</text>
        </Frame>
        <Controls>
          <label className="viz-slider">Length
            <input type="range" min="1" max="4" value={length} onChange={(event) => setLength(Number(event.target.value))} />
          </label>
          <label className="viz-slider">Thickness
            <input type="range" min="1" max="4" value={area} onChange={(event) => setArea(Number(event.target.value))} />
          </label>
        </Controls>
        <Note>R = ρl / A. A longer wire resists more. A thicker wire resists less.</Note>
      </div>
    );
  }

  if (stage === "network") {
    const total = parallel ? 1.5 : 6;
    return (
      <div>
        <Frame label="Series and parallel resistors">
          <rect x="70" y="70" width="380" height="110" rx="8" fill="none" stroke="#1F4FD6" strokeWidth="3" />
          <rect x="150" y="58" width="60" height="24" fill="#1AA6B7" />
          <rect x="280" y="58" width="60" height="24" fill="#1AA6B7" />
          {parallel && <line x1="150" y1="150" x2="340" y2="150" stroke="#1AA6B7" strokeWidth="3" />}
          <text x="180" y="75" textAnchor="middle" fontSize="12" fill="white">3 Ω</text>
          <text x="310" y="75" textAnchor="middle" fontSize="12" fill="white">3 Ω</text>
          <text x="260" y="215" textAnchor="middle" fontSize="14" fill="#102033">{parallel ? "Parallel" : "Series"}: total {total} Ω</text>
        </Frame>
        <Choice options={["Series", "Parallel"]} value={parallel ? "Parallel" : "Series"} onChange={(value) => setParallel(value === "Parallel")} />
        <Note>Series resistances add. The same pair in parallel gives a smaller total resistance.</Note>
      </div>
    );
  }

  const current = (voltage / resistance).toFixed(2);
  return (
    <div>
      <Frame label="Ohm's law circuit">
        <rect x="70" y="60" width="380" height="120" rx="8" fill="none" stroke="#1F4FD6" strokeWidth="3" />
        <rect x="220" y="48" width="80" height="24" fill="#1AA6B7" />
        <text x="260" y="65" textAnchor="middle" fontSize="12" fill="white">{resistance} Ω</text>
        <text x="90" y="130" fontSize="13" fill="#102033">{voltage} V</text>
        <text x="260" y="215" textAnchor="middle" fontSize="15" fill="#102033">I = V / R = {current} A</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Voltage
          <input type="range" min="1" max="12" value={voltage} onChange={(event) => setVoltage(Number(event.target.value))} />
        </label>
        <label className="viz-slider">Resistance
          <input type="range" min="1" max="8" value={resistance} onChange={(event) => setResistance(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>Ohm’s law: current rises when voltage rises, and falls when resistance rises.</Note>
    </div>
  );
}

function Cell({ stage }: { stage: string }) {
  const [focus, setFocus] = useState("Plant cell");
  const [part, setPart] = useState("Nucleus");
  useEffect(() => {
    setFocus(stage === "chloroplast" ? "Plant cell" : "Plant cell");
    setPart("Nucleus");
  }, [stage]);

  const jobs: Record<string, string> = {
    Nucleus: "The nucleus holds chromosomes and controls the cell.",
    Mitochondrion: "The mitochondrion releases energy from food. It is not the site of photosynthesis.",
    Membrane: "The plasma membrane controls what enters and leaves.",
    Ribosome: "Ribosomes make proteins.",
  };

  if (stage === "parts") {
    return (
      <div>
        <Frame label="Cell parts">
          <ellipse cx="260" cy="120" rx="150" ry="80" fill="#fff" stroke="#1F4FD6" />
          <circle cx="260" cy="120" r="28" fill={part === "Nucleus" ? "#1F4FD6" : "#8AA0B8"} />
          <ellipse cx="180" cy="150" rx="22" ry="12" fill={part === "Mitochondrion" ? "#C9841A" : "#E2E8F0"} />
          <circle cx="330" cy="90" r="8" fill={part === "Ribosome" ? "#1AA6B7" : "#E2E8F0"} />
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">{part}</text>
        </Frame>
        <Choice options={Object.keys(jobs)} value={part} onChange={setPart} />
        <Note>{jobs[part]}</Note>
      </div>
    );
  }

  if (stage === "chloroplast") {
    return (
      <div>
        <Frame label="Chloroplast in a plant cell">
          <rect x="90" y="40" width="340" height="160" rx="18" fill="#fff" stroke="#1F4FD6" />
          <circle cx="200" cy="120" r="26" fill="#1F4FD6" />
          <ellipse cx="320" cy="100" rx="28" ry="16" fill="#1F8A5B" />
          <ellipse cx="350" cy="145" rx="28" ry="16" fill="#1F8A5B" />
          <text x="260" y="225" textAnchor="middle" fontSize="13" fill="#102033">Chloroplast: chlorophyll traps light</text>
        </Frame>
        <Note>Chloros means green. A root cell usually has no chloroplasts, so the root is not green.</Note>
      </div>
    );
  }

  if (stage === "overview") {
    return (
      <div>
        <Frame label="Hooke's cork cells">
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => (
              <rect key={`${col}-${row}`} x={70 + col * 90} y={50 + row * 70} width="70" height="54" rx="6" fill="#fff" stroke="#1F4FD6" />
            )),
          )}
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">Small rooms, later called cells</text>
        </Frame>
        <Note>Hooke called the small boxes in cork cells, from cella, a small room. A living cell is full of working parts.</Note>
      </div>
    );
  }

  const plant = focus === "Plant cell";
  return (
    <div>
      <Frame label="Plant and animal cells">
        {plant ? (
          <>
            <rect x="140" y="40" width="240" height="160" rx="8" fill="#fff" stroke="#1F4FD6" strokeWidth="4" />
            <circle cx="230" cy="120" r="24" fill="#1F4FD6" />
            <ellipse cx="310" cy="90" rx="26" ry="14" fill="#1F8A5B" />
            <ellipse cx="300" cy="150" rx="36" ry="22" fill="#E7F6F8" stroke="#1AA6B7" />
            <text x="260" y="225" textAnchor="middle" fontSize="13" fill="#102033">Wall, chloroplast, large vacuole</text>
          </>
        ) : (
          <>
            <ellipse cx="260" cy="120" rx="120" ry="80" fill="#fff" stroke="#1F4FD6" strokeWidth="3" />
            <circle cx="260" cy="120" r="24" fill="#1F4FD6" />
            <text x="260" y="225" textAnchor="middle" fontSize="13" fill="#102033">No wall and no chloroplast</text>
          </>
        )}
      </Frame>
      <Choice options={["Plant cell", "Animal cell"]} value={focus} onChange={setFocus} />
      <Note>
        {stage === "overview"
          ? "Hooke called the small boxes in cork cells, from cella, a small room."
          : plant
            ? "The wall gives a fixed shape. Chloroplasts make food. The large vacuole stores sap."
            : "An animal cell has a membrane, cytoplasm, and nucleus, but no cell wall."}
      </Note>
    </div>
  );
}

function Motion({ stage }: { stage: string }) {
  const [time, setTime] = useState(2);
  const [u, setU] = useState(2);
  useEffect(() => {
    setTime(2);
    setU(2);
  }, [stage]);

  if (stage === "graph") {
    const x = 70 + time * 70;
    const y = 190 - time * 28;
    return (
      <div>
        <Frame label="Distance-time graph">
          <line x1="60" y1="200" x2="460" y2="200" stroke="#1F4FD6" />
          <line x1="60" y1="200" x2="60" y2="30" stroke="#1F4FD6" />
          <line x1="60" y1="200" x2="410" y2="60" stroke="#1AA6B7" strokeWidth="3" />
          <circle cx={x} cy={y} r="7" fill="#C9841A" />
          <text x="260" y="230" textAnchor="middle" fontSize="13" fill="#102033">At {time}s the distance is {time * 4} m</text>
        </Frame>
        <Controls>
          <label className="viz-slider">Time
            <input type="range" min="0" max="5" value={time} onChange={(event) => setTime(Number(event.target.value))} />
          </label>
        </Controls>
        <Note>A straight sloping line means uniform speed. The slope is the speed.</Note>
      </div>
    );
  }

  if (stage === "accel" || stage === "speed") {
    const v = u + (stage === "accel" ? time : 0);
    return (
      <div>
        <Frame label="Velocity">
          <line x1="50" y1="140" x2="470" y2="140" stroke="#1F4FD6" strokeWidth="3" />
          <circle cx={80 + time * 60} cy="140" r="12" fill="#1AA6B7" />
          <text x="260" y="200" textAnchor="middle" fontSize="14" fill="#102033">
            {stage === "accel" ? `u = ${u} m/s, v = ${v} m/s, a = 1 m/s²` : `Speed ${u} m/s. Velocity also needs direction.`}
          </text>
        </Frame>
        <Controls>
          <label className="viz-slider">{stage === "accel" ? "Time" : "Speed"}
            <input type="range" min="1" max="5" value={stage === "accel" ? time : u} onChange={(event) => stage === "accel" ? setTime(Number(event.target.value)) : setU(Number(event.target.value))} />
          </label>
        </Controls>
        <Note>{stage === "accel" ? "Acceleration is the change of velocity divided by time: a = (v − u) / t." : "Speed is distance/time. Velocity is displacement/time, so direction matters."}</Note>
      </div>
    );
  }

  return (
    <div>
      <Frame label="Distance and displacement">
        <path d="M80 180 Q200 40 280 120 T440 80" fill="none" stroke="#C9841A" strokeWidth="3" />
        <line x1="80" y1="180" x2="440" y2="80" stroke="#1AA6B7" strokeWidth="3" />
        <circle cx="80" cy="180" r="8" fill="#1F4FD6" />
        <circle cx="440" cy="80" r="8" fill="#1F4FD6" />
        <text x="80" y="210" fontSize="12">Start</text>
        <text x="400" y="70" fontSize="12">Finish</text>
      </Frame>
      <Note>The amber path is distance. The cyan line is displacement, the straight change from start to finish.</Note>
    </div>
  );
}

function Atom({ stage }: { stage: string }) {
  const [fired, setFired] = useState(false);
  const [shell, setShell] = useState(1);
  useEffect(() => {
    setFired(false);
    setShell(1);
  }, [stage]);

  if (stage === "rutherford") {
    return (
      <div>
        <Frame label="Rutherford gold foil">
          <circle cx="300" cy="125" r="16" fill="#1F4FD6" />
          <line x1="40" y1="70" x2="470" y2="70" stroke="#C9841A" strokeWidth="2" />
          <line x1="40" y1="125" x2={fired ? 280 : 470} y2="125" stroke="#C9841A" strokeWidth="2" />
          {fired && <line x1="280" y1="125" x2="80" y2="200" stroke="#C4513A" strokeWidth="2" />}
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">{fired ? "Most particles pass. A few bounce back." : "Alpha particles approach the foil."}</text>
        </Frame>
        <Controls>
          <button type="button" className="chip" onClick={() => setFired((value) => !value)}>{fired ? "Reset" : "Fire alpha particles"}</button>
        </Controls>
        <Note>Most of the atom is empty space. The positive charge sits in a tiny nucleus.</Note>
      </div>
    );
  }

  if (stage === "bohr") {
    return (
      <div>
        <Frame label="Bohr shells">
          <circle cx="260" cy="125" r="14" fill="#1F4FD6" />
          <circle cx="260" cy="125" r="46" fill="none" stroke={shell === 1 ? "#1AA6B7" : "#C5D0DC"} strokeWidth="3" />
          <circle cx="260" cy="125" r="84" fill="none" stroke={shell === 2 ? "#1AA6B7" : "#C5D0DC"} strokeWidth="3" />
          <circle cx={260 + (shell === 1 ? 46 : 84)} cy="125" r="7" fill="#C9841A" />
        </Frame>
        <Choice options={["Shell 1", "Shell 2"]} value={shell === 1 ? "Shell 1" : "Shell 2"} onChange={(value) => setShell(value === "Shell 1" ? 1 : 2)} />
        <Note>Bohr said electrons stay in fixed shells. They do not spiral into the nucleus.</Note>
      </div>
    );
  }

  if (stage === "thomson") {
    return (
      <div>
        <Frame label="Thomson model">
          <circle cx="260" cy="125" r="80" fill="#D6E4FF" stroke="#1F4FD6" />
          {[[230, 100], [280, 110], [250, 150], [290, 145]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#1AA6B7" />
          ))}
          <text x="260" y="225" textAnchor="middle" fontSize="13" fill="#102033">Electrons sit in a positive sphere</text>
        </Frame>
        <Note>Thomson discovered the electron. His model did not yet have a nucleus.</Note>
      </div>
    );
  }

  return (
    <div>
      <Frame label="Inside the atom">
        <circle cx="260" cy="120" r="18" fill="#1F4FD6" />
        <ellipse cx="260" cy="120" rx="100" ry="46" fill="none" stroke="#1AA6B7" strokeWidth="2" />
        <circle cx="360" cy="120" r="7" fill="#C9841A" />
        <text x="260" y="210" textAnchor="middle" fontSize="13" fill="#102033">{stage === "detail" ? "Valency is the combining capacity of the atom." : "A model explains what experiments show."}</text>
      </Frame>
      <Note>Each later model kept what the previous experiment could not explain.</Note>
    </div>
  );
}

function Acids({ stage }: { stage: string }) {
  const [ph, setPh] = useState(stage === "detail" ? 7 : 3);
  useEffect(() => setPh(stage === "detail" ? 7 : 3), [stage]);
  const label = ph < 7 ? "Acidic" : ph > 7 ? "Basic" : "Neutral";
  const color = ph < 7 ? "#C4513A" : ph > 7 ? "#1F4FD6" : "#1F8A5B";
  return (
    <div>
      <Frame label="pH scale">
        <rect x="40" y="90" width="440" height="28" rx="8" fill="#E2E8F0" />
        <rect x="40" y="90" width={(ph / 14) * 440} height="28" rx="8" fill={color} />
        <text x="260" y="160" textAnchor="middle" fontSize="18" fill="#102033">pH {ph} · {label}</text>
        <text x="50" y="200" fontSize="12">0 acid</text>
        <text x="250" y="200" fontSize="12">7</text>
        <text x="430" y="200" fontSize="12">14 base</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Move the pH
          <input type="range" min="0" max="14" value={ph} onChange={(event) => setPh(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>{ph < 7 ? "Acids turn blue litmus red and have pH below 7." : ph > 7 ? "Bases turn red litmus blue and have pH above 7." : "Pure water is neutral, pH 7."}</Note>
    </div>
  );
}

function Metals({ stage }: { stage: string }) {
  const [pair, setPair] = useState("Zinc and copper");
  useEffect(() => setPair("Zinc and copper"), [stage]);
  const wins = pair === "Zinc and copper";
  if (stage !== "detail") {
    return (
      <div>
        <Frame label="Metal and non-metal">
          <rect x="70" y="70" width="150" height="28" rx="6" fill="#C0C7D1" stroke="#5B6B7C" />
          <text x="145" y="90" textAnchor="middle" fontSize="13">Iron nail</text>
          <text x="145" y="130" textAnchor="middle" fontSize="12">Shiny metal</text>
          <text x="145" y="150" textAnchor="middle" fontSize="12">Conducts electricity</text>
          <circle cx="360" cy="84" r="22" fill="#C9841A" />
          <text x="360" y="89" textAnchor="middle" fill="white" fontSize="12">S</text>
          <text x="360" y="130" textAnchor="middle" fontSize="12">Sulphur</text>
          <text x="360" y="150" textAnchor="middle" fontSize="12">Dull non-metal</text>
          <text x="260" y="200" textAnchor="middle" fontSize="13" fill="#102033">Metals lose electrons. Non-metals gain them.</text>
        </Frame>
        <Note>Metals are usually lustrous and conduct electricity. Non-metals are usually dull and poor conductors.</Note>
      </div>
    );
  }
  return (
    <div>
      <Frame label="Reactivity of metals">
        <text x="260" y="36" textAnchor="middle" fontSize="13" fill="#102033">K Na Ca Mg Al Zn Fe Pb H Cu Ag Au</text>
        <rect x="70" y="54" width="150" height="112" rx="10" fill="#fff" stroke="#1F4FD6" />
        <rect x="74" y="102" width="142" height="60" fill={wins ? "#7BA7D9" : "#C9841A"} opacity="0.7" />
        <rect x="120" y="62" width="18" height="64" fill="#8AA0B8" />
        <text x="145" y="90" fontSize="12">{pair.split(" and ")[0]}</text>
        <text x="145" y="186" textAnchor="middle" fontSize="12">Salt solution</text>
        <rect x="300" y="54" width="150" height="112" rx="10" fill="#fff" stroke="#1F4FD6" />
        <rect x="304" y="102" width="142" height="60" fill="#7BA7D9" opacity="0.7" />
        <rect x="350" y="62" width="18" height="64" fill="#C9841A" />
        <text x="375" y="90" fontSize="12">{pair.split(" and ")[1]}</text>
        <text x="375" y="186" textAnchor="middle" fontSize="12">{wins ? "Copper forms" : "No change"}</text>
        <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">
          {wins ? "Zinc displaces copper" : "Copper cannot displace zinc"}
        </text>
      </Frame>
      <Choice options={["Zinc and copper", "Copper and zinc sulphate"]} value={pair} onChange={setPair} />
      <Note>A more reactive metal can push a less reactive metal out of its salt solution.</Note>
    </div>
  );
}

function Carbon({ stage }: { stage: string }) {
  const [group, setGroup] = useState("Alcohol");
  useEffect(() => setGroup("Alcohol"), [stage]);
  const ending = group === "Alcohol" ? "–OH" : group === "Aldehyde" ? "–CHO" : "–COOH";
  return (
    <div>
      <Frame label="Carbon compounds">
        {stage === "detail" ? (
          <>
            <circle cx="140" cy="120" r="24" fill="#1F4FD6" />
            <circle cx="230" cy="120" r="24" fill="#1F4FD6" />
            <line x1="164" y1="120" x2="206" y2="120" stroke="#102033" strokeWidth="3" />
            <text x="140" y="126" textAnchor="middle" fill="white" fontSize="13">C</text>
            <text x="230" y="126" textAnchor="middle" fill="white" fontSize="13">C</text>
            <line x1="254" y1="120" x2="310" y2="120" stroke="#C9841A" strokeWidth="3" />
            <rect x="312" y="96" width="88" height="48" rx="10" fill="#C9841A" />
            <text x="356" y="126" textAnchor="middle" fill="white" fontSize="14">{ending}</text>
            <text x="260" y="200" textAnchor="middle" fontSize="13" fill="#102033">{group} functional group</text>
          </>
        ) : (
          <>
            <circle cx="260" cy="120" r="28" fill="#1F4FD6" />
            <text x="260" y="126" textAnchor="middle" fill="white" fontSize="14">C</text>
            <line x1="260" y1="92" x2="260" y2="52" stroke="#102033" strokeWidth="3" />
            <line x1="260" y1="148" x2="260" y2="188" stroke="#102033" strokeWidth="3" />
            <line x1="232" y1="120" x2="180" y2="120" stroke="#102033" strokeWidth="3" />
            <line x1="288" y1="120" x2="340" y2="120" stroke="#102033" strokeWidth="3" />
            <circle cx="260" cy="40" r="14" fill="#fff" stroke="#1F4FD6" />
            <circle cx="260" cy="204" r="14" fill="#fff" stroke="#1F4FD6" />
            <circle cx="162" cy="120" r="14" fill="#fff" stroke="#1F4FD6" />
            <circle cx="358" cy="120" r="14" fill="#fff" stroke="#1F4FD6" />
            <text x="260" y="45" textAnchor="middle" fontSize="11">H</text>
            <text x="260" y="209" textAnchor="middle" fontSize="11">H</text>
            <text x="162" y="125" textAnchor="middle" fontSize="11">H</text>
            <text x="358" y="125" textAnchor="middle" fontSize="11">H</text>
            <text x="430" y="70" fontSize="12" fill="#102033">Four bonds</text>
          </>
        )}
      </Frame>
      {stage === "detail" ? (
        <Choice options={["Alcohol", "Aldehyde", "Carboxylic acid"]} value={group} onChange={setGroup} />
      ) : null}
      <Note>
        {stage === "detail"
          ? group === "Alcohol" ? "An alcohol has an –OH group." : group === "Aldehyde" ? "An aldehyde has a –CHO group." : "A carboxylic acid has a –COOH group."
          : "Carbon shares electrons. It forms four covalent bonds, so it can make chains."}
      </Note>
    </div>
  );
}

function Nerve({ stage }: { stage: string }) {
  const [sent, setSent] = useState(false);
  const [path, setPath] = useState("Nerve");
  useEffect(() => {
    setSent(false);
    setPath("Nerve");
  }, [stage]);

  if (stage === "detail" && path === "Hormone") {
    return (
      <div>
        <Frame label="Hormone travelling in blood">
          <ellipse cx="70" cy="118" rx="46" ry="36" fill="#C9841A" />
          <text x="70" y="114" textAnchor="middle" fill="white" fontSize="12">Gland</text>
          <text x="70" y="130" textAnchor="middle" fill="white" fontSize="11">makes hormone</text>
          <path d="M118 118 H138" stroke="#C4513A" strokeWidth="3" />
          <rect x="138" y="92" width="236" height="52" rx="26" fill="#F8D7D3" stroke="#C4513A" strokeWidth="3" />
          <text x="256" y="82" textAnchor="middle" fontSize="12" fill="#C4513A">Blood vessel</text>
          <circle cx="176" cy="118" r="7" fill="#C4513A" />
          <circle cx="216" cy="118" r="7" fill="#C4513A" />
          <circle cx="256" cy="118" r="7" fill="#C4513A" />
          <circle cx="296" cy="118" r="7" fill="#C4513A" />
          <circle cx="336" cy="118" r="7" fill="#C4513A" />
          <text x="256" y="164" textAnchor="middle" fontSize="12" fill="#102033">Hormone travelling in blood</text>
          <path d="M374 118 H392" stroke="#C4513A" strokeWidth="3" />
          <rect x="392" y="86" width="104" height="64" rx="12" fill="#1AA6B7" />
          <text x="444" y="114" textAnchor="middle" fill="white" fontSize="12">Target</text>
          <text x="444" y="132" textAnchor="middle" fill="white" fontSize="12">organ</text>
          <text x="260" y="210" textAnchor="middle" fontSize="13" fill="#102033">Slower chemical signal, lasts longer</text>
        </Frame>
        <Choice options={["Nerve", "Hormone"]} value={path} onChange={setPath} />
        <Note>A hormone leaves a gland, travels in blood, and acts on a target organ. It is slower than a nerve impulse.</Note>
      </div>
    );
  }

  if (stage === "detail") {
    return (
      <div>
        <Frame label="A neuron">
          <path d="M58 58 L112 100 M52 118 L112 118 M58 178 L112 136" fill="none" stroke="#C9841A" strokeWidth="3" />
          <text x="48" y="206" fontSize="12">Dendrites</text>
          <circle cx="148" cy="118" r="30" fill="#1F4FD6" />
          <text x="148" y="78" textAnchor="middle" fontSize="12">Cell body</text>
          <line x1="178" y1="118" x2="348" y2="118" stroke="#1F4FD6" strokeWidth="8" />
          <text x="262" y="104" textAnchor="middle" fontSize="12">Axon</text>
          <circle cx="360" cy="118" r="7" fill="#C4513A" />
          <text x="360" y="150" textAnchor="middle" fontSize="12">Synapse</text>
          <circle cx="424" cy="118" r="26" fill="#1AA6B7" />
          <text x="424" y="164" textAnchor="middle" fontSize="12">Next cell</text>
          <text x="260" y="220" textAnchor="middle" fontSize="13" fill="#102033">Electrical message, fast and short</text>
        </Frame>
        <Choice options={["Nerve", "Hormone"]} value={path} onChange={setPath} />
        <Note>A neuron carries a fast electrical impulse. Dendrites receive it, the axon carries it on, and the synapse passes it to the next cell.</Note>
      </div>
    );
  }

  return (
    <div>
      <Frame label="Reflex arc">
        <text x="260" y="36" textAnchor="middle" fontSize="13" fill="#102033">
          {sent ? "Impulse: receptor → spinal cord → muscle" : "A hot object starts the reflex"}
        </text>
        <circle cx="52" cy="128" r="22" fill="#C9841A" />
        <text x="52" y="168" textAnchor="middle" fontSize="12">Receptor</text>
        <line x1="76" y1="118" x2="168" y2="100" stroke="#1F4FD6" strokeWidth="3" />
        <text x="122" y="92" textAnchor="middle" fontSize="11">Sensory neuron</text>
        <ellipse cx="230" cy="128" rx="54" ry="38" fill="#fff" stroke="#1F4FD6" strokeWidth="3" />
        <text x="230" y="124" textAnchor="middle" fontSize="12">Spinal</text>
        <text x="230" y="140" textAnchor="middle" fontSize="12">cord</text>
        <line x1="284" y1="140" x2="372" y2="158" stroke="#1AA6B7" strokeWidth="3" />
        <text x="328" y="188" textAnchor="middle" fontSize="11">Motor neuron</text>
        <rect x="378" y="132" width="112" height="52" rx="10" fill="#1AA6B7" />
        <text x="434" y="163" textAnchor="middle" fill="white" fontSize="13">Muscle</text>
        {sent && <circle cx="230" cy="128" r="8" fill="#C4513A" />}
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setSent(true)}>Send the impulse</button>
      </Controls>
      <Note>
        {sent
          ? "The impulse travels from the receptor to the spinal cord and out to the muscle. The brain may still hear about it later."
          : "A reflex is fast because the spinal cord can send the message out before the brain finishes thinking."}
      </Note>
    </div>
  );
}

function Heredity({ stage }: { stage: string }) {
  const [cross, setCross] = useState(false);
  return (
    <div>
      <Frame label="Inheritance">
        {stage === "detail" || cross ? (
          <>
            <text x="180" y="70" fontSize="16">T</text>
            <text x="280" y="70" fontSize="16">t</text>
            <text x="90" y="130" fontSize="16">T</text>
            <text x="90" y="190" fontSize="16">t</text>
            <text x="180" y="130" fontSize="16">TT</text>
            <text x="280" y="130" fontSize="16">Tt</text>
            <text x="180" y="190" fontSize="16">Tt</text>
            <text x="280" y="190" fontSize="16">tt</text>
          </>
        ) : (
          <>
            <circle cx="120" cy="110" r="36" fill="#1AA6B7" />
            <text x="120" y="106" textAnchor="middle" fill="white" fontSize="12">Tall</text>
            <text x="120" y="122" textAnchor="middle" fill="white" fontSize="12">parent Tt</text>
            <text x="180" y="116" fontSize="20">×</text>
            <circle cx="250" cy="110" r="36" fill="#C9841A" />
            <text x="250" y="106" textAnchor="middle" fill="white" fontSize="12">Short</text>
            <text x="250" y="122" textAnchor="middle" fill="white" fontSize="12">parent tt</text>
            <text x="310" y="116" fontSize="20">→</text>
            <circle cx="390" cy="110" r="32" fill="#1F4FD6" />
            <text x="390" y="106" textAnchor="middle" fill="white" fontSize="12">Young</text>
            <text x="390" y="122" textAnchor="middle" fill="white" fontSize="11">Tt or tt</text>
            <text x="260" y="190" textAnchor="middle" fontSize="13">A trait is passed in the genes</text>
          </>
        )}
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setCross((value) => !value)}>{cross ? "Hide the square" : "Show the Punnett square"}</button>
      </Controls>
      <Note>A capital letter is the dominant trait. Tt plants are tall, but they can pass on t.</Note>
    </div>
  );
}

function Eye({ stage }: { stage: string }) {
  const [defect, setDefect] = useState("Normal");
  useEffect(() => setDefect(stage === "detail" ? "Short sight" : "Normal"), [stage]);
  const focusX = defect === "Short sight" ? 300 : defect === "Long sight" ? 400 : 350;
  return (
    <div>
      <Frame label="Human eye">
        <ellipse cx="300" cy="125" rx="90" ry="60" fill="#fff" stroke="#1F4FD6" />
        <path d="M360 80 Q390 125 360 170" fill="none" stroke="#C9841A" strokeWidth="4" />
        <text x="400" y="128" fontSize="12">Retina</text>
        <circle cx="250" cy="125" r="16" fill="#E7F6F8" stroke="#1AA6B7" />
        <text x="250" y="160" textAnchor="middle" fontSize="11">Lens</text>
        <circle cx={focusX} cy="125" r="5" fill="#C4513A" />
        <text x="300" y="210" textAnchor="middle" fontSize="13">{defect}: focus {defect === "Normal" ? "on the retina" : "off the retina"}</text>
      </Frame>
      <Choice options={["Normal", "Short sight", "Long sight"]} value={defect} onChange={setDefect} />
      <Note>
        {defect === "Short sight" ? "Short sight is corrected with a concave lens." : defect === "Long sight" ? "Long sight is corrected with a convex lens." : "The eye lens changes shape so the image falls on the retina."}
      </Note>
    </div>
  );
}

function Magnet({ stage }: { stage: string }) {
  const [on, setOn] = useState(true);
  const [turns, setTurns] = useState(stage === "detail" ? 6 : 3);
  useEffect(() => {
    setOn(true);
    setTurns(stage === "detail" ? 6 : 3);
  }, [stage]);
  return (
    <div>
      <Frame label="Electromagnet">
        <rect x="230" y="50" width="60" height="150" fill="#8AA0B8" />
        {Array.from({ length: turns }).map((_, index) => (
          <ellipse key={index} cx="260" cy={70 + index * 18} rx="48" ry="10" fill="none" stroke={on ? "#1F4FD6" : "#C5D0DC"} strokeWidth="3" />
        ))}
        <text x="260" y="230" textAnchor="middle" fontSize="13">{on ? `${turns} turns, field on` : "Current off, field gone"}</text>
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setOn((value) => !value)}>{on ? "Switch current off" : "Switch current on"}</button>
        <label className="viz-slider">Turns
          <input type="range" min="2" max="8" value={turns} onChange={(event) => setTurns(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>A current-carrying coil makes a magnetic field. More turns make the electromagnet stronger.</Note>
    </div>
  );
}

function Environment({ stage }: { stage: string }) {
  const [step, setStep] = useState(0);
  const chain = ["Plant", "Deer", "Tiger"];
  return (
    <div>
      <Frame label="Food chain">
        {chain.map((name, index) => (
          <g key={name}>
            <rect x={40 + index * 160} y="90" width="120" height="60" rx="12" fill={index <= step ? "#1AA6B7" : "#fff"} stroke="#1F4FD6" />
            <text x={100 + index * 160} y="126" textAnchor="middle" fontSize="14" fill={index <= step ? "white" : "#102033"}>{name}</text>
          </g>
        ))}
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setStep((n) => (n + 1) % 3)}>Pass energy along</button>
      </Controls>
      <Note>
        {stage === "detail"
          ? "Biodegradable waste can be broken down. Plastic stays, and it moves up the chain."
          : "Energy enters from the sun through plants. Only part of it reaches the next level."}
      </Note>
    </div>
  );
}

function Mixtures({ stage }: { stage: string }) {
  const [method, setMethod] = useState("Filtration");
  const copy: Record<string, string> = {
    Filtration: "Filtration separates an insoluble solid from a liquid, like sand from water.",
    Evaporation: "Evaporation separates a dissolved solid, like salt from seawater.",
    "Separating funnel": "A separating funnel separates two liquids that do not mix, like oil and water.",
  };
  return (
    <div>
      <Frame label="Separating a mixture">
        {stage !== "detail" ? (
          <>
            <rect x="170" y="40" width="120" height="150" rx="8" fill="#fff" stroke="#1F4FD6" strokeWidth="3" />
            <rect x="174" y="70" width="112" height="28" fill="#F2C14E" opacity="0.8" />
            <rect x="174" y="98" width="112" height="62" fill="#7BA7D9" opacity="0.55" />
            <circle cx="200" cy="168" r="8" fill="#C9841A" />
            <circle cx="230" cy="172" r="8" fill="#C9841A" />
            <circle cx="258" cy="166" r="7" fill="#C9841A" />
            <text x="230" y="86" textAnchor="middle" fontSize="12">Oil</text>
            <text x="230" y="132" textAnchor="middle" fontSize="12">Water</text>
            <text x="340" y="100" fontSize="14">Sand, water, and oil</text>
            <text x="340" y="124" fontSize="13" fill="#5B6B7C">mixed, not combined</text>
          </>
        ) : method === "Filtration" ? (
          <>
            <path d="M150 50 L250 50 L220 120 L180 120 Z" fill="#E7F6F8" stroke="#1F4FD6" />
            <rect x="188" y="120" width="24" height="50" fill="#fff" stroke="#1F4FD6" />
            <circle cx="190" cy="78" r="6" fill="#C9841A" />
            <circle cx="210" cy="88" r="6" fill="#C9841A" />
            <text x="320" y="110" fontSize="14">Filter paper holds sand</text>
          </>
        ) : method === "Evaporation" ? (
          <>
            <ellipse cx="200" cy="150" rx="70" ry="22" fill="#fff" stroke="#1F4FD6" />
            <path d="M160 140 Q200 90 240 140" fill="#7BA7D9" opacity="0.5" />
            <text x="320" y="120" fontSize="14">Water leaves, salt stays</text>
          </>
        ) : (
          <>
            <path d="M170 40 L230 40 L230 120 L250 180 L150 180 L170 120 Z" fill="#fff" stroke="#1F4FD6" />
            <rect x="172" y="70" width="56" height="40" fill="#F2C14E" opacity="0.7" />
            <rect x="172" y="110" width="56" height="50" fill="#7BA7D9" opacity="0.6" />
            <text x="320" y="120" fontSize="14">Oil above, water below</text>
          </>
        )}
      </Frame>
      {stage === "detail" ? <Choice options={Object.keys(copy)} value={method} onChange={setMethod} /> : null}
      <Note>{stage === "detail" ? copy[method] : "The parts of a mixture keep their own properties and can be separated."}</Note>
    </div>
  );
}

function Sound({ stage }: { stage: string }) {
  const [pitch, setPitch] = useState(2);
  const waves = useMemo(() => {
    const points = [];
    for (let x = 40; x <= 480; x += 8) {
      const y = 125 + Math.sin((x / 40) * pitch) * (stage === "detail" ? 40 : 24);
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  }, [pitch, stage]);
  return (
    <div>
      <Frame label="Sound wave">
        <polyline points={waves} fill="none" stroke="#1F4FD6" strokeWidth="3" />
        <text x="260" y="210" textAnchor="middle" fontSize="13">{stage === "detail" ? "Closer waves mean a higher pitch" : "A vibration makes a wave"}</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Pitch
          <input type="range" min="1" max="4" value={pitch} onChange={(event) => setPitch(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>Sound needs a medium. It does not travel through vacuum. Loudness depends on amplitude; pitch depends on frequency.</Note>
    </div>
  );
}

function Classify({ stage }: { stage: string }) {
  const [kingdom, setKingdom] = useState("Plantae");
  const notes: Record<string, string> = {
    Monera: "Monera are prokaryotes, such as bacteria. They have no true nucleus.",
    Protista: "Protista are mostly single-celled eukaryotes, such as Amoeba.",
    Fungi: "Fungi absorb food. They do not make food by photosynthesis.",
    Plantae: "Plantae are multicellular and make food by photosynthesis.",
    Animalia: "Animalia are multicellular and take in food.",
  };
  return (
    <div>
      <Frame label="Classification">
        {["Monera", "Protista", "Fungi", "Plantae", "Animalia"].map((name, index) => (
          <g key={name}>
            <rect x={28 + index * 98} y="80" width="88" height="70" rx="10" fill={stage === "detail" && kingdom === name ? "#1F4FD6" : "#fff"} stroke="#1F4FD6" />
            <text x={72 + index * 98} y="120" textAnchor="middle" fontSize="12" fill={stage === "detail" && kingdom === name ? "white" : "#102033"}>{name}</text>
          </g>
        ))}
        <text x="260" y="190" textAnchor="middle" fontSize="13" fill="#5B6B7C">
          {stage === "detail" ? kingdom : "Five kingdoms, sorted by shared features"}
        </text>
      </Frame>
      {stage === "detail" ? <Choice options={Object.keys(notes)} value={kingdom} onChange={setKingdom} /> : null}
      <Note>{stage === "detail" ? notes[kingdom] : "Classification puts organisms with shared features together, so a new organism can be placed by those features."}</Note>
    </div>
  );
}

function Cycles({ stage }: { stage: string }) {
  const [cycle, setCycle] = useState("Water");
  return (
    <div>
      <Frame label="Cycles of matter">
        <circle cx="120" cy="120" r="36" fill="#fff" stroke="#1AA6B7" strokeWidth="3" />
        <circle cx="260" cy="70" r="36" fill="#fff" stroke="#1AA6B7" strokeWidth="3" />
        <circle cx="400" cy="120" r="36" fill="#fff" stroke="#1AA6B7" strokeWidth="3" />
        <circle cx="260" cy="175" r="36" fill="#fff" stroke="#1AA6B7" strokeWidth="3" />
        <text x="120" y="125" textAnchor="middle" fontSize="12">{cycle === "Water" ? "Sea" : cycle === "Carbon" ? "Air CO2" : "Air N2"}</text>
        <text x="260" y="75" textAnchor="middle" fontSize="12">{cycle === "Water" ? "Cloud" : cycle === "Carbon" ? "Plant" : "Plant"}</text>
        <text x="400" y="125" textAnchor="middle" fontSize="12">{cycle === "Water" ? "Rain" : cycle === "Carbon" ? "Animal" : "Animal"}</text>
        <text x="260" y="180" textAnchor="middle" fontSize="12">{cycle === "Water" ? "River" : "Decay"}</text>
        <text x="260" y="125" textAnchor="middle" fontSize="14" fill="#1F4FD6">{cycle}</text>
      </Frame>
      <Choice options={["Water", "Carbon", "Nitrogen"]} value={cycle} onChange={setCycle} />
      <Note>
        {cycle === "Water"
          ? "Water evaporates, condenses, and returns as rain. The amount of water is reused."
          : cycle === "Carbon"
            ? "Carbon moves through photosynthesis, respiration, and burning."
            : "Nitrogen is fixed, used by plants, and returned to the air by bacteria."}
        {stage === "detail" ? " Matter cycles. Energy from the sun does not cycle back in the same way." : ""}
      </Note>
    </div>
  );
}

function Method({ stage, title }: { stage: string; title?: string }) {
  const [step, setStep] = useState(0);
  const steps = ["Ask a question", "Make a prediction", "Test one change", "Look at the result"];
  return (
    <div>
      <Frame label="Scientific method">
        {steps.map((name, index) => (
          <g key={name}>
            <rect x={30 + index * 122} y="80" width="110" height="70" rx="10" fill={index === step ? "#1F4FD6" : "#fff"} stroke="#1F4FD6" />
            <text x={85 + index * 122} y="120" textAnchor="middle" fontSize="12" fill={index === step ? "white" : "#102033"}>{name}</text>
          </g>
        ))}
        <text x="260" y="190" textAnchor="middle" fontSize="13" fill="#5B6B7C">{title ?? "Change one thing, then look"}</text>
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setStep((n) => (n + 1) % steps.length)}>Next step</button>
      </Controls>
      <Note>{stage === "detail" ? "Change one condition and keep the others the same. Then the result can be trusted." : "Science starts with a question that a test can answer."}</Note>
    </div>
  );
}

function Solutions({ stage }: { stage: string }) {
  const [amount, setAmount] = useState(stage === "detail" ? 4 : 2);
  return (
    <div>
      <Frame label="A solution">
        <rect x="180" y="40" width="160" height="160" rx="12" fill="#fff" stroke="#1F4FD6" />
        <rect x="184" y={196 - amount * 18} width="152" height={amount * 18} fill="#1AA6B7" opacity="0.45" />
        {Array.from({ length: amount }).map((_, index) => (
          <circle key={index} cx={210 + (index % 3) * 36} cy={170 - Math.floor(index / 3) * 28} r="8" fill="#1F4FD6" />
        ))}
        <text x="260" y="230" textAnchor="middle" fontSize="13">{amount} parts of solute</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Solute
          <input type="range" min="1" max="6" value={amount} onChange={(event) => setAmount(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>A solution is a solute dissolved in a solvent. More solute in the same volume means a higher concentration.</Note>
    </div>
  );
}

function Dna({ stage }: { stage: string }) {
  const [pair, setPair] = useState("A–T");
  return (
    <div>
      <Frame label="DNA">
        <path d="M180 40 C240 80, 240 160, 180 210" fill="none" stroke="#1F4FD6" strokeWidth="4" />
        <path d="M340 40 C280 80, 280 160, 340 210" fill="none" stroke="#1AA6B7" strokeWidth="4" />
        <line x1="210" y1="90" x2="310" y2="90" stroke="#C9841A" strokeWidth="3" />
        <line x1="200" y1="140" x2="320" y2="140" stroke="#C9841A" strokeWidth="3" />
        <text x="260" y="230" textAnchor="middle" fontSize="13">{stage === "detail" ? pair : "Two strands, bases inside"}</text>
      </Frame>
      <Choice options={["A–T", "G–C"]} value={pair} onChange={setPair} />
      <Note>{pair === "A–T" ? "Adenine pairs with thymine." : "Guanine pairs with cytosine."} The order of bases is the message.</Note>
    </div>
  );
}

function Force({ stage }: { stage: string }) {
  const [push, setPush] = useState(2);
  return (
    <div>
      <Frame label="Force and motion">
        <rect x={80 + push * 30} y="100" width="70" height="50" rx="8" fill="#1AA6B7" />
        <line x1="40" y1="125" x2={70 + push * 30} y2="125" stroke="#C9841A" strokeWidth="4" />
        <text x="260" y="200" textAnchor="middle" fontSize="14">Force {push} N</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Push
          <input type="range" min="0" max="5" value={push} onChange={(event) => setPush(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>{stage === "detail" ? "If you push the wall, the wall pushes back with an equal force the other way." : "A force can start, stop, or change the motion of an object. No net force means the motion stays the same."}</Note>
    </div>
  );
}

function Work({ stage }: { stage: string }) {
  const [moved, setMoved] = useState(stage === "detail");
  return (
    <div>
      <Frame label="Work and energy">
        <rect x={moved ? 300 : 120} y="100" width="60" height="50" fill="#1F4FD6" />
        <text x="260" y="200" textAnchor="middle" fontSize="14">{moved ? "Displacement is not zero, so work is done." : "Holding still: displacement is zero."}</text>
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setMoved((value) => !value)}>{moved ? "Hold the box" : "Move the box"}</button>
      </Controls>
      <Note>{stage === "detail" ? "Kinetic energy is ½mv². Power is work divided by time." : "In science, work is done only when a force moves an object."}</Note>
    </div>
  );
}

function Formula({ stage }: { stage: string }) {
  const [swap, setSwap] = useState(stage === "detail");
  return (
    <div>
      <Frame label="Writing a formula">
        <text x="160" y="100" textAnchor="middle" fontSize="18">Ca</text>
        <text x="160" y="140" textAnchor="middle" fontSize="14">valency 2</text>
        <text x="360" y="100" textAnchor="middle" fontSize="18">Cl</text>
        <text x="360" y="140" textAnchor="middle" fontSize="14">valency 1</text>
        <text x="260" y="190" textAnchor="middle" fontSize="18" fill="#1F4FD6">{swap ? "CaCl2" : "Ca and Cl"}</text>
      </Frame>
      <Controls>
        <button type="button" className="chip" onClick={() => setSwap((value) => !value)}>{swap ? "Show the valencies" : "Criss-cross"}</button>
      </Controls>
      <Note>Calcium needs two chloride ions, so the formula is CaCl2, not CaCl.</Note>
    </div>
  );
}

function Tissue({ stage }: { stage: string }) {
  const [kind, setKind] = useState("Xylem");
  return (
    <div>
      <Frame label="Tissues">
        {kind === "Xylem" || kind === "Phloem" ? (
          <>
            <rect x="200" y="40" width="36" height="150" rx="8" fill={kind === "Xylem" ? "#1F4FD6" : "#1AA6B7"} />
            <rect x="250" y="40" width="36" height="150" rx="8" fill={kind === "Xylem" ? "#1F4FD6" : "#1AA6B7"} />
            <rect x="300" y="40" width="36" height="150" rx="8" fill={kind === "Xylem" ? "#1F4FD6" : "#1AA6B7"} />
            <text x="260" y="215" textAnchor="middle" fontSize="13">{kind} tubes in a plant</text>
          </>
        ) : kind === "Muscle" ? (
          <>
            <ellipse cx="180" cy="120" rx="50" ry="28" fill="#C4513A" />
            <ellipse cx="260" cy="120" rx="50" ry="28" fill="#C4513A" />
            <ellipse cx="340" cy="120" rx="50" ry="28" fill="#C4513A" />
            <text x="260" y="190" textAnchor="middle" fontSize="13">Muscle fibres contract</text>
          </>
        ) : (
          <>
            <circle cx="140" cy="120" r="22" fill="#1F4FD6" />
            <line x1="162" y1="120" x2="360" y2="120" stroke="#1F4FD6" strokeWidth="6" />
            <circle cx="390" cy="120" r="16" fill="#1AA6B7" />
            <text x="260" y="190" textAnchor="middle" fontSize="13">Nerve tissue carries a message</text>
          </>
        )}
      </Frame>
      <Choice options={["Xylem", "Phloem", "Muscle", "Nerve"]} value={kind} onChange={setKind} />
      <Note>
        {kind === "Xylem" ? "Xylem carries water and minerals up the plant." : kind === "Phloem" ? "Phloem carries food from the leaves." : kind === "Muscle" ? "Muscle tissue contracts and causes movement." : "Nerve tissue carries messages."}
        {stage === "overview" ? " A tissue is a group of similar cells doing one job." : ""}
      </Note>
    </div>
  );
}

function Repro({ stage }: { stage: string }) {
  const [mode, setMode] = useState(stage === "detail" ? "Sexual" : "Asexual");
  return (
    <div>
      <Frame label="Reproduction">
        <circle cx="140" cy="110" r="34" fill="#1AA6B7" />
        <text x="140" y="115" textAnchor="middle" fill="white" fontSize="12">Parent</text>
        {mode === "Sexual" && (
          <>
            <circle cx="250" cy="110" r="34" fill="#1F4FD6" />
            <text x="250" y="115" textAnchor="middle" fill="white" fontSize="12">Parent</text>
          </>
        )}
        <text x="330" y="115" fontSize="20">→</text>
        <circle cx="400" cy="110" r="28" fill="#C9841A" />
        <text x="400" y="115" textAnchor="middle" fill="white" fontSize="12">Young</text>
        <text x="260" y="190" textAnchor="middle" fontSize="14">{mode === "Asexual" ? "One parent, little variation" : "Two parents, more variation"}</text>
      </Frame>
      <Choice options={["Asexual", "Sexual"]} value={mode} onChange={setMode} />
      <Note>{mode === "Asexual" ? "Asexual reproduction makes offspring like the single parent." : "Sexual reproduction combines variation from two parents."}</Note>
    </div>
  );
}

function Laws({ stage }: { stage: string }) {
  const [force, setForce] = useState(2);
  const [mass, setMass] = useState(2);
  const a = (force / mass).toFixed(1);
  return (
    <div>
      <Frame label="Newton's second law">
        <text x="260" y="100" textAnchor="middle" fontSize="18">F = m a</text>
        <text x="260" y="150" textAnchor="middle" fontSize="16" fill="#1F4FD6">a = {a} m/s²</text>
      </Frame>
      <Controls>
        <label className="viz-slider">Force
          <input type="range" min="1" max="8" value={force} onChange={(event) => setForce(Number(event.target.value))} />
        </label>
        <label className="viz-slider">Mass
          <input type="range" min="1" max="6" value={mass} onChange={(event) => setMass(Number(event.target.value))} />
        </label>
      </Controls>
      <Note>{stage === "detail" ? "Forces act in pairs. The two forces are equal and opposite, on two different objects." : "A larger force gives a larger acceleration. A larger mass gives a smaller acceleration."}</Note>
    </div>
  );
}
