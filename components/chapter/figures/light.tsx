"use client";

import { useId, useState, type ComponentType, type ReactNode } from "react";
import { Canvas, Controls, Readouts, Says, Segments, Slider } from "./ui";

const RAY = "var(--tone-light)";
const OBJECT = "var(--tone-a)";
const IMAGE = "var(--tone-b)";
const GLASS = "var(--tone-c)";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;
/** 3.0 becomes "3", and negatives get a true minus sign. */
const num = (value: number, places = 1) => String(Number(value.toFixed(places))).replace("-", "−");
const signed = (value: number, places = 1) => (value > 0 ? "+" : "") + num(value, places);

function useSvgId() {
  return `light${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
  fill = "var(--ink)",
  size = 16,
  bold,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  fill?: string;
  size?: number;
  bold?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      style={{ fontSize: `calc(${size}px * var(--fig-text, 1))` }}
      fontWeight={bold ? 700 : 500}
      fill={fill}
      stroke="var(--card)"
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

/** A light ray with its arrowhead part of the way along, pointing the way the light goes. */
function Ray({ x1, y1, x2, y2, at = 0.5 }: { x1: number; y1: number; x2: number; y2: number; at?: number }) {
  const angle = deg(Math.atan2(y2 - y1, x2 - x1));
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={RAY} strokeWidth={3} strokeLinecap="round" />
      <path
        d="M-7 -7 L8 0 L-7 7 Z"
        fill={RAY}
        transform={`translate(${x1 + (x2 - x1) * at} ${y1 + (y2 - y1) * at}) rotate(${angle})`}
      />
    </g>
  );
}

function Dashed({ x1, y1, x2, y2, stroke = RAY }: { x1: number; y1: number; x2: number; y2: number; stroke?: string }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={2} strokeDasharray="6 6" />;
}

/** An upright or inverted arrow standing on the principal axis. */
function Standing({ x, axis, tip, color, virtual }: { x: number; axis: number; tip: number; color: string; virtual?: boolean }) {
  const way = tip < axis ? 1 : -1;
  const head = Math.min(12, Math.abs(axis - tip) * 0.6);
  return (
    <g>
      <line
        x1={x}
        y1={axis}
        x2={x}
        y2={tip + way * head * 0.8}
        stroke={color}
        strokeWidth={5}
        strokeDasharray={virtual ? "7 4" : undefined}
      />
      <path d={`M${x} ${tip} l${-head * 0.67} ${way * head} h${head * 1.34} Z`} fill={color} />
    </g>
  );
}

/** Arc between the normal and a ray. `up` and `right` say which quadrant the ray lies in. */
function AngleMark({ x, y, angle, up, right, name }: { x: number; y: number; angle: number; up: boolean; right: boolean; name: string }) {
  if (angle < 1) return null;
  const sx = right ? 1 : -1;
  const sy = up ? -1 : 1;
  const r = 50;
  // Small angles leave no room inside, so the letter moves to the far side of the ray.
  const place = rad(angle < 24 ? angle + 9 : angle / 2);
  const far = angle < 24 ? 100 : 72;
  return (
    <g>
      <path
        d={`M${x} ${y + sy * r} A${r} ${r} 0 0 ${right === up ? 1 : 0} ${x + sx * r * Math.sin(rad(angle))} ${y + sy * r * Math.cos(rad(angle))}`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth={2}
      />
      <Label x={x + sx * far * Math.sin(place)} y={y + sy * far * Math.cos(place) + 6} size={19} bold>
        {name}
      </Label>
    </g>
  );
}

/* ---------- Lake at sunset ---------- */

function LakeHero() {
  const id = useSvgId();
  const shore = 232;
  const pines = [14, 44, 70, 102, 508, 540, 566, 600, 628];
  return (
    <Canvas label="A lake at sunset. The sun, hills, trees and a sailing boat are all reflected in the still water." height={420}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b3a78" />
          <stop offset="0.45" stopColor="#a8578c" />
          <stop offset="0.8" stopColor="#f58a5b" />
          <stop offset="1" stopColor="#ffd08a" />
        </linearGradient>
        <linearGradient id={`${id}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b2c5e" stopOpacity="0.12" />
          <stop offset="1" stopColor="#101c4a" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.3" stopColor="#ffdd8a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffb066" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}above`}>
          <rect width="640" height={shore} />
        </clipPath>
        <g id={`${id}scene`} clipPath={`url(#${id}above)`}>
          <rect width="640" height={shore} fill={`url(#${id}sky)`} />
          <circle cx="330" cy="164" r="130" fill={`url(#${id}glow)`} />
          <circle cx="330" cy="164" r="32" fill="#fff6d6" />
          <g fill="#ffd9c2" opacity="0.55">
            <path d="M70 66 q36 -18 74 -4 q34 -12 62 6 q-68 10 -136 -2Z" />
            <path d="M440 52 q40 -16 80 0 q30 -6 52 8 q-70 8 -132 -8Z" />
          </g>
          <path d={`M0 ${shore} V160 L70 108 L128 152 L196 92 L286 176 L352 ${shore}Z`} fill="#6d4a86" />
          <path d="M196 92 L222 117 L204 122 L192 114 L178 122 L172 114Z" fill="#f6c9b8" />
          <path d={`M330 ${shore} L420 142 L470 172 L548 84 L640 162 V${shore}Z`} fill="#5b3f7c" />
          <path d="M548 84 L572 104 L556 110 L544 104 L528 108Z" fill="#f6c9b8" />
          <path d={`M0 ${shore} V200 Q90 176 190 212 Q320 236 430 210 Q550 178 640 204 V${shore}Z`} fill="#33265c" />
          <g fill="#1d1a44">
            {pines.map((x, index) => {
              const h = 46 + ((index * 17) % 26);
              return (
                <path
                  key={x}
                  d={`M${x} ${shore - h} l${h * 0.18} ${h * 0.36} h-5 l${h * 0.16} ${h * 0.32} h-6 l9 ${h * 0.32} h-${h * 0.34 + 20} l9 -${h * 0.32} h-6 l${h * 0.16} -${h * 0.32} h-5Z`}
                />
              );
            })}
          </g>
          <g>
            <path d={`M396 ${shore - 12} h66 l-10 12 h-44Z`} fill="#3b1c3f" />
            <path d={`M428 ${shore - 88} V${shore - 12}`} stroke="#3b1c3f" strokeWidth="3" />
            <path d={`M432 ${shore - 86} Q464 ${shore - 50} 460 ${shore - 18} H432Z`} fill="#fff1dc" />
            <path d={`M424 ${shore - 74} Q404 ${shore - 44} 402 ${shore - 18} H424Z`} fill="#f7b58c" />
          </g>
        </g>
      </defs>
      <use href={`#${id}scene`} />
      <use href={`#${id}scene`} transform={`translate(0 ${shore * 2}) scale(1 -1)`} />
      <rect y={shore} width="640" height={420 - shore} fill={`url(#${id}water)`} />
      <g stroke="#ffe3b0" strokeLinecap="round" strokeWidth="2.5">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => {
          const half = 18 + ((row * 23) % 31) + row * 2;
          const shift = row % 2 ? 9 : -7;
          return (
            <line key={row} x1={330 + shift - half} x2={330 + shift + half} y1={shore + 14 + row * 17} y2={shore + 14 + row * 17} opacity={0.75 - row * 0.06} />
          );
        })}
      </g>
      <g stroke="#c9b6e8" strokeLinecap="round" strokeWidth="2" opacity="0.35">
        <path d="M40 272 h70 M150 300 h54 M60 338 h96 M180 376 h60 M500 290 h78 M540 326 h66 M446 360 h84 M34 398 h74 M560 396 h58" />
      </g>
      <line y1={shore} y2={shore} x2="640" stroke="#ffd9a0" strokeWidth="1.5" opacity="0.6" />
      <g fill="none" stroke="#2b1f4f" strokeWidth="2.5" strokeLinecap="round">
        <path d="M232 62 q8 -8 14 0 q7 -8 15 -1 M270 82 q6 -6 11 0 q5 -6 11 -1 M214 92 q5 -5 9 0 q5 -5 9 -1" />
      </g>
    </Canvas>
  );
}

