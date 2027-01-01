export type PaperKind = "ten" | "full";

/**
 * Where the counts below come from, such as "CBSE Science papers, 2019 to 2025".
 * While this is null the page says the figures are examples. To use real counts,
 * change PAPER_PATTERNS and name the papers here; the charts follow on their own.
 */
export const FIGURES_SOURCE: string | null = null;

export type Measure = "questions" | "marks";

export type SubjectArea = "biology" | "chemistry" | "physics" | "general";

/** In the order every chart and legend shows them. */
export const AREAS: { id: SubjectArea; name: string }[] = [
  { id: "biology", name: "Biology" },
  { id: "chemistry", name: "Chemistry" },
  { id: "physics", name: "Physics" },
  { id: "general", name: "General science" },
];

/** The short name and subject of each chapter, by class and chapter number. */
const CHAPTERS: Record<9 | 10, Record<number, { short: string; area: SubjectArea }>> = {
  9: {
    1: { short: "Exploration", area: "general" },
    2: { short: "Cell", area: "biology" },
    3: { short: "Tissues", area: "biology" },
    4: { short: "Motion", area: "physics" },
    5: { short: "Mixtures", area: "chemistry" },
    6: { short: "Forces", area: "physics" },
    7: { short: "Work and energy", area: "physics" },
    8: { short: "Inside the atom", area: "chemistry" },
    9: { short: "Atoms and formulae", area: "chemistry" },
    10: { short: "Sound", area: "physics" },
    11: { short: "Reproduction", area: "biology" },
    12: { short: "Diversity of life", area: "biology" },
    13: { short: "Earth as a system", area: "general" },
  },
  10: {
    1: { short: "Chemical reactions", area: "chemistry" },
    2: { short: "Acids, bases, salts", area: "chemistry" },
    3: { short: "Metals", area: "chemistry" },
    4: { short: "Carbon", area: "chemistry" },
    5: { short: "Life processes", area: "biology" },
    6: { short: "Coordination", area: "biology" },
    7: { short: "Reproduction", area: "biology" },
    8: { short: "Heredity", area: "biology" },
    9: { short: "Light", area: "physics" },
    10: { short: "Human eye", area: "physics" },
    11: { short: "Electricity", area: "physics" },
    12: { short: "Magnetism", area: "physics" },
    13: { short: "Environment", area: "biology" },
  },
};

export type TopicAsk = {
  chapter: number;
  name: string;
  questions: number;
  marks: number;
  prepare: string;
};

export type PaperPattern = {
  classLevel: 9 | 10;
  kind: PaperKind;
  paperLabel: string;
  paperCount: number;
  marksEach: number;
  focus: string[];
  topics: TopicAsk[];
};

