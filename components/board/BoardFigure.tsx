"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SHAPES = "path,line,rect,circle,ellipse,polyline,polygon,text";
const TOTAL_MS = 5600;

type Props = {
  children: ReactNode;
  /** Change this to draw the picture again. */
  drawKey: string;
  paused: boolean;
  onDone: () => void;
};

/**
 * Draws any lesson diagram on the board, one shape at a time, with a pen that follows the line.
 * It animates the SVG that is already there, so every diagram in the app works without changes.
 */
export function BoardFigure({ children, drawKey, paused, onDone }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLSpanElement>(null);
  const running = useRef<Animation[]>([]);
  const done = useRef(onDone);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    const svg = host.current?.querySelector<SVGSVGElement>("svg.viz-svg");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!svg || still) {
      done.current();
      return;
    }
    // The first shape is the frame's own background.
    const shapes = [...svg.querySelectorAll<SVGGraphicsElement>(SHAPES)]
      .filter((shape) => !shape.closest("defs"))
      .slice(1);
    const slot = TOTAL_MS / Math.max(shapes.length, 1);
    const strokes = shapes.map((shape) => {
      const style = getComputedStyle(shape);
      const line = shape instanceof SVGGeometryElement && style.stroke !== "none";
      return { shape, line, length: line ? (shape as SVGGeometryElement).getTotalLength() : 0 };
    });

    const animations = strokes.map(({ shape, line, length }, index) => {
      const timing = { delay: index * slot, duration: Math.max(slot, 260), easing: "ease-in-out", fill: "backwards" as const };
      if (!line) return shape.animate([{ opacity: 0 }, {}], timing);
      return shape.animate(
        [
          { strokeDasharray: `${length} ${length}`, strokeDashoffset: length, fillOpacity: 0 },
          { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0, fillOpacity: 0, offset: 0.75 },
          { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0 },
        ],
        timing,
      );
    });
    running.current = animations;
    setDrawing(true);

    let frame = 0;
    const follow = () => {
      const box = host.current?.getBoundingClientRect();
      const now = Number(animations[0]?.currentTime ?? 0);
      const index = Math.min(strokes.length - 1, Math.floor(now / slot));
      const current = strokes[index];
      // A diagram can swap a shape while it is being drawn, and a removed shape cannot be measured.
      if (box && pen.current && current?.shape.isConnected) {
        const t = Math.min(1, (now - index * slot) / (slot * 0.75));
        const matrix = current.shape.getScreenCTM();
        const bounds = current.shape.getBBox();
        const local = current.line
          ? (current.shape as SVGGeometryElement).getPointAtLength(current.length * t)
          : new DOMPoint(bounds.x + bounds.width * t, bounds.y + bounds.height);
        if (matrix) {
          const point = new DOMPoint(local.x, local.y).matrixTransform(matrix);
          pen.current.style.transform = `translate(${point.x - box.left}px, ${point.y - box.top}px)`;
        }
      }
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);

    let active = true;
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (!active) return;
      cancelAnimationFrame(frame);
      setDrawing(false);
      done.current();
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      animations.forEach((animation) => animation.cancel());
      running.current = [];
    };
  }, [drawKey]);

  useEffect(() => {
    for (const animation of running.current) {
      if (paused && animation.playState === "running") animation.pause();
      if (!paused && animation.playState === "paused") animation.play();
    }
  }, [paused, drawKey]);

  return (
    <div className="board-figure" ref={host}>
      {children}
      <span className="board-pen" ref={pen} hidden={!drawing} aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 34 34">
          <path d="M2 32l3-10L24 3l7 7-19 19z" fill="#f2b84b" />
          <path d="M24 3l7 7-3 3-7-7z" fill="#e2687a" />
          <path d="M2 32l3-10 7 7z" fill="#f7e3c4" />
          <path d="M2 32l1.3-4 2.7 2.7z" fill="#1d2b2b" />
        </svg>
      </span>
    </div>
  );
}
