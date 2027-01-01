export type MarkStep = {
  mark: number;
  looksFor: string;
  model: string;
};

export type MarkQuestion = {
  id: string;
  marks: number;
  prompt: string;
  steps: MarkStep[];
};

export type MarkScheme = {
  topicId: string;
  questions: MarkQuestion[];
};

function q(id: string, marks: number, prompt: string, steps: Array<[string, string]>): MarkQuestion {
  return {
    id,
    marks,
    prompt,
    steps: steps.map(([looksFor, model], index) => ({ mark: index + 1, looksFor, model })),
  };
}

const SCHEMES: MarkScheme[] = [
  {
    topicId: "c9-01",
    questions: [
      q("m901a", 2, "Why should a scientific conclusion stay inside the evidence?", [
        ["Say that the conclusion must follow from what was observed.", "A conclusion should follow from the observation or the test."],
        ["Say why going beyond the evidence is not accepted.", "If it goes beyond the evidence, another student cannot check it from the same result."],
      ]),
      q("m901b", 3, "Write the first three steps of a simple investigation.", [
        ["Name the question.", "Ask a clear question that can be tested."],
        ["Name the change that is controlled.", "Change one condition and keep the others the same."],
        ["Name the record and the conclusion.", "Record the result, then write a conclusion that stays inside the evidence."],
      ]),
    ],
  },
  {
    topicId: "c9-02",
    questions: [
      q("m902a", 3, "Name three parts present in a plant cell and absent in an animal cell.", [
        ["Name the cell wall.", "Cell wall."],
        ["Name the chloroplast.", "Chloroplast."],
        ["Name the large vacuole.", "Large vacuole."],
      ]),
      q("m902b", 2, "Why does a plant cell need a cell wall?", [
        ["Say what the wall does.", "The cell wall gives the plant cell a fixed shape and protection."],
        ["Link the wall to the plant’s way of life.", "A plant cannot move away, so the wall supports the cell."],
      ]),
    ],
  },
  {
    topicId: "c9-03",
    questions: [
      q("m903a", 2, "What is a tissue?", [
        ["Say that it is a group of cells.", "A tissue is a group of similar cells."],
        ["Say that the cells share one job.", "The cells work together to do one function."],
      ]),
      q("m903b", 2, "How do xylem and phloem differ?", [
        ["State the job of xylem.", "Xylem carries water and minerals."],
        ["State the job of phloem.", "Phloem carries food from the leaves."],
      ]),
    ],
  },
  {
    topicId: "c9-04",
    questions: [
      q("m904a", 3, "A student walks once around a circular track and returns to the start. What are the distance and the displacement?", [
        ["State that distance is not zero.", "Distance is the length of the track, so it is not zero."],
        ["State that displacement is zero.", "Displacement is zero, because the finish is the same point as the start."],
        ["Give the reason in terms of path and straight line.", "Distance follows the path. Displacement is the straight change from start to finish."],
      ]),
      q("m904b", 2, "Write the formula for acceleration and name its SI unit.", [
        ["Write a = (v − u) / t.", "a = (v − u) / t."],
        ["Name the SI unit.", "The SI unit is m/s²."],
      ]),
    ],
  },
  {
    topicId: "c9-05",
    questions: [
      q("m905a", 2, "How would you separate sand from water? Name the property you use.", [
        ["Name filtration.", "Filtration."],
        ["Name the property.", "Sand is insoluble, so the filter paper holds it and water passes through."],
      ]),
      q("m905b", 2, "How would you recover salt from salt solution?", [
        ["Name evaporation.", "Evaporation."],
        ["Say what leaves and what stays.", "Water evaporates and the dissolved salt remains."],
      ]),
    ],
  },
  {
    topicId: "c9-06",
    questions: [
      q("m906a", 2, "State Newton’s second law and write the formula.", [
        ["State the law in words.", "Force equals mass times acceleration."],
        ["Write F = ma and name the SI unit of force.", "F = ma. The SI unit of force is the newton."],
      ]),
      q("m906b", 2, "Why do action and reaction not cancel each other?", [
        ["Say the forces are equal and opposite.", "Action and reaction are equal and opposite."],
        ["Say they act on different objects.", "They act on two different objects, so they do not cancel on one object."],
      ]),
    ],
  },
  {
    topicId: "c9-07",
    questions: [
      q("m907a", 2, "A person holds a heavy bag without moving it. Is work done by the holding force? Why?", [
        ["State that the work is zero.", "No. The work done by that force is zero."],
        ["Give the reason.", "The displacement is zero, and work needs both force and displacement."],
      ]),
      q("m907b", 2, "Write the formulae for kinetic energy and power, with units.", [
        ["Write KE = ½mv².", "Kinetic energy = ½mv². Energy is measured in joules."],
        ["Write P = W/t.", "Power = work / time. The SI unit of power is the watt."],
      ]),
    ],
  },
  {
    topicId: "c9-08",
    questions: [
      q("m908a", 3, "What did Rutherford’s gold foil experiment show?", [
        ["Most particles passed straight through.", "Most alpha particles passed through the foil."],
        ["Most of the atom is empty.", "Most of the atom is empty space."],
        ["A few particles bounced back.", "A few bounced back, so the positive charge and most of the mass sit in a tiny nucleus."],
      ]),
      q("m908b", 2, "Why did Bohr place electrons in fixed orbits?", [
        ["Say the atom would otherwise be unstable.", "A moving electron in Rutherford’s model should lose energy and spiral inward."],
        ["Say what fixed orbits explain.", "Fixed orbits explain why the atom is stable."],
      ]),
    ],
  },
  {
    topicId: "c9-09",
    questions: [
      q("m909a", 3, "Calcium has valency 2 and chlorine has valency 1. Write the formula of calcium chloride and show the steps.", [
        ["Write the symbols.", "Ca and Cl."],
        ["Write the valencies.", "Calcium 2, chlorine 1."],
        ["Criss-cross to the formula.", "The formula is CaCl2."],
      ]),
      q("m909b", 2, "What is valency?", [
        ["Define valency.", "Valency is the combining capacity of an atom."],
        ["Say why it matters for a formula.", "Atoms combine according to valency, so a compound has a fixed formula."],
      ]),
    ],
  },
  {
    topicId: "c9-10",
    questions: [
      q("m910a", 2, "Why can sound not be heard on the Moon?", [
        ["Say sound needs a medium.", "Sound is a mechanical wave and needs a material medium."],
        ["Say the Moon has no air to carry it.", "There is no air on the Moon to carry the vibration."],
      ]),
      q("m910b", 2, "Write the wave formula and say what decides pitch.", [
        ["Write v = fλ.", "v = fλ."],
        ["State that pitch depends on frequency.", "Pitch depends on frequency. A higher frequency gives a higher pitch."],
      ]),
    ],
  },
  {
    topicId: "c9-11",
    questions: [
      q("m911a", 2, "Why is reproduction needed?", [
        ["Say it is not for one organism’s survival.", "Reproduction is not needed for the survival of one organism."],
        ["Say it continues the species.", "It is needed so that the species continues."],
      ]),
      q("m911b", 2, "Give one difference between asexual and sexual reproduction.", [
        ["State the number of parents.", "Asexual reproduction uses one parent. Sexual reproduction uses two."],
        ["State the difference in variation.", "Sexual reproduction produces more variation."],
      ]),
    ],
  },
  {
    topicId: "c9-12",
    questions: [
      q("m912a", 2, "Why do we classify organisms?", [
        ["Say there are very many kinds.", "There are millions of kinds of organisms."],
        ["Say groups make study possible.", "Classification puts them into groups so they can be studied."],
      ]),
      q("m912b", 3, "Write the five kingdoms and name the basic unit of classification.", [
        ["Name Monera, Protista, and Fungi.", "Monera, Protista, Fungi."],
        ["Name Plantae and Animalia.", "Plantae and Animalia."],
        ["Name the basic unit.", "Species is the basic unit of classification."],
      ]),
    ],
  },
  {
    topicId: "c9-13",
    questions: [
      q("m913a", 3, "Describe the water cycle in three steps.", [
        ["Name evaporation.", "Water evaporates and becomes water vapour."],
        ["Name condensation.", "The vapour cools and condenses into droplets."],
        ["Name precipitation.", "The water returns to Earth as rain or snow."],
      ]),
      q("m913b", 2, "How do photosynthesis and burning move carbon?", [
        ["Say plants take in carbon dioxide.", "Photosynthesis takes carbon dioxide from the air."],
        ["Say burning returns carbon dioxide.", "Burning fossil fuels releases carbon dioxide back into the air."],
      ]),
    ],
  },
];

export function schemeFor(topicId: string): MarkScheme | undefined {
  return SCHEMES.find((scheme) => scheme.topicId === topicId);
}

export function class9Schemes(): MarkScheme[] {
  return SCHEMES;
}
