import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

function openPack(input: {
  id: string;
  classLevel: 9 | 10;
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
  unit: TopicPack["unitTest"];
}): TopicPack {
  return pack({
    ...input,
    subject: "Science",
    depth: "open",
    beats: [
      beat("Why this idea matters", "overview", input.why),
      beat("How it works", "detail", input.how),
    ],
    unitTest: input.unit,
  });
}

export const OPEN_PACKS: TopicPack[] = [
  openPack({
    id: "c9-01",
    classLevel: 9,
    chapter: 1,
    chapterName: "Exploration: Entering the World of Secondary Science",
    topic: "How science asks a question",
    vizKind: "generic",
    examTip: "Write the question, the observation, and the conclusion as separate lines.",
    why: "Secondary science starts with a habit: notice something, ask why, and test the idea. A guess that cannot be checked is not yet a scientific explanation.\n\nWhy observe carefully? Two students can look at the same leaf and miss the stomata if they do not ask what enters the leaf. The question decides what you measure.",
    how: "A simple investigation has a question, a change you control, a result you record, and a conclusion that stays inside the evidence.\n\nUnits and honest recording matter because another student should be able to repeat the work. If the result does not match the guess, the guess changes. That is how science moves.",
    mcqs: [
      mcq("o901a", "method", "A scientific question should be:", ["Impossible to check", "Open to observation or test", "Only a definition", "A rank of students"], 1, "Science tests ideas against observation."),
      mcq("o901b", "method", "A conclusion should:", ["Go beyond the evidence", "Stay within the evidence", "Hide the method", "Copy a classmate"], 1, "The conclusion follows from what was observed."),
      mcq("o901c", "method", "Repeating a measurement helps to:", ["Make the work longer only", "Check whether the result is reliable", "Avoid units", "Skip observation"], 1, "A repeated result is more trustworthy."),
      mcq("o901d", "method", "SI unit of length is:", ["Centimetre", "Metre", "Kilometre", "Millimetre"], 1, "The SI unit of length is the metre."),
      mcq("o901e", "method", "Science is mainly:", ["A list of facts to memorise", "A way of asking and testing questions", "Only laboratory drawing", "Only calculation"], 1, "Facts matter, but the method is asking and testing."),
    ],
    repairs: [
      repair("method", "Asking and testing", "overview", "A conclusion must follow the evidence.", "Write what you changed, what you observed, and what that observation allows you to say.", mcq("o901r", "method", "If a test does not support the guess, you should:", ["Ignore the test", "Change the guess", "Change the units only", "Stop science"], 1, "Evidence decides whether the guess stands.")),
    ],
    followUps: [follow(["unit", "metre", "observe"], "detail", "Record observations with units. The SI unit of length is the metre, of mass the kilogram, and of time the second.")],
    unit: asUnit([
      mcq("o901u1", "method", "The first step of an investigation is usually:", ["Writing the conclusion", "Asking a clear question", "Drawing a poster", "Choosing the answer"], 1, "The question comes first."),
      mcq("o901u2", "method", "A hypothesis is:", ["A proved law", "A testable guess", "A unit", "A graph only"], 1, "It must be possible to check it."),
      mcq("o901u3", "method", "SI unit of mass is:", ["Gram", "Kilogram", "Tonne", "Pound"], 1, "Mass is measured in kilograms in SI."),
      mcq("o901u4", "method", "A control in an experiment is:", ["The thing you compare against", "The final mark", "A drawing", "The classroom rank"], 0, "The control is the unchanged comparison."),
      mcq("o901u5", "method", "Data should be recorded:", ["After changing the result", "As observed", "Only if it matches the guess", "Without units"], 1, "Honest recording comes before interpretation."),
      mcq("o901u6", "method", "A graph helps to:", ["Hide readings", "Show a pattern in the readings", "Replace units", "Avoid measuring"], 1, "A graph makes the pattern visible."),
      mcq("o901u7", "method", "Which is an observation?", ["The leaf is green", "The leaf is lazy", "Plants dislike exams", "Leaves prefer mornings"], 0, "An observation can be checked by looking or measuring."),
      mcq("o901u8", "method", "Science explanations should be:", ["Based on evidence", "Based on rumour", "Unchangeable forever", "Secret"], 0, "Evidence is the test."),
      short("o901u9", "method", "Name the SI unit of time.", ["second", "seconds", "s"], "Time is measured in seconds."),
      short("o901u10", "method", "Name one thing a conclusion must stay inside.", ["evidence", "the evidence", "observation", "data"], "A conclusion should not go beyond the evidence."),
    ]),
  }),
  openPack({
    id: "c9-03",
    classLevel: 9,
    chapter: 3,
    chapterName: "Tissues in Action",
    topic: "Plant and animal tissues",
    vizKind: "cell",
    examTip: "Name the tissue, its location, and its function. Draw and label if the question asks for a figure.",
    why: "A single cell cannot do every job in a large organism. Similar cells group into tissues, and tissues form organs.\n\nWhy divide labour? Xylem carries water, phloem carries food, and muscle contracts. Each tissue is shaped for its job.",
    how: "Plant tissues include meristem, which divides, and permanent tissues such as parenchyma, collenchyma, sclerenchyma, xylem, and phloem.\n\nAnimal tissues are epithelial, connective, muscular, and nervous. Blood is a connective tissue because it connects parts of the body by transport.",
    mcqs: [
      mcq("o903a", "tissue", "A tissue is:", ["A single cell", "A group of similar cells with a common function", "An organ system", "A mineral"], 1, "Tissues are groups of similar cells."),
      mcq("o903b", "plant", "Xylem transports:", ["Food", "Water and minerals", "Hormones only", "Oxygen only"], 1, "Xylem carries water and minerals."),
      mcq("o903c", "plant", "Phloem transports:", ["Water only", "Food", "Soil", "Air"], 1, "Phloem carries food from leaves."),
      mcq("o903d", "animal", "Blood is a:", ["Epithelial tissue", "Connective tissue", "Muscular tissue", "Meristem"], 1, "Blood is a fluid connective tissue."),
      mcq("o903e", "plant", "Meristem tissue helps the plant to:", ["Only store food", "Grow by cell division", "Pump blood", "Make nerves"], 1, "Meristem cells divide."),
    ],
    repairs: [
      repair("plant", "Xylem and phloem", "detail", "Xylem carries water; phloem carries food.", "Xylem moves water and minerals upward. Phloem moves food to growing and storage parts.", mcq("o903r", "plant", "Food made in leaves is carried by:", ["Xylem", "Phloem", "Stomata", "Cuticle"], 1, "Phloem transports food.")),
    ],
    followUps: [follow(["xylem", "phloem", "blood", "meristem"], "detail", "Xylem carries water. Phloem carries food. Meristem divides. Blood is a connective tissue.")],
    unit: asUnit([
      mcq("o903u1", "tissue", "Study of tissues is:", ["Ecology", "Histology", "Taxonomy", "Genetics"], 1, "Histology is the study of tissues."),
      mcq("o903u2", "plant", "Dead supportive tissue in plants is:", ["Parenchyma", "Sclerenchyma", "Phloem", "Meristem"], 1, "Sclerenchyma cells are dead and thick-walled."),
      mcq("o903u3", "animal", "The tissue that covers the body is:", ["Muscular", "Epithelial", "Nervous", "Bone only"], 1, "Epithelium covers and lines."),
      mcq("o903u4", "animal", "The tissue that carries messages is:", ["Nervous", "Adipose", "Cartilage", "Epidermis only"], 0, "Nervous tissue carries impulses."),
      mcq("o903u5", "plant", "Collenchyma mainly:", ["Transports water", "Gives flexibility", "Makes food", "Pumps blood"], 1, "Collenchyma supports and allows bending."),
      mcq("o903u6", "animal", "Tendon joins:", ["Bone to bone", "Muscle to bone", "Muscle to muscle", "Skin to bone"], 1, "A tendon joins muscle to bone."),
      mcq("o903u7", "animal", "Ligament joins:", ["Bone to bone", "Muscle to bone", "Nerve to muscle", "Skin to muscle"], 0, "A ligament joins bone to bone."),
      mcq("o903u8", "plant", "Parenchyma often:", ["Stores food", "Pumps blood", "Carries nerve impulses", "Forms bone"], 0, "Parenchyma stores food and fills space."),
      short("o903u9", "plant", "Name the tissue that transports water in plants.", ["xylem"], "Xylem transports water and minerals."),
      short("o903u10", "animal", "Name the tissue that contracts to cause movement.", ["muscular", "muscle", "muscular tissue"], "Muscular tissue contracts."),
    ]),
  }),
  openPack({
    id: "c9-05",
    classLevel: 9,
    chapter: 5,
    chapterName: "Exploring Mixtures and their Separation",
    topic: "Mixtures and separation",
    vizKind: "generic",
    examTip: "Name the method and the property that makes the separation possible, such as boiling point or particle size.",
    why: "Most materials around us are mixtures, not pure substances. Air, milk, and soil contain more than one substance.\n\nWhy separate them? We may need one component, such as salt from seawater or cream from milk. The method depends on the difference between the components.",
    how: "Filtration separates an insoluble solid from a liquid. Evaporation recovers a dissolved solid. Distillation separates liquids with different boiling points, or a liquid from a dissolved solid.\n\nA solution is uniform. A suspension is not, and its particles can settle. A colloid, such as milk, scatters light.",
    mcqs: [
      mcq("o905a", "mix", "A mixture:", ["Has a fixed composition", "Can have a variable composition", "Is always a compound", "Contains only one substance"], 1, "Components of a mixture can be present in different amounts."),
      mcq("o905b", "sep", "Sand and water are separated by:", ["Distillation only", "Filtration", "Sublimation", "Chromatography only"], 1, "Sand is insoluble, so filtration works."),
      mcq("o905c", "sep", "Salt is recovered from salt solution by:", ["Filtration", "Evaporation", "Using a magnet", "Sieving"], 1, "Water evaporates and salt remains."),
      mcq("o905d", "mix", "A solution is:", ["Heterogeneous", "Homogeneous", "Always solid", "Always a suspension"], 1, "A true solution has uniform composition."),
      mcq("o905e", "mix", "The scattering of light by a colloid is the:", ["Tyndall effect", "Ohm’s law", "Reflection law", "Bohr orbit"], 0, "Colloids show the Tyndall effect."),
    ],
    repairs: [
      repair("sep", "Choosing a separation method", "detail", "Match the method to the difference between components.", "Use filtration for an insoluble solid, evaporation for a dissolved solid, and distillation when boiling points differ.", mcq("o905r", "sep", "Two miscible liquids with different boiling points are separated by:", ["Filtration", "Distillation", "Hand picking", "A magnet"], 1, "Distillation uses the difference in boiling points.")),
    ],
    followUps: [follow(["filter", "distill", "colloid", "solution", "tyndall"], "detail", "Filtration, evaporation, and distillation each use a different physical difference. Colloids scatter light.")],
    unit: asUnit([
      mcq("o905u1", "mix", "Air is a:", ["Compound", "Mixture", "Element", "Metal"], 1, "Air is a mixture of gases."),
      mcq("o905u2", "mix", "A compound differs from a mixture because a compound:", ["Can be separated by filtration", "Has a fixed composition", "Is always liquid", "Shows the Tyndall effect"], 1, "Compounds have fixed composition."),
      mcq("o905u3", "sep", "Butter from curd is separated by:", ["Centrifugation", "Sublimation", "Magnet", "Sieving"], 0, "Churning and centrifugation separate butter."),
      mcq("o905u4", "mix", "Brass is a:", ["Compound", "Mixture called an alloy", "Element", "Colloid"], 1, "Alloys are mixtures of metals."),
      mcq("o905u5", "sep", "Camphor can be separated from salt by:", ["Sublimation", "Filtration of a solution", "Distillation of water only", "A magnet"], 0, "Camphor sublimes."),
      mcq("o905u6", "mix", "Milk is a:", ["True solution", "Colloid", "Pure compound", "Element"], 1, "Milk is a colloid."),
      mcq("o905u7", "sep", "Chromatography can separate:", ["Colours in a dye", "Only iron filings", "Only stones", "Only gases by boiling"], 0, "Chromatography separates components that move differently."),
      mcq("o905u8", "mix", "Solute in salt water is:", ["Water", "Salt", "Air", "Sand"], 1, "The dissolved substance is the solute."),
      short("o905u9", "sep", "Name the method used to separate an insoluble solid from a liquid.", ["filtration", "filter"], "Filtration holds back the insoluble solid."),
      short("o905u10", "mix", "Name the effect in which a colloid scatters light.", ["tyndall", "tyndall effect"], "The Tyndall effect is scattering of light by a colloid."),
    ]),
  }),
  openPack({
    id: "c9-06",
    classLevel: 9,
    chapter: 6,
    chapterName: "How Forces Affect Motion",
    topic: "Force and Newton’s laws",
    vizKind: "motion",
    examTip: "Draw a free-body sketch if needed, write F = ma with units, and state the direction of the force.",
    why: "A force is a push or a pull. It can start motion, stop motion, change speed, or change direction.\n\nWhy Newton’s laws? They tell us when motion changes and when it does not. A book on a table stays at rest because the forces on it balance.",
    how: "First law: an object stays at rest or in uniform motion unless a net force acts. This is inertia.\n\nSecond law: F = ma. Force equals mass times acceleration. The SI unit of force is the newton.\n\nThird law: to every action there is an equal and opposite reaction. The two forces act on different objects.",
    mcqs: [
      mcq("o906a", "force", "Force can:", ["Only increase mass", "Change the state of motion", "Never change direction", "Only act on living things"], 1, "A net force changes motion."),
      mcq("o906b", "newton", "Inertia depends on:", ["Colour", "Mass", "Shape only", "Temperature only"], 1, "Greater mass means greater inertia."),
      mcq("o906c", "newton", "The SI unit of force is:", ["Joule", "Newton", "Watt", "Pascal"], 1, "Force is measured in newtons."),
      mcq("o906d", "newton", "F = ma is Newton’s:", ["First law", "Second law", "Third law", "Law of gravitation only"], 1, "The second law links force, mass, and acceleration."),
      mcq("o906e", "newton", "Action and reaction act on:", ["The same object", "Two different objects", "Only liquids", "No object"], 1, "The pair acts on two different bodies."),
    ],
    repairs: [
      repair("newton", "Newton’s laws", "detail", "Action and reaction act on different objects.", "The first law is about inertia. The second law is F = ma. The third law is a pair of equal opposite forces on two objects.", mcq("o906r", "newton", "If mass is constant and force doubles, acceleration:", ["Halves", "Doubles", "Stays the same", "Becomes zero"], 1, "a = F/m.")),
    ],
    followUps: [follow(["inertia", "newton", "force", "action"], "detail", "Inertia resists a change of motion. F = ma. Action and reaction are equal, opposite, and on different objects.")],
    unit: asUnit([
      mcq("o906u1", "force", "A balanced force means:", ["Motion must change", "No change in the state of motion", "Mass becomes zero", "Speed becomes infinite"], 1, "Balanced forces do not change motion."),
      mcq("o906u2", "newton", "Momentum is:", ["mv", "m/v", "F/t only", "ma only"], 0, "Momentum is mass times velocity."),
      mcq("o906u3", "newton", "The rate of change of momentum equals:", ["Mass", "Force", "Speed", "Inertia only"], 1, "Force equals rate of change of momentum."),
      mcq("o906u4", "newton", "A person walking on the ground pushes the ground:", ["Forward", "Backward", "Upward only", "Not at all"], 1, "The reaction from the ground pushes the person forward."),
      mcq("o906u5", "force", "1 newton is:", ["1 kg m/s²", "1 kg m/s", "1 J", "1 W"], 0, "From F = ma."),
      mcq("o906u6", "newton", "Mass is a measure of:", ["Inertia", "Force", "Speed", "Weight only"], 0, "Mass measures inertia."),
      mcq("o906u7", "newton", "Weight is:", ["Mass", "Force of gravity", "Inertia only", "Acceleration"], 1, "Weight = mg."),
      mcq("o906u8", "newton", "If net force is zero, acceleration is:", ["Maximum", "Zero", "Equal to mass", "Infinite"], 1, "From F = ma."),
      short("o906u9", "newton", "Write the formula linking force, mass, and acceleration.", ["f = ma", "f=ma", "f = m a"], "Force equals mass times acceleration."),
      short("o906u10", "newton", "Name the SI unit of force.", ["newton", "n"], "Force is measured in newtons."),
    ]),
  }),
];
