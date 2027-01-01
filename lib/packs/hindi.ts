import type { UnitItem } from "../types";
import { LIGHT_CONCEPTS_HI, LIGHT_TEST_HI, LIGHT_TIP_HI } from "./light-test.hi";
import { TRIGONOMETRY_CONCEPTS_HI, TRIGONOMETRY_TEST_HI, TRIGONOMETRY_TIP_HI } from "./trigonometry-test.hi";

type HindiTest = { unitTest: UnitItem[]; examTip: string; concepts: Record<string, string> };

/** Unit tests written in Hindi, by pack id. Ids, concepts and answer positions match the English pack. */
const TESTS: Record<string, HindiTest> = {
  "c10-09": { unitTest: LIGHT_TEST_HI, examTip: LIGHT_TIP_HI, concepts: LIGHT_CONCEPTS_HI },
  "c10m-08": { unitTest: TRIGONOMETRY_TEST_HI, examTip: TRIGONOMETRY_TIP_HI, concepts: TRIGONOMETRY_CONCEPTS_HI },
};

export function hindiTest(packId: string): HindiTest | undefined {
  return TESTS[packId];
}
