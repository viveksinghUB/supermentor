import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

export const CELL: TopicPack = pack({
  id: "c9-02",
  classLevel: 9,
  subject: "Science",
  chapter: 2,
  chapterName: "Cell: The Building Block of Life",
  topic: "Plant cell, animal cell, and chloroplast",
  depth: "full",
  vizKind: "cell",
  examTip: "Draw a labelled plant cell and an animal cell. Name the cell wall, chloroplast, and large vacuole only on the plant cell.",
  beats: [
    beat(
      "Why we call it a cell",
      "overview",
      "Robert Hooke looked at cork and saw small boxes. He called them cells, from the Latin cella, a small room. The name stuck, even though a living cell is full of working parts, not an empty room.\n\nWhy is the cell the building block? Every living activity — taking in food, releasing energy, making new cells — happens inside cells. A tissue is a group of similar cells doing one job.",
    ),
    beat(
      "Plant cell and animal cell",
      "compare",
      "Both have a plasma membrane, cytoplasm, nucleus, and mitochondria.\n\nA plant cell also has a cell wall, chloroplasts, and usually one large vacuole. Why a cell wall? The plant cannot move away, so the wall gives a fixed shape and protection. Why chloroplasts? The plant makes its own food. Why a large vacuole? It stores sap and helps keep the cell firm.\n\nAn animal cell has no cell wall and no chloroplasts. Its vacuoles, if present, are small.",
    ),
    beat(
      "What a chloroplast does",
      "chloroplast",
      "A chloroplast contains chlorophyll, the green pigment. It traps sunlight so the plant can make glucose. That process is photosynthesis.\n\nChloroplast is built from Greek chloros, green, and plast, a formed body. The name says what you see: a green body in the cell.\n\nOnly green parts of a plant have many chloroplasts. Roots usually do not, which is why a root is not green.",
    ),
    beat(
      "Other parts you must not mix up",
      "parts",
      "The nucleus holds chromosomes and controls the cell. Mitochondria release energy from food; they are not the site of photosynthesis. The plasma membrane controls what enters and leaves. Ribosomes make proteins.\n\nWhen you compare cells, start with the job of the organism, then name the part that does that job.",
    ),
  ],
  mcqs: [
    mcq("c1", "name", "Who named the small boxes seen in cork as cells?", ["Darwin", "Robert Hooke", "Mendel", "Pasteur"], 1, "Robert Hooke used the word cell for the box-like structures in cork."),
    mcq("c2", "compare", "A plant cell differs from an animal cell because it has:", ["A nucleus", "A cell wall and chloroplasts", "Cytoplasm", "A plasma membrane"], 1, "Cell wall and chloroplasts are typical of plant cells."),
    mcq("c3", "chloroplast", "Chloroplasts are the site of:", ["Respiration", "Photosynthesis", "Protein storage only", "Waste removal only"], 1, "Chlorophyll in the chloroplast traps light for photosynthesis."),
    mcq("c4", "parts", "The energy currency of the cell is released mainly in:", ["Vacuole", "Mitochondria", "Cell wall", "Nucleolus only"], 1, "Mitochondria release energy from food."),
    mcq("c5", "compare", "A large central vacuole is typical of:", ["Animal cells", "Plant cells", "Red blood cells", "Nerve cells"], 1, "Plant cells usually have one large vacuole."),
  ],
  repairs: [
    repair("compare", "Plant cell and animal cell", "compare", "Cell wall and chloroplasts belong to the plant cell.", "Both cells have a membrane, cytoplasm, and nucleus. Only the plant cell has a cell wall, chloroplasts, and a large vacuole.", mcq("cc1", "compare", "Which part is absent in an animal cell?", ["Nucleus", "Cell wall", "Cytoplasm", "Membrane"], 1, "Animal cells do not have a cell wall.")),
    repair("chloroplast", "Chloroplast", "chloroplast", "Chloroplast makes food; mitochondrion releases energy.", "Chloroplast contains chlorophyll and carries out photosynthesis. Do not place photosynthesis in the mitochondrion.", mcq("cc2", "chloroplast", "Chlorophyll is present in:", ["Mitochondria", "Chloroplasts", "Ribosomes", "Vacuoles"], 1, "Chloroplasts contain chlorophyll.")),
    repair("parts", "Cell organelles", "parts", "Match the part to its job.", "Nucleus controls. Mitochondria release energy. Membrane controls entry and exit. Ribosomes make proteins.", mcq("cc3", "parts", "The control centre of the cell is the:", ["Vacuole", "Nucleus", "Cell wall", "Chloroplast"], 1, "The nucleus controls cell activities.")),
    repair("name", "Why the cell is the basic unit", "overview", "A cell is the smallest unit that can carry out life processes.", "Tissues and organs are built from cells. Hooke’s word cell came from the small rooms he saw in cork.", mcq("cc4", "name", "The basic structural unit of life is the:", ["Tissue", "Organ", "Cell", "Organism"], 2, "Cells are the building blocks of living things.")),
  ],
  followUps: [
    follow(["wall", "plant", "animal", "vacuole"], "compare", "Plant cells have a cell wall, chloroplasts, and a large vacuole. Animal cells do not have a cell wall or chloroplasts."),
    follow(["chloro", "green", "photo"], "chloroplast", "Chloroplast means a green formed body. It contains chlorophyll and is the site of photosynthesis."),
    follow(["mito", "nucleus", "ribosome"], "parts", "Mitochondria release energy. The nucleus controls the cell. Ribosomes make proteins."),
  ],
  unitTest: asUnit([
    mcq("ct1", "name", "The word cell was given by:", ["Hooke", "Brown", "Virchow", "Schleiden"], 0, "Robert Hooke named cells."),
    mcq("ct2", "compare", "The cell wall is made mainly of:", ["Chitin in all plants", "Cellulose in plants", "Protein only", "Fat"], 1, "Plant cell walls are mainly cellulose."),
    mcq("ct3", "parts", "The plasma membrane is:", ["Fully impermeable", "Selectively permeable", "Made of cellulose", "Found only in plants"], 1, "It allows some substances to pass and stops others."),
    mcq("ct4", "chloroplast", "A root cell usually lacks:", ["Nucleus", "Chloroplasts", "Cytoplasm", "Membrane"], 1, "Roots are not green and usually lack chloroplasts."),
    mcq("ct5", "parts", "Proteins are synthesised in:", ["Ribosomes", "Vacuoles", "Cell wall", "Lysosome only in plants"], 0, "Ribosomes make proteins."),
    mcq("ct6", "compare", "Animal cells usually have:", ["A large central vacuole", "Small vacuoles or none", "Chloroplasts", "A cellulose wall"], 1, "Animal cells lack the large central vacuole of plants."),
    mcq("ct7", "parts", "Chromosomes are found in the:", ["Nucleus", "Cell wall", "Vacuole", "Middle lamella"], 0, "The nucleus contains chromosomes."),
    mcq("ct8", "chloroplast", "Photosynthesis needs:", ["Chlorophyll", "Haemoglobin", "Keratin", "Melanin"], 0, "Chlorophyll traps light."),
    short("ct9", "compare", "Name one part present in a plant cell and absent in an animal cell.", ["cell wall", "chloroplast", "chloroplasts", "large vacuole"], "Plant cells have a cell wall, chloroplasts, and usually a large vacuole."),
    short("ct10", "chloroplast", "Name the pigment in a chloroplast.", ["chlorophyll"], "Chlorophyll is the green pigment that traps light."),
  ]),
});

