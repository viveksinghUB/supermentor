import type { TopicPack } from "../types";
import { asUnit, follow, mcq, pack, repair, short } from "./helpers";

function chapter(input: {
  id: string;
  chapter: number;
  chapterName: string;
  topic: string;
  vizKind: string;
  examTip: string;
  why: string;
  how: string;
  mcqs: TopicPack["mcqs"];
  repairs: TopicPack["repairs"];
  followUps: TopicPack["followUps"];
  unitTest: TopicPack["unitTest"];
}): TopicPack {
  return pack({
    ...input,
    classLevel: 10,
    subject: "Science",
    depth: "open",
    beats: [
      { title: "Why this idea matters", viz: "overview", text: input.why },
      { title: "How it works", viz: "detail", text: input.how },
    ],
  });
}

export const CLASS_10_OPEN_B: TopicPack[] = [
  chapter({
    id: "c10-08",
    chapter: 8,
    chapterName: "Heredity",
    topic: "Mendel and inheritance",
    vizKind: "cell",
    examTip: "Draw the Punnett square, write the ratio, and state the genotype and phenotype.",
    why: "Heredity is the passing of traits from parents to offspring. Variation means offspring are not identical.\n\nWhy Mendel used pea plants: the traits were clear, the plants grew quickly, and he could control pollination.",
    how: "A gene is a unit of inheritance. Dominant traits appear even if only one copy is present. Recessive traits appear only when both copies are recessive.\n\nIn a monohybrid cross Tt × Tt, the phenotype ratio is 3 : 1. In a dihybrid cross, the ratio is 9 : 3 : 3 : 1.\n\nSex in humans is decided by the sex chromosome from the father. XX is female. XY is male.",
    mcqs: [
      mcq("a8a", "gene", "A gene is:", ["A unit of inheritance", "A type of blood cell", "A bone", "A vitamin"], 0, "Genes carry inherited information."),
      mcq("a8b", "cross", "In Tt × Tt, the phenotype ratio is:", ["1 : 1", "3 : 1", "9 : 7", "2 : 1"], 1, "Three tall to one short."),
      mcq("a8c", "cross", "A recessive trait appears when:", ["One dominant allele is present", "Both alleles are recessive", "The plant is tall", "There is no gene"], 1, "Recessive traits need two recessive alleles."),
      mcq("a8d", "sex", "A human male has sex chromosomes:", ["XX", "XY", "YY", "XO only"], 1, "Males are XY."),
      mcq("a8e", "sex", "The sex of a child is decided by the chromosome from the:", ["Mother only", "Father", "Either parent equally in the same way", "Grandparent"], 1, "The father contributes X or Y."),
    ],
    repairs: [repair("cross", "Monohybrid ratio", "detail", "Tt × Tt gives 3 : 1 phenotypes.", "TT and Tt look tall. tt looks short. The genotype ratio is 1 : 2 : 1.", mcq("a8r", "cross", "The genotype ratio in Tt × Tt is:", ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], 1, "TT : Tt : tt = 1 : 2 : 1."))],
    followUps: [follow(["mendel", "dominant", "recessive", "ratio", "chromosome"], "detail", "Dominant traits mask recessive traits. A monohybrid cross gives 3 : 1. Fathers decide the sex chromosome of the child.")],
    unitTest: asUnit([
      mcq("a8u1", "gene", "Mendel worked on:", ["Pea plants", "Only fruit flies first", "Only humans", "Only bacteria"], 0, "Mendel used garden peas."),
      mcq("a8u2", "cross", "An organism with two identical alleles is:", ["Heterozygous", "Homozygous", "Only recessive", "Only hybrid always"], 1, "Homozygous means two same alleles."),
      mcq("a8u3", "cross", "Tt is:", ["Homozygous", "Heterozygous", "Only recessive", "Not a genotype"], 1, "Two different alleles make a heterozygote."),
      mcq("a8u4", "cross", "The physical appearance of a trait is the:", ["Genotype", "Phenotype", "Allele only", "Chromosome number"], 1, "Phenotype is the visible trait."),
      mcq("a8u5", "sex", "A human female has:", ["XY", "XX", "YY", "X only"], 1, "Females are XX."),
      mcq("a8u6", "cross", "Dihybrid phenotype ratio is:", ["3 : 1", "9 : 3 : 3 : 1", "1 : 1", "1 : 2 : 1"], 1, "The dihybrid ratio is 9 : 3 : 3 : 1."),
      mcq("a8u7", "gene", "Alleles are:", ["Alternative forms of a gene", "Only proteins", "Only sugars", "Only fats"], 0, "Alleles are forms of the same gene."),
      mcq("a8u8", "sex", "If the father gives an X chromosome, the child is:", ["Male", "Female", "Always XY", "Without chromosomes"], 1, "Mother gives X, father gives X, so XX."),
      short("a8u9", "cross", "Write the phenotype ratio of a monohybrid cross.", ["3:1", "3 : 1", "3 to 1"], "The monohybrid phenotype ratio is 3 : 1."),
      short("a8u10", "sex", "Write the sex chromosomes of a human male.", ["xy", "XY"], "Males have XY chromosomes."),
    ]),
  }),
  chapter({
    id: "c10-10",
    chapter: 10,
    chapterName: "The Human Eye and the Colourful World",
    topic: "Human eye and defects of vision",
    vizKind: "light",
    examTip: "Name the defect, the lens that corrects it, and draw the ray diagram with the corrected path.",
    why: "The eye forms an image on the retina. The ciliary muscles change the focal length of the lens so we can see near and far objects.\n\nWhy defects happen: the eyeball or the lens does not bring the image onto the retina.",
    how: "Myopia is short-sightedness. The far point is closer than infinity. A concave lens corrects it.\n\nHypermetropia is long-sightedness. A convex lens corrects it.\n\nPresbyopia comes with age. Bifocal lenses are often used.\n\nThe prism splits white light into colours. Scattering explains the blue sky and the red sunset.",
    mcqs: [
      mcq("a10a", "eye", "The image in the eye is formed on the:", ["Cornea", "Retina", "Iris", "Pupil"], 1, "The retina receives the image."),
      mcq("a10b", "defect", "Myopia is corrected by a:", ["Convex lens", "Concave lens", "Plane mirror", "Prism only"], 1, "A concave lens diverges the rays."),
      mcq("a10c", "defect", "Hypermetropia is corrected by a:", ["Concave lens", "Convex lens", "Cylindrical mirror only", "Glass slab"], 1, "A convex lens converges the rays."),
      mcq("a10d", "colour", "Splitting of white light by a prism is:", ["Reflection", "Dispersion", "Scattering only", "Refraction only as a name"], 1, "Dispersion separates colours."),
      mcq("a10e", "colour", "The sky looks blue because of:", ["Dispersion in a prism only", "Scattering of light", "Only reflection from the moon", "Only absorption by the eye"], 1, "Shorter wavelengths scatter more."),
    ],
    repairs: [repair("defect", "Myopia and hypermetropia", "detail", "Myopia uses a concave lens; hypermetropia uses a convex lens.", "Myopia: image forms in front of the retina. Hypermetropia: image forms behind the retina.", mcq("a10r", "defect", "A person who cannot see distant objects clearly has:", ["Hypermetropia", "Myopia", "Only cataract always", "Only colour blindness"], 1, "Myopia is short-sightedness."))],
    followUps: [follow(["myopia", "hyper", "retina", "scatter", "prism"], "detail", "Myopia is corrected by a concave lens. Hypermetropia is corrected by a convex lens. Scattering makes the sky blue.")],
    unitTest: asUnit([
      mcq("a10u1", "eye", "The coloured part of the eye is the:", ["Pupil", "Iris", "Retina", "Cornea"], 1, "The iris is the coloured diaphragm."),
      mcq("a10u2", "eye", "The pupil controls:", ["Amount of light entering", "Only hearing", "Only smell", "Blood sugar"], 0, "Pupil size changes with light."),
      mcq("a10u3", "eye", "Power of accommodation is due to the:", ["Ciliary muscles", "Only the retina", "Only the optic nerve", "Only tears"], 0, "Ciliary muscles change the lens."),
      mcq("a10u4", "defect", "The near point of a normal young eye is about:", ["25 cm", "25 m", "2.5 cm", "Infinity"], 0, "The least distance of distinct vision is 25 cm."),
      mcq("a10u5", "defect", "Presbyopia is:", ["A defect of old age", "Only a childhood infection", "Only colour blindness", "Only a mirror defect"], 0, "Accommodation weakens with age."),
      mcq("a10u6", "colour", "The colour that scatters least is:", ["Blue", "Violet", "Red", "Indigo"], 2, "Red has a longer wavelength and scatters less."),
      mcq("a10u7", "colour", "A rainbow is formed by:", ["Only reflection", "Dispersion, refraction, and internal reflection", "Only scattering", "Only the eye lens"], 1, "Water drops disperse sunlight."),
      mcq("a10u8", "eye", "The blind spot has:", ["No sensory cells", "Only rods", "Only cones", "The lens"], 0, "There are no photoreceptors at the blind spot."),
      short("a10u9", "defect", "Name the lens used to correct myopia.", ["concave", "concave lens", "diverging lens"], "Myopia is corrected by a concave lens."),
      short("a10u10", "eye", "Name the part of the eye on which the image is formed.", ["retina"], "The image is formed on the retina."),
    ]),
  }),
  chapter({
    id: "c10-12",
    chapter: 12,
    chapterName: "Magnetic Effects of Electric Current",
    topic: "Magnetic field and electromagnets",
    vizKind: "circuit",
    examTip: "Draw field lines with arrows from north to south outside the magnet. Use the right-hand thumb rule for a straight wire.",
    why: "A current-carrying wire behaves like a magnet. This link is why motors, generators, and electromagnets work.\n\nWhy field lines? They show the direction and the strength of the magnetic field.",
    how: "Magnetic field lines emerge from the north pole and enter the south pole. They never cross.\n\nRight-hand thumb rule: thumb gives current, fingers curl in the direction of the field.\n\nA solenoid behaves like a bar magnet. Soft iron inside it makes an electromagnet.\n\nFleming’s left-hand rule gives the force on a current-carrying conductor in a magnetic field. An electric motor uses this force.",
    mcqs: [
      mcq("a12a", "field", "Magnetic field lines outside a magnet go from:", ["South to north", "North to south", "East to west", "No direction"], 1, "Outside the magnet, lines run from north to south."),
      mcq("a12b", "field", "Field lines:", ["Cross each other", "Never cross", "Stop in the middle", "Are only straight"], 1, "Crossing would mean two directions at one point."),
      mcq("a12c", "current", "A current-carrying wire produces:", ["No field", "A magnetic field", "Only heat and never a field", "Only light"], 1, "Oersted showed that current produces a magnetic field."),
      mcq("a12d", "motor", "An electric motor converts:", ["Mechanical energy to electrical", "Electrical energy to mechanical", "Heat to light only", "Sound to heat"], 1, "A motor turns electrical energy into motion."),
      mcq("a12e", "current", "An electromagnet uses:", ["Only a permanent magnet", "A current-carrying coil", "Only wood", "Only glass"], 1, "Current in a coil produces the magnetic effect."),
    ],
    repairs: [repair("field", "Magnetic field lines", "overview", "Lines leave the north pole and do not cross.", "Field lines show direction. Close lines mean a stronger field.", mcq("a12r", "field", "The field is strongest where lines are:", ["Far apart", "Close together", "Absent", "Crossing"], 1, "Crowded lines mean a stronger field."))],
    followUps: [follow(["field", "solenoid", "motor", "fleming", "thumb"], "detail", "Current produces a magnetic field. A solenoid acts like a bar magnet. A motor uses the force on a current-carrying conductor.")],
    unitTest: asUnit([
      mcq("a12u1", "field", "A compass needle is a:", ["Small magnet", "Only a plastic pointer", "Resistor", "Lens"], 0, "A compass needle aligns with the field."),
      mcq("a12u2", "current", "The right-hand thumb rule is used for:", ["A straight current-carrying wire", "Only a lens", "Only a mirror", "Only a resistor colour code"], 0, "Thumb gives current direction."),
      mcq("a12u3", "current", "A solenoid is:", ["A coil of wire", "A single straight pin", "A lens", "A fuse only"], 0, "A solenoid is a long coil."),
      mcq("a12u4", "motor", "Fleming’s left-hand rule is used for:", ["Motors", "Only generators always named left", "Only lenses", "Only acids"], 0, "The left-hand rule gives force direction in a motor."),
      mcq("a12u5", "motor", "A generator converts:", ["Electrical to mechanical", "Mechanical to electrical", "Heat to sound", "Light to chemical only"], 1, "A generator produces electrical energy from motion."),
      mcq("a12u6", "field", "Inside a magnet, field lines go from:", ["North to south", "South to north", "No field", "Only outside matters"], 1, "Inside, lines run from south to north, forming closed loops."),
      mcq("a12u7", "current", "Soft iron is used in an electromagnet because it:", ["Is a permanent magnet already", "Magnetises and demagnetises easily", "Is an insulator", "Has no effect"], 1, "Soft iron is easily magnetised."),
      mcq("a12u8", "motor", "The force on a current-carrying conductor is maximum when the angle with the field is:", ["0°", "90°", "180°", "360°"], 1, "Force is maximum when current is perpendicular to the field."),
      short("a12u9", "motor", "Name the device that converts electrical energy into mechanical energy.", ["motor", "electric motor"], "An electric motor converts electrical energy to mechanical energy."),
      short("a12u10", "field", "Name the rule that gives the direction of the magnetic field around a straight wire.", ["right hand thumb rule", "right-hand thumb rule", "thumb rule"], "The right-hand thumb rule gives the field direction."),
    ]),
  }),
  chapter({
    id: "c10-13",
    chapter: 13,
    chapterName: "Our Environment",
    topic: "Ecosystems and waste",
    vizKind: "generic",
    examTip: "Draw a food chain with arrows pointing to the eater. Name trophic levels in order.",
    why: "An ecosystem includes living organisms and their physical surroundings. Energy flows in one direction. Materials cycle.\n\nWhy food chains matter: each step loses energy, so there are fewer organisms at higher levels.",
    how: "Producers make food. Consumers eat. Decomposers break down dead matter and return nutrients.\n\nA food chain is a single path. A food web is many linked chains. About 10 percent of energy passes to the next trophic level.\n\nBiodegradable waste can be broken down by microorganisms. Non-biodegradable waste, such as many plastics, persists. Ozone protects us from ultraviolet radiation.",
    mcqs: [
      mcq("a13a", "eco", "Organisms that make their own food are:", ["Consumers", "Producers", "Decomposers only", "Only carnivores"], 1, "Producers make food by photosynthesis."),
      mcq("a13b", "eco", "The arrow in a food chain shows:", ["Who is eaten", "Flow of energy to the eater", "Only water flow", "Only wind"], 1, "The arrow points to the organism that receives the energy."),
      mcq("a13c", "waste", "A biodegradable substance:", ["Cannot be broken down", "Can be broken down by microorganisms", "Is always plastic", "Is always metal"], 1, "Microbes break down biodegradable waste."),
      mcq("a13d", "ozone", "Ozone protects us from:", ["Infrared only", "Ultraviolet radiation", "Sound", "Visible light only"], 1, "Ozone absorbs UV."),
      mcq("a13e", "eco", "Decomposers include:", ["Only lions", "Bacteria and fungi", "Only green plants", "Only eagles"], 1, "Bacteria and fungi decompose dead matter."),
    ],
    repairs: [repair("eco", "Food chains and energy", "detail", "Energy flows one way and decreases at each level.", "Producers to primary consumers to secondary consumers. About 10 percent of energy is passed on.", mcq("a13r", "eco", "In a food chain, energy flow is:", ["Cyclic", "Unidirectional", "Absent", "Only backward"], 1, "Energy flows in one direction."))],
    followUps: [follow(["food", "trophic", "ozone", "biodegrad", "decompos"], "detail", "Producers start a food chain. Energy flow is one way. Ozone shields ultraviolet radiation.")],
    unitTest: asUnit([
      mcq("a13u1", "eco", "The first trophic level is:", ["Producers", "Top carnivores", "Decomposers only", "Only humans"], 0, "Producers form the first trophic level."),
      mcq("a13u2", "eco", "Herbivores are:", ["Primary consumers", "Producers", "Only decomposers", "Only top carnivores"], 0, "Herbivores eat producers."),
      mcq("a13u3", "eco", "A food web is:", ["A single chain", "Interconnected food chains", "Only a pyramid of plastic", "Only a cycle of water"], 1, "Food webs link chains."),
      mcq("a13u4", "waste", "Plastic bags are usually:", ["Biodegradable", "Non-biodegradable", "Producers", "Ozone"], 1, "Most plastics persist."),
      mcq("a13u5", "ozone", "Ozone is:", ["O2", "O3", "O", "CO2"], 1, "Ozone is O3."),
      mcq("a13u6", "eco", "The 10 percent law is about:", ["Energy transfer", "Only water", "Only oxygen percent in air", "Only salt"], 0, "About 10 percent of energy moves to the next level."),
      mcq("a13u7", "eco", "An aquarium is:", ["A natural ecosystem only", "An artificial ecosystem", "Only a food chain of lions", "Not an ecosystem"], 1, "An aquarium is made by humans."),
      mcq("a13u8", "waste", "Vegetable peels are:", ["Non-biodegradable", "Biodegradable", "Ozone", "Always plastic"], 1, "Peels can be composted."),
      short("a13u9", "ozone", "Write the formula of ozone.", ["o3", "O3"], "Ozone is O3."),
      short("a13u10", "eco", "Name the organisms that make food in an ecosystem.", ["producers", "producer", "plants"], "Producers make food."),
    ]),
  }),
];
