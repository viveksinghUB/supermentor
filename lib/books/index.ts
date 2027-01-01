import type { ChapterRef } from "@/lib/types";
import type { Lang } from "@/lib/chapters/types";
import { findChapter } from "@/lib/curriculum";

/** Chapters that open as a page-turning book, with the file name NCERT gives each PDF. */
const BOOKS: { classLevel: number; subject: string; number: number; file: Record<Lang, string> }[] = [
  { classLevel: 10, subject: "Mathematics", number: 8, file: { en: "jemh108.pdf", hi: "jhmh108.pdf" } },
  { classLevel: 10, subject: "Science", number: 9, file: { en: "jesc109.pdf", hi: "jhsc109.pdf" } },
];

export function bookChapters(): ChapterRef[] {
  return BOOKS.flatMap((book) => findChapter(book.classLevel, book.subject, book.number) ?? []);
}

export function officialFile(chapter: ChapterRef, lang: Lang): string | undefined {
  return BOOKS.find(
    (book) => book.classLevel === chapter.classLevel && book.subject === chapter.subject && book.number === chapter.number,
  )?.file[lang];
}

/** Only these files may be fetched from NCERT. */
export function isOfficialFile(file: string) {
  return BOOKS.some((book) => Object.values(book.file).includes(file));
}

/** The lesson step closest to each part of a book, used when the AI tutor is not available. */
const STEP_OF_PART: Record<string, number> = {
  reflection: 1, mirrors: 2, "mirror-formula": 3, refraction: 4, lenses: 5, "lens-formula": 5,
  ratios: 0, "one-to-all": 0, "special-angles": 1, "find-sides": 0, identities: 3,
};

export function stepOfPart(part: string) {
  return STEP_OF_PART[part] ?? 0;
}

export function bookHref(chapter: Pick<ChapterRef, "classLevel" | "subject" | "number">) {
  return `/chapter/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`;
}

/** The place a reader stopped at, kept in this browser. */
export function readPlace(key: string): string | null {
  try {
    return window.localStorage.getItem(`supermentor.book.v1:${key}`);
  } catch {
    return null;
  }
}

export function savePlace(key: string, place: string) {
  try {
    window.localStorage.setItem(`supermentor.book.v1:${key}`, place);
  } catch {
    // Reading still works when the browser blocks storage.
  }
}