export const MOTION: TopicPack = pack({
  id: "c9-04",
  classLevel: 9,
  subject: "Science",
  chapter: 4,
  chapterName: "Describing Motion Around Us",
  topic: "Distance, displacement, and velocity",
  depth: "full",
  vizKind: "motion",
  examTip: "Write the formula, put values with units, and state the direction when the quantity is a vector.",
  beats: [
    beat(
      "Why distance and displacement are not the same",
      "overview",
      "Distance is the length of the path covered. Displacement is the shortest straight line from start to finish, with direction.\n\nWhy both? A student can walk 400 m around a track and return to the start. Distance is 400 m. Displacement is zero, because the finish is the start.\n\nDistance is a scalar: only size. Displacement is a vector: size and direction.",
    ),
    beat(
      "Speed and velocity",
      "speed",
      "Speed is distance divided by time. Velocity is displacement divided by time.\n\nAverage speed = total distance / total time.\nAverage velocity = displacement / time.\n\nWhy velocity can be zero when speed is not: if you return to the start, displacement is zero, so average velocity is zero, but you still covered distance.\n\nSI unit of both is metre per second.",
    ),
    beat(
      "Uniform and non-uniform motion",
      "graph",
      "Uniform motion: equal distances in equal intervals of time. The distance–time graph is a straight line.\n\nNon-uniform motion: the speed changes. The graph is not a straight line.\n\nThe slope of a distance–time graph is speed. Why? Slope is rise over run, which is distance over time.",
    ),
    beat(
      "Acceleration",
      "accel",
      "Acceleration is the rate of change of velocity: a = (v − u) / t.\n\nWhy subtract? We need the change in velocity, not the final velocity alone. A bus that goes from 0 to 10 m/s in 5 s has acceleration 2 m/s².\n\nIf velocity decreases, acceleration is negative. That is retardation.",
    ),
  ],
  mcqs: [
    mcq("m1", "distance", "Displacement can be zero when distance is:", ["Always zero", "Not zero", "Negative only", "Equal to speed"], 1, "A round trip has distance but zero displacement."),
    mcq("m2", "speed", "Velocity is:", ["Distance per time", "Displacement per time", "Speed without direction", "Acceleration times mass"], 1, "Velocity is displacement divided by time."),
    mcq("m3", "graph", "The slope of a distance–time graph gives:", ["Acceleration", "Speed", "Force", "Mass"], 1, "Slope is distance over time, which is speed."),
    mcq("m4", "accel", "The SI unit of acceleration is:", ["m/s", "m/s²", "km/h", "N"], 1, "Acceleration is change of velocity per second."),
    mcq("m5", "distance", "Distance is a:", ["Vector", "Scalar", "Force", "Acceleration"], 1, "Distance has magnitude only."),
  ],
  repairs: [
    repair("distance", "Distance and displacement", "overview", "Distance is path length; displacement is start to finish.", "Distance cannot be less than the magnitude of displacement. Displacement can be zero after a journey.", mcq("mc1", "distance", "On a circular track, after one full lap, displacement is:", ["Equal to the circumference", "Zero", "Half the circumference", "Infinite"], 1, "Start and finish are the same point.")),
    repair("speed", "Speed and velocity", "speed", "Velocity needs direction.", "Average speed uses distance. Average velocity uses displacement.", mcq("mc2", "speed", "Average velocity is zero when:", ["Speed is zero", "Displacement is zero", "Time is zero", "Distance is maximum"], 1, "Velocity uses displacement.")),
    repair("graph", "Motion graphs", "graph", "Slope of distance–time graph is speed.", "A steeper straight line means greater speed. A horizontal line means the object is at rest.", mcq("mc3", "graph", "A horizontal distance–time line means:", ["Constant speed", "The object is at rest", "Increasing speed", "Negative acceleration only"], 1, "Distance is not changing.")),
    repair("accel", "Acceleration", "accel", "Acceleration is change of velocity divided by time.", "a = (v − u)/t. If speed falls, acceleration is negative.", mcq("mc4", "accel", "A car slows down. Its acceleration is:", ["Positive", "Negative", "Always zero", "Equal to speed"], 1, "Decreasing velocity means negative acceleration.")),
  ],
  followUps: [
    follow(["distance", "displacement", "scalar", "vector"], "overview", "Distance is the path length. Displacement is the straight change from start to finish, with direction. Displacement can be zero even when distance is not."),
    follow(["speed", "velocity"], "speed", "Speed uses distance. Velocity uses displacement and has direction. SI unit of both is m/s."),
    follow(["graph", "slope"], "graph", "On a distance–time graph, slope is speed. On a velocity–time graph, slope is acceleration."),
    follow(["accelerat", "retard"], "accel", "a = (v − u)/t. Negative acceleration means the velocity is decreasing."),
  ],
  unitTest: asUnit([
    mcq("mt1", "distance", "The SI unit of displacement is:", ["Second", "Metre", "Metre per second", "Newton"], 1, "Displacement is a length."),
    mcq("mt2", "speed", "A body returns to its starting point. Its average velocity is:", ["Maximum", "Zero", "Equal to speed", "Infinite"], 1, "Displacement is zero."),
    mcq("mt3", "graph", "A distance–time graph parallel to the time axis shows:", ["Uniform speed", "Rest", "Uniform acceleration", "Increasing distance"], 1, "Distance stays constant."),
    mcq("mt4", "accel", "Change in velocity per unit time is:", ["Speed", "Acceleration", "Distance", "Momentum"], 1, "That is the definition of acceleration."),
    mcq("mt5", "speed", "20 m/s is equal to:", ["20 km/h", "72 km/h", "36 km/h", "5 km/h"], 1, "Multiply by 18/5: 20 × 18/5 = 72 km/h."),
    mcq("mt6", "distance", "Displacement is a:", ["Scalar", "Vector", "Unit", "Graph"], 1, "It has direction."),
    mcq("mt7", "accel", "If u = 0, v = 20 m/s, t = 4 s, acceleration is:", ["5 m/s²", "80 m/s²", "16 m/s²", "4 m/s²"], 0, "a = (20 − 0)/4 = 5 m/s²."),
    mcq("mt8", "graph", "The area under a velocity–time graph gives:", ["Acceleration", "Displacement", "Force", "Mass"], 1, "Area is velocity times time, which is displacement."),
    short("mt9", "accel", "Write the formula for acceleration.", ["a = (v-u)/t", "a=(v-u)/t", "a = (v − u)/t"], "Acceleration is change in velocity divided by time."),
    short("mt10", "speed", "Write the SI unit of velocity.", ["m/s", "metre per second", "ms-1", "m s-1"], "Velocity is measured in metre per second."),
  ]),
});

