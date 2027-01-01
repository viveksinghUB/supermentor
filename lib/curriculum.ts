import type { ChapterRef } from "./types";

function ch(
  classLevel: 9 | 10 | 11 | 12,
  subject: string,
  number: number,
  name: string,
  unit: string,
  topicId: string,
  depth: ChapterRef["depth"],
): ChapterRef {
  return { classLevel, subject, number, name, unit, topicId, depth };
}

export const CLASS_9: ChapterRef[] = [
  ch(9, "Science", 1, "Exploration: Entering the World of Secondary Science", "Introductory", "c9-01", "open"),
  ch(9, "Science", 2, "Cell: The Building Block of Life", "World of Living", "c9-02", "full"),
  ch(9, "Science", 3, "Tissues in Action", "World of Living", "c9-03", "open"),
  ch(9, "Science", 4, "Describing Motion Around Us", "Motion, Force, Work and Sound", "c9-04", "full"),
  ch(9, "Science", 5, "Exploring Mixtures and their Separation", "Matter", "c9-05", "open"),
  ch(9, "Science", 6, "How Forces Affect Motion", "Motion, Force, Work and Sound", "c9-06", "open"),
  ch(9, "Science", 7, "Work, Energy, and Simple Machines", "Motion, Force, Work and Sound", "c9-07", "open"),
  ch(9, "Science", 8, "Journey Inside the Atom", "Matter", "c9-08", "full"),
  ch(9, "Science", 9, "Atomic Foundations of Matter", "Matter", "c9-09", "open"),
  ch(9, "Science", 10, "Sound Waves: Characteristics and Applications", "Motion, Force, Work and Sound", "c9-10", "open"),
  ch(9, "Science", 11, "Reproduction: How Life Continues", "World of Living", "c9-11", "open"),
  ch(9, "Science", 12, "Patterns in Life: Diversity and Classification", "World of Living", "c9-12", "open"),
  ch(9, "Science", 13, "Earth as a System: Energy, Matter, and Life", "Earth as a System", "c9-13", "open"),
];

export const CLASS_10: ChapterRef[] = [
  ch(10, "Science", 1, "Chemical Reactions and Equations", "Chemical Substances", "c10-01", "full"),
  ch(10, "Science", 2, "Acids, Bases and Salts", "Chemical Substances", "c10-02", "open"),
  ch(10, "Science", 3, "Metals and Non-metals", "Chemical Substances", "c10-03", "open"),
  ch(10, "Science", 4, "Carbon and its Compounds", "Chemical Substances", "c10-04", "open"),
  ch(10, "Science", 5, "Life Processes", "World of Living", "c10-05", "full"),
  ch(10, "Science", 6, "Control and Coordination", "World of Living", "c10-06", "open"),
  ch(10, "Science", 7, "How do Organisms Reproduce?", "World of Living", "c10-07", "open"),
  ch(10, "Science", 8, "Heredity", "World of Living", "c10-08", "open"),
  ch(10, "Science", 9, "Light – Reflection and Refraction", "Natural Phenomena", "c10-09", "full"),
  ch(10, "Science", 10, "The Human Eye and the Colourful World", "Natural Phenomena", "c10-10", "open"),
  ch(10, "Science", 11, "Electricity", "Effects of Current", "c10-11", "full"),
  ch(10, "Science", 12, "Magnetic Effects of Electric Current", "Effects of Current", "c10-12", "open"),
  ch(10, "Science", 13, "Our Environment", "Natural Resources", "c10-13", "open"),
];

/** Chapter numbers follow the NCERT book. Only chapters that are written are listed. */
export const CLASS_10_MATHS: ChapterRef[] = [
  ch(10, "Mathematics", 8, "Introduction to Trigonometry", "Trigonometry", "c10m-08", "full"),
];

/** Subjects with at least one chapter, in shelf order. The first is the default. */
export function subjectsFor(classLevel: number): string[] {
  return [...new Set(ALL_CHAPTERS.filter((chapter) => chapter.classLevel === classLevel).map((chapter) => chapter.subject))];
}

const senior = (
  classLevel: 11 | 12,
  subject: string,
  names: string[],
  flagshipIndex: number,
  flagshipId: string,
): ChapterRef[] =>
  names.map((name, index) =>
    ch(
      classLevel,
      subject,
      index + 1,
      name,
      subject,
      index === flagshipIndex ? flagshipId : `${flagshipId}-open`,
      "senior",
    ),
  );