/* ---------- Laws of reflection ---------- */

function ReflectionLaws() {
  const [angle, setAngle] = useState(40);
  const x = 320;
  const y = 290;
  const dx = 235 * Math.sin(rad(angle));
  const dy = 235 * Math.cos(rad(angle));
  return (
    <div>
      <Canvas label={`A ray hits a flat mirror at ${angle} degrees from the normal and leaves at ${angle} degrees on the other side.`} height={335}>
        <g stroke="var(--ink-soft)" strokeWidth="2">
          {Array.from({ length: 24 }, (_, index) => (
            <line key={index} x1={84 + index * 21} y1={y + 4} x2={72 + index * 21} y2={y + 18} />
          ))}
        </g>
        <line x1="70" y1={y + 2} x2="570" y2={y + 2} stroke={GLASS} strokeWidth="5" />
        <Dashed x1={x} y1={y} x2={x} y2={30} stroke="var(--ink-soft)" />
        {angle === 0 ? (
          <>
            <Ray x1={x - 4} y1={y - 235} x2={x - 4} y2={y} at={0.4} />
            <Ray x1={x + 4} y1={y} x2={x + 4} y2={y - 235} at={0.4} />
          </>
        ) : (
          <>
            <Ray x1={x - dx} y1={y - dy} x2={x} y2={y} at={0.45} />
            <Ray x1={x} y1={y} x2={x + dx} y2={y - dy} at={0.6} />
          </>
        )}
        <AngleMark x={x} y={y} angle={angle} up right={false} name="i" />
        <AngleMark x={x} y={y} angle={angle} up right name="r" />
        <Label x={x} y={22}>Normal</Label>
        <Label x={76} y={y - 10} anchor="start" fill={GLASS}>Mirror</Label>
      </Canvas>
      <Controls>
        <Slider label="Angle of incidence" value={angle} min={0} max={75} unit="°" onChange={setAngle} />
      </Controls>
      <Readouts
        items={[
          { label: "Angle of incidence, i", value: `${angle}°` },
          { label: "Angle of reflection, r", value: `${angle}°` },
          { label: "Ray to mirror surface", value: `${90 - angle}°`, tone: "c" },
        ]}
      />
      <Says>
        {angle === 0
          ? "The ray comes in along the normal, so it goes straight back the way it came."
          : `The ray leaves at ${angle}°, the same angle it came in at. Both are measured from the normal.`}
      </Says>
    </div>
  );
}