export const ATOM: TopicPack = pack({
  id: "c9-08",
  classLevel: 9,
  subject: "Science",
  chapter: 8,
  chapterName: "Journey Inside the Atom",
  topic: "Thomson, Rutherford, and Bohr",
  depth: "full",
  vizKind: "atom",
  examTip: "Name the model, the observation that forced the change, and one limitation. Label proton, neutron, and electron.",
  beats: [
    beat(
      "Why the atom needed a model",
      "overview",
      "Dalton said atoms are indivisible. Later experiments showed atoms have smaller parts. A model is a picture that explains those observations.\n\nThe word atom comes from Greek atomos, uncut. The name stayed even after we found the atom can be divided into electrons, protons, and neutrons.",
    ),
    beat(
      "Thomson: the electron",
      "thomson",
      "J. J. Thomson found the electron, a negatively charged particle much lighter than the atom.\n\nHis model: a positive sphere with electrons embedded in it, like seeds in a watermelon, or like a pudding with plums.\n\nWhy this picture? The atom as a whole is neutral, so the positive charge must balance the electrons. The model failed later because it could not explain Rutherford’s scattering result.",
    ),
    beat(
      "Rutherford: the nucleus",
      "rutherford",
      "Rutherford fired alpha particles at a thin gold foil. Most passed straight through. A few bounced back.\n\nWhy does that matter? Most of the atom is empty space. The positive charge and most of the mass sit in a tiny nucleus. Electrons move around it.\n\nLimitation: a moving electron should lose energy and spiral into the nucleus. The atom would not be stable. Rutherford’s model did not explain that.",
    ),
    beat(
      "Bohr: fixed orbits",
      "bohr",
      "Bohr said electrons revolve in fixed orbits, or shells, without losing energy. Each shell has a fixed energy.\n\nWhy fixed orbits? They explain why the atom is stable and why atoms give line spectra: an electron jumps between shells and absorbs or emits a definite amount of energy.\n\nNeutrons were discovered later by Chadwick. They sit in the nucleus with protons and add mass without adding charge.",
    ),
  ],
  mcqs: [
    mcq("a1", "thomson", "The electron was discovered by:", ["Rutherford", "Thomson", "Bohr", "Chadwick"], 1, "J. J. Thomson discovered the electron."),
    mcq("a2", "rutherford", "Rutherford’s gold foil experiment showed that:", ["Atoms are solid spheres", "Most of the atom is empty space", "Electrons are in the nucleus", "Neutrons have charge"], 1, "Most alpha particles passed through, so most of the atom is empty."),
    mcq("a3", "rutherford", "The nucleus contains:", ["Electrons only", "Protons and neutrons", "Only neutrons", "Only electrons and protons"], 1, "The nucleus holds protons and neutrons."),
    mcq("a4", "bohr", "Bohr said electrons revolve in:", ["Random paths", "Fixed orbits", "The nucleus", "Straight lines only"], 1, "Bohr’s shells are fixed energy orbits."),
    mcq("a5", "bohr", "The neutron was discovered by:", ["Bohr", "Thomson", "Chadwick", "Dalton"], 2, "James Chadwick discovered the neutron."),
  ],
  repairs: [
    repair("thomson", "Thomson’s model", "thomson", "Electrons sit in a positive sphere in Thomson’s picture.", "Thomson discovered the electron and proposed a positive sphere with embedded electrons. The atom stays neutral.", mcq("ac1", "thomson", "Thomson’s model is often compared with:", ["A solar system", "A plum pudding", "A gold foil", "A line spectrum"], 1, "Electrons are spread in a positive mass like plums in a pudding.")),
    repair("rutherford", "Rutherford’s model", "rutherford", "The nucleus is tiny; most of the atom is empty.", "Most alpha particles passed through gold foil. A few bounced back, so positive charge is concentrated in a small nucleus.", mcq("ac2", "rutherford", "Alpha particles that bounced back showed that the nucleus is:", ["Negatively charged", "Positively charged and dense", "Empty", "Made of electrons"], 1, "Like charges repel, and only a dense positive centre could reverse an alpha particle.")),
    repair("bohr", "Bohr’s model", "bohr", "Electrons stay in fixed shells.", "Bohr’s fixed orbits explain stability. An electron does not radiate energy while it stays in one shell.", mcq("ac3", "bohr", "In Bohr’s model, energy is radiated when an electron:", ["Stays in one orbit", "Jumps to a lower orbit", "Enters the nucleus at rest", "Becomes a neutron"], 1, "A jump to a lower orbit emits energy.")),
  ],
  followUps: [
    follow(["thomson", "electron", "pudding"], "thomson", "Thomson discovered the electron. His model puts electrons in a positive sphere so the atom is neutral."),
    follow(["rutherford", "gold", "nucleus", "alpha"], "rutherford", "Gold foil scattering showed a tiny dense nucleus and mostly empty space. The model could not explain why electrons do not spiral inward."),
    follow(["bohr", "orbit", "shell", "neutron", "chadwick"], "bohr", "Bohr placed electrons in fixed shells. Chadwick later found the neutron in the nucleus."),
  ],
  unitTest: asUnit([
    mcq("at1", "thomson", "Cathode rays are made of:", ["Protons", "Electrons", "Neutrons", "Alpha particles"], 1, "Cathode rays are streams of electrons."),
    mcq("at2", "rutherford", "The particle used in the gold foil experiment was the:", ["Electron", "Proton", "Alpha particle", "Neutron"], 2, "Rutherford used alpha particles."),
    mcq("at3", "rutherford", "Most of the mass of an atom is in the:", ["Electron cloud", "Nucleus", "Empty space", "Orbit only"], 1, "Protons and neutrons carry most of the mass."),
    mcq("at4", "bohr", "The maximum electrons in the K shell are:", ["2", "8", "18", "1"], 0, "The first shell holds 2 electrons."),
    mcq("at5", "bohr", "Isotopes have the same number of:", ["Neutrons", "Protons", "Nucleons", "Mass number"], 1, "Isotopes are atoms of the same element, so proton number is the same."),
    mcq("at6", "rutherford", "An atom is electrically:", ["Positive", "Negative", "Neutral", "Sometimes charged only"], 2, "Protons and electrons are equal in a neutral atom."),
    mcq("at7", "thomson", "Canal rays led to the discovery of:", ["Electrons", "Protons", "Neutrons", "Photons"], 1, "Canal rays are positive ions and led to the proton."),
    mcq("at8", "bohr", "Valence electrons are in the:", ["Nucleus", "Outermost shell", "K shell only", "Neutron"], 1, "Valence electrons occupy the outermost shell."),
    short("at9", "rutherford", "Name the scientist whose model placed a nucleus at the centre of the atom.", ["rutherford", "ernest rutherford"], "Rutherford’s scattering experiment led to the nuclear model."),
    short("at10", "bohr", "Name the particle in the nucleus that has no charge.", ["neutron", "neutrons"], "Neutrons have mass but no charge."),
  ]),
});
