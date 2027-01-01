import type { McqItem, TopicPack } from "./types";

export type Flashcard = { id: string; label: string; front: string; back: string; note: string };

export function flashcardsFor(pack: TopicPack): Flashcard[] {
  return [
    ...pack.repairs.map((item) => ({
      id: `idea-${item.concept}`,
      label: "Key idea",
      front: item.title,
      back: item.mixup,
      note: item.text,
    })),
    ...pack.mcqs.map((item) => ({
      id: `recall-${item.id}`,
      label: "Recall",
      front: item.prompt,
      back: item.options[item.answerIndex],
      note: item.why,
    })),
  ];
}

/** Every multiple-choice question in a pack, without repeats. */
export function quickQuestionsFor(pack: TopicPack): McqItem[] {
  const seen = new Set<string>();
  const all: McqItem[] = [
    ...pack.mcqs,
    ...pack.unitTest.filter((item) => item.kind === "mcq"),
    ...pack.repairs.map((item) => item.check),
  ];
  return all.filter((item) => {
    if (seen.has(item.prompt)) return false;
    seen.add(item.prompt);
    return true;
  });
}