export const CLASS_11_PHYSICS = senior(11, "Physics", [
  "Units and Measurements",
  "Motion in a Straight Line",
  "Motion in a Plane",
  "Laws of Motion",
  "Work, Energy and Power",
  "System of Particles and Rotational Motion",
  "Gravitation",
  "Mechanical Properties of Solids",
  "Mechanical Properties of Fluids",
  "Thermal Properties of Matter",
  "Thermodynamics",
  "Kinetic Theory",
  "Oscillations",
  "Waves",
], 3, "c11-phy");

export const CLASS_11_CHEMISTRY = senior(11, "Chemistry", [
  "Some Basic Concepts of Chemistry",
  "Structure of Atom",
  "Classification of Elements and Periodicity in Properties",
  "Chemical Bonding and Molecular Structure",
  "Chemical Thermodynamics",
  "Equilibrium",
  "Redox Reactions",
  "Organic Chemistry – Some Basic Principles and Techniques",
  "Hydrocarbons",
], 1, "c11-chem");

export const CLASS_11_BIOLOGY = senior(11, "Biology", [
  "The Living World",
  "Biological Classification",
  "Plant Kingdom",
  "Animal Kingdom",
  "Morphology of Flowering Plants",
  "Anatomy of Flowering Plants",
  "Structural Organisation in Animals",
  "Cell: The Unit of Life",
  "Biomolecules",
  "Cell Cycle and Cell Division",
  "Photosynthesis in Higher Plants",
  "Respiration in Plants",
  "Plant Growth and Development",
  "Breathing and Exchange of Gases",
  "Body Fluids and Circulation",
  "Excretory Products and their Elimination",
  "Locomotion and Movement",
  "Neural Control and Coordination",
  "Chemical Coordination and Integration",
], 10, "c11-bio");

export const CLASS_12_PHYSICS = senior(12, "Physics", [
  "Electric Charges and Fields",
  "Electrostatic Potential and Capacitance",
  "Current Electricity",
  "Moving Charges and Magnetism",
  "Magnetism and Matter",
  "Electromagnetic Induction",
  "Alternating Current",
  "Electromagnetic Waves",
  "Ray Optics and Optical Instruments",
  "Wave Optics",
  "Dual Nature of Radiation and Matter",
  "Atoms",
  "Nuclei",
  "Semiconductor Electronics: Materials, Devices and Simple Circuits",
], 2, "c12-phy");

export const CLASS_12_CHEMISTRY = senior(12, "Chemistry", [
  "Solutions",
  "Electrochemistry",
  "Chemical Kinetics",
  "The d- and f-Block Elements",
  "Coordination Compounds",
  "Haloalkanes and Haloarenes",
  "Alcohols, Phenols and Ethers",
  "Aldehydes, Ketones and Carboxylic Acids",
  "Amines",
  "Biomolecules",
], 0, "c12-chem");

export const CLASS_12_BIOLOGY = senior(12, "Biology", [
  "Sexual Reproduction in Flowering Plants",
  "Human Reproduction",
  "Reproductive Health",
  "Principles of Inheritance and Variation",
  "Molecular Basis of Inheritance",
  "Evolution",
  "Human Health and Disease",
  "Microbes in Human Welfare",
  "Biotechnology: Principles and Processes",
  "Biotechnology and its Applications",
  "Organisms and Populations",
  "Ecosystem",
  "Biodiversity and Conservation",
], 4, "c12-bio");

export const ALL_CHAPTERS: ChapterRef[] = [
  ...CLASS_9,
  ...CLASS_10,
  ...CLASS_10_MATHS,
  ...CLASS_11_PHYSICS,
  ...CLASS_11_CHEMISTRY,
  ...CLASS_11_BIOLOGY,
  ...CLASS_12_PHYSICS,
  ...CLASS_12_CHEMISTRY,
  ...CLASS_12_BIOLOGY,
];

export function chaptersFor(classLevel: number, subject = "Science"): ChapterRef[] {
  return ALL_CHAPTERS.filter(
    (chapter) => chapter.classLevel === classLevel && chapter.subject === subject,
  );
}

export function findChapter(
  classLevel: number,
  subject: string,
  number: number,
): ChapterRef | undefined {
  return ALL_CHAPTERS.find(
    (chapter) =>
      chapter.classLevel === classLevel &&
      chapter.subject === subject &&
      chapter.number === number,
  );
}

export function unitsFor(chapters: ChapterRef[]): string[] {
  return [...new Set(chapters.map((chapter) => chapter.unit))];
}
