import type { TopicPack } from "../types";
import { asUnit, beat, follow, mcq, pack, repair, short } from "./helpers";

export const LIGHT: TopicPack = pack({
  id: "c10-09",
  classLevel: 10,
  subject: "Science",
  chapter: 9,
  chapterName: "Light – Reflection and Refraction",
  topic: "Laws of reflection and spherical mirrors",
  depth: "full",
  vizKind: "light",
  examTip: "Draw the ray diagram with arrows, mark the pole, focus, and centre of curvature, and write the mirror formula with signs.",
  beats: [
    beat(
      "Why light seems to bounce",
      "overview",
      "We see most objects because light from them reaches our eyes. When light meets a polished surface, it returns. That return is reflection.\n\nThe word reflection comes from the idea of bending back. A plane mirror and a shiny spoon both reflect, but the spoon is curved, so the image changes size.\n\nWhy learn the laws? Every ray diagram in this chapter is those two laws drawn carefully.",
    ),
    beat(
      "The two laws",
      "laws",
      "1. The incident ray, the reflected ray, and the normal lie in the same plane.\n2. The angle of incidence equals the angle of reflection.\n\nAngles are measured from the normal, not from the mirror. Why from the normal? The normal is the fixed reference at the point where the ray hits. Measuring from the surface would change if the surface tilted in a different way.\n\nIf a ray hits along the normal, it returns along the same path. Angle of incidence is zero, so angle of reflection is zero.",
    ),
    beat(
      "Spherical mirrors",
      "mirror",
      "A concave mirror curves inward, like a cave. Parallel rays meet at the principal focus after reflection. That is why a concave mirror can form a real image on a screen.\n\nA convex mirror curves outward. Parallel rays appear to come from a focus behind the mirror. The image is erect and smaller, which is why a convex mirror is used as a rear-view mirror: it shows a wide field.\n\nPole P, centre of curvature C, and focus F lie on the principal axis. For a spherical mirror of small aperture, R = 2f. Why? The geometry of a small arc makes the focus halfway between the pole and the centre of curvature.",
    ),
    beat(
      "Mirror formula and magnification",
      "formula",
      "The mirror formula is 1/v + 1/u = 1/f.\n\nWhy a formula at all? Once you know where the object is and what the focus is, the image position is fixed by the laws of reflection. The formula is that geometry written as algebra.\n\nSign convention: object distance u is negative. For a concave mirror, f is negative. For a convex mirror, f is positive. Magnification m = h'/h = -v/u. A negative magnification means an inverted image.\n\nWork one step at a time: write known values with signs, put them in the formula, then read the sign of v to know whether the image is real or virtual.",
    ),
  ],
  mcqs: [
    mcq("l1", "laws", "The angle of incidence is measured from the:", ["Mirror surface", "Normal", "Reflected ray", "Principal axis only"], 1, "Both angles are measured from the normal at the point of incidence."),
    mcq("l2", "laws", "If the angle of incidence is 30°, the angle of reflection is:", ["0°", "30°", "60°", "90°"], 1, "The second law says the two angles are equal."),
    mcq("l3", "mirror", "A rear-view mirror is usually:", ["Concave", "Convex", "Plane and concave together", "A glass slab"], 1, "A convex mirror gives an erect, diminished image and a wider field."),
    mcq("l4", "formula", "For a spherical mirror, the relation between R and f is:", ["R = f", "R = 2f", "R = f/2", "R = 3f"], 1, "The radius of curvature is twice the focal length."),
    mcq("l5", "formula", "A negative magnification means the image is:", ["Erect", "Inverted", "Always virtual", "The same size"], 1, "In the Cartesian convention used here, negative magnification means an inverted image."),
  ],
  repairs: [
    repair("laws", "Laws of reflection", "laws", "Angles are measured from the normal.", "The incident ray, reflected ray, and normal lie in one plane, and the two angles are equal. Measure from the normal, not from the mirror.", mcq("lc1", "laws", "A ray incident along the normal is reflected:", ["At 90°", "Along the same path", "Parallel to the mirror", "Into the mirror"], 1, "Angle of incidence is zero, so the ray returns on itself.")),
    repair("mirror", "Concave and convex mirrors", "mirror", "Concave converges; convex diverges.", "A concave mirror can form a real image. A convex mirror forms a virtual, erect, smaller image and is used as a rear-view mirror.", mcq("lc2", "mirror", "The mirror that can form a real image of a distant object is:", ["Convex", "Plane", "Concave", "None"], 2, "Parallel rays meet after reflection from a concave mirror.")),
    repair("formula", "Mirror formula and signs", "formula", "Write signs before substituting.", "Use 1/v + 1/u = 1/f with the Cartesian signs. Object distance is negative. Then use m = -v/u.", mcq("lc3", "formula", "Object distance u is taken as:", ["Positive", "Negative", "Zero", "Equal to f"], 1, "The object is on the left of the mirror, so u is negative.")),
  ],
  followUps: [
    follow(["normal", "angle", "law"], "laws", "Angle of incidence equals angle of reflection. Both are measured from the normal. The three lines lie in one plane."),
    follow(["concave", "convex", "rear"], "mirror", "Concave mirrors converge light. Convex mirrors diverge light and give a wider view, which is why they are used as rear-view mirrors."),
    follow(["formula", "magnif", "focal"], "formula", "1/v + 1/u = 1/f, and m = -v/u. Put signs in first. R = 2f for a spherical mirror."),
    follow(["refract"], "overview", "Reflection sends light back into the same medium. Refraction bends light when it passes into another medium, because its speed changes. This session’s main topic is reflection and spherical mirrors; ask if you want the refraction idea beside it."),
  ],
  unitTest: asUnit([
    mcq("lt1", "laws", "The laws of reflection hold for:", ["Plane mirrors only", "Spherical mirrors only", "Both plane and spherical mirrors", "Lenses only"], 2, "The laws are about the ray and the normal, so they hold for both."),
    mcq("lt2", "mirror", "The principal focus of a convex mirror lies:", ["In front of the mirror", "Behind the mirror", "At the pole", "At infinity only"], 1, "Rays only appear to come from a focus behind a convex mirror."),
    mcq("lt3", "formula", "The unit of power of a lens is:", ["Metre", "Dioptre", "Candela", "Watt"], 1, "Power is 1/f with f in metres, and the unit is the dioptre. This chapter also uses lens power."),
    mcq("lt4", "mirror", "An image formed by a convex mirror is:", ["Real and inverted", "Virtual, erect, and diminished", "Real and enlarged", "Virtual and enlarged"], 1, "A convex mirror always forms a virtual, erect, smaller image."),
    mcq("lt5", "formula", "If m = +1, the image is:", ["Inverted and same size", "Erect and same size", "Inverted and enlarged", "Erect and diminished"], 1, "Positive magnification means erect. Magnitude 1 means the same size."),
    mcq("lt6", "laws", "The normal is:", ["Along the mirror", "Perpendicular to the mirror at the point of incidence", "The reflected ray", "Always horizontal"], 1, "The normal is drawn at right angles to the surface."),
    mcq("lt7", "formula", "A concave mirror has focal length 15 cm. Its radius of curvature is:", ["7.5 cm", "15 cm", "30 cm", "45 cm"], 2, "R = 2f = 30 cm."),
    mcq("lt8", "mirror", "A dentist uses a concave mirror because it can form:", ["A diminished image only", "An enlarged image of the tooth", "No image", "Only a virtual shadow"], 1, "When the tooth is within the focus, a concave mirror gives an enlarged erect image."),
    short("lt9", "formula", "Write the mirror formula.", ["1/v + 1/u = 1/f", "1/v+1/u=1/f", "1/v + 1/u = 1/f"], "The mirror formula links object distance, image distance, and focal length.", "It comes from similar triangles in the ray diagram: the image and object heights fix v, u, and f."),
    short("lt10", "laws", "If angle of incidence is 45 degrees, what is the angle of reflection?", ["45", "45 degrees", "45°"], "The two angles are equal."),
  ]),
});

