import type { TopicPack } from "../types";
import { CLASS_10_FULL } from "./class10-full";
import { TRIGONOMETRY } from "./class10-maths";
import { ELECTRICITY, LIGHT } from "./class10-full-b";
import { ATOM, CELL, MOTION } from "./class9-full";
import { OPEN_PACKS } from "./open";
import { OPEN_PACKS_B } from "./open-b";
import { CLASS_10_OPEN } from "./class10-open";
import { CLASS_10_OPEN_B } from "./class10-open-b";
import { SENIOR_PACKS } from "./senior";

export const PACKS: TopicPack[] = [
  ...CLASS_10_FULL,
  LIGHT,
  ELECTRICITY,
  TRIGONOMETRY,
  CELL,
  MOTION,
  ATOM,
  ...OPEN_PACKS,
  ...OPEN_PACKS_B,
  ...CLASS_10_OPEN,
  ...CLASS_10_OPEN_B,
  ...SENIOR_PACKS,
];

const byId = new Map(PACKS.map((item) => [item.id, item]));

export function getPack(id: string): TopicPack | undefined {
  if (byId.has(id)) return byId.get(id);
  if (id.endsWith("-open")) return byId.get(id.replace(/-open$/, ""));
  return undefined;
}

export function allPacks(): TopicPack[] {
  return PACKS;
}
