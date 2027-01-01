"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import styles from "./book.module.css";

const TURN_MS = 750;
const OWN_DRAG = "input, select, textarea, [role=region]";

type Turn = { from: number; to: number; drag: boolean };
type Drag = { x: number; y: number; id: number; time: number; progress: number; to: number | null };

/** First page on show when `page` is open. A spread is (odd, even), so the cover sits alone on the right. */
export function spreadStart(page: number, spread: boolean) {
  return spread ? page - ((page + 1) % 2) : page;
}

/** The page that the next or previous turn opens, or null at either end. */
export function turnTarget(page: number, by: 1 | -1, count: number, spread: boolean) {
  const start = spreadStart(page, spread) + by * (spread ? 2 : 1);
  if (start >= count || start < (spread ? -1 : 0)) return null;
  return Math.max(0, start);
}

/**
 * A book whose pages turn in 3D. It knows nothing about what is printed on them.
 * Change `page` to turn to it; a swipe asks for a page through `onPage`.
 * Give it a new `key` when the page size or count changes.
 */
export function FlipBook({
  count,
  page,
  onPage,
  spread,
  width,
  height,
  swipe = true,
  renderPage,
}: {
  count: number;
  page: number;
  onPage: (page: number) => void;
  spread: boolean;
  width: number;
  height: number;
  swipe?: boolean;
  renderPage: (index: number) => ReactNode;
}) {
  const wanted = spreadStart(page, spread);
  const [shown, setShown] = useState(wanted);
  const [turn, setTurn] = useState<Turn | null>(null);
  const book = useRef<HTMLDivElement>(null);
  const moving = useRef<Animation[]>([]);
  const drag = useRef<Drag | null>(null);

  useEffect(() => {
    if (turn || wanted === shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setShown(wanted);
    else setTurn({ from: shown, to: wanted, drag: false });
  }, [wanted, shown, turn]);

  // Runs once per turn. A dragged turn starts paused, and the finger moves it.
  useLayoutEffect(() => {
    if (!turn || !book.current) return;
    const ahead = turn.to > turn.from;
    // A single page has nowhere to land, so its turn ends when it is edge-on.
    const end = spread ? -180 : -92;
    const timing: KeyframeAnimationOptions = { duration: TURN_MS, easing: turn.drag ? "linear" : "cubic-bezier(.45,.05,.35,1)", fill: "both" };
    const play = (role: string, inner: string, frames: Keyframe[]) =>
      [...book.current!.querySelectorAll(`[data-role="${role}"]${inner}`)].map((node) => node.animate(ahead ? frames : [...frames].reverse(), timing));
    const all = [
      ...play("leaf-front", "", [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${end}deg)` }]),
      ...play("leaf-back", "", [{ transform: "rotateY(180deg)" }, { transform: "rotateY(0deg)" }]),
      ...play("leaf-front", " > [data-shade]", [{ opacity: 0 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0.5 }]),
      ...play("leaf-back", " > [data-shade]", [{ opacity: 0.4 }, { opacity: 0.4, offset: 0.5 }, { opacity: 0 }]),
      ...play("under-right", " > [data-shade]", [{ opacity: 0.55 }, { opacity: 0 }]),
      ...play("under-left", " > [data-shade]", [{ opacity: 0 }, { opacity: 0.35 }]),
    ];
    moving.current = all;
    if (turn.drag) {
      all.forEach((animation) => animation.pause());
    } else {
      all[0]?.finished.then(
        () => {
          setShown(turn.to);
          setTurn(null);
        },
        () => {}, // cancelled because the book closed
      );
      if (!all.length) {
        setShown(turn.to);
        setTurn(null);
      }
    }
    return () => all.forEach((animation) => animation.cancel());
  }, [turn, spread]);

  function start(event: PointerEvent) {
    if (!swipe || turn || event.pointerType === "mouse" || !event.isPrimary) return;
    if ((event.target as Element).closest(OWN_DRAG)) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, time: event.timeStamp, progress: 0, to: null };
  }

  function move(event: PointerEvent) {
    const held = drag.current;
    if (!held || held.id !== event.pointerId) return;
    const dx = event.clientX - held.x;
    if (held.to === null) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(event.clientY - held.y)) return;
      const target = turnTarget(Math.max(0, shown), dx < 0 ? 1 : -1, count, spread);
      if (target === null) {
        drag.current = null;
        return;
      }
      held.to = target;
      book.current?.setPointerCapture(event.pointerId);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setTurn({ from: shown, to: spreadStart(target, spread), drag: true });
      }
    }
    const ahead = held.to > Math.max(0, shown);
    held.progress = Math.min(1, Math.max(0, (ahead ? -dx : dx) / (width * (spread ? 1.6 : 1))));
    moving.current.forEach((animation) => (animation.currentTime = held.progress * TURN_MS));
  }

  function release(event: PointerEvent, cancelled = false) {
    const held = drag.current;
    drag.current = null;
    if (!held || held.to === null) return;
    const quick = event.timeStamp - held.time < 300 && held.progress > 0.08;
    const commit = !cancelled && (quick || held.progress > 0.35);
    const target = held.to;
    const settle = () => {
      if (commit) {
        setShown(spreadStart(target, spread));
        onPage(target);
      }
      setTurn(null);
    };
    const all = moving.current;
    if (!turn || !all.length) return settle();
    all.forEach((animation) => {
      animation.currentTime = held.progress * TURN_MS;
      animation.playbackRate = commit ? 1.4 : -1.4;
      animation.play();
    });
    all[0].finished.then(settle, () => {});
  }

  const low = turn ? Math.min(turn.from, turn.to) : shown;
  const high = turn ? Math.max(turn.from, turn.to) : shown;
  const roles = new Map<number, string>();
  if (spread) {
    roles.set(low, turn ? "under-left" : "left").set(high + 1, turn ? "under-right" : "right");
    if (turn) roles.set(low + 1, "leaf-front").set(high, "leaf-back");
  } else {
    roles.set(high, turn ? "under-right" : "right");
    if (turn) roles.set(low, "leaf-front");
  }
  // Neighbours are drawn ahead, out of sight, so a turn never shows a blank page.
  const ready = new Set<number>();
  for (const start of [low, high]) for (let index = start - 2; index <= start + 3; index += 1) ready.add(index);

  return (
    <div
      ref={book}
      className={styles.book}
      data-spread={spread || undefined}
      data-swipe={swipe || undefined}
      style={{ width: spread ? width * 2 : width, height }}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={(event) => release(event, true)}
    >
      {[...ready].filter((index) => index >= 0 && index < count).sort((a, b) => a - b).map((index) => {
        const role = roles.get(index) ?? "waiting";
        return (
          <section
            key={index}
            className={styles.leaf}
            data-role={role}
            data-side={spread && index % 2 === 1 ? "left" : "right"}
            style={{ width, height }}
            inert={Boolean(turn) || role === "waiting"}
          >
            {renderPage(index)}
            <div data-shade="" className={styles.shade} aria-hidden="true" />
          </section>
        );
      })}
    </div>
  );
}
