import { ALL_CHAPTERS } from "./curriculum";

/** Subjects that have chapters for a class, in curriculum order. */
export function subjectsFor(classLevel: number): string[] {
  return [
    ...new Set(
      ALL_CHAPTERS.filter((chapter) => chapter.classLevel === classLevel).map((chapter) => chapter.subject),
    ),
  ];
}