/* ---------- Shared by the mirror and lens labs ---------- */

type Picture = { v: number | null; m: number; size: string; kind: string; stands: string };

/** One 12 cm focal length for both labs, so mirrors and lenses are easy to compare. */
const FOCAL = 12;
const TALL = 36;

function describe(v: number | null, m: number, real: boolean): Picture {
  const grown = Math.abs(m);
  const size = Math.abs(grown - 1) < 0.005 ? "same size" : grown > 1 ? "larger" : "smaller";
  return { v, m, size, kind: real ? "real" : "virtual", stands: m < 0 ? "inverted" : "erect" };
}

export function mirrorImage(distance: number, f: number): Picture {
  const u = -distance;
  if (u === f) return describe(null, 0, true);
  const v = 1 / (1 / f - 1 / u);
  return describe(v, -v / u, v < 0);
}

export function lensImage(distance: number, f: number): Picture {
  const u = -distance;
  if (distance === f) return describe(null, 0, true);
  const v = 1 / (1 / f + 1 / u);
  return describe(v, v / u, v > 0);
}

function LabReadouts({ distance, picture }: { distance: number; picture: Picture }) {
  const none = picture.v === null;
  return (
    <Readouts
      items={[
        { label: "Object distance, *u*", value: `−${distance} cm`, tone: "a" },
        { label: "Image distance, *v*", value: none ? "at infinity" : `${signed(picture.v!)} cm`, tone: "b" },
        { label: "Magnification, *m*", value: none ? "not defined" : signed(picture.m, 2), tone: "b" },
        { label: "Image", value: none ? "none formed" : `${picture.kind}, ${picture.stands}, ${picture.size}` },
      ]}
    />
  );
}

/** Dots with letters on the principal axis. */
function Marks({ axis, points }: { axis: number; points: { x: number; name: string; nudge?: number }[] }) {
  return points.map((point) => (
    <g key={`${point.name}${point.x}`}>
      <circle cx={point.x} cy={axis} r={4} fill="var(--ink)" />
      <Label x={point.x + (point.nudge ?? 0)} y={axis + 22} bold>{point.name}</Label>
    </g>
  ));
}

