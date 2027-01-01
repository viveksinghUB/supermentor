"use client";

import type { ReactNode } from "react";
import { Rich } from "../Rich";
import styles from "../chapter.module.css";

/** SVG canvas. The viz-svg class lets the live board draw it stroke by stroke. Every figure uses it, so each one scales to whatever holds it. */
export function Canvas({
  label,
  width = 640,
  height = 360,
  children,
}: {
  label: string;
  width?: number;
  height?: number;
  children: ReactNode;
}) {
  return (
    <svg className={`viz-svg ${styles.canvas}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className={styles.slider}>
      <span>
        {label} <strong>{value}{unit}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function Segments<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className={styles.segments} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Controls({ children }: { children: ReactNode }) {
  return <div className={styles.controls}>{children}</div>;
}

/** A row of live values under a figure. Values are rich strings. */
export function Readouts({ items }: { items: { label: string; value: string; tone?: "a" | "b" | "c" }[] }) {
  return (
    <dl className={styles.readouts}>
      {items.map((item) => (
        <div key={item.label} data-tone={item.tone}>
          <dt><Rich>{item.label}</Rich></dt>
          <dd><Rich>{item.value}</Rich></dd>
        </div>
      ))}
    </dl>
  );
}

/** One plain sentence saying what the figure shows right now. */
export function Says({ children }: { children: string }) {
  return <p className={styles.says} aria-live="polite"><Rich>{children}</Rich></p>;
}
