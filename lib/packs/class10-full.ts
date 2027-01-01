import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

const reactions: TopicPack = pack({
  id: "c10-01",
  classLevel: 10,
  subject: "Science",
  chapter: 1,
  chapterName: "Chemical Reactions and Equations",
  topic: "Types of reactions and balancing",
  depth: "full",
  vizKind: "reaction",
  examTip: "Write a balanced equation with physical states. Marks are lost when atoms on the two sides do not match.",
  beats: [
    beat(
      "Why we write a chemical equation",
      "overview",
      "A chemical reaction changes substances into new substances. We write an equation so the change can be checked.\n\nWhy balance it? Atoms are rearranged. They are not created or destroyed. The same number of each atom must appear on both sides. That is the law of conservation of mass, and it is why a candle burning in a closed box does not change the total mass.\n\nThe word equation comes from the idea of making both sides equal. A skeletal equation only names the substances. A balanced equation also gets the atom count right.",
    ),
    beat(
      "How to balance, step by step",
      "balance",
      "Take Fe + H2O → Fe3O4 + H2.\n\n1. Count atoms. Iron: 1 on the left, 3 on the right. Oxygen: 1 and 4. Hydrogen: 2 and 2.\n2. Balance the element that appears in the fewest places, often a metal or oxygen. Put 4 before H2O, then 3 before Fe.\n3. Hydrogen is now 8 on the left, so put 4 before H2.\n4. Check every atom again.\n\nThe balanced equation is 3Fe + 4H2O → Fe3O4 + 4H2.\n\nWhy this order? Changing a coefficient changes every atom in that formula, so finish one element before jumping to another.",
    ),
    beat(
      "Types of reactions, and why they differ",
      "types",
      "Combination: two or more substances form one product. CaO + H2O → Ca(OH)2. Heat is released, so it is also exothermic.\n\nDecomposition: one reactant breaks into simpler products. 2FeSO4 → Fe2O3 + SO2 + SO3. Heat, light, or electricity can supply the energy needed to break bonds.\n\nDisplacement: a more reactive element pushes out a less reactive one. Zn + CuSO4 → ZnSO4 + Cu. Zinc is above copper in the reactivity series, so zinc can take copper’s place.\n\nDouble displacement: ions swap partners. Na2SO4 + BaCl2 → BaSO4 + 2NaCl. Barium sulphate is insoluble, so a white precipitate forms.\n\nOxidation and reduction travel together. Oxidation is gain of oxygen or loss of hydrogen. Reduction is the opposite. In CuO + H2 → Cu + H2O, copper oxide is reduced and hydrogen is oxidised.",
    ),
    beat(
      "Corrosion and rancidity",
      "protect",
      "Corrosion is a slow reaction of a metal with air and moisture. Iron forms hydrated iron oxide, rust. Why it matters: the metal loses strength.\n\nRancidity is oxidation of fats and oils in food. The smell and taste change. Why chips packets are flushed with nitrogen: nitrogen does not support the oxidation, so the food stays fresh longer.",
    ),
  ],
  mcqs: [
    mcq("r1", "balance", "A balanced equation must have:", ["The same number of molecules on both sides", "The same number of atoms of each element on both sides", "Only one product", "No state symbols"], 1, "Balancing matches atoms, not the number of molecules. Conservation of mass requires every atom to be accounted for."),
    mcq("r2", "types", "CaO + H2O → Ca(OH)2 is a:", ["Decomposition reaction", "Displacement reaction", "Combination reaction", "Double displacement reaction"], 2, "Two reactants form one product, so it is a combination reaction. It also releases heat."),
    mcq("r3", "displacement", "Zinc displaces copper from copper sulphate because:", ["Zinc is less reactive than copper", "Zinc is more reactive than copper", "Both metals have the same reactivity", "Copper sulphate is an acid"], 1, "A more reactive metal can push a less reactive metal out of its salt solution."),
    mcq("r4", "redox", "In CuO + H2 → Cu + H2O, the substance reduced is:", ["H2", "Cu", "CuO", "H2O"], 2, "CuO loses oxygen, so copper oxide is reduced. Hydrogen gains oxygen, so hydrogen is oxidised."),
    mcq("r5", "protect", "Oils and fats become rancid mainly because of:", ["Reduction", "Oxidation", "Neutralisation", "Sublimation"], 1, "Rancidity is oxidation of fats and oils. Antioxidants, or nitrogen in a packet, slow that change."),
  ],
  repairs: [
    repair("balance", "Balancing equations", "balance", "Atoms, not molecules, must match on both sides.", "A balanced equation has the same number of atoms of each element on both sides. Molecules can differ. Count, change coefficients, and count again. Never change a formula to force a balance.", mcq("rc1", "balance", "Which equation is balanced?", ["H2 + O2 → H2O", "2H2 + O2 → 2H2O", "H2 + O2 → 2H2O", "2H2 + O2 → H2O"], 1, "Two H2 and one O2 give four hydrogen atoms and two oxygen atoms, matching 2H2O.")),
    repair("types", "Types of reactions", "types", "Combination joins; decomposition breaks; displacement swaps one partner.", "Name the change before the type. One product from two reactants is combination. One reactant breaking up is decomposition. A more reactive element replacing another is displacement.", mcq("rc2", "types", "2Pb(NO3)2 → 2PbO + 4NO2 + O2 is:", ["Combination", "Displacement", "Decomposition", "Double displacement"], 2, "One reactant breaks into simpler products, so this is decomposition.")),
    repair("displacement", "Displacement and reactivity", "types", "The more reactive metal wins the swap.", "Zinc displaces copper because zinc is more reactive. Copper cannot displace zinc from zinc sulphate. The reactivity series is the reason, not the colour of the salt.", mcq("rc3", "displacement", "Iron can displace copper from copper sulphate because iron is:", ["Less reactive than copper", "More reactive than copper", "A non-metal", "Insoluble"], 1, "Iron is above copper in the reactivity series.")),
    repair("redox", "Oxidation and reduction", "protect", "Oxidation and reduction happen together.", "If one substance gains oxygen, another loses it. In CuO + H2 → Cu + H2O, CuO is reduced and H2 is oxidised. Always name both.", mcq("rc4", "redox", "Loss of oxygen is called:", ["Oxidation", "Reduction", "Corrosion", "Rancidity"], 1, "Reduction includes loss of oxygen or gain of hydrogen.")),
    repair("protect", "Corrosion and rancidity", "protect", "Both are oxidation, but of different materials.", "Corrosion attacks a metal. Rancidity attacks fats and oils. Both need oxygen. Nitrogen packing slows rancidity because nitrogen does not support that oxidation.", mcq("rc5", "protect", "Rusting of iron is an example of:", ["Rancidity", "Corrosion", "Displacement", "Combination of nitrogen"], 1, "Rust is corrosion of iron in air and moisture.")),
  ],
  followUps: [
    follow(["balance", "balanced", "conserve"], "balance", "Balancing works because atoms are conserved. Count each element, change only coefficients, and count again. States such as (s), (aq), and (g) help the examiner see that you know the conditions."),
    follow(["precipitate", "double"], "types", "A precipitate is an insoluble solid formed in a reaction. In a double displacement reaction, ions swap partners. If one new pair is insoluble, it appears as a precipitate, such as white barium sulphate."),
    follow(["exothermic", "endothermic", "heat"], "overview", "An exothermic reaction releases heat, like respiration or the reaction of quicklime with water. An endothermic reaction absorbs heat or light, like photosynthesis or the decomposition of calcium carbonate."),
  ],
  unitTest: asUnit([
    mcq("u1", "balance", "Which law is the reason we balance equations?", ["Law of definite proportions", "Law of conservation of mass", "Ohm’s law", "Law of reflection"], 1, "Mass is conserved because atoms are neither created nor destroyed."),
    mcq("u2", "types", "The reaction 2AgCl → 2Ag + Cl2 in sunlight is:", ["Combination", "Decomposition", "Displacement", "Neutralisation"], 1, "Silver chloride breaks into silver and chlorine, so it is photolytic decomposition."),
    mcq("u3", "displacement", "Which metal can displace copper from CuSO4?", ["Silver", "Gold", "Zinc", "None of these"], 2, "Zinc is more reactive than copper. Silver and gold are less reactive."),
    mcq("u4", "redox", "The process of adding oxygen or removing hydrogen is:", ["Reduction", "Oxidation", "Displacement", "Sublimation"], 1, "That is the Class 10 definition of oxidation."),
    mcq("u5", "types", "Na2SO4 + BaCl2 → BaSO4 + 2NaCl is:", ["Combination", "Decomposition", "Displacement", "Double displacement"], 3, "The ions exchange partners, and BaSO4 is a precipitate."),
    mcq("u6", "protect", "Food packets flushed with nitrogen stay fresh because nitrogen:", ["Is a strong oxidant", "Does not support oxidation of fats", "Adds oxygen", "Dissolves the oil"], 1, "Rancidity needs oxygen. Nitrogen keeps oxygen away."),
    mcq("u7", "balance", "In 3Fe + 4H2O → Fe3O4 + 4H2, the number of hydrogen atoms on each side is:", ["2", "4", "8", "3"], 2, "4H2O and 4H2 each contain 8 hydrogen atoms."),
    mcq("u8", "types", "Respiration is:", ["Endothermic", "Exothermic", "A photochemical decomposition", "A precipitation reaction"], 1, "Respiration releases energy, so it is exothermic."),
    short("u9", "balance", "Balance: H2 + Cl2 → HCl. Write the balanced equation.", ["h2 + cl2 → 2hcl", "h2+cl2→2hcl", "h2 + cl2 = 2hcl"], "One H2 and one Cl2 give two HCl molecules, so hydrogen and chlorine both match.", "Count H and Cl. Each side needs 2 of each, so the product is 2HCl."),
    short("u10", "redox", "In CuO + H2 → Cu + H2O, which substance is oxidised?", ["hydrogen", "h2", "h2 is oxidised"], "Hydrogen gains oxygen and becomes water, so hydrogen is oxidised."),
  ]),
});