const AXIS = 180;
const inside = (x: number, y: number) => x >= 8 && x <= 632 && y >= 8 && y <= 352;

/** Arrow plus name for the image, or a note when it falls outside the drawing. */
function ImageArrow({ x, picture }: { x: number; picture: Picture }) {
  if (picture.v === null) return null;
  const tip = AXIS - picture.m * TALL;
  if (!inside(x, tip)) return null;
  // Keep the name clear of the axis letters when the image is short.
  const nameY = picture.m > 0 ? tip - 8 : Math.max(tip + 20, AXIS + 44);
  return (
    <>
      <Standing x={x} axis={AXIS} tip={tip} color={IMAGE} virtual={picture.kind === "virtual"} />
      <Label x={Math.min(610, Math.max(30, x))} y={Math.min(352, Math.max(18, nameY))} fill={IMAGE} bold>Image</Label>
    </>
  );
}

function labSays(distance: number, picture: Picture, x: number, tool: "mirror" | "lens") {
  if (picture.v === null) {
    return "The object is exactly at F. The rays leave parallel to each other, so they never meet and no image forms at any fixed distance.";
  }
  const nature = `The image is **${picture.kind}, ${picture.stands} and ${picture.size}**${picture.size === "same size" ? " as the object" : picture.size === "larger" || picture.size === "smaller" ? " than the object" : ""}.`;
  if (!inside(x, AXIS - picture.m * TALL)) {
    return `${nature} It is too ${inside(x, AXIS) ? "tall" : "far away"} to fit in this drawing: it forms ${num(Math.abs(picture.v))} cm from the ${tool}.`;
  }
  return picture.kind === "real"
    ? `${nature} The rays really meet, so a screen placed there would catch it.`
    : `${nature} The rays spread out. The dashed lines show where they seem to come from.`;
}

/* ---------- Mirror lab ---------- */

function MirrorLab() {
  const id = useSvgId();
  const [shape, setShape] = useState<"concave" | "convex">("concave");
  const [distance, setDistance] = useState(30);
  const plane = 440;
  const scale = 6;
  const f = shape === "concave" ? -FOCAL : FOCAL;
  const picture = mirrorImage(distance, f);
  const ox = plane - distance * scale;
  const top = AXIS - TALL;
  const ix = plane + (picture.v ?? 0) * scale;
  const iy = AXIS - picture.m * TALL;
  const edge = -10;
  // Reflected rays: one through F (or away from it), one mirrored at the pole.
  const first = (x: number) => top + (TALL / (f * scale)) * (x - plane);
  const second = (x: number) => AXIS - (TALL / (distance * scale)) * (x - plane);
  const bulge = shape === "concave" ? -18 : 18;
  const surface = `M${plane + bulge} 30 Q${plane - bulge} ${AXIS} ${plane + bulge} 330`;
  return (
    <div>
      <Canvas label={`Ray diagram for a ${shape} mirror with the object ${distance} centimetres away.`}>
        <defs>
          <clipPath id={id}><rect width="640" height="360" /></clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <rect x={plane} width={640 - plane} height="360" fill="var(--surface)" />
          <Label x={632} y={346} anchor="end" size={15} fill="var(--ink-soft)">Behind the mirror</Label>
          <line x1="0" y1={AXIS} x2="640" y2={AXIS} stroke="var(--ink-soft)" strokeWidth="1.5" />
          <path d={surface} transform="translate(5 0)" fill="none" stroke="var(--line)" strokeWidth="8" />
          <path d={surface} fill="none" stroke={GLASS} strokeWidth="5" />
          {picture.kind === "virtual" && (
            <>
              <Dashed x1={plane} y1={top} x2={ix} y2={iy} />
              <Dashed x1={plane} y1={AXIS} x2={ix} y2={iy} />
            </>
          )}
          <Ray x1={ox} y1={top} x2={plane} y2={top} />
          <Ray x1={ox} y1={top} x2={plane} y2={AXIS} at={0.6} />
          <Ray x1={plane} y1={top} x2={edge} y2={first(edge)} at={0.28} />
          <Ray x1={plane} y1={AXIS} x2={edge} y2={second(edge)} at={0.28} />
          <Standing x={ox} axis={AXIS} tip={top} color={OBJECT} />
          <ImageArrow x={ix} picture={picture} />
          <Marks
            axis={AXIS}
            points={[
              { x: plane, name: "P", nudge: 15 },
              { x: plane + f * scale, name: "F" },
              { x: plane + 2 * f * scale, name: "C" },
            ]}
          />
          <Label x={Math.max(32, ox)} y={top - 9} fill={OBJECT} bold>Object</Label>
        </g>
      </Canvas>
      <Controls>
        <Segments
          label="Kind of mirror"
          options={[{ value: "concave", label: "Concave" }, { value: "convex", label: "Convex" }]}
          value={shape}
          onChange={setShape}
        />
        <Slider label="Object distance" value={distance} min={4} max={60} unit=" cm" onChange={setDistance} />
      </Controls>
      <LabReadouts distance={distance} picture={picture} />
      <Says>{labSays(distance, picture, ix, "mirror")}</Says>
    </div>
  );
}

