export type SketchStep = {
  caption: string;
  marks: string[];
};

export type SketchScript = {
  title: string;
  steps: SketchStep[];
};

const SCRIPTS: Record<string, SketchScript> = {
  "c9-01": {
    title: "A question, then a test",
    steps: [
      { caption: "Start with something you can notice.", marks: ["observe"] },
      { caption: "Turn the observation into a question that a test can answer.", marks: ["observe", "question"] },
      { caption: "Change one thing, and keep the rest the same.", marks: ["observe", "question", "change"] },
      { caption: "Write the result, then a conclusion that stays inside the evidence.", marks: ["observe", "question", "change", "conclude"] },
    ],
  },
  "c9-02": {
    title: "Building a plant cell",
    steps: [
      { caption: "Draw the outer boundary first. In a plant cell this is the cell wall.", marks: ["wall"] },
      { caption: "Inside the wall, draw the plasma membrane and the cytoplasm.", marks: ["wall", "membrane"] },
      { caption: "Add the nucleus. It controls the cell.", marks: ["wall", "membrane", "nucleus"] },
      { caption: "Add chloroplasts and one large vacuole. An animal cell would stop before these two.", marks: ["wall", "membrane", "nucleus", "plastid", "vacuole"] },
    ],
  },
  "c9-03": {
    title: "From cells to a tissue",
    steps: [
      { caption: "One cell cannot do every job in a large organism.", marks: ["one"] },
      { caption: "Similar cells sit together. That group is a tissue.", marks: ["one", "group"] },
      { caption: "Xylem is a tissue of tubes. It carries water and minerals up the plant.", marks: ["one", "group", "xylem"] },
      { caption: "Phloem is a different tissue. It carries food from the leaves.", marks: ["one", "group", "xylem", "phloem"] },
    ],
  },
  "c9-04": {
    title: "Distance and displacement",
    steps: [
      { caption: "Mark the start and the finish.", marks: ["points"] },
      { caption: "Draw the path. Its length is the distance.", marks: ["points", "path"] },
      { caption: "Draw the straight line from start to finish. That is the displacement.", marks: ["points", "path", "shift"] },
      { caption: "If the path returns to the start, distance is not zero, but displacement is zero.", marks: ["points", "path", "shift", "return"] },
    ],
  },
  "c9-05": {
    title: "Separating a mixture",
    steps: [
      { caption: "A mixture keeps the properties of its parts.", marks: ["mix"] },
      { caption: "Sand does not dissolve, so filter paper holds the sand and lets water through.", marks: ["mix", "filter"] },
      { caption: "Salt does dissolve, so evaporate the water and the salt stays.", marks: ["mix", "filter", "evaporate"] },
      { caption: "Choose the method from the difference between the parts.", marks: ["mix", "filter", "evaporate", "choose"] },
    ],
  },
  "c9-06": {
    title: "A force changes motion",
    steps: [
      { caption: "A book on a table stays at rest while the forces on it balance.", marks: ["rest"] },
      { caption: "A net push starts the motion or changes the speed.", marks: ["rest", "push"] },
      { caption: "F = ma. A larger force on the same mass gives a larger acceleration.", marks: ["rest", "push", "formula"] },
      { caption: "The push and the return push act on two different objects.", marks: ["rest", "push", "formula", "pair"] },
    ],
  },
  "c9-07": {
    title: "Work needs a displacement",
    steps: [
      { caption: "A force is acting on the bag.", marks: ["force"] },
      { caption: "If the bag does not move, the displacement is zero, so the work by that force is zero.", marks: ["force", "hold"] },
      { caption: "If the force moves the bag, work is force times displacement. The unit is the joule.", marks: ["force", "hold", "move"] },
      { caption: "Power is that work divided by the time taken.", marks: ["force", "hold", "move", "power"] },
    ],
  },
  "c9-08": {
    title: "From a solid atom to a nucleus",
    steps: [
      { caption: "Dalton pictured the atom as indivisible.", marks: ["solid"] },
      { caption: "Thomson found the electron and placed electrons in a positive sphere.", marks: ["solid", "thomson"] },
      { caption: "Most alpha particles passed through gold foil, so most of the atom is empty.", marks: ["solid", "thomson", "foil"] },
      { caption: "A few bounced back, so the positive charge sits in a tiny nucleus. Bohr then placed electrons in fixed shells.", marks: ["solid", "thomson", "foil", "nucleus"] },
    ],
  },
  "c9-09": {
    title: "Writing a formula",
    steps: [
      { caption: "Write the symbols of the two elements.", marks: ["symbols"] },
      { caption: "Write each valency. Valency is the combining capacity.", marks: ["symbols", "valency"] },
      { caption: "Criss-cross the valencies. Calcium is 2 and chlorine is 1, so the formula is CaCl2.", marks: ["symbols", "valency", "cross"] },
      { caption: "Check that the formula is the simplest whole-number ratio.", marks: ["symbols", "valency", "cross", "check"] },
    ],
  },
  "c9-10": {
    title: "A sound wave",
    steps: [
      { caption: "Sound starts when an object vibrates.", marks: ["source"] },
      { caption: "The vibration needs a medium. It does not travel through vacuum.", marks: ["source", "medium"] },
      { caption: "Closer vibrations mean a higher frequency, and a higher pitch.", marks: ["source", "medium", "wave"] },
      { caption: "Speed = frequency × wavelength.", marks: ["source", "medium", "wave", "formula"] },
    ],
  },
  "c9-11": {
    title: "One parent or two",
    steps: [
      { caption: "Reproduction continues the species, not the life of one organism.", marks: ["species"] },
      { caption: "Asexual reproduction uses one parent. Amoeba divides by binary fission.", marks: ["species", "one"] },
      { caption: "Sexual reproduction uses two parents and produces more variation.", marks: ["species", "one", "two"] },
      { caption: "In a flower, pollination is followed by fertilisation.", marks: ["species", "one", "two", "flower"] },
    ],
  },
  "c9-12": {
    title: "Sorting living things",
    steps: [
      { caption: "There are too many organisms to study one by one without groups.", marks: ["many"] },
      { caption: "Classification puts organisms with shared features together.", marks: ["many", "groups"] },
      { caption: "Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.", marks: ["many", "groups", "kingdoms"] },
      { caption: "Species is the basic unit. A binomial name starts with the genus.", marks: ["many", "groups", "kingdoms", "name"] },
    ],
  },
  "c9-13": {
    title: "Matter moves in a cycle",
    steps: [
      { caption: "Earth’s materials are limited, so life depends on reuse.", marks: ["limited"] },
      { caption: "Water evaporates, condenses, and returns as rain.", marks: ["limited", "water"] },
      { caption: "Plants take carbon dioxide. Respiration and burning return it.", marks: ["limited", "water", "carbon"] },
      { caption: "A change in one part of the system affects the other parts.", marks: ["limited", "water", "carbon", "system"] },
    ],
  },
};

export function sketchFor(topicId: string): SketchScript | null {
  return SCRIPTS[topicId] ?? null;
}
