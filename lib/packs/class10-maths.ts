import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

export const TRIGONOMETRY: TopicPack = pack({
  id: "c10m-08",
  classLevel: 10,
  subject: "Mathematics",
  chapter: 8,
  chapterName: "Introduction to Trigonometry",
  topic: "Trigonometric ratios, special angles and identities",
  depth: "full",
  vizKind: "trig",
  examTip: "Draw the triangle, name the sides from the angle you are using, and write the ratio in words before you put in numbers.",
  beats: [
    beat(
      "Three sides, six ratios",
      "overview",
      "Stand at one acute angle A of a right triangle. The hypotenuse faces the right angle. The opposite side is across from A. The adjacent side joins A to the right angle.\n\nsin A = opposite/hypotenuse, cos A = adjacent/hypotenuse, and tan A = opposite/adjacent. Turn them over to get cosec A, sec A and cot A.\n\nWhy does the size of the triangle not matter? Two right triangles with the same angle A are similar, so their sides are in the same proportion.",
    ),
    beat(
      "Where 30°, 45° and 60° come from",
      "values",
      "Cut a square along its diagonal. The sides are a, a and a√2, so sin 45° = cos 45° = 1/√2 and tan 45° = 1.\n\nCut an equilateral triangle down the middle. The sides are a, a√3 and 2a, so sin 30° = 1/2, cos 30° = √3/2, sin 60° = √3/2 and cos 60° = 1/2.",
    ),
    beat(
      "From 0° to 90°",
      "sweep",
      "Fix the hypotenuse at 1. The height is then sin A and the base is cos A.\n\nAs A goes from 0° to 90°, sin A grows from 0 to 1 and cos A shrinks from 1 to 0. At 90° the base is 0, so tan 90° would divide by 0. It is not defined.",
    ),
    beat(
      "The identities",
      "identity",
      "Divide Pythagoras’ theorem by hypotenuse² and you get sin²A + cos²A = 1.\n\nDivide that by cos²A to get 1 + tan²A = sec²A. Divide it by sin²A to get 1 + cot²A = cosec²A.\n\nFor example, if sin A = 0.6 then cos²A = 1 − 0.36 = 0.64, so cos A = 0.8.",
    ),
  ],
  mcqs: [
    mcq("t1", "ratios", "tan A is equal to:", ["adjacent/opposite", "opposite/adjacent", "opposite/hypotenuse", "hypotenuse/adjacent"], 1, "tan compares the two shorter sides, with the opposite side on top."),
    mcq("t2", "ratios", "sin A = 3/5 and A is acute. cos A is:", ["2/5", "4/5", "5/3", "3/4"], 1, "The third side is √(25 − 9) = 4, so cos A = 4/5."),
    mcq("t3", "values", "sin 60° is equal to:", ["1/2", "1/√2", "√3/2", "√3"], 2, "In half an equilateral triangle, the side opposite 60° is a√3 and the hypotenuse is 2a."),
    mcq("t4", "values", "Which one is not defined?", ["sin 90°", "tan 90°", "cos 90°", "tan 0°"], 1, "tan 90° = sin 90°/cos 90° = 1/0, and you cannot divide by 0."),
    mcq("t5", "identities", "1 − cos²A is equal to:", ["sin A", "sin²A", "tan²A", "sec²A"], 1, "sin²A + cos²A = 1, so 1 − cos²A = sin²A."),
  ],
  repairs: [
    repair("ratios", "Naming the sides", "overview", "Opposite and adjacent swap when you change the angle.", "Put your finger on the angle. The side you are not touching is opposite. The short side you are touching is adjacent. The side facing the right angle is the hypotenuse.", mcq("tc1", "ratios", "In triangle XYZ, the right angle is at Y. Seen from X, the adjacent side is:", ["YZ", "XY", "XZ", "None of them"], 1, "XY joins X to the right angle.")),
    repair("values", "Values of special angles", "values", "sin 30° is 1/2, but cos 30° is √3/2.", "For sin at 0°, 30°, 45°, 60° and 90°, write √0, √1, √2, √3, √4 and divide each by 2. cos is the same row read backwards. tan is sin divided by cos.", mcq("tc2", "values", "cos 60° is equal to:", ["√3/2", "1/2", "1", "1/√2"], 1, "cos 60° equals sin 30°, which is 1/2.")),
    repair("identities", "Using the identities", "identity", "The identity uses squares: sin A + cos A is not 1.", "sin²A + cos²A = 1 is Pythagoras’ theorem divided by hypotenuse². Square each ratio before you add.", mcq("tc3", "identities", "sec²A is equal to:", ["1 − tan²A", "1 + tan²A", "tan²A − 1", "1 + cot²A"], 1, "Divide sin²A + cos²A = 1 by cos²A.")),
  ],
  followUps: [
    follow(["identity", "identities", "prove", "proof", "sec²", "square"], "identity", "sin²A + cos²A = 1, 1 + tan²A = sec²A, and 1 + cot²A = cosec²A. In a proof, change everything to sin and cos, and work on one side only."),
    follow(["30", "45", "60", "table", "value"], "values", "Half a square gives 45°, and half an equilateral triangle gives 30° and 60°. sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2. cos is the same list read backwards."),
    follow(["90", "zero", "not defined", "undefined"], "sweep", "tan 90° and sec 90° are not defined because cos 90° = 0. cot 0° and cosec 0° are not defined because sin 0° = 0."),
    follow(["opposite", "adjacent", "hypotenuse", "side", "ratio", "sin", "cos", "tan"], "overview", "sin A = opposite/hypotenuse, cos A = adjacent/hypotenuse, tan A = opposite/adjacent. Name the sides from the angle you are using."),
  ],
  unitTest: asUnit([
    mcq("tt1", "ratios", "In triangle ABC, the right angle is at B, AB = 9 cm and BC = 40 cm. sin A is:", ["9/41", "40/41", "9/40", "41/40"], 1, "AC = √(81 + 1600) = 41 cm. BC is opposite A, so sin A = 40/41."),
    mcq("tt2", "ratios", "tan A = 5/12 and A is acute. sec A is:", ["13/12", "12/13", "13/5", "5/13"], 0, "The hypotenuse is √(25 + 144) = 13, and sec A = hypotenuse/adjacent = 13/12."),
    mcq("tt3", "ratios", "Which value can cosec A have when A is acute?", ["0.5", "0.99", "0", "1.5"], 3, "cosec A = hypotenuse/opposite, so it is always more than 1 for an acute angle."),
    mcq("tt4", "values", "2 sin 45° × cos 45° is equal to:", ["1/2", "1", "√2", "2"], 1, "2 × 1/√2 × 1/√2 = 2 × 1/2 = 1."),
    mcq("tt5", "values", "tan²60° + sin²90° is equal to:", ["2", "3", "4", "√3 + 1"], 2, "tan 60° = √3, so its square is 3. sin 90° = 1. The sum is 4."),
    mcq("tt6", "values", "A 10 m pole leans on a wall and makes 30° with the ground. It touches the wall at a height of:", ["5 m", "5√3 m", "10√3 m", "20 m"], 0, "Height = 10 × sin 30° = 5 m."),
    mcq("tt7", "identities", "(1 + tan²A) × cos²A is equal to:", ["0", "1", "sin²A", "tan²A"], 1, "1 + tan²A = sec²A, and sec²A × cos²A = 1."),
    mcq("tt8", "identities", "If cosec A + cot A = 4, then cosec A − cot A is:", ["4", "1/4", "−4", "1"], 1, "cosec²A − cot²A = 1, so (cosec A − cot A) × 4 = 1."),
    short("tt9", "values", "A is acute and tan A = 1. Write A in degrees.", ["45", "45°", "45 degrees"], "tan 45° = 1, because the two shorter sides are equal."),
    mcq("tt10", "identities", "The value of 5 sin²A + 5 cos²A is:", ["1", "5", "10", "25"], 1, "5(sin²A + cos²A) = 5 × 1 = 5."),
  ]),
});