/* ---------- Lens lab ---------- */

function LensLab() {
  const id = useSvgId();
  const [shape, setShape] = useState<"convex" | "concave">("convex");
  const [distance, setDistance] = useState(30);
  const plane = 320;
  const scale = 5;
  const f = shape === "convex" ? FOCAL : -FOCAL;
  const picture = lensImage(distance, f);
  const ox = plane - distance * scale;
  const top = AXIS - TALL;
  const ix = plane + (picture.v ?? 0) * scale;
  const iy = AXIS - picture.m * TALL;
  const edge = 650;
  const first = (x: number) => top + (TALL / (f * scale)) * (x - plane);
  const second = (x: number) => AXIS + (TALL / (distance * scale)) * (x - plane);
  const body =
    shape === "convex"
      ? `M${plane} 36 Q${plane + 30} ${AXIS} ${plane} 324 Q${plane - 30} ${AXIS} ${plane} 36Z`
      : `M${plane - 16} 36 H${plane + 16} Q${plane - 8} ${AXIS} ${plane + 16} 324 H${plane - 16} Q${plane + 8} ${AXIS} ${plane - 16} 36Z`;
  return (
    <div>
      <Canvas label={`Ray diagram for a ${shape} lens with the object ${distance} centimetres away.`}>
        <defs>
          <clipPath id={id}><rect width="640" height="360" /></clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <line x1="0" y1={AXIS} x2="640" y2={AXIS} stroke="var(--ink-soft)" strokeWidth="1.5" />
          <path d={body} fill={GLASS} fillOpacity="0.16" stroke={GLASS} strokeWidth="2.5" />
          <Dashed x1={plane} y1={36} x2={plane} y2={324} stroke={GLASS} />
          {picture.kind === "virtual" && (
            <>
              <Dashed x1={plane} y1={top} x2={ix} y2={iy} />
              <Dashed x1={plane} y1={AXIS} x2={ix} y2={iy} />
            </>
          )}
          <Ray x1={ox} y1={top} x2={plane} y2={top} />
          <Ray x1={ox} y1={top} x2={plane} y2={AXIS} at={0.6} />
          <Ray x1={plane} y1={top} x2={edge} y2={first(edge)} at={0.28} />
          <Ray x1={plane} y1={AXIS} x2={edge} y2={second(edge)} at={0.28} />
          <Standing x={ox} axis={AXIS} tip={top} color={OBJECT} />
          <ImageArrow x={ix} picture={picture} />
          <Marks
            axis={AXIS}
            points={[
              { x: plane - 2 * FOCAL * scale, name: "2F" },
              { x: plane - FOCAL * scale, name: "F" },
              { x: plane, name: "O" },
              { x: plane + FOCAL * scale, name: "F" },
              { x: plane + 2 * FOCAL * scale, name: "2F" },
            ]}
          />
          <Label x={Math.max(32, ox)} y={top - 9} fill={OBJECT} bold>Object</Label>
        </g>
      </Canvas>
      <Controls>
        <Segments
          label="Kind of lens"
          options={[{ value: "convex", label: "Convex" }, { value: "concave", label: "Concave" }]}
          value={shape}
          onChange={setShape}
        />
        <Slider label="Object distance" value={distance} min={4} max={60} unit=" cm" onChange={setDistance} />
      </Controls>
      <LabReadouts distance={distance} picture={picture} />
      <Says>{labSays(distance, picture, ix, "lens")}</Says>
    </div>
  );
}

