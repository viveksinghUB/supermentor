import type { ComponentType } from "react";

/** What the lesson board passes to a chapter's picture. */
export type SceneProps = {
  /** Index of the current beat in pack.beats. */
  step: number;
  /** The beat's `viz` name, or the one the tutor's answer points to. */
  stage: string;
  /** False when the student prefers reduced motion: show the finished picture. */
  animate: boolean;
};

export type Scene = ComponentType<SceneProps>;
