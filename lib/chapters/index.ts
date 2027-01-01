import { LIGHT_CHAPTER } from "./light";
import { TRIGONOMETRY_CHAPTER } from "./trigonometry";
import type { RichChapter } from "./types";

const BY_ID: Record<string, RichChapter> = {
  [LIGHT_CHAPTER.id]: LIGHT_CHAPTER,
  [TRIGONOMETRY_CHAPTER.id]: TRIGONOMETRY_CHAPTER,
};

export function getRichChapter(id: string): RichChapter | undefined {
  return BY_ID[id];
}