export const ELECTRICITY: TopicPack = pack({
  id: "c10-11",
  classLevel: 10,
  subject: "Science",
  chapter: 11,
  chapterName: "Electricity",
  topic: "Ohm’s law and resistance",
  depth: "full",
  vizKind: "circuit",
  examTip: "Write the formula, substitute with units, and show the calculation. Mark the direction of current from the positive terminal.",
  beats: [
    beat(
      "Why current needs a potential difference",
      "overview",
      "Electric current is the flow of charge. In a metal wire, the charges that move are electrons.\n\nWhy does a cell make them flow? The cell keeps one end at a higher potential than the other. That difference is potential difference, measured in volts. Without it, charges do not drift in one direction through the circuit.\n\nCurrent I is charge per unit time: I = Q/t. One ampere means one coulomb passes each second.",
    ),
    beat(
      "Ohm’s law, and where it comes from",
      "ohm",
      "Ohm’s law: at constant temperature, the current through a conductor is proportional to the potential difference across it. V = IR.\n\nWhy proportional? For a metal at a fixed temperature, a larger push (voltage) makes the electrons drift faster, so more charge passes each second. The constant of proportion is resistance.\n\nR = V/I. Resistance is measured in ohms. A graph of V against I is a straight line through the origin when Ohm’s law holds. The slope is R.\n\nThe ohm is named after Georg Ohm. The law is a statement about metals under steady conditions, not a rule for every device.",
    ),
    beat(
      "What resistance depends on",
      "resist",
      "R = ρl/A.\n\nWhy longer means more resistance: charges meet more collisions on a longer path.\nWhy thicker means less resistance: a wider wire gives charges more room to flow, like a wider corridor.\nρ is resistivity. It depends on the material and temperature. Nichrome has high resistivity, so it is used in heating elements. Copper has low resistivity, so it is used for connecting wires.\n\nDo not mix resistance and resistivity. Resistance belongs to a particular wire. Resistivity belongs to the material.",
    ),
    beat(
      "Series, parallel, and heating",
      "network",
      "Series: same current, voltages add, Rs = R1 + R2 + R3. Why add? The same charge must pass through every resistor, so the total opposition adds.\n\nParallel: same voltage, currents add, 1/Rp = 1/R1 + 1/R2 + 1/R3. Why the reciprocal? Each branch offers another path, so total resistance falls.\n\nHeating: H = I²Rt. This is Joule’s law. A fuse melts when current is too high, and breaks the circuit before the wiring overheats.",
    ),
  ],
  mcqs: [
    mcq("e1", "ohm", "Ohm’s law is written as:", ["V = I/R", "V = IR", "V = I + R", "P = VI only"], 1, "Potential difference equals current times resistance."),
    mcq("e2", "current", "The SI unit of current is:", ["Volt", "Ohm", "Ampere", "Coulomb"], 2, "Current is measured in amperes. Coulomb is the unit of charge."),
    mcq("e3", "resist", "Resistance of a wire increases when:", ["Length decreases", "Area increases", "Length increases", "The wire is made thicker"], 2, "R = ρl/A, so a longer wire has greater resistance."),
    mcq("e4", "network", "In a series combination, the current:", ["Is different in each resistor", "Is the same in each resistor", "Is zero", "Depends only on the largest resistor"], 1, "There is only one path, so the current is the same."),
    mcq("e5", "heat", "The heating effect is given by:", ["H = IRt", "H = I²Rt", "H = V/R", "H = Q/t"], 1, "Joule’s law is H = I²Rt."),
  ],
  repairs: [
    repair("ohm", "Ohm’s law", "ohm", "V = IR, not V = I/R.", "At constant temperature, V is proportional to I. The constant is R, so V = IR. The V–I graph is a straight line through the origin.", mcq("ec1", "ohm", "If V is doubled and R is constant, I:", ["Halves", "Doubles", "Stays the same", "Becomes zero"], 1, "I = V/R, so current doubles.")),
    repair("current", "Current and charge", "overview", "Ampere is current; coulomb is charge.", "I = Q/t. One ampere is one coulomb per second.", mcq("ec2", "current", "Charge is measured in:", ["Ampere", "Volt", "Coulomb", "Ohm"], 2, "The SI unit of charge is the coulomb.")),
    repair("resist", "Factors affecting resistance", "resist", "Longer wire, more resistance; thicker wire, less resistance.", "R = ρl/A. Resistivity is a property of the material. Resistance also depends on length and area.", mcq("ec3", "resist", "Resistivity depends on:", ["Length of the wire only", "Material and temperature", "Area only", "Current only"], 1, "Resistivity is a material property and changes with temperature.")),
    repair("network", "Series and parallel", "network", "Series resistances add; parallel resistance falls.", "In series, Rs = R1 + R2. In parallel, the reciprocal rule is used, and equivalent resistance is smaller than the smallest resistor.", mcq("ec4", "network", "Two equal resistors in parallel have equivalent resistance:", ["Double", "Half of one resistor", "The same as one", "Zero"], 1, "1/Rp = 1/R + 1/R = 2/R, so Rp = R/2.")),
    repair("heat", "Heating effect", "network", "Heat depends on the square of current.", "H = I²Rt. Doubling current makes four times the heat if R and t stay the same. A fuse uses this heating to break a dangerous circuit.", mcq("ec5", "heat", "A fuse wire has:", ["High melting point", "Low melting point", "Zero resistance", "Infinite length"], 1, "The fuse melts when the current is too high.")),
  ],
  followUps: [
    follow(["ohm", "v =", "resistance"], "ohm", "Ohm’s law is V = IR at constant temperature. Resistance R = V/I. The slope of a V–I graph is the resistance."),
    follow(["series", "parallel"], "network", "Series: same current, resistances add. Parallel: same voltage, reciprocal resistances add, and the equivalent resistance is smaller."),
    follow(["resistiv", "nichrome", "thick"], "resist", "R = ρl/A. Longer or thinner means more resistance. Resistivity depends on the material. Nichrome is used for heating elements because its resistivity is high."),
    follow(["joule", "heat", "fuse", "power"], "network", "Heat H = I²Rt. Electric power P = VI = I²R = V²/R. A fuse protects the circuit by melting when current is too high."),
  ],
  unitTest: asUnit([
    mcq("et1", "current", "Current is:", ["Charge stored", "Rate of flow of charge", "Energy per charge", "Resistance per volt"], 1, "I = Q/t."),
    mcq("et2", "ohm", "The SI unit of resistance is:", ["Volt", "Ampere", "Ohm", "Watt"], 2, "Resistance is measured in ohms."),
    mcq("et3", "ohm", "A V–I graph for an ohmic conductor is:", ["A curve", "A straight line through the origin", "A circle", "A horizontal line"], 1, "V is proportional to I, so the graph is a straight line through the origin."),
    mcq("et4", "resist", "Resistivity of a material does not depend on:", ["Nature of material", "Temperature", "Length of the wire", "Both material and temperature"], 2, "Resistivity is independent of length and area. Resistance is not."),
    mcq("et5", "network", "In parallel, the potential difference across each resistor is:", ["Different", "The same", "Zero", "Infinite"], 1, "Each branch is connected across the same two points."),
    mcq("et6", "heat", "Power in a resistor can be written as:", ["I/R", "I²R", "V/R", "Q + t"], 1, "P = I²R."),
    mcq("et7", "current", "1 kilowatt hour is:", ["3.6 × 10^6 J", "360 J", "1000 J", "1 J"], 0, "1 kWh = 3.6 × 10^6 joules."),
    mcq("et8", "network", "Three resistors of 1 ohm each in series have equivalent resistance:", ["1 ohm", "3 ohm", "1/3 ohm", "0"], 1, "Series resistances add: 1 + 1 + 1 = 3 ohm."),
    short("et9", "ohm", "Write Ohm’s law as a formula.", ["v = ir", "v=ir", "v = i r"], "Potential difference equals current times resistance.", "At constant temperature V is proportional to I, and R is the constant, so V = IR."),
    short("et10", "resist", "Write the formula for resistance in terms of resistivity, length, and area.", ["r = rho l / a", "r=ρl/a", "r = ρl/a", "r = pl/a"], "Resistance increases with length and decreases with area."),
  ]),
});