/* ---------- Sign convention ---------- */

function Signs() {
  const pole = 380;
  const axis = 175;
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" />
      <path d="M-9 -7 L5 0 L-9 7 Z" fill={color} transform={`translate(${x2} ${y2}) rotate(${deg(Math.atan2(y2 - y1, x2 - x1))})`} />
    </g>
  );
  return (
    <Canvas label="Sign convention. Distances from the pole are negative to the left, where the object stands, and positive to the right. Heights are positive above the axis and negative below it." height={340}>
      <rect x="0" y="0" width={pole} height="340" fill={OBJECT} fillOpacity="0.06" />
      <rect x={pole} y="0" width={640 - pole} height="340" fill={IMAGE} fillOpacity="0.08" />
      <line x1="16" y1={axis} x2="624" y2={axis} stroke="var(--ink-soft)" strokeWidth="1.5" />
      <path d={`M${pole - 18} 40 Q${pole + 18} ${axis} ${pole - 18} 310`} fill="none" stroke={GLASS} strokeWidth="5" />
      <circle cx={pole} cy={axis} r="5" fill="var(--ink)" />
      <Label x={pole + 14} y={axis + 24} bold>P</Label>
      <Ray x1={24} y1={60} x2={190} y2={60} />
      <Label x={107} y={42}>Light travels this way</Label>
      <Standing x={130} axis={axis} tip={axis - 70} color={OBJECT} />
      <Label x={130} y={axis + 24} fill={OBJECT} bold>Object</Label>
      {arrow(pole - 6, 250, 40, 250, OBJECT)}
      <Label x={205} y={280} fill={OBJECT} bold>Against the light: negative −</Label>
      {arrow(pole + 6, 250, 610, 250, IMAGE)}
      <Label x={508} y={280} fill={IMAGE} bold>With the light: positive +</Label>
      {arrow(480, axis - 4, 480, 80, "var(--ink)")}
      <Label x={496} y={110} anchor="start">Above: +</Label>
      {arrow(480, axis + 4, 480, 226, "var(--ink)")}
      <Label x={496} y={212} anchor="start">Below: −</Label>
    </Canvas>
  );
}

/* ---------- Refraction ---------- */

const MEDIA = {
  water: { name: "Water", n: 1.33 },
  glass: { name: "Glass", n: 1.5 },
  diamond: { name: "Diamond", n: 2.42 },
};

export const refracted = (angle: number, n: number) => deg(Math.asin(Math.sin(rad(angle)) / n));

function Refraction() {
  const [angle, setAngle] = useState(50);
  const [medium, setMedium] = useState<keyof typeof MEDIA>("water");
  const { name, n } = MEDIA[medium];
  const r = refracted(angle, n);
  const x = 320;
  const y = 180;
  const long = 172;
  return (
    <div>
      <Canvas label={`Light passes from air into ${name.toLowerCase()} at ${angle} degrees and bends to ${num(r)} degrees from the normal.`}>
        <rect y={y} width="640" height="180" fill={GLASS} fillOpacity={0.08 + (n - 1) * 0.12} />
        <line x1="0" y1={y} x2="640" y2={y} stroke={GLASS} strokeWidth="3" />
        <Dashed x1={x} y1={8} x2={x} y2={352} stroke="var(--ink-soft)" />
        {angle > 0 && (
          <Dashed x1={x} y1={y} x2={x + long * Math.sin(rad(angle))} y2={y + long * Math.cos(rad(angle))} stroke="var(--ink-soft)" />
        )}
        <Ray x1={x - long * Math.sin(rad(angle))} y1={y - long * Math.cos(rad(angle))} x2={x} y2={y} at={0.4} />
        <Ray x1={x} y1={y} x2={x + long * Math.sin(rad(r))} y2={y + long * Math.cos(rad(r))} at={0.72} />
        <AngleMark x={x} y={y} angle={angle} up right={false} name="i" />
        <AngleMark x={x} y={y} angle={r} up={false} right name="r" />
        <Label x={18} y={30} anchor="start" bold>Air</Label>
        <Label x={18} y={342} anchor="start" bold fill={GLASS}>{name}</Label>
        <Label x={622} y={30} anchor="end" size={15} fill="var(--ink-soft)">Dashed line: path with no bending</Label>
      </Canvas>
      <Controls>
        <Segments
          label="Second medium"
          options={[
            { value: "water", label: "Water" },
            { value: "glass", label: "Glass" },
            { value: "diamond", label: "Diamond" },
          ]}
          value={medium}
          onChange={setMedium}
        />
        <Slider label="Angle of incidence" value={angle} min={0} max={80} unit="°" onChange={setAngle} />
      </Controls>
      <Readouts
        items={[
          { label: "Angle of refraction, r", value: `${num(r)}°` },
          { label: "[[sin i|sin r]]", value: angle === 0 ? "not defined at 0°" : n.toFixed(2), tone: "c" },
          { label: `Speed of light in ${name.toLowerCase()}`, value: `${(3 / n).toFixed(2)} × 10^{8} m/s` },
        ]}
      />
      <Says>
        {angle === 0
          ? "The light goes in along the normal. It slows down, but it does not bend."
          : `The ray bends towards the normal, from ${angle}° to ${num(r)}°. Change the angle: the ratio stays at ${n.toFixed(2)}.`}
      </Says>
    </div>
  );
}

