import type { FollowUp, LessonBeat, McqItem, Repair, ShortItem, TopicPack, UnitItem } from "../types";

export function mcq(
  id: string,
  concept: string,
  prompt: string,
  options: [string, string, string, string],
  answerIndex: number,
  why: string,
): McqItem {
  return { id, concept, prompt, options, answerIndex, why };
}

export function short(
  id: string,
  concept: string,
  prompt: string,
  answers: string[],
  why: string,
  derivation?: string,
): ShortItem {
  return { id, concept, prompt, answers, why, derivation };
}

export function asUnit(items: Array<McqItem | ShortItem>): UnitItem[] {
  return items.map((item) =>
    "options" in item ? { kind: "mcq", ...item } : { kind: "short", ...item },
  );
}

export function beat(title: string, viz: string, text: string): LessonBeat {
  return { title, viz, text };
}

export function follow(keys: string[], viz: string, text: string): FollowUp {
  return { keys, viz, text };
}

export function repair(
  concept: string,
  title: string,
  viz: string,
  mixup: string,
  text: string,
  check: McqItem,
): Repair {
  return { concept, title, viz, mixup, text, check };
}

export function pack(input: TopicPack): TopicPack {
  return input;
}