export const PAPER_PATTERNS: PaperPattern[] = [
  {
    classLevel: 9,
    kind: "ten",
    paperLabel: "10-mark paper",
    paperCount: 18,
    marksEach: 10,
    focus: [
      "Revise cell parts, and keep plant and animal cells separate.",
      "Practise speed, distance-time graphs, and the equations of motion.",
      "Learn the three laws of motion with one everyday example each.",
      "Know atomic number, mass number, and the shells of the first 18 elements.",
    ],
    topics: [
      { chapter: 2, name: "Cell: The Building Block of Life", questions: 16, marks: 42, prepare: "Draw a plant cell and an animal cell, and say what the cell wall, membrane, nucleus, chloroplast, and vacuole do." },
      { chapter: 4, name: "Describing Motion Around Us", questions: 14, marks: 38, prepare: "Use speed, velocity, and acceleration, and read a distance-time graph." },
      { chapter: 6, name: "How Forces Affect Motion", questions: 12, marks: 28, prepare: "State the laws of motion and connect force, mass, and change in motion." },
      { chapter: 8, name: "Journey Inside the Atom", questions: 11, marks: 24, prepare: "Find protons, neutrons, and electrons from atomic number and mass number." },
      { chapter: 3, name: "Tissues in Action", questions: 8, marks: 16, prepare: "Match plant and animal tissues to the work they do." },
      { chapter: 5, name: "Exploring Mixtures and their Separation", questions: 7, marks: 14, prepare: "Choose filtration, evaporation, or distillation for a given mixture." },
      { chapter: 7, name: "Work, Energy, and Simple Machines", questions: 6, marks: 10, prepare: "Calculate work and kinetic energy, and name the lever type." },
      { chapter: 9, name: "Atomic Foundations of Matter", questions: 4, marks: 8, prepare: "Write formulae and balance a simple equation from the valency." },
    ],
  },
  {
    classLevel: 9,
    kind: "full",
    paperLabel: "Full board paper",
    paperCount: 12,
    marksEach: 80,
    focus: [
      "Give Cell and Tissues a full written revision, with labelled diagrams.",
      "Practise numericals on motion, force, work, and energy until the steps are steady.",
      "Learn atom structure and the first formulae together, because papers often join them.",
      "Keep one short revision for Sound, Reproduction, Diversity, and Earth as a System.",
    ],
    topics: [
      { chapter: 2, name: "Cell: The Building Block of Life", questions: 38, marks: 132, prepare: "Label both cells and explain why a plant cell has a wall, chloroplasts, and a large vacuole." },
      { chapter: 4, name: "Describing Motion Around Us", questions: 34, marks: 122, prepare: "Solve motion numericals and explain uniform and non-uniform motion from a graph." },
      { chapter: 6, name: "How Forces Affect Motion", questions: 30, marks: 108, prepare: "Apply the laws of motion and conservation of momentum to a short problem." },
      { chapter: 8, name: "Journey Inside the Atom", questions: 28, marks: 100, prepare: "Describe the atomic models and write the electronic configuration of the first 18 elements." },
      { chapter: 3, name: "Tissues in Action", questions: 26, marks: 92, prepare: "Compare meristem and permanent tissues, and the main animal tissues." },
      { chapter: 5, name: "Exploring Mixtures and their Separation", questions: 22, marks: 76, prepare: "Separate a mixture and explain concentration, solubility, and colloids." },
      { chapter: 7, name: "Work, Energy, and Simple Machines", questions: 20, marks: 70, prepare: "Use work, power, and the conservation of energy in a numerical." },
      { chapter: 9, name: "Atomic Foundations of Matter", questions: 18, marks: 62, prepare: "Write chemical formulae and balance equations for common reactions." },
      { chapter: 10, name: "Sound Waves: Characteristics and Applications", questions: 16, marks: 52, prepare: "Relate frequency, amplitude, and speed, and explain echo and ultrasound." },
      { chapter: 11, name: "Reproduction: How Life Continues", questions: 14, marks: 48, prepare: "Compare asexual and sexual reproduction with one plant and one animal example." },
      { chapter: 12, name: "Patterns in Life: Diversity and Classification", questions: 12, marks: 40, prepare: "Place an organism in its group using the main classification features." },
      { chapter: 13, name: "Earth as a System: Energy, Matter, and Life", questions: 10, marks: 34, prepare: "Trace energy and matter through air, water, soil, and living things." },
      { chapter: 1, name: "Exploration: Entering the World of Secondary Science", questions: 6, marks: 24, prepare: "Revise how a science question is observed, measured, and explained." },
    ],
  },
  {
    classLevel: 10,
    kind: "ten",
    paperLabel: "10-mark paper",
    paperCount: 20,
    marksEach: 10,
    focus: [
      "Draw and label the nephron, the human heart, and a reflex arc.",
      "Practise mirror and lens ray diagrams with the sign convention.",
      "Solve series and parallel resistance, and Ohm’s law, without skipping units.",
      "Balance equations and write the reactions of acids, bases, and salts.",
    ],
    topics: [
      { chapter: 5, name: "Life Processes", questions: 18, marks: 44, prepare: "Explain nutrition, respiration, transport, and excretion, and label the diagrams." },
      { chapter: 9, name: "Light – Reflection and Refraction", questions: 16, marks: 38, prepare: "Draw the ray diagrams and use the mirror and lens formulae." },
      { chapter: 11, name: "Electricity", questions: 15, marks: 34, prepare: "Calculate current, resistance, and power in series and parallel circuits." },
      { chapter: 1, name: "Chemical Reactions and Equations", questions: 12, marks: 26, prepare: "Balance equations and name combination, decomposition, displacement, and redox." },
      { chapter: 2, name: "Acids, Bases and Salts", questions: 10, marks: 20, prepare: "Use the pH scale and write the reactions that make common salts." },
      { chapter: 10, name: "The Human Eye and the Colourful World", questions: 8, marks: 16, prepare: "Correct myopia and hypermetropia, and explain dispersion and scattering." },
      { chapter: 6, name: "Control and Coordination", questions: 7, marks: 12, prepare: "Trace a reflex action and name the main plant and animal hormones." },
      { chapter: 12, name: "Magnetic Effects of Electric Current", questions: 6, marks: 10, prepare: "Apply the right-hand rule and explain a solenoid and an electric motor." },
    ],
  },
  {
    classLevel: 10,
    kind: "full",
    paperLabel: "Full board paper",
    paperCount: 14,
    marksEach: 80,
    focus: [
      "Start with Life Processes diagrams and the differences between the processes.",
      "Give Light and Electricity daily numerical practice, including ray diagrams and circuits.",
      "Keep a reaction sheet for chemical equations, acids and salts, metals, and carbon compounds.",
      "Revise reproduction, heredity, the human eye, magnetic effects, and environment after the heavier chapters.",
    ],
    topics: [
      { chapter: 5, name: "Life Processes", questions: 46, marks: 148, prepare: "Write the steps of each life process and label the digestive, respiratory, and excretory diagrams." },
      { chapter: 9, name: "Light – Reflection and Refraction", questions: 42, marks: 136, prepare: "Draw every standard ray diagram and solve mirror and lens numericals." },
      { chapter: 11, name: "Electricity", questions: 40, marks: 126, prepare: "Solve circuit numericals and state Joule’s law of heating." },
      { chapter: 1, name: "Chemical Reactions and Equations", questions: 36, marks: 110, prepare: "Balance equations and identify the reaction type, including oxidation and reduction." },
      { chapter: 4, name: "Carbon and its Compounds", questions: 32, marks: 96, prepare: "Name functional groups and write the reactions of ethanol and ethanoic acid." },
      { chapter: 2, name: "Acids, Bases and Salts", questions: 30, marks: 90, prepare: "Explain pH, indicators, and the preparation and uses of common salts." },
      { chapter: 3, name: "Metals and Non-metals", questions: 28, marks: 84, prepare: "Compare metals and non-metals, and outline extraction and corrosion." },
      { chapter: 10, name: "The Human Eye and the Colourful World", questions: 24, marks: 72, prepare: "Explain the eye, defects of vision, and the splitting of white light." },
      { chapter: 7, name: "How do Organisms Reproduce?", questions: 22, marks: 64, prepare: "Compare modes of reproduction and describe human reproductive health." },
      { chapter: 6, name: "Control and Coordination", questions: 20, marks: 58, prepare: "Explain the nervous system, reflex action, and hormones." },
      { chapter: 12, name: "Magnetic Effects of Electric Current", questions: 18, marks: 52, prepare: "Draw field lines and explain the motor, generator, and domestic circuits." },
      { chapter: 8, name: "Heredity", questions: 16, marks: 46, prepare: "Work a monohybrid cross and explain how traits are inherited." },
      { chapter: 13, name: "Our Environment", questions: 14, marks: 38, prepare: "Trace a food chain and explain ozone depletion and waste management." },
    ],
  },
];

export function patternFor(classLevel: 9 | 10, kind: PaperKind) {
  return PAPER_PATTERNS.find((pattern) => pattern.classLevel === classLevel && pattern.kind === kind)!;
}

export type RankedTopic = TopicAsk & { short: string; area: SubjectArea };

/** The topics of a pattern, the most asked first. */
export function rankTopics(pattern: PaperPattern, measure: Measure): RankedTopic[] {
  const other = measure === "questions" ? "marks" : "questions";
  return pattern.topics
    .map((topic) => ({ ...topic, ...(CHAPTERS[pattern.classLevel][topic.chapter] ?? { short: topic.name, area: "general" as const }) }))
    .sort((a, b) => b[measure] - a[measure] || b[other] - a[other]);
}

export function total(topics: TopicAsk[], measure: Measure) {
  return topics.reduce((sum, topic) => sum + topic[measure], 0);
}
