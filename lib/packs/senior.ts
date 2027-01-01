import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

function senior(input: Omit<TopicPack, "depth" | "unitTest"> & { checkShort?: never }): TopicPack {
  const extras = input.mcqs.slice(0, 3).map((item, index) =>
    mcq(`${item.id}-u${index}`, item.concept, item.prompt, item.options as [string, string, string, string], item.answerIndex, item.why),
  );
  return pack({
    ...input,
    depth: "senior",
    unitTest: asUnit([
      ...input.mcqs,
      ...extras,
      short(`${input.id}-s1`, input.mcqs[0].concept, `Name the topic of this check: ${input.topic}.`, [input.topic.toLowerCase(), input.topic.toLowerCase().split(" ")[0]], `This check is on ${input.topic}.`),
      short(`${input.id}-s2`, input.mcqs[1].concept, "Write one key word from the explanation you just studied.", [input.topic.toLowerCase().split(" ")[0], "energy", "force", "atom", "current", "solution", "dna"], "Use a key word from the chapter explanation."),
    ]),
  });
}

export const SENIOR_PACKS: TopicPack[] = [
  senior({
    id: "c11-bio",
    classLevel: 11,
    subject: "Biology",
    chapter: 11,
    chapterName: "Photosynthesis in Higher Plants",
    topic: "Photosynthesis in higher plants",
    vizKind: "photosynthesis",
    examTip: "Name the site, the pigment, and the two stages: light reaction and Calvin cycle.",
    beats: [
      beat("Why higher plants split the work", "overview", "Higher plants photosynthesise in chloroplasts. The light reaction traps light and splits water. The Calvin cycle uses that energy to fix carbon dioxide into sugar.\n\nWhy two stages? Light energy must first be turned into ATP and NADPH. Carbon fixation can then happen without a photon at that exact moment."),
      beat("Pigments and the two stages", "chloroplast", "Chlorophyll a is the main pigment. Accessory pigments pass energy to it. Oxygen comes from water, not from carbon dioxide. In C3 plants the first stable product is 3-PGA. In C4 plants it is a 4-carbon acid, which helps in hot climates."),
    ],
    mcqs: [
      mcq("s11b1", "site", "The light reaction occurs in the:", ["Stroma", "Thylakoid membrane", "Nucleus", "Mitochondrial matrix"], 1, "Photosystems sit in the thylakoid membrane."),
      mcq("s11b2", "carbon", "The Calvin cycle occurs in the:", ["Thylakoid lumen only", "Stroma", "Cell wall", "Vacuole"], 1, "Carbon fixation happens in the stroma."),
      mcq("s11b3", "water", "Oxygen released in photosynthesis comes from:", ["CO2", "Water", "Glucose", "RuBisCO"], 1, "Photolysis of water releases oxygen."),
      mcq("s11b4", "pigment", "The primary pigment is:", ["Chlorophyll a", "Anthocyanin", "Melanin", "Haemoglobin"], 0, "Chlorophyll a is the reaction-centre pigment."),
      mcq("s11b5", "carbon", "The first stable product in C3 plants is:", ["OAA", "3-PGA", "PEP", "Glucose only"], 1, "C3 plants first form 3-PGA."),
    ],
    repairs: [repair("water", "Source of oxygen", "water-split", "Oxygen comes from water.", "Water splits in the light reaction. Oxygen is released. Carbon dioxide is fixed later in the Calvin cycle.", mcq("s11br", "water", "Photolysis is the splitting of:", ["Glucose", "Water", "Starch", "Protein"], 1, "Photolysis splits water."))],
    followUps: [follow(["calvin", "c3", "c4", "thylakoid", "oxygen"], "chloroplast", "Light reaction: thylakoid. Calvin cycle: stroma. Oxygen comes from water.")],
  }),
  senior({
    id: "c11-phy",
    classLevel: 11,
    subject: "Physics",
    chapter: 4,
    chapterName: "Laws of Motion",
    topic: "Laws of motion",
    vizKind: "motion",
    examTip: "Draw the forces, resolve them, and write ΣF = ma along the chosen axis.",
    beats: [
      beat("Why force changes momentum", "overview", "Newton’s first law defines inertia. The second law says the rate of change of momentum equals the force: F = dp/dt. For constant mass this becomes F = ma.\n\nWhy momentum? It captures both mass and velocity, so a heavy slow object and a light fast object can carry the same punch."),
      beat("Action, reaction, and friction", "detail", "The third law pairs forces on two bodies. Friction opposes relative motion. Static friction adjusts up to μsN. Kinetic friction is μkN. On an incline, resolve weight into mg sinθ and mg cosθ."),
    ],
    mcqs: [
      mcq("s11p1", "newton", "Newton’s second law is:", ["F = ma for constant mass", "F = m/a", "F = mv only", "F = 0 always"], 0, "Force equals mass times acceleration when mass is constant."),
      mcq("s11p2", "newton", "Inertia depends on:", ["Mass", "Colour", "Only velocity", "Only shape"], 0, "Mass measures inertia."),
      mcq("s11p3", "friction", "Kinetic friction is:", ["μk N", "μk / N", "mg only", "Zero always"], 0, "Kinetic friction equals μk times normal force."),
      mcq("s11p4", "newton", "Action and reaction act on:", ["The same body", "Two different bodies", "No body", "Only fluids"], 1, "The pair acts on different bodies."),
      mcq("s11p5", "momentum", "Momentum is:", ["mv", "m/v", "ma", "½mv²"], 0, "Momentum is mass times velocity."),
    ],
    repairs: [repair("newton", "Second law", "detail", "F = ma when mass is constant.", "Write the net force, not a single force, then divide by mass to get acceleration.", mcq("s11pr", "newton", "If net force is zero, acceleration is:", ["Maximum", "Zero", "Equal to g always", "Infinite"], 1, "Zero net force means zero acceleration."))],
    followUps: [follow(["friction", "momentum", "incline", "newton"], "detail", "Use the net force. Friction opposes slipping. Momentum is mv.")],
  }),
  senior({
    id: "c11-chem",
    classLevel: 11,
    subject: "Chemistry",
    chapter: 2,
    chapterName: "Structure of Atom",
    topic: "Structure of atom",
    vizKind: "atom",
    examTip: "Write the electronic configuration and the quantum numbers asked. Show the calculation for de Broglie wavelength if needed.",
    beats: [
      beat("Why quantum numbers", "overview", "Bohr’s orbits work for hydrogen, but electrons also behave as waves. Quantum numbers describe the orbital: n, l, m, and spin.\n\nWhy an orbital, not a fixed path? Heisenberg’s uncertainty principle says position and momentum cannot both be known exactly. An orbital is a region of probability."),
      beat("Filling orbitals", "bohr", "Aufbau fills lower energy first. Pauli allows two electrons of opposite spin in one orbital. Hund fills degenerate orbitals singly before pairing. The electronic configuration of sodium is 1s2 2s2 2p6 3s1."),
    ],
    mcqs: [
      mcq("s11c1", "quantum", "The principal quantum number is:", ["n", "l", "m", "s only"], 0, "n is the principal quantum number."),
      mcq("s11c2", "quantum", "An orbital can hold at most:", ["1 electron", "2 electrons", "8 electrons", "18 electrons"], 1, "Pauli’s principle limits an orbital to two electrons."),
      mcq("s11c3", "fill", "Aufbau principle is about:", ["Order of filling", "Only colour", "Only mass", "Only isotopes"], 0, "Orbitals fill in order of increasing energy."),
      mcq("s11c4", "quantum", "l = 1 means the subshell is:", ["s", "p", "d", "f"], 1, "l = 0, 1, 2, 3 correspond to s, p, d, f."),
      mcq("s11c5", "fill", "Sodium configuration ends with:", ["3s1", "3s2", "2p5", "4s1"], 0, "Sodium has one electron in 3s."),
    ],
    repairs: [repair("quantum", "Quantum numbers", "atom", "n, l, m, and spin describe an electron.", "n is shell, l is subshell, m is orbital orientation, and spin is +½ or −½.", mcq("s11cr", "quantum", "For s subshell, l equals:", ["0", "1", "2", "3"], 0, "s corresponds to l = 0."))],
    followUps: [follow(["quantum", "orbital", "aufbau", "pauli", "hund"], "bohr", "Quantum numbers label orbitals. Aufbau, Pauli, and Hund decide the configuration.")],
  }),
  senior({
    id: "c12-phy",
    classLevel: 12,
    subject: "Physics",
    chapter: 3,
    chapterName: "Current Electricity",
    topic: "Current electricity",
    vizKind: "circuit",
    examTip: "Draw the circuit, mark current direction, and apply Kirchhoff’s rules with consistent signs.",
    beats: [
      beat("Why drift speed is small", "overview", "Current is the flow of charge, but electrons drift slowly. The signal travels quickly because the field is set up along the wire.\n\nOhm’s law, V = IR, holds for many conductors at constant temperature. Resistivity depends on the material and temperature."),
      beat("Cells and Kirchhoff", "network", "A cell has emf and internal resistance. Terminal voltage is E − Ir when the cell supplies current.\n\nKirchhoff’s junction rule follows conservation of charge. The loop rule follows conservation of energy. Wheatstone’s bridge is balanced when P/Q = R/S."),
    ],
    mcqs: [
      mcq("s12p1", "ohm", "Drift speed is:", ["Very large", "Small compared with thermal speed", "Equal to light speed", "Zero always"], 1, "Electrons drift slowly."),
      mcq("s12p2", "cell", "Terminal voltage while discharging is:", ["E", "E − Ir", "E + Ir", "Ir only"], 1, "Internal resistance drops the terminal voltage."),
      mcq("s12p3", "kirch", "Kirchhoff’s junction rule follows:", ["Conservation of charge", "Only Ohm’s law", "Only Faraday’s law", "Only lens formula"], 0, "Charge is conserved at a junction."),
      mcq("s12p4", "kirch", "A balanced Wheatstone bridge has:", ["P/Q = R/S", "P + Q = R + S", "P = R only always", "No condition"], 0, "The balance condition is P/Q = R/S."),
      mcq("s12p5", "ohm", "Resistivity SI unit is:", ["Ohm", "Ohm metre", "Siemens", "Volt"], 1, "Resistivity is measured in ohm metre."),
    ],
    repairs: [repair("cell", "Internal resistance", "circuit", "Terminal voltage is less than emf while the cell delivers current.", "V = E − Ir when current leaves the cell. Internal resistance is why a loaded cell shows a lower voltage.", mcq("s12pr", "cell", "If internal resistance is zero, terminal voltage equals:", ["Zero", "Emf", "Ir", "Half emf"], 1, "With no internal drop, V = E."))],
    followUps: [follow(["kirchhoff", "wheatstone", "drift", "emf", "internal"], "network", "Use Kirchhoff’s rules with signs. A balanced bridge satisfies P/Q = R/S.")],
  }),
  senior({
    id: "c12-chem",
    classLevel: 12,
    subject: "Chemistry",
    chapter: 1,
    chapterName: "Solutions",
    topic: "Solutions",
    vizKind: "generic",
    examTip: "Write the concentration formula, substitute with units, and name the colligative property.",
    beats: [
      beat("Why concentration needs a unit", "overview", "A solution is a homogeneous mixture. Molarity is moles of solute per litre of solution. Molality is moles of solute per kilogram of solvent.\n\nWhy molality for colligative work? Molality does not change with temperature, because mass does not expand the way volume does."),
      beat("Raoult and colligative properties", "detail", "Raoult’s law: partial vapour pressure equals mole fraction times pure vapour pressure. Colligative properties depend on the number of solute particles: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure. van’t Hoff factor i corrects for association or dissociation."),
    ],
    mcqs: [
      mcq("s12c1", "conc", "Molarity is:", ["Moles per litre of solution", "Moles per kg of solvent", "Mass percent only", "Mole fraction only"], 0, "Molarity is mol L−1."),
      mcq("s12c2", "conc", "Molality does not change with:", ["Temperature", "Amount of solute", "Mass of solvent", "The solute identity"], 0, "Molality uses mass, so temperature does not change it."),
      mcq("s12c3", "collig", "A colligative property depends on:", ["Nature of solute only", "Number of solute particles", "Colour", "Only the solvent colour"], 1, "Particle count decides the colligative effect."),
      mcq("s12c4", "raoult", "Raoult’s law is about:", ["Vapour pressure", "Only boiling of metals", "Only pH", "Only conductivity"], 0, "It relates vapour pressure to mole fraction."),
      mcq("s12c5", "collig", "van’t Hoff factor for glucose is about:", ["1", "2", "3", "0"], 0, "Glucose does not dissociate, so i is about 1."),
    ],
    repairs: [repair("conc", "Molarity and molality", "detail", "Molarity uses volume of solution; molality uses mass of solvent.", "Use molality when temperature changes matter. Use molarity for many laboratory dilutions.", mcq("s12cr", "conc", "Molality unit is:", ["mol L−1", "mol kg−1", "g L−1", "percent"], 1, "Molality is moles per kilogram of solvent."))],
    followUps: [follow(["molarity", "molality", "raoult", "osmotic", "vant"], "detail", "Molarity is per litre of solution. Molality is per kilogram of solvent. Colligative properties depend on particle number.")],
  }),
  senior({
    id: "c12-bio",
    classLevel: 12,
    subject: "Biology",
    chapter: 5,
    chapterName: "Molecular Basis of Inheritance",
    topic: "Molecular basis of inheritance",
    vizKind: "cell",
    examTip: "Write the base pairing, the direction 5′ to 3′, and the name of the enzyme asked.",
    beats: [
      beat("Why DNA can be copied", "overview", "DNA is a double helix. Adenine pairs with thymine, and guanine pairs with cytosine. The two strands are complementary, so each strand can guide a new partner.\n\nWhy 5′ to 3′? DNA polymerase adds nucleotides only to the 3′ end. One strand is made continuously and the other in Okazaki fragments."),
      beat("From gene to protein", "detail", "Transcription makes RNA from DNA. Translation reads mRNA codons and joins amino acids. The genetic code is triplet, degenerate, and nearly universal. Griffith, Avery, Hershey and Chase showed that DNA is the genetic material."),
    ],
    mcqs: [
      mcq("s12b1", "dna", "Adenine pairs with:", ["Guanine", "Thymine", "Cytosine", "Uracil in DNA"], 1, "A pairs with T in DNA."),
      mcq("s12b2", "dna", "DNA replication is:", ["Conservative", "Semi-conservative", "Dispersive only", "Random"], 1, "Meselson and Stahl showed semi-conservative replication."),
      mcq("s12b3", "protein", "A codon has:", ["One base", "Two bases", "Three bases", "Four bases"], 2, "The code is a triplet."),
      mcq("s12b4", "protein", "Transcription makes:", ["DNA from RNA", "RNA from DNA", "Protein from lipid", "DNA from protein"], 1, "Transcription copies DNA into RNA."),
      mcq("s12b5", "dna", "Hershey and Chase used:", ["Pea plants", "Bacteriophage", "Only fruit flies", "Only humans"], 1, "They used T2 bacteriophage."),
    ],
    repairs: [repair("dna", "Base pairing", "cell", "A pairs with T; G pairs with C.", "Complementary pairing lets each strand act as a template.", mcq("s12br", "dna", "Guanine pairs with:", ["Adenine", "Cytosine", "Thymine", "Uracil"], 1, "G pairs with C."))],
    followUps: [follow(["codon", "transcription", "replication", "hershey", "polymerase"], "detail", "DNA pairs A–T and G–C. Replication is semi-conservative. Codons are triplets.")],
  }),
];