/* ---------- Glass slab ---------- */

const SLAB = { n: 1.5, px: 120, cm: 6 };

/** Sideways shift in cm for light crossing the 6 cm slab. */
export function slabShift(angle: number) {
  const r = rad(refracted(angle, SLAB.n));
  return (SLAB.cm * Math.sin(rad(angle) - r)) / Math.cos(r);
}

function GlassSlab() {
  const [angle, setAngle] = useState(50);
  const r = refracted(angle, SLAB.n);
  const sin = Math.sin(rad(angle));
  const cos = Math.cos(rad(angle));
  const x = 220;
  const topY = 120;
  const lowY = topY + SLAB.px;
  const exit = x + SLAB.px * Math.tan(rad(r));
  const into = Math.min(95 / cos, 200);
  const out = Math.min(95 / cos, 250);
  const straight = Math.min(215 / cos, 400);
  const along = (exit - x) * sin + SLAB.px * cos;
  const foot = { x: x + along * sin, y: topY + along * cos };
  return (
    <div>
      <Canvas label={`Light crosses a glass slab. It enters at ${angle} degrees and leaves at ${angle} degrees, shifted sideways.`}>
        <rect x="60" y={topY} width="520" height={SLAB.px} fill={GLASS} fillOpacity="0.14" stroke={GLASS} strokeWidth="2.5" />
        <Label x={564} y={topY + 26} anchor="end" fill={GLASS} bold>Glass slab</Label>
        <Dashed x1={x} y1={topY - 80} x2={x} y2={topY + 64} stroke="var(--ink-soft)" />
        <Dashed x1={exit} y1={lowY - 64} x2={exit} y2={lowY + 84} stroke="var(--ink-soft)" />
        <Dashed x1={x} y1={topY} x2={x + straight * sin} y2={topY + straight * cos} stroke="var(--ink-soft)" />
        <line x1={exit} y1={lowY} x2={foot.x} y2={foot.y} stroke={IMAGE} strokeWidth="4" />
        <Ray x1={x - into * sin} y1={topY - into * cos} x2={x} y2={topY} at={0.4} />
        <Ray x1={x} y1={topY} x2={exit} y2={lowY} at={0.6} />
        <Ray x1={exit} y1={lowY} x2={exit + out * sin} y2={lowY + out * cos} at={0.65} />
        <Label x={x - 72 * Math.sin(rad(angle / 2))} y={topY - 72 * Math.cos(rad(angle / 2)) + 6} size={19} bold>i</Label>
        <Label x={exit + 72 * Math.sin(rad(angle / 2))} y={lowY + 72 * Math.cos(rad(angle / 2)) + 6} size={19} bold>e</Label>
        <Label x={foot.x + 14} y={foot.y - 4} anchor="start" fill={IMAGE} bold>Shift</Label>
      </Canvas>
      <Controls>
        <Slider label="Angle of incidence" value={angle} min={20} max={70} unit="°" onChange={setAngle} />
      </Controls>
      <Readouts
        items={[
          { label: "Angle inside the glass", value: `${num(r)}°` },
          { label: "Angle of emergence, e", value: `${angle}°` },
          { label: "Sideways shift, slab 6 cm thick", value: `${num(slabShift(angle))} cm`, tone: "b" },
        ]}
      />
      <Says>
        {`The ray comes out at ${angle}°, parallel to the way it went in, but moved sideways. A steeper slant gives a bigger shift.`}
      </Says>
    </div>
  );
}

