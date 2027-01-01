"use client";

import { useState, type ComponentType } from "react";
import { useText } from "../lang";
import { Rich } from "../Rich";
import styles from "../chapter.module.css";
import { Canvas, Controls, Readouts, Says, Segments, Slider } from "./ui";

const OPP = "var(--tone-a)";
const ADJ = "var(--tone-b)";
const HYP = "var(--tone-c)";
const INK = "var(--ink)";

const rad = (degrees: number) => (degrees * Math.PI) / 180;

type Point = [number, number];

/** Text that stays readable where it crosses a line. */
function Tag({ at, children, color = INK, anchor = "middle", size = 19 }: {
  at: Point;
  children: string;
  color?: string;
  anchor?: "start" | "middle" | "end";
  size?: number;
}) {
  return (
    <text
      x={at[0]}
      y={at[1]}
      textAnchor={anchor}
      style={{ fontSize: `calc(${size}px * var(--fig-text, 1))` }}
      fontWeight={700}
      fill={color}
      stroke="var(--card)"
      strokeWidth={5}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

function Side({ from, to, color, dim }: { from: Point; to: Point; color: string; dim?: boolean }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      stroke={color}
      strokeWidth={dim ? 4 : 7}
      strokeLinecap="round"
      opacity={dim ? 0.3 : 1}
    />
  );
}

function RightAngle({ at, left = true }: { at: Point; left?: boolean }) {
  const s = left ? -18 : 18;
  return <path d={`M${at[0] + s} ${at[1]} v-18 h${-s}`} fill="none" stroke={INK} strokeWidth={2} />;
}

/** Angle mark at `at`, sweeping between two directions given in degrees above the horizontal. */
function Arc({ at, start, end, r = 42 }: { at: Point; start: number; end: number; r?: number }) {
  const p = (angle: number) => `${at[0] + r * Math.cos(rad(angle))} ${at[1] - r * Math.sin(rad(angle))}`;
  return <path d={`M${at[0]} ${at[1]} L${p(start)} A${r} ${r} 0 0 0 ${p(end)} Z`} fill="var(--tone-light)" opacity={0.35} />;
}

/* ---------- Measuring a tower ---------- */

function Hero() {
  const t = useText();
  const eye: Point = [150, 318];
  const top: Point = [470, 84];
  return (
    <Canvas label={t("A student stands back from a tall stone tower and looks up at its top along a dashed line that makes an angle with the ground.", "एक विद्यार्थी ऊँची मीनार से दूर खड़ा उसकी चोटी को देख रहा है। टूटी रेखा ज़मीन की दिशा से कोण A बनाती है।")} height={420}>
      <rect width="640" height="420" fill="#cdeaf0" />
      <rect y="210" width="640" height="210" fill="#e9f4e4" opacity="0.6" />
      <circle cx="112" cy="86" r="34" fill="#ffd978" />
      <g fill="#fff" opacity="0.9">
        <path d="M210 96 q4 -22 26 -18 q12 -20 34 -6 q24 -4 24 24 z" />
        <path d="M548 138 q4 -18 22 -14 q12 -16 28 -4 q18 -2 18 18 z" />
      </g>
      <path d="M0 300 Q90 236 190 280 T400 262 T640 284 V420 H0 Z" fill="#a9d3b4" />
      <path d="M0 346 Q160 322 320 340 T640 332 V420 H0 Z" fill="#6fb07f" />
      <path d="M0 372 H640 V420 H0 Z" fill="#4f9566" />

      {/* Tower: five tapering storeys with balconies. */}
      <g>
        {[0, 1, 2, 3, 4].map((storey) => {
          const bottom = 366 - storey * 54;
          const half = 42 - storey * 6;
          return (
            <g key={storey}>
              <path
                d={`M${470 - half} ${bottom} L${470 - half + 4} ${bottom - 48} H${470 + half - 4} L${470 + half} ${bottom} Z`}
                fill={storey % 2 ? "#dc9468" : "#cf7f52"}
              />
              <path d={`M${470 + half * 0.3} ${bottom} L${470 + half * 0.3} ${bottom - 48} H${470 + half - 4} L${470 + half} ${bottom} Z`} fill="#8f4a2b" opacity="0.28" />
              {[-0.55, -0.1].map((place) => (
                <line key={place} x1={470 + half * place} y1={bottom} x2={470 + half * place} y2={bottom - 48} stroke="#8f4a2b" strokeWidth="2" opacity="0.4" />
              ))}
              <rect x={470 - half - 3} y={bottom - 54} width={half * 2 + 6} height="7" rx="2" fill="#f4d3b0" />
            </g>
          );
        })}
        <path d="M454 96 a16 16 0 0 1 32 0 z" fill="#f4d3b0" />
        <path d="M461 366 v-20 a9 9 0 0 1 18 0 v20 z" fill="#6b3520" />
      </g>
      <g fill="#2f7a4b">
        <ellipse cx="566" cy="330" rx="34" ry="40" />
        <ellipse cx="596" cy="342" rx="26" ry="30" fill="#3d8f5a" />
        <ellipse cx="30" cy="338" rx="38" ry="44" />
      </g>
      <g fill="#6b4a2e">
        <rect x="562" y="360" width="8" height="24" />
        <rect x="26" y="374" width="8" height="18" />
      </g>

      {/* Student looking up. */}
      <g>
        <ellipse cx="140" cy="396" rx="30" ry="5" fill="#000" opacity="0.15" />
        <path d="M132 362 v32 M147 362 v32" stroke="#2c3e63" strokeWidth="9" strokeLinecap="round" />
        <path d="M124 366 v-22 q0 -14 15 -14 q15 0 15 14 v22 z" fill="#f2b632" />
        <rect x="113" y="338" width="14" height="25" rx="5" fill="#b4420f" />
        <path d="M149 342 l15 -11 l-5 -13" stroke="#a56a43" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="140" cy="316" r="13" fill="#a56a43" />
        <path d="M127 316 a13 13 0 0 1 22 -10 q-6 4 -11 4 q-2 8 -11 6 z" fill="#2a1a14" />
      </g>

      <line x1={eye[0]} y1={eye[1]} x2={top[0]} y2={top[1]} stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <line x1={eye[0]} y1={eye[1]} x2={top[0]} y2={top[1]} stroke="var(--tone-a)" strokeWidth="3.5" strokeDasharray="10 7" strokeLinecap="round" />
      <line x1={eye[0]} y1={eye[1]} x2="428" y2={eye[1]} stroke="#fff" strokeWidth="3" strokeDasharray="6 6" />
      <path d={`M230 318 A80 80 0 0 0 ${150 + 80 * Math.cos(Math.atan2(234, 320))} ${318 - 80 * Math.sin(Math.atan2(234, 320))}`} fill="none" stroke={INK} strokeWidth="3" />
      <Tag at={[252, 298]} size={26}>A</Tag>
      <line x1="534" y1="84" x2="534" y2="366" stroke={INK} strokeWidth="2.5" />
      <path d="M524 84 h20 M524 366 h20" stroke={INK} strokeWidth="2.5" />
      <Tag at={[632, 232]} anchor="end" size={24}>{t("height?", "ऊँचाई?")}</Tag>
    </Canvas>
  );
}

/* ---------- Name the sides, and see that size does not matter ---------- */

type Ratio = "sin" | "cos" | "tan";
const RATIOS: Record<Ratio, { top: "opp" | "adj"; bottom: "adj" | "hyp" }> = {
  sin: { top: "opp", bottom: "hyp" },
  cos: { top: "adj", bottom: "hyp" },
  tan: { top: "opp", bottom: "adj" },
};

function Sides() {
  const t = useText();
  const [angle, setAngle] = useState(35);
  const [size, setSize] = useState(8);
  const [stand, setStand] = useState<"A" | "C">("A");
  const [ratio, setRatio] = useState<Ratio>("sin");

  const hyp = size * 29;
  const base = hyp * Math.cos(rad(angle));
  const rise = hyp * Math.sin(rad(angle));
  const A: Point = [320 - base / 2, 318];
  const B: Point = [320 + base / 2, 318];
  const C: Point = [B[0], 318 - rise];

  const here = stand === "A" ? angle : 90 - angle;
  const lengths = {
    hyp: size,
    opp: size * Math.sin(rad(here)),
    adj: size * Math.cos(rad(here)),
  };
  const use = RATIOS[ratio];
  const dim = (side: "opp" | "adj" | "hyp") => use.top !== side && use.bottom !== side;
  const upright = stand === "A" ? "opp" : "adj";
  const flat = stand === "A" ? "adj" : "opp";
  const names = { opp: t("opposite", "सम्मुख"), adj: t("adjacent", "संलग्न"), hyp: t("hypotenuse", "कर्ण") };
  const colors = { opp: OPP, adj: ADJ, hyp: HYP };
  const value = lengths[use.top] / lengths[use.bottom];

  return (
    <div>
      <Canvas label={t(`Right triangle with a ${here} degree angle at ${stand}. Opposite, adjacent and hypotenuse are labelled from there.`, `समकोण त्रिभुज, ${stand} पर ${here}° का कोण। सम्मुख, संलग्न और कर्ण के नाम वहीं से लिखे हैं।`)}>
        {stand === "A" ? <Arc at={A} start={0} end={angle} /> : <Arc at={C} start={180 + angle} end={270} />}
        <RightAngle at={B} />
        <Side from={A} to={B} color={colors[flat]} dim={dim(flat)} />
        <Side from={B} to={C} color={colors[upright]} dim={dim(upright)} />
        <Side from={A} to={C} color={HYP} dim={dim("hyp")} />
        <Tag at={[320, 346]} color={colors[flat]}>{names[flat]}</Tag>
        <Tag at={[B[0] + 14, (B[1] + C[1]) / 2 + 6]} color={colors[upright]} anchor="start">{names[upright]}</Tag>
        <Tag at={[(A[0] + C[0]) / 2 - 14, (A[1] + C[1]) / 2 - 10]} color={HYP} anchor="end">{names.hyp}</Tag>
        <Tag at={[A[0] - 16, 326]} size={22}>A</Tag>
        <Tag at={[B[0] + 16, 326]} size={22}>B</Tag>
        <Tag at={[C[0] + 4, C[1] - 12]} size={22}>C</Tag>
      </Canvas>
      <Controls>
        <Segments
          label={t("Which angle you stand at", "आप किस कोण पर खड़े हैं")}
          value={stand}
          onChange={setStand}
          options={[{ value: "A", label: t("Stand at A", "A पर खड़े हों") }, { value: "C", label: t("Stand at C", "C पर खड़े हों") }]}
        />
        <Segments
          label={t("Ratio", "अनुपात")}
          value={ratio}
          onChange={setRatio}
          options={[{ value: "sin", label: "sin" }, { value: "cos", label: "cos" }, { value: "tan", label: "tan" }]}
        />
      </Controls>
      <Controls>
        <Slider label={t("Angle A", "कोण A")} value={angle} min={20} max={70} unit="°" onChange={setAngle} />
        <Slider label={t("Hypotenuse", "कर्ण")} value={size} min={4} max={10} unit=" cm" onChange={setSize} />
      </Controls>
      <Readouts
        items={[
          { label: t("Opposite", "सम्मुख भुजा"), value: `${lengths.opp.toFixed(1)} cm`, tone: "a" },
          { label: t("Adjacent", "संलग्न भुजा"), value: `${lengths.adj.toFixed(1)} cm`, tone: "b" },
          { label: t("Hypotenuse", "कर्ण"), value: `${size} cm`, tone: "c" },
          { label: `${ratio} *${stand}*`, value: value.toFixed(3) },
        ]}
      />
      <Says>{t(
        `${ratio} ${here}° = ${names[use.top]} ÷ ${names[use.bottom]} ≈ **${value.toFixed(3)}**. It changes with the angle, and not with the size.`,
        `${ratio} ${here}° = ${names[use.top]} ÷ ${names[use.bottom]} ≈ **${value.toFixed(3)}**। यह कोण के साथ बदलता है, आकार के साथ नहीं।`,
      )}</Says>
    </div>
  );
}

/* ---------- A 20-21-29 triangle with one side missing ---------- */

function MissingSide() {
  const t = useText();
  const A: Point = [180, 300];
  const B: Point = [420, 300];
  const C: Point = [420, 48];
  return (
    <Canvas label={t("Right triangle with adjacent side 20k, hypotenuse 29k and an unknown opposite side.", "समकोण त्रिभुज: संलग्न भुजा 20k, कर्ण 29k, और सम्मुख भुजा अज्ञात।")} height={350}>
      <Arc at={A} start={0} end={(Math.atan2(21, 20) * 180) / Math.PI} />
      <RightAngle at={B} />
      <Side from={A} to={B} color={ADJ} />
      <Side from={B} to={C} color={OPP} />
      <Side from={A} to={C} color={HYP} />
      <Tag at={[300, 334]} color={ADJ} size={22}>20k</Tag>
      <Tag at={[436, 182]} color={OPP} size={22} anchor="start">?</Tag>
      <Tag at={[284, 166]} color={HYP} size={22} anchor="end">29k</Tag>
      <Tag at={[160, 308]} size={22}>A</Tag>
      <Tag at={[440, 308]} size={22}>B</Tag>
      <Tag at={[424, 36]} size={22}>C</Tag>
    </Canvas>
  );
}

/* ---------- Where 30, 45 and 60 come from ---------- */

function Halves() {
  const t = useText();
  const [shape, setShape] = useState<"square" | "triangle">("square");
  return (
    <div>
      {shape === "square" ? (
        <Canvas label={t("A square of side a cut along its diagonal. The diagonal is a root 2 and makes 45 degrees with each side.", "भुजा a का वर्ग विकर्ण पर कटा है। विकर्ण a√2 है और हर भुजा से 45° का कोण बनाता है।")}>
          <rect x="205" y="60" width="230" height="230" fill="var(--board)" stroke="var(--ink-soft)" strokeWidth="2" strokeDasharray="7 6" />
          <path d="M205 290 H435 V60 Z" fill="var(--cyan-wash)" />
          <Arc at={[205, 290]} start={0} end={45} r={52} />
          <Arc at={[435, 60]} start={225} end={270} r={52} />
          <RightAngle at={[435, 290]} />
          <Side from={[205, 290]} to={[435, 290]} color={ADJ} />
          <Side from={[435, 290]} to={[435, 60]} color={OPP} />
          <Side from={[205, 290]} to={[435, 60]} color={HYP} />
          <Tag at={[320, 326]} color={ADJ} size={24}>a</Tag>
          <Tag at={[452, 182]} color={OPP} size={24} anchor="start">a</Tag>
          <Tag at={[302, 166]} color={HYP} size={24} anchor="end">a√2</Tag>
          <Tag at={[284, 274]} size={20}>45°</Tag>
          <Tag at={[412, 142]} size={20}>45°</Tag>
        </Canvas>
      ) : (
        <Canvas label={t("An equilateral triangle of side 2a cut in half. The half has sides a, a root 3 and 2a, and angles 60 and 30 degrees.", "भुजा 2a का समबाहु त्रिभुज आधा कटा है। आधे की भुजाएँ a, a√3 और 2a हैं, और कोण 60° और 30° हैं।")}>
          <path d="M180 300 H460 L320 57.5 Z" fill="var(--board)" stroke="var(--ink-soft)" strokeWidth="2" strokeDasharray="7 6" />
          <path d="M180 300 H320 V57.5 Z" fill="var(--cyan-wash)" />
          <Arc at={[180, 300]} start={0} end={60} r={46} />
          <Arc at={[320, 57.5]} start={240} end={270} r={66} />
          <RightAngle at={[320, 300]} />
          <Side from={[180, 300]} to={[320, 300]} color={ADJ} />
          <Side from={[320, 300]} to={[320, 57.5]} color={OPP} />
          <Side from={[180, 300]} to={[320, 57.5]} color={HYP} />
          <Tag at={[250, 336]} color={ADJ} size={24}>a</Tag>
          <Tag at={[390, 336]} color="var(--ink-soft)" size={24}>a</Tag>
          <Tag at={[336, 210]} color={OPP} size={24} anchor="start">a√3</Tag>
          <Tag at={[232, 170]} color={HYP} size={24} anchor="end">2a</Tag>
          <Tag at={[246, 284]} size={20}>60°</Tag>
          <Tag at={[298, 148]} size={20}>30°</Tag>
        </Canvas>
      )}
      <Controls>
        <Segments
          label={t("Shape to cut", "कौन-सी आकृति काटें")}
          value={shape}
          onChange={setShape}
          options={[{ value: "square", label: t("Half a square: 45°", "आधा वर्ग: 45°") }, { value: "triangle", label: t("Half a triangle: 30° and 60°", "आधा त्रिभुज: 30° और 60°") }]}
        />
      </Controls>
    </div>
  );
}

/* ---------- 0 to 90 with the long side fixed at 1 ---------- */

const ND = "not defined";
const ND_HI = "परिभाषित नहीं";

const EXACT: Record<number, { sin: string; cos: string; tan: string }> = {
  0: { sin: "0", cos: "1", tan: "0" },
  30: { sin: "[[1|2]]", cos: "[[\\r{3}|2]]", tan: "[[1|\\r{3}]]" },
  45: { sin: "[[1|\\r{2}]]", cos: "[[1|\\r{2}]]", tan: "1" },
  60: { sin: "[[\\r{3}|2]]", cos: "[[1|2]]", tan: "\\r{3}" },
  90: { sin: "1", cos: "0", tan: ND },
};

function Sweep() {
  const t = useText();
  const [angle, setAngle] = useState(30);
  const O: Point = [170, 322];
  const r = 280;
  const P: Point = [O[0] + r * Math.cos(rad(angle)), O[1] - r * Math.sin(rad(angle))];
  const foot: Point = [P[0], O[1]];
  const exact = EXACT[angle];
  const show = (name: Ratio) => (exact?.[name] === ND ? t(ND, ND_HI) : exact?.[name] ?? Math[name](rad(angle)).toFixed(3));
  const says =
    angle === 0
      ? t("At 0° the height has closed to nothing. So sin 0° = 0, and the base fills the whole length: cos 0° = 1.", "0° पर ऊँचाई शून्य हो गई। इसलिए sin 0° = 0, और आधार पूरी लंबाई के बराबर है: cos 0° = 1।")
      : angle === 90
        ? t("At 90° the base has closed to nothing. So cos 90° = 0, and tan 90° would divide by 0. It is not defined.", "90° पर आधार शून्य हो गया। इसलिए cos 90° = 0, और tan 90° में 0 से भाग देना पड़ेगा। वह परिभाषित नहीं है।")
        : angle > 75
          ? t("The base is almost gone, so tan is growing very fast.", "आधार लगभग ख़त्म हो गया है, इसलिए tan बहुत तेज़ी से बढ़ रहा है।")
          : t("Open the angle and the height grows while the base shrinks.", "कोण खोलने पर ऊँचाई बढ़ती है और आधार घटता है।");
  return (
    <div>
      <Canvas label={t(`Quarter circle of radius 1 with the angle at ${angle} degrees. The height is sine and the base is cosine.`, `त्रिज्या 1 का चौथाई वृत्त, कोण ${angle}°। ऊँचाई sin है और आधार cos है।`)}>
        <path d={`M${O[0] + r} ${O[1]} A${r} ${r} 0 0 0 ${O[0]} ${O[1] - r}`} fill="none" stroke="var(--ink-soft)" strokeWidth="2" strokeDasharray="5 6" />
        <path d={`M${O[0]} ${O[1]} H${O[0] + r} M${O[0]} ${O[1]} V${O[1] - r}`} stroke="var(--line)" strokeWidth="2" />
        {[0, 30, 45, 60, 90].map((mark) => (
          <g key={mark} opacity={mark === angle ? 1 : 0.55}>
            <circle cx={O[0] + r * Math.cos(rad(mark))} cy={O[1] - r * Math.sin(rad(mark))} r="4" fill="var(--ink-soft)" />
            <text
              x={O[0] + (r + 24) * Math.cos(rad(mark))}
              y={O[1] - (r + 16) * Math.sin(rad(mark)) + (mark === 90 ? 2 : 6)}
              textAnchor="middle"
              style={{ fontSize: "calc(17px * var(--fig-text, 1))" }}
              fill={INK}
            >
              {mark}°
            </text>
          </g>
        ))}
        {angle > 0 && <Arc at={O} start={0} end={angle} r={48} />}
        <Side from={O} to={foot} color={ADJ} />
        <Side from={foot} to={P} color={OPP} />
        <Side from={O} to={P} color={HYP} />
        <circle cx={P[0]} cy={P[1]} r="8" fill={HYP} />
        {angle < 82 && <Tag at={[(O[0] + foot[0]) / 2, 348]} color={ADJ}>cos A</Tag>}
        {angle > 8 && <Tag at={[foot[0] + 12, (foot[1] + P[1]) / 2 + 6]} color={OPP} anchor="start">sin A</Tag>}
        {angle > 12 && <Tag at={[(O[0] + P[0]) / 2 - 14, (O[1] + P[1]) / 2 - 8]} color={HYP} anchor="end">1</Tag>}
      </Canvas>
      <Controls>
        <Slider label={t("Angle A", "कोण A")} value={angle} min={0} max={90} unit="°" onChange={setAngle} />
        <Segments
          label={t("Jump to a special angle", "विशेष कोण पर जाइए")}
          value={String(angle)}
          onChange={(value) => setAngle(Number(value))}
          options={[0, 30, 45, 60, 90].map((mark) => ({ value: String(mark), label: `${mark}°` }))}
        />
      </Controls>
      <Readouts
        items={[
          { label: "sin *A*", value: show("sin"), tone: "a" },
          { label: "cos *A*", value: show("cos"), tone: "b" },
          { label: "tan *A*", value: show("tan") },
        ]}
      />
      <Says>{says}</Says>
    </div>
  );
}

/* ---------- The value table, with recall ---------- */

const ANGLES = [0, 30, 45, 60, 90];
const ROWS: { name: string; values: string[] }[] = [
  ...(["sin", "cos", "tan"] as const).map((name) => ({ name, values: ANGLES.map((angle) => EXACT[angle][name]) })),
  { name: "cosec", values: [ND, "2", "\\r{2}", "[[2|\\r{3}]]", "1"] },
  { name: "sec", values: ["1", "[[2|\\r{3}]]", "\\r{2}", "2", ND] },
  { name: "cot", values: [ND, "\\r{3}", "1", "[[1|\\r{3}]]", "0"] },
];

function ValueTable() {
  const t = useText();
  const [recall, setRecall] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div>
      <div className={`${styles.tableWrap} ${styles.values}`} tabIndex={0} role="region" aria-label={t("Values of the six ratios", "छह अनुपातों के मान")}>
        <table>
          <thead>
            <tr>
              <th scope="col"><Rich>*A*</Rich></th>
              {ANGLES.map((angle) => <th key={angle} scope="col">{angle}°</th>)}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.name}>
                <th scope="row"><Rich>{`${row.name} *A*`}</Rich></th>
                {row.values.map((value, index) => {
                  const id = `${row.name}${ANGLES[index]}`;
                  return (
                    <td key={id}>
                      {recall && !open.includes(id) ? (
                        <button type="button" aria-label={t(`Show ${row.name} ${ANGLES[index]} degrees`, `${row.name} ${ANGLES[index]}° का मान दिखाइए`)} onClick={() => setOpen([...open, id])}>?</button>
                      ) : (
                        <Rich>{value === ND ? t(ND, ND_HI) : value}</Rich>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Controls>
        <button
          type="button"
          className="chip"
          aria-pressed={recall}
          onClick={() => {
            setRecall(!recall);
            setOpen([]);
          }}
        >
          {recall ? t("Show the table", "सारणी दिखाइए") : t("Hide and recall", "छिपाकर याद कीजिए")}
        </button>
      </Controls>
    </div>
  );
}

/* ---------- Ladder on a wall ---------- */

function Ladder() {
  const t = useText();
  const foot: Point = [255, 318];
  const top: Point = [395, 318 - 140 * Math.sqrt(3)];
  const rungs = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  return (
    <Canvas label={t("A 6 metre ladder leans on a brick wall and makes 60 degrees with the ground. The height it reaches is unknown.", "6 मीटर की सीढ़ी दीवार पर टिकी है और ज़मीन से 60° का कोण बनाती है। ऊँचाई अज्ञात है।")}>
      <rect width="640" height="360" fill="#e3f3f6" />
      <rect x="402" y="20" width="238" height="298" fill="#e2a783" />
      <g stroke="#f4d9c6" strokeWidth="2.5">
        {[50, 80, 110, 140, 170, 200, 230, 260, 290].map((y, row) => (
          <g key={y}>
            <line x1="402" y1={y} x2="640" y2={y} />
            {[0, 1, 2, 3].map((col) => (
              <line key={col} x1={432 + col * 60 + (row % 2) * 30} y1={y} x2={432 + col * 60 + (row % 2) * 30} y2={y - 30} />
            ))}
          </g>
        ))}
      </g>
      <rect x="520" y="86" width="74" height="92" rx="4" fill="#fff" />
      <rect x="527" y="93" width="28" height="78" fill="#9fd3e0" />
      <rect x="559" y="93" width="28" height="78" fill="#9fd3e0" />
      <rect x="512" y="176" width="90" height="10" rx="3" fill="#8f4a2b" />
      <rect y="318" width="640" height="42" fill="#7bb588" />
      <Arc at={foot} start={0} end={60} r={56} />
      <g stroke="#8a5a2b" strokeLinecap="round">
        {[-9, 9].map((shift) => (
          <line key={shift} x1={foot[0] + shift * 0.87} y1={foot[1] + shift * 0.5 - 4} x2={top[0] + shift * 0.87} y2={top[1] + shift * 0.5} strokeWidth="6" />
        ))}
        {rungs.map((t) => {
          const x = foot[0] + (top[0] - foot[0]) * t;
          const y = foot[1] + (top[1] - foot[1]) * t;
          return <line key={t} x1={x - 8} y1={y - 4.5} x2={x + 8} y2={y + 4.5} strokeWidth="4" />;
        })}
      </g>
      <Side from={[foot[0], 322]} to={[398, 322]} color={ADJ} />
      <Side from={[402, 318]} to={[402, top[1]]} color={OPP} />
      <Tag at={[302, 176]} color={HYP} size={24} anchor="end">6 m</Tag>
      <Tag at={[416, 206]} color={OPP} size={24} anchor="start">{t("height?", "ऊँचाई?")}</Tag>
      <Tag at={[328, 350]} color={ADJ} size={22}>{t("distance?", "दूरी?")}</Tag>
      <Tag at={[326, 302]} size={20}>60°</Tag>
    </Canvas>
  );
}

/* ---------- sin² + cos² fills one square ---------- */

function Identity() {
  const t = useText();
  const [angle, setAngle] = useState(40);
  const sin = Math.sin(rad(angle));
  const cos = Math.cos(rad(angle));
  const A: Point = [50, 300];
  const B: Point = [A[0] + 230 * cos, 300];
  const C: Point = [B[0], 300 - 230 * sin];
  const box = 230;
  const sinH = box * sin * sin;
  const cosH = box - sinH;
  const sinText = (sin * sin).toFixed(2);
  // Taken from 1 so the two rounded parts never add to 0.99 or 1.01.
  const cosText = (1 - Number(sinText)).toFixed(2);
  return (
    <div>
      <Canvas label={t(`Right triangle with long side 1 beside a unit square. Sine squared fills ${sinText} of the square and cosine squared fills ${cosText}.`, `कर्ण 1 वाला समकोण त्रिभुज और भुजा 1 का वर्ग। वर्ग का ${sinText} भाग sin² है और ${cosText} भाग cos² है।`)}>
        <Arc at={A} start={0} end={angle} />
        <RightAngle at={B} />
        <Side from={A} to={B} color={ADJ} />
        <Side from={B} to={C} color={OPP} />
        <Side from={A} to={C} color={HYP} />
        <Tag at={[(A[0] + B[0]) / 2, 332]} color={ADJ}>cos A</Tag>
        <Tag at={[B[0] + 12, (B[1] + C[1]) / 2 + 6]} color={OPP} anchor="start">sin A</Tag>
        <Tag at={[(A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 10]} color={HYP} anchor="end">1</Tag>

        <rect x="370" y={70} width={box} height={sinH} fill={OPP} />
        <rect x="370" y={70 + sinH} width={box} height={cosH} fill={ADJ} />
        <rect x="370" y="70" width={box} height={box} fill="none" stroke={INK} strokeWidth="3" />
        <text x="485" y={70 + sinH / 2 + 7} textAnchor="middle" style={{ fontSize: "calc(20px * var(--fig-text, 1))" }} fontWeight="700" fill="#fff">sin²A = {sinText}</text>
        <text x="485" y={70 + sinH + cosH / 2 + 7} textAnchor="middle" style={{ fontSize: "calc(20px * var(--fig-text, 1))" }} fontWeight="700" fill="#fff">cos²A = {cosText}</text>
        <Tag at={[485, 54]}>1</Tag>
        <Tag at={[616, 191]}>1</Tag>
      </Canvas>
      <Controls>
        <Slider label={t("Angle A", "कोण A")} value={angle} min={20} max={70} unit="°" onChange={setAngle} />
      </Controls>
      <Says>{t(`${sinText} + ${cosText} = **1**, whatever the angle.`, `${sinText} + ${cosText} = **1**, कोण चाहे कुछ भी हो।`)}</Says>
    </div>
  );
}

export const trigFigures: Record<string, ComponentType> = {
  "trig-hero": Hero,
  "trig-sides": Sides,
  "trig-missing-side": MissingSide,
  "trig-halves": Halves,
  "trig-sweep": Sweep,
  "trig-table": ValueTable,
  "trig-ladder": Ladder,
  "trig-identity": Identity,
};
