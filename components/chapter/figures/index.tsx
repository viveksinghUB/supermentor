"use client";

import type { ComponentType } from "react";
import styles from "../chapter.module.css";
import { lightFigures } from "./light";
import { trigFigures } from "./trigonometry";

const FIGURES: Record<string, ComponentType> = { ...lightFigures, ...trigFigures };

/** Draws one self-contained figure by id. It needs no props, so it can sit in any page. */
export function Figure({ id }: { id: string }) {
  const Drawing = FIGURES[id];
  return Drawing ? <div className={styles.tones}><Drawing /></div> : null;
}