/* ---------- Pencil in water ---------- */

function PencilPart({ from, to, tip }: { from: [number, number]; to: [number, number]; tip?: boolean }) {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const turn = deg(Math.atan2(to[1] - from[1], to[0] - from[0]));
  const body = tip ? long - 26 : long;
  return (
    <g transform={`translate(${from[0]} ${from[1]}) rotate(${turn})`}>
      <rect y="-9" width={body} height="18" fill="#f2b632" />
      <rect y="-9" width={body} height="6" fill="#f9d06d" />
      <rect y="4" width={body} height="5" fill="#cf8f17" />
      {tip ? (
        <>
          <path d={`M${body} -9 L${long} 0 L${body} 9Z`} fill="#f3d9b5" />
          <path d={`M${long - 9} -3 L${long} 0 L${long - 9} 3Z`} fill="#33333d" />
        </>
      ) : (
        <>
          <rect x="-2" y="-9" width="12" height="18" fill="#aeb7c4" />
          <rect x="-16" y="-9" width="15" height="18" rx="5" fill="#e0758a" />
        </>
      )}
    </g>
  );
}

function PencilInWater() {
  const id = useSvgId();
  const [full, setFull] = useState<"water" | "empty">("water");
  const surface = 165;
  const start: [number, number] = [210, 34];
  const meet: [number, number] = [330, surface];
  const real: [number, number] = [452, surface + 133];
  // Seen from above the surface, the tip looks shallower by about the refractive index of water.
  const seen: [number, number] = [452, surface + 133 / 1.33];
  const water = full === "water";
  return (
    <div>
      <Canvas label={water ? "A pencil standing in a glass of water looks bent where it meets the water." : "The same pencil in an empty glass looks straight."}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fd0ee" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3b92c9" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="var(--surface)" />
        <rect y="316" width="640" height="44" fill="#c9a27c" />
        <ellipse cx="350" cy="328" rx="150" ry="11" fill="#000" opacity="0.14" />
        {water && <Dashed x1={meet[0]} y1={meet[1]} x2={real[0]} y2={real[1]} stroke="var(--ink-soft)" />}
        <PencilPart from={meet} to={water ? seen : real} tip />
        {water && (
          <>
            <path d={`M216 ${surface} H484 L474 314 Q474 322 464 322 H236 Q226 322 226 314Z`} fill={`url(#${id})`} />
            <ellipse cx="350" cy={surface} rx="134" ry="10" fill="#c9ecfa" fillOpacity="0.75" stroke="#6bb6da" strokeWidth="1.5" />
          </>
        )}
        <PencilPart from={start} to={meet} />
        <path d="M210 92 L226 314 Q226 324 238 324 H462 Q474 324 474 314 L490 92" fill="none" stroke="#8aa4b8" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="350" cy="92" rx="140" ry="11" fill="none" stroke="#8aa4b8" strokeWidth="3" />
        <path d="M462 120 L452 270" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
        {water && (
          <>
            <Label x={634} y={seen[1] - 6} anchor="end" fill={IMAGE} bold>You see it here</Label>
            <Label x={634} y={real[1] + 8} anchor="end">It is really here</Label>
          </>
        )}
      </Canvas>
      <Controls>
        <Segments
          label="What is in the glass"
          options={[{ value: "empty", label: "Empty glass" }, { value: "water", label: "Add water" }]}
          value={full}
          onChange={setFull}
        />
      </Controls>
      <Says>
        {water
          ? "Light from the pencil bends as it leaves the water. Your eye traces it back in a straight line, so the underwater part looks higher than it is."
          : "With no water, light from the whole pencil reaches your eye without bending, so the pencil looks straight."}
      </Says>
    </div>
  );
}

export const lightFigures: Record<string, ComponentType> = {
  "light-hero": LakeHero,
  "light-laws": ReflectionLaws,
  "light-mirror-lab": MirrorLab,
  "light-signs": Signs,
  "light-refraction": Refraction,
  "light-slab": GlassSlab,
  "light-pencil": PencilInWater,
  "light-lens-lab": LensLab,
};