const life: TopicPack = pack({
  id: "c10-05",
  classLevel: 10,
  subject: "Science",
  chapter: 5,
  chapterName: "Life Processes",
  topic: "Photosynthesis",
  depth: "full",
  vizKind: "photosynthesis",
  examTip: "Write the balanced photosynthesis equation and name the three events: light absorption, water splitting, and reduction of carbon dioxide.",
  beats: [
    beat(
      "Why a plant makes food",
      "overview",
      "An animal can move to food. A green plant cannot. It builds food from carbon dioxide in air, water from soil, and energy from sunlight.\n\nThe word photosynthesis tells you the idea. Photo comes from the Greek word for light. Synthesis means putting together. So photosynthesis means putting food together with the help of light.\n\nThe food made is glucose. The plant uses glucose in respiration and stores extra glucose as starch. That is why a leaf kept in the sun turns blue-black with iodine, while a leaf kept in the dark does not.",
    ),
    beat(
      "What goes in, and why each part matters",
      "inputs",
      "Sunlight: chlorophyll traps light energy. Light is the energy source. It does not become part of glucose.\n\nCarbon dioxide: it enters through stomata, tiny pores on the leaf. Carbon atoms from CO2 become the carbon atoms in glucose.\n\nWater: roots absorb it, and xylem carries it to the leaf. Water supplies hydrogen for glucose. It is also the source of the oxygen that leaves the leaf.",
    ),
    beat(
      "Where it happens, and the three events",
      "chloroplast",
      "Photosynthesis happens in chloroplasts because chlorophyll is there.\n\nNCERT names three events, in order:\n1. Chlorophyll absorbs light energy.\n2. Light energy becomes chemical energy, and water splits into hydrogen and oxygen.\n3. Carbon dioxide is reduced to carbohydrate.\n\nThe order is the reason chain. Light is caught first. Water is split next. Only then is carbon dioxide turned into sugar.",
    ),
    beat(
      "Why oxygen is released",
      "water-split",
      "The oxygen released does not come from carbon dioxide. Light energy splits water. Hydrogen is kept for glucose. Oxygen is leftover and leaves through stomata.\n\nThat is why a hydrilla plant in sunlight gives bubbles of oxygen, and why the bubbles stop in the dark.",
    ),
    beat(
      "The equation, with a reason",
      "equation",
      "Class 10 writes:\n6CO2 + 12H2O → C6H12O6 + 6O2 + 6H2O\nin the presence of sunlight and chlorophyll.\n\nWhy these numbers? Glucose is C6H12O6, so it needs 6 carbon atoms from 6 CO2. Hydrogen comes from water. NCERT writes 12 H2O on the left and 6 H2O on the right, so the water actually used is 6 H2O. Six O2 leave, from split water.\n\nSunlight and chlorophyll are conditions. They make the change possible.",
    ),
    beat(
      "Respiration is the other half",
      "glucose",
      "Photosynthesis stores energy in glucose and releases oxygen. Respiration breaks glucose and uses oxygen to release that energy. Photosynthesis happens in chloroplasts, mainly in light. Respiration happens in mitochondria, day and night.\n\nDesert plants keep stomata closed by day to save water. They take in carbon dioxide at night and use it later, when light is available.",
    ),
  ],
  mcqs: [
    mcq("p1", "site", "Photosynthesis mainly takes place in:", ["Mitochondria", "Chloroplasts", "Nucleus", "Vacuole"], 1, "Chlorophyll sits in chloroplasts and traps light. Mitochondria release energy from food."),
    mcq("p2", "products", "The gas released during photosynthesis is:", ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], 2, "The plant takes in carbon dioxide and releases oxygen."),
    mcq("p3", "water-split", "The oxygen released comes mainly from:", ["Carbon dioxide", "Glucose", "Water", "Chlorophyll"], 2, "Water splits into hydrogen and oxygen. The oxygen leaves the leaf."),
    mcq("p4", "stomata", "Stomata help photosynthesis by:", ["Absorbing soil water", "Letting carbon dioxide enter and oxygen leave", "Making chlorophyll", "Storing starch"], 1, "Stomata are the gas pores. Water comes from the roots."),
    mcq("p5", "equation", "The carbohydrate named in the equation is:", ["Protein", "Glucose", "Urea", "Fat only"], 1, "The first carbohydrate is glucose. Extra glucose is stored as starch."),
  ],
  repairs: [
    repair("site", "Where photosynthesis happens", "chloroplast", "Chloroplasts, not mitochondria, make food.", "Photosynthesis happens in chloroplasts because chlorophyll is there. Mitochondria are for respiration.", mcq("pc1", "site", "Chlorophyll is found in:", ["Mitochondria", "Chloroplasts", "Ribosomes", "Vacuoles"], 1, "Chloroplasts contain chlorophyll.")),
    repair("products", "Gases of photosynthesis", "inputs", "Carbon dioxide enters; oxygen leaves.", "Carbon dioxide is a raw material. Oxygen is released because water is split.", mcq("pc2", "products", "A plant takes in which gas for photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2, "Carbon dioxide supplies the carbon in glucose.")),
    repair("water-split", "Why oxygen is released", "water-split", "Oxygen comes from water, not from carbon dioxide.", "Oxygen released in photosynthesis comes from water, not from carbon dioxide. Water splits in light. Hydrogen is used to make glucose; oxygen leaves the leaf.", mcq("pc3", "water-split", "Splitting of water releases:", ["Carbon dioxide", "Oxygen", "Starch", "Chlorophyll"], 1, "Water splits into hydrogen and oxygen.")),
    repair("stomata", "How carbon dioxide enters", "stomata", "Stomata handle gases; roots bring water.", "Carbon dioxide diffuses through stomata. If stomata close, carbon dioxide entry falls and photosynthesis slows.", mcq("pc4", "stomata", "Water reaches the leaf mainly through:", ["Stomata", "Xylem", "Chlorophyll", "Phloem only"], 1, "Xylem carries water from roots to the leaf.")),
    repair("equation", "The photosynthesis equation", "equation", "Six carbon dioxide molecules supply the six carbons in glucose.", "6CO2 + 12H2O → C6H12O6 + 6O2 + 6H2O. The carbohydrate named is glucose.", mcq("pc5", "equation", "How many CO2 molecules are written in the Class 10 equation?", ["1", "3", "6", "12"], 2, "Glucose has 6 carbon atoms, so 6 CO2 are needed.")),
  ],
  followUps: [
    follow(["oxygen", "bubble", "split"], "water-split", "Oxygen released in photosynthesis comes from water, not from carbon dioxide. Water splits in light. Hydrogen is used to make glucose; oxygen leaves the leaf."),
    follow(["respir"], "glucose", "Photosynthesis stores energy and releases oxygen. Respiration releases energy from glucose and uses oxygen. Both happen in a plant, but not in the same organelle."),
    follow(["desert", "night", "cactus"], "stomata", "Desert plants open stomata at night, store carbon dioxide, and use it by day. Opening stomata in hot dry air would lose too much water."),
    follow(["equation", "12", "glucose"], "equation", "Six CO2 supply six carbon atoms for C6H12O6. The 12 water molecules and 6 water molecules on the right mean 6 water molecules are used overall."),
    follow(["stomata", "pore"], "stomata", "Stomata are pores that let carbon dioxide in and oxygen out. Guard cells open and close them."),
  ],
  unitTest: asUnit([
    mcq("lp1", "site", "The green pigment that traps light is:", ["Haemoglobin", "Chlorophyll", "Melanin", "Bile"], 1, "Chlorophyll absorbs light energy."),
    mcq("lp2", "water-split", "The raw material that splits to release oxygen is:", ["CO2", "Glucose", "Water", "Starch"], 2, "Water is split during photosynthesis."),
    mcq("lp3", "stomata", "Gases enter and leave a leaf through:", ["Xylem", "Stomata", "Phloem", "Cuticle only"], 1, "Stomata are the openings for gas exchange."),
    mcq("lp4", "products", "The first food made in photosynthesis is:", ["Starch", "Glucose", "Protein", "Fat"], 1, "Glucose is formed first. Starch is the stored form."),
    mcq("lp5", "equation", "Photosynthesis is:", ["Exothermic", "Endothermic", "A displacement reaction", "Anaerobic respiration"], 1, "It absorbs light energy, so it is endothermic."),
    mcq("lp6", "site", "Respiration in a cell mainly occurs in:", ["Chloroplast", "Mitochondria", "Vacuole", "Cell wall"], 1, "Mitochondria release energy from food."),
    mcq("lp7", "products", "Iodine turns a starch-containing leaf:", ["Red", "Blue-black", "Colourless", "Yellow only"], 1, "Starch gives a blue-black colour with iodine."),
    mcq("lp8", "stomata", "Desert plants take in carbon dioxide mainly:", ["At noon", "At night", "Only in rain", "Through roots"], 1, "Stomata open at night to save water."),
    short("lp9", "equation", "Write the number of CO2 molecules in the Class 10 photosynthesis equation.", ["6", "six"], "Glucose has six carbon atoms, so six CO2 molecules are needed."),
    short("lp10", "water-split", "Name the gas released when water splits in photosynthesis.", ["oxygen", "o2", "oxygen gas"], "Water splits into hydrogen and oxygen. Oxygen leaves the leaf."),
  ]),
});

export const CLASS_10_FULL: TopicPack[] = [reactions, life];
