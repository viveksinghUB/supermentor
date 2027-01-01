import { LIGHT_CHAPTER } from "./light";
import { LIGHT_CHAPTER_HI } from "./light.hi";
import { TRIGONOMETRY_CHAPTER } from "./trigonometry";
import { TRIGONOMETRY_CHAPTER_HI } from "./trigonometry.hi";
import type { Lang, RichChapter } from "./types";

/** Every language of a chapter keeps the same section ids, check order and answer positions. */
const BY_ID: Record<string, Record<Lang, RichChapter>> = {
  "c10-09": { en: LIGHT_CHAPTER, hi: LIGHT_CHAPTER_HI },
  "c10m-08": { en: TRIGONOMETRY_CHAPTER, hi: TRIGONOMETRY_CHAPTER_HI },
};

export function getRichChapter(id: string, lang: Lang = "en"): RichChapter | undefined {
  return BY_ID[id]?.[lang];
}
