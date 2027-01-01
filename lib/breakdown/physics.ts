import type { Problem } from "./types";

/** Written for this app. Text uses the markup that components/chapter/Rich.tsx draws. */
export const PHYSICS_PROBLEMS: Problem[] = [
  {
    id: "physics-null-point",
    subject: "Physics",
    chapter: 1,
    chapterName: "Electric Charges and Fields",
    title: "Find where the electric field is zero",
    question:
      "Two point charges, +4 μC and +9 μC, are fixed 50 cm apart in air. At what point on the line joining them is the electric field zero?",
    given: ["q_{1} = +4 μC", "q_{2} = +9 μC", "Distance between them = 50 cm"],
    find: "the distance x of the zero-field point from the +4 μC charge",
    parts: [
      {
        title: "Decide where the point can be",
        work: ["Both charges are positive, so their fields point away from them.", "The two fields are opposite only between the charges."],
        why: "Fields cancel only if they point in opposite directions. Fix the region first, and the algebra has one sensible answer.",
        smaller: [
          "Imagine a tiny positive charge on the line. Each fixed charge pushes it away.",
          "Outside the pair, both pushes are in the same direction, so they add.",
          "Between the charges, one pushes right and the other pushes left, so they can cancel.",
        ],
      },
      {
        title: "Write the two fields",
        work: ["Let the point be x cm from +4 μC. Then it is (50 − x) cm from +9 μC.", "E_{1} = [[kq_{1}|x^{2}]] and E_{2} = [[kq_{2}|(50 − x)^{2}]]"],
        why: "The field of a point charge falls with the square of the distance.",
        smaller: [
          "The whole gap is 50 cm. If one distance is x, the other is what is left, 50 − x.",
          "Use E = [[kq|r^{2}]] for each charge with its own distance.",
        ],
      },
      {
        title: "Make them equal",
        work: ["[[4|x^{2}]] = [[9|(50 − x)^{2}]]", "Square root: [[2|x]] = [[3|50 − x]]"],
        why: "k and the micro cancel because they are on both sides. Taking the square root avoids a quadratic equation.",
        smaller: [
          "Set E_{1} = E_{2}. Cancel k and 10^{−6} from both sides.",
          "The square root of 4 is 2 and of 9 is 3.",
          "Both distances are positive between the charges, so take the positive root.",
          "You can keep centimetres here, because the same unit is on both sides.",
        ],
      },
      {
        title: "Solve for x",
        work: ["2(50 − x) = 3x", "100 = 5x", "x = 20 cm"],
        why: "The point is nearer to the smaller charge. It has to be, so that the weaker charge can match the stronger one.",
        smaller: [
          "Cross-multiply: 2(50 − x) = 3x.",
          "Open the bracket: 100 − 2x = 3x.",
          "Add 2x to both sides: 100 = 5x, so x = 20.",
          "Check: [[4|20^{2}]] = 0.01 and [[9|30^{2}]] = 0.01. They match.",
        ],
      },
    ],
    answer: "20 cm from the +4 μC charge, which is 30 cm from the +9 μC charge",
    practice: [
      {
        question: "Charges of +1 μC and +4 μC are 30 cm apart. How far from the +1 μC charge is the field zero?",
        options: ["6 cm", "10 cm", "15 cm", "20 cm"],
        answerIndex: 1,
        hint: "Write [[1|x^{2}]] = [[4|(30 − x)^{2}]] and take the square root of both sides.",
        solution: ["[[1|x]] = [[2|30 − x]]", "30 − x = 2x", "x = 10 cm"],
      },
      {
        question: "Charges of +4 μC and −1 μC are 10 cm apart. Where on the line through them is the field zero?",
        options: [
          "Midway between them",
          "10 cm beyond the +4 μC charge, on the side away from −1 μC",
          "3.3 cm from −1 μC, between the charges",
          "10 cm beyond the −1 μC charge, on the side away from +4 μC",
        ],
        answerIndex: 3,
        hint: "For unlike charges, the fields between them point the same way. So look outside, on the side of the smaller charge.",
        solution: [
          "Let the point be x cm beyond −1 μC. It is (10 + x) cm from +4 μC.",
          "[[4|(10 + x)^{2}]] = [[1|x^{2}]], so [[2|10 + x]] = [[1|x]]",
          "2x = 10 + x",
          "x = 10 cm",
        ],
      },
    ],
  },
  {
    id: "physics-capacitors",
    subject: "Physics",
    chapter: 2,
    chapterName: "Electrostatic Potential and Capacitance",
    title: "Energy lost when capacitors share charge",
    question:
      "A 4 μF capacitor is charged to 100 V and the battery is then removed. It is connected to an uncharged 6 μF capacitor. Find the common potential and the energy lost.",
    given: ["C_{1} = 4 μF, charged to V_{1} = 100 V", "C_{2} = 6 μF, uncharged", "The battery is removed before they are joined"],
    find: "the common potential V and the energy lost",
    parts: [
      {
        title: "Find the charge at the start",
        work: ["Q = C_{1}V_{1} = 4 × 10^{−6} × 100", "Q = 4 × 10^{−4} C"],
        why: "With the battery gone, this charge has nowhere to escape. It stays the same through the whole problem.",
        smaller: ["Change μF to F: 4 μF = 4 × 10^{−6} F.", "Use Q = CV.", "4 × 10^{−6} × 100 = 4 × 10^{−4} C."],
      },
      {
        title: "Share the charge",
        work: ["Total capacitance = 4 + 6 = 10 μF", "V = [[Q|C_{1} + C_{2}]] = [[4 × 10^{−4}|10 × 10^{−6}]] = 40 V"],
        why: "Charge flows until both capacitors have the same potential. Joined like this, they act as capacitors in parallel.",
        smaller: [
          "Joined plates reach the same potential, so V is the same for both.",
          "Total charge = C_{1}V + C_{2}V = (C_{1} + C_{2})V.",
          "This must equal the starting charge, 4 × 10^{−4} C.",
          "Divide by 10 × 10^{−6} F to get 40 V.",
        ],
      },
      {
        title: "Find the energy before and after",
        work: [
          "Before: [[1|2]] × 4 × 10^{−6} × 100^{2} = 0.020 J",
          "After: [[1|2]] × 10 × 10^{−6} × 40^{2} = 0.008 J",
        ],
        why: "Energy depends on V^{2}. So the same charge at a lower potential stores less energy.",
        smaller: [
          "Use U = [[1|2]]CV^{2}.",
          "Before: 100^{2} = 10,000. Half of 4 × 10^{−6} × 10^{4} is 0.02 J.",
          "After: 40^{2} = 1600. Half of 10^{−5} × 1600 is 0.008 J.",
        ],
      },
      {
        title: "Subtract",
        work: ["Energy lost = 0.020 − 0.008 = 0.012 J"],
        why: "Charge is conserved but stored energy is not. The lost energy becomes heat in the wires, and a little is given out as electromagnetic waves.",
        smaller: ["Lost = before − after.", "0.020 − 0.008 = 0.012 J, which is 60% of the energy at the start."],
      },
    ],
    answer: "Common potential 40 V. Energy lost 0.012 J.",
    practice: [
      {
        question: "A 2 μF capacitor charged to 300 V is removed from its battery and joined to an uncharged 4 μF capacitor. How much energy is lost?",
        options: ["0.03 J", "0.09 J", "0.06 J", "0.12 J"],
        answerIndex: 2,
        hint: "Find the common potential first. The charge 6 × 10^{−4} C is shared by 6 μF.",
        solution: [
          "V = [[6 × 10^{−4}|6 × 10^{−6}]] = 100 V",
          "Before: [[1|2]] × 2 × 10^{−6} × 300^{2} = 0.09 J",
          "After: [[1|2]] × 6 × 10^{−6} × 100^{2} = 0.03 J",
          "Lost = 0.09 − 0.03 = 0.06 J",
        ],
      },
      {
        question:
          "A 3 μF capacitor at 200 V and a 1 μF capacitor at 100 V are joined, positive plate to positive plate. What is the common potential?",
        options: ["175 V", "150 V", "125 V", "300 V"],
        answerIndex: 0,
        hint: "Now both capacitors bring charge. Add the two charges before you divide.",
        solution: ["Total charge = 3 × 200 + 1 × 100 = 700 μC", "Total capacitance = 3 + 1 = 4 μF", "V = [[700|4]] = 175 V"],
      },
    ],
  },
  {
    id: "physics-kirchhoff",
    subject: "Physics",
    chapter: 3,
    chapterName: "Current Electricity",
    title: "Two cells feed one resistor",
    question:
      "A 10 V cell of internal resistance 2 Ω and a 9 V cell of internal resistance 3 Ω are connected in parallel, positive terminal to positive terminal. Together they feed a 2 Ω resistor. Find the current in each cell and in the resistor.",
    given: ["E_{1} = 10 V, r_{1} = 2 Ω", "E_{2} = 9 V, r_{2} = 3 Ω", "R = 2 Ω"],
    find: "I_{1} and I_{2} in the cells, and the current in R",
    parts: [
      {
        title: "Mark the currents",
        work: ["Let I_{1} leave the 10 V cell and I_{2} leave the 9 V cell.", "Junction rule: current in R = I_{1} + I_{2}"],
        why: "Charge cannot pile up at a junction, so what flows in must flow out. This leaves only two unknowns.",
        smaller: [
          "Guess a direction for each current and draw an arrow. A wrong guess only gives a negative answer.",
          "Both cell currents meet at the top junction.",
          "They leave together through R, so R carries I_{1} + I_{2}.",
        ],
      },
      {
        title: "Write the loop with the 10 V cell",
        work: ["10 = 2I_{1} + 2(I_{1} + I_{2})", "4I_{1} + 2I_{2} = 10", "2I_{1} + I_{2} = 5 … (1)"],
        why: "Around any closed loop, the EMF equals the sum of the potential drops. This is conservation of energy.",
        smaller: [
          "Go round the loop of the 10 V cell and R.",
          "The drop inside the cell is I_{1}r_{1} = 2I_{1}.",
          "The drop across R is 2(I_{1} + I_{2}), because R carries both currents.",
          "Add the drops, set them equal to 10 and divide by 2.",
        ],
      },
      {
        title: "Write the loop with the 9 V cell",
        work: ["9 = 3I_{2} + 2(I_{1} + I_{2})", "2I_{1} + 5I_{2} = 9 … (2)"],
        why: "Two unknowns need two equations. The second loop has to include the other cell.",
        smaller: [
          "The drop inside this cell is I_{2}r_{2} = 3I_{2}.",
          "The drop across R is the same as before, 2I_{1} + 2I_{2}.",
          "Add them: 2I_{1} + 5I_{2} = 9.",
        ],
      },
      {
        title: "Solve, then check",
        work: [
          "(2) − (1): 4I_{2} = 4, so I_{2} = 1 A",
          "From (1): 2I_{1} + 1 = 5, so I_{1} = 2 A",
          "Current in R = 2 + 1 = 3 A",
        ],
        why: "Both currents came out positive, so the arrows you guessed were right.",
        smaller: [
          "Both equations contain 2I_{1}, so subtracting removes it.",
          "5I_{2} − I_{2} = 4I_{2} and 9 − 5 = 4.",
          "Check with the terminal voltage. First cell: 10 − 2×2 = 6 V. Second cell: 9 − 3×1 = 6 V. Resistor: 2 × 3 = 6 V. All three agree.",
        ],
      },
    ],
    answer: "2 A in the 10 V cell, 1 A in the 9 V cell and 3 A in the resistor",
    practice: [
      {
        question:
          "A 7 V cell of internal resistance 1 Ω and an 8 V cell of internal resistance 2 Ω are in parallel, positive to positive. They feed a 3 Ω resistor. What is the current in the resistor?",
        options: ["1 A", "3 A", "5 A", "2 A"],
        answerIndex: 3,
        hint: "The loops give 7 = I_{1} + 3(I_{1} + I_{2}) and 8 = 2I_{2} + 3(I_{1} + I_{2}).",
        solution: [
          "4I_{1} + 3I_{2} = 7 and 3I_{1} + 5I_{2} = 8",
          "Solving: I_{1} = 1 A and I_{2} = 1 A",
          "Current in the resistor = 1 + 1 = 2 A",
        ],
      },
      {
        question:
          "A 12 V cell and a 6 V cell, each of internal resistance 1 Ω, are joined in series so that they oppose each other, with a 4 Ω resistor. What is the terminal voltage of the 6 V cell?",
        options: ["5 V", "7 V", "6 V", "11 V"],
        answerIndex: 1,
        hint: "The 12 V cell pushes current backwards through the 6 V cell, so that cell is being charged.",
        solution: [
          "I = [[12 − 6|1 + 1 + 4]] = 1 A",
          "A cell that is being charged has V = E + Ir",
          "V = 6 + 1 × 1 = 7 V",
        ],
      },
    ],
  },
  {
    id: "physics-proton-circle",
    subject: "Physics",
    chapter: 4,
    chapterName: "Moving Charges and Magnetism",
    title: "A proton circles in a magnetic field",
    question:
      "A proton moving at 2.0 × 10^{6} m/s enters a uniform magnetic field of 0.50 T at right angles to it. Find the radius of its path and the time for one full circle. Take m = 1.67 × 10^{−27} kg and q = 1.6 × 10^{−19} C.",
    given: ["v = 2.0 × 10^{6} m/s", "B = 0.50 T, at right angles to v", "m = 1.67 × 10^{−27} kg, q = 1.6 × 10^{−19} C"],
    find: "the radius r and the time period T",
    parts: [
      {
        title: "See why the path is a circle",
        work: ["Force: F = qvB sin 90° = qvB", "The force is always at right angles to the velocity."],
        why: "A force at right angles to the motion turns the proton but does no work. So the speed stays the same and the path is a circle.",
        smaller: [
          "The magnetic force is qvB sin θ. Here θ = 90°, so sin θ = 1.",
          "Work needs a part of the force along the motion. Here there is none.",
          "The speed is constant and the sideways pull is constant, so the proton moves in a circle.",
        ],
      },
      {
        title: "Match it with the centripetal force",
        work: ["qvB = [[mv^{2}|r]]", "r = [[mv|qB]]"],
        why: "The magnetic force is the only force here, so it must supply the whole centripetal force.",
        smaller: [
          "Circular motion needs a force [[mv^{2}|r]] towards the centre.",
          "Set the two equal and cancel one v from each side: qB = [[mv|r]].",
          "Swap r and qB: r = [[mv|qB]].",
        ],
      },
      {
        title: "Work out the radius",
        work: ["r = [[1.67 × 10^{−27} × 2.0 × 10^{6}|1.6 × 10^{−19} × 0.50]]", "r ≈ 0.042 m = 4.2 cm"],
        why: "Work out the top and the bottom separately, and handle the powers of ten at the end.",
        smaller: [
          "Top: 1.67 × 2.0 = 3.34, with 10^{−27 + 6} = 10^{−21}.",
          "Bottom: 1.6 × 0.50 = 0.80, with 10^{−19}.",
          "3.34 ÷ 0.80 = 4.175, and 10^{−21} ÷ 10^{−19} = 10^{−2}.",
          "So r = 4.175 × 10^{−2} m, which is about 4.2 cm.",
        ],
      },
      {
        title: "Work out the time period",
        work: [
          "T = [[2πr|v]] = [[2πm|qB]]",
          "T = [[2π × 1.67 × 10^{−27}|1.6 × 10^{−19} × 0.50]]",
          "T ≈ 1.3 × 10^{−7} s",
        ],
        why: "The speed cancels out. A faster proton makes a bigger circle in the same time, which is the idea behind the cyclotron.",
        smaller: [
          "Time = distance ÷ speed, and one circle has length 2πr.",
          "Put r = [[mv|qB]]. The v cancels.",
          "2π × 1.67 = 10.49, and 10.49 ÷ 0.80 = 13.1.",
          "13.1 × 10^{−27 + 19} = 13.1 × 10^{−8} = 1.31 × 10^{−7} s.",
        ],
      },
    ],
    answer: "r ≈ 4.2 cm and T ≈ 1.3 × 10^{−7} s",
    practice: [
      {
        question:
          "An electron (m = 9.1 × 10^{−31} kg, q = 1.6 × 10^{−19} C) moves at 1.6 × 10^{7} m/s at right angles to a field of 1.0 × 10^{−3} T. What is the radius of its path?",
        options: ["9.1 cm", "0.91 cm", "91 cm", "4.5 cm"],
        answerIndex: 0,
        hint: "Use r = [[mv|qB]]. The 1.6 on top cancels the 1.6 below.",
        solution: ["r = [[9.1 × 10^{−31} × 1.6 × 10^{7}|1.6 × 10^{−19} × 1.0 × 10^{−3}]]", "r = 9.1 × 10^{−2} m = 9.1 cm"],
      },
      {
        question:
          "A proton and an alpha particle enter the same magnetic field at right angles with the same speed. Find the ratio of the alpha particle's radius to the proton's radius. Take the alpha particle's mass as 4 times and its charge as 2 times the proton's.",
        options: ["4 : 1", "1 : 2", "2 : 1", "1 : 1"],
        answerIndex: 2,
        hint: "With v and B the same, r depends only on [[m|q]].",
        solution: ["r is proportional to [[m|q]]", "Alpha particle: [[4m|2q]] = 2 × [[m|q]]", "Ratio = 2 : 1"],
      },
    ],
  },
  {
    id: "physics-sliding-rod",
    subject: "Physics",
    chapter: 6,
    chapterName: "Electromagnetic Induction",
    title: "A rod slides on rails",
    question:
      "A 0.50 m metal rod slides at 4.0 m/s on two parallel rails. A uniform field of 0.40 T is at right angles to the plane of the rails. The circuit has a resistance of 2.0 Ω. Find the induced EMF, the current, and the force needed to keep the rod moving at this speed. Ignore friction.",
    given: ["l = 0.50 m", "v = 4.0 m/s", "B = 0.40 T", "R = 2.0 Ω"],
    find: "the EMF ε, the current I and the outside force F",
    parts: [
      {
        title: "Link the motion to the flux",
        work: ["Φ = Blx", "ε = [[dΦ|dt]] = Blv (size only)"],
        why: "The field is steady, but the loop is growing. The area changes, so the flux changes, and that induces an EMF.",
        smaller: [
          "Flux = field × area, when the field is at right angles to the loop.",
          "The area is length l times the distance x along the rails.",
          "B and l do not change. Only x changes, and its rate of change is the speed v.",
        ],
      },
      {
        title: "Work out the EMF",
        work: ["ε = 0.40 × 0.50 × 4.0", "ε = 0.80 V"],
        why: "This formula holds because the rod, its velocity and the field are all at right angles to each other.",
        smaller: ["0.40 × 0.50 = 0.20.", "0.20 × 4.0 = 0.80.", "Tesla × metre × metre per second gives volt."],
      },
      {
        title: "Find the current",
        work: ["I = [[ε|R]] = [[0.80|2.0]] = 0.40 A"],
        why: "The moving rod acts like a battery of 0.80 V in the circuit, so Ohm's law applies.",
        smaller: ["Treat the rod as a cell with an EMF of 0.80 V.", "Divide by the resistance of the circuit, 2.0 Ω."],
      },
      {
        title: "Find the force needed",
        work: ["Magnetic force on the rod: F = BIl = 0.40 × 0.40 × 0.50 = 0.080 N", "At a steady speed, the outside force is also 0.080 N."],
        why: "By Lenz's law, the magnetic force opposes the motion. A steady speed means that the two forces balance.",
        smaller: [
          "A current-carrying rod in a field feels a force BIl.",
          "Lenz's law: it acts against the motion, like a brake.",
          "No acceleration means no net force, so the push forward equals the drag backward.",
        ],
      },
      {
        title: "Check with power",
        work: ["Power put in: Fv = 0.080 × 4.0 = 0.32 W", "Heat made: I^{2}R = 0.40^{2} × 2.0 = 0.32 W"],
        why: "The work done by the outside force all turns into heat in the circuit. Equal powers show that your values fit together.",
        smaller: [
          "Mechanical power is force × speed.",
          "Electrical power turned into heat is I^{2}R.",
          "Both are 0.32 W, so energy is conserved.",
        ],
      },
    ],
    answer: "ε = 0.80 V, I = 0.40 A and F = 0.080 N",
    practice: [
      {
        question:
          "A 0.20 m rod slides at 10 m/s on rails in a field of 0.50 T at right angles to the rails. The circuit has a resistance of 2.5 Ω. What force keeps the rod moving at this speed?",
        options: ["0.40 N", "0.10 N", "1.0 N", "0.040 N"],
        answerIndex: 3,
        hint: "Go in order: ε = Blv, then I = [[ε|R]], then F = BIl.",
        solution: ["ε = 0.50 × 0.20 × 10 = 1.0 V", "I = [[1.0|2.5]] = 0.40 A", "F = 0.50 × 0.40 × 0.20 = 0.040 N"],
      },
      {
        question:
          "A coil of 100 turns, each of area 0.020 m^{2}, faces a magnetic field. The field falls steadily from 0.60 T to 0.10 T in 0.050 s. What EMF is induced?",
        options: ["0.20 V", "20 V", "24 V", "2.0 V"],
        answerIndex: 1,
        hint: "Here the area is fixed and B changes. Use ε = NA × [[change in B|time]], and do not forget the 100 turns.",
        solution: [
          "Change in B = 0.60 − 0.10 = 0.50 T",
          "ε = 100 × 0.020 × [[0.50|0.050]]",
          "ε = 2.0 × 10 = 20 V",
        ],
      },
    ],
  },
  {
    id: "physics-lcr",
    subject: "Physics",
    chapter: 7,
    chapterName: "Alternating Current",
    title: "Current and power in an LCR circuit",
    question:
      "A 30 Ω resistor, a 0.80 H inductor and a 250 μF capacitor are in series with an AC supply of 200 V (rms) and angular frequency 100 rad/s. Find the rms current, the power factor and the average power.",
    given: ["R = 30 Ω, L = 0.80 H, C = 250 μF", "V = 200 V (rms)", "ω = 100 rad/s"],
    find: "the rms current I, the power factor cos φ and the average power P",
    parts: [
      {
        title: "Find the two reactances",
        work: ["X_{L} = ωL = 100 × 0.80 = 80 Ω", "X_{C} = [[1|ωC]] = [[1|100 × 250 × 10^{−6}]] = 40 Ω"],
        why: "The inductor and the capacitor both oppose the alternating current, and how much depends on the frequency.",
        smaller: [
          "For the inductor, multiply: 100 × 0.80 = 80.",
          "For the capacitor, change μF to F first: 250 μF = 250 × 10^{−6} F.",
          "100 × 250 × 10^{−6} = 0.025.",
          "1 ÷ 0.025 = 40.",
        ],
      },
      {
        title: "Combine them into the impedance",
        work: ["Z = \\r{R^{2} + (X_{L} − X_{C})^{2}}", "Z = \\r{30^{2} + 40^{2}} = 50 Ω"],
        why: "The three voltages do not peak together, so you cannot simply add R, X_{L} and X_{C}. They add like the sides of a right triangle.",
        smaller: [
          "The inductor and capacitor voltages are exactly opposite in phase, so subtract: 80 − 40 = 40.",
          "The resistor voltage is a quarter cycle away from both, so use Pythagoras.",
          "900 + 1600 = 2500, and its square root is 50.",
        ],
      },
      {
        title: "Find the current",
        work: ["I = [[V|Z]] = [[200|50]] = 4.0 A (rms)"],
        why: "Z plays the part of resistance for the whole circuit. An rms voltage gives an rms current.",
        smaller: ["Use V = IZ.", "200 ÷ 50 = 4.0."],
      },
      {
        title: "Find the power factor and the power",
        work: ["cos φ = [[R|Z]] = [[30|50]] = 0.60", "P = VI cos φ = 200 × 4.0 × 0.60 = 480 W"],
        why: "Only the resistor uses up energy. The inductor and capacitor store it and give it back in every cycle.",
        smaller: [
          "In the right triangle of R, X_{L} − X_{C} and Z, cos φ is R over Z.",
          "200 × 4.0 = 800. Then 800 × 0.60 = 480.",
          "Check: I^{2}R = 4.0^{2} × 30 = 480 W. It agrees.",
          "X_{L} is larger than X_{C}, so the current lags behind the voltage.",
        ],
      },
    ],
    answer: "I = 4.0 A (rms), cos φ = 0.60 and P = 480 W",
    practice: [
      {
        question:
          "In a series LCR circuit, R = 40 Ω, X_{L} = 60 Ω and X_{C} = 90 Ω. The supply is 100 V (rms). What is the average power?",
        options: ["200 W", "120 W", "160 W", "250 W"],
        answerIndex: 2,
        hint: "Find Z, then I. Then I^{2}R gives the power directly.",
        solution: ["Z = \\r{40^{2} + 30^{2}} = 50 Ω", "I = [[100|50]] = 2 A", "P = 2^{2} × 40 = 160 W"],
      },
      {
        question: "A series LCR circuit has L = 2.0 H and C = 50 μF. At what angular frequency is the current largest?",
        options: ["100 rad/s", "10 rad/s", "1000 rad/s", "50 rad/s"],
        answerIndex: 0,
        hint: "The current is largest at resonance, when ωL = [[1|ωC]].",
        solution: [
          "At resonance, ω = [[1|\\r{LC}]]",
          "LC = 2.0 × 50 × 10^{−6} = 1.0 × 10^{−4}",
          "\\r{LC} = 1.0 × 10^{−2}, so ω = 100 rad/s",
        ],
      },
    ],
  },
  {
    id: "physics-two-lenses",
    subject: "Physics",
    chapter: 9,
    chapterName: "Ray Optics and Optical Instruments",
    title: "Follow light through two lenses",
    question:
      "A 3 cm tall object stands 30 cm in front of a convex lens of focal length 20 cm. A second convex lens, of focal length 10 cm, is 80 cm behind the first. Find the position, size and nature of the final image.",
    given: ["First lens: f_{1} = +20 cm, u_{1} = −30 cm", "Second lens: f_{2} = +10 cm", "Distance between the lenses = 80 cm", "Object height = 3 cm"],
    find: "where the final image is, its height, and whether it is real and erect",
    parts: [
      {
        title: "Find the image made by the first lens",
        work: ["[[1|v_{1}]] = [[1|f_{1}]] + [[1|u_{1}]] = [[1|20]] − [[1|30]] = [[1|60]]", "v_{1} = +60 cm"],
        why: "Take one lens at a time. For now, forget that the second lens is there.",
        smaller: [
          "Start from the lens formula, [[1|v]] − [[1|u]] = [[1|f]], so [[1|v]] = [[1|f]] + [[1|u]].",
          "The object is on the side the light comes from, so u = −30 cm.",
          "[[1|20]] − [[1|30]] = [[3|60]] − [[2|60]] = [[1|60]].",
          "v is positive, so this image is 60 cm behind the first lens.",
        ],
      },
      {
        title: "Make that image the new object",
        work: ["Distance from the second lens = 80 − 60 = 20 cm", "u_{2} = −20 cm"],
        why: "Light meets at the first image and then spreads out again, just as it would from a real object there.",
        smaller: [
          "The second lens is 80 cm behind the first.",
          "The first image is 60 cm behind the first lens, so it is 20 cm in front of the second.",
          "In front means on the side the light comes from, so the sign is negative.",
        ],
      },
      {
        title: "Use the second lens",
        work: ["[[1|v_{2}]] = [[1|10]] − [[1|20]] = [[1|20]]", "v_{2} = +20 cm"],
        why: "It is the same formula with new numbers. Distances are now measured from the second lens.",
        smaller: [
          "[[1|10]] = [[2|20]].",
          "[[2|20]] − [[1|20]] = [[1|20]], so v_{2} = 20 cm.",
          "Positive again, so the final image is real and 20 cm behind the second lens.",
        ],
      },
      {
        title: "Multiply the magnifications",
        work: [
          "m_{1} = [[v_{1}|u_{1}]] = [[60|−30]] = −2",
          "m_{2} = [[v_{2}|u_{2}]] = [[20|−20]] = −1",
          "m = (−2) × (−1) = +2, so the height is 2 × 3 = 6 cm",
        ],
        why: "Each lens turns the image upside down. Two turns bring it upright again, which is why m is positive.",
        smaller: [
          "For a lens, m = [[v|u]]. Keep the signs.",
          "The first lens doubles the size and inverts it.",
          "The second lens keeps the size and inverts it again.",
          "+2 means twice as tall and erect.",
        ],
      },
    ],
    answer: "20 cm behind the second lens, 6 cm tall, real and erect",
    practice: [
      {
        question:
          "An object is 15 cm in front of a convex lens of focal length 10 cm. A second convex lens, of focal length 20 cm, is 70 cm behind the first. Where is the final image?",
        options: ["20 cm behind the second lens", "40 cm behind the second lens", "30 cm behind the second lens", "At infinity"],
        answerIndex: 1,
        hint: "The first image is 30 cm behind the first lens. How far is that from the second lens?",
        solution: [
          "[[1|v_{1}]] = [[1|10]] − [[1|15]] = [[1|30]], so v_{1} = 30 cm",
          "u_{2} = −(70 − 30) = −40 cm",
          "[[1|v_{2}]] = [[1|20]] − [[1|40]] = [[1|40]], so v_{2} = 40 cm",
        ],
      },
      {
        question:
          "A convex lens of focal length 20 cm touches a concave lens of focal length 30 cm. An object is 120 cm in front of the pair. How far behind the pair is the image?",
        options: ["12 cm", "60 cm", "40 cm", "120 cm"],
        answerIndex: 3,
        hint: "For thin lenses in contact, [[1|f]] = [[1|f_{1}]] + [[1|f_{2}]]. The concave lens has f_{2} = −30 cm.",
        solution: [
          "[[1|f]] = [[1|20]] − [[1|30]] = [[1|60]], so f = 60 cm",
          "[[1|v]] = [[1|60]] − [[1|120]] = [[1|120]]",
          "v = 120 cm, so the image is real",
        ],
      },
    ],
  },
  {
    id: "physics-double-slit",
    subject: "Physics",
    chapter: 10,
    chapterName: "Wave Optics",
    title: "Measure between fringes in Young's experiment",
    question:
      "In Young's double-slit experiment, the slits are 0.50 mm apart and the screen is 1.5 m away. The light has a wavelength of 600 nm. Find the distance between the third bright fringe and the second dark fringe on the same side of the centre.",
    given: ["d = 0.50 mm", "D = 1.5 m", "λ = 600 nm"],
    find: "the distance between the 3rd bright and the 2nd dark fringe",
    parts: [
      {
        title: "Find the fringe width",
        work: ["β = [[λD|d]] = [[600 × 10^{−9} × 1.5|0.50 × 10^{−3}]]", "β = 1.8 × 10^{−3} m = 1.8 mm"],
        why: "Every bright and dark fringe is a simple multiple of β, so find it once and use it for both.",
        smaller: [
          "Change all lengths to metres: 600 nm = 600 × 10^{−9} m and 0.50 mm = 0.50 × 10^{−3} m.",
          "Top: 600 × 1.5 = 900, so 900 × 10^{−9} = 9 × 10^{−7}.",
          "9 × 10^{−7} ÷ (5 × 10^{−4}) = 1.8 × 10^{−3} m.",
        ],
      },
      {
        title: "Place the third bright fringe",
        work: ["Bright fringes: y = nβ", "y = 3 × 1.8 = 5.4 mm"],
        why: "A bright fringe forms where the path difference is a whole number of wavelengths. The centre is n = 0.",
        smaller: [
          "The centre is bright, and it counts as number 0.",
          "The first bright fringe is β away, the second 2β and the third 3β.",
          "3 × 1.8 = 5.4.",
        ],
      },
      {
        title: "Place the second dark fringe",
        work: ["Dark fringes: y = (n − [[1|2]])β", "y = 1.5 × 1.8 = 2.7 mm"],
        why: "Dark fringes lie halfway between bright ones. The first is at half a fringe width, so the second is at 1.5β, not 2β.",
        smaller: [
          "The first dark fringe is between bright 0 and bright 1, at 0.5β.",
          "The second is between bright 1 and bright 2, at 1.5β.",
          "1.5 × 1.8 = 2.7.",
        ],
      },
      {
        title: "Subtract",
        work: ["Distance = 5.4 − 2.7 = 2.7 mm"],
        why: "Both fringes are on the same side, so subtract. On opposite sides you would add.",
        smaller: ["Both distances are measured from the centre.", "The gap between them is 3β − 1.5β = 1.5β = 2.7 mm."],
      },
    ],
    answer: "2.7 mm",
    practice: [
      {
        question: "Slits 0.25 mm apart are lit by light of 500 nm. The screen is 1.0 m away. How far from the centre is the fourth bright fringe?",
        options: ["8.0 mm", "2.0 mm", "7.0 mm", "4.0 mm"],
        answerIndex: 0,
        hint: "Find β first. The fourth bright fringe is at 4β.",
        solution: ["β = [[500 × 10^{−9} × 1.0|0.25 × 10^{−3}]] = 2.0 mm", "y = 4 × 2.0 = 8.0 mm"],
      },
      {
        question:
          "Light of 600 nm and 480 nm is used together. The slits are 0.60 mm apart and the screen is 1.5 m away. What is the smallest distance from the centre at which bright fringes of both colours fall together?",
        options: ["1.2 mm", "1.5 mm", "6.0 mm", "7.5 mm"],
        answerIndex: 2,
        hint: "Find the smallest whole numbers n and m with 600n = 480m.",
        solution: [
          "600n = 480m, so [[n|m]] = [[4|5]]",
          "The 4th fringe of 600 nm meets the 5th fringe of 480 nm.",
          "y = [[4 × 600 × 10^{−9} × 1.5|0.60 × 10^{−3}]] = 6.0 mm",
        ],
      },
    ],
  },
  {
    id: "physics-photoelectric",
    subject: "Physics",
    chapter: 11,
    chapterName: "Dual Nature of Radiation and Matter",
    title: "Knock electrons out of a metal",
    question:
      "Light of wavelength 310 nm falls on a metal with a work function of 2.3 eV. Find the stopping potential, the greatest speed of the electrons and the threshold wavelength. Take hc = 1240 eV nm, m = 9.1 × 10^{−31} kg and 1 eV = 1.6 × 10^{−19} J.",
    given: ["λ = 310 nm", "φ = 2.3 eV", "hc = 1240 eV nm"],
    find: "the stopping potential V_{0}, the greatest speed v and the threshold wavelength λ_{0}",
    parts: [
      {
        title: "Find the energy of one photon",
        work: ["E = [[hc|λ]] = [[1240|310]] = 4.0 eV"],
        why: "One photon gives all its energy to one electron. So first find how much one photon carries.",
        smaller: [
          "hc is given in eV nm, so keep λ in nm and the answer comes out in eV.",
          "1240 ÷ 310 = 4.",
          "4.0 eV is more than 2.3 eV, so electrons do come out.",
        ],
      },
      {
        title: "Take away the work function",
        work: ["K_{max} = E − φ = 4.0 − 2.3 = 1.7 eV"],
        why: "This is Einstein's equation. The electron spends φ to escape and keeps the rest as kinetic energy.",
        smaller: [
          "φ is the least energy needed to leave the metal.",
          "Electrons from deeper inside lose more on the way, so 1.7 eV is the greatest value.",
        ],
      },
      {
        title: "Write the stopping potential",
        work: ["eV_{0} = K_{max}", "V_{0} = 1.7 V"],
        why: "The stopping potential is just enough to turn back the fastest electron. In eV, the number is the same.",
        smaller: [
          "An electron that crosses 1 volt gains or loses 1 eV.",
          "To take away 1.7 eV you need 1.7 volts.",
        ],
      },
      {
        title: "Find the greatest speed",
        work: [
          "K_{max} = 1.7 × 1.6 × 10^{−19} = 2.72 × 10^{−19} J",
          "v = \\r{2K/m} = \\r{5.98 × 10^{11}}",
          "v ≈ 7.7 × 10^{5} m/s",
        ],
        why: "For a speed in m/s, the energy must be in joules. Leaving it in eV is the usual mistake.",
        smaller: [
          "Change eV to J by multiplying by 1.6 × 10^{−19}.",
          "From K = [[1|2]]mv^{2}, v^{2} = [[2K|m]].",
          "2 × 2.72 × 10^{−19} ÷ (9.1 × 10^{−31}) = 5.98 × 10^{11}.",
          "Write it as 59.8 × 10^{10}. The square root is 7.73 × 10^{5}.",
        ],
      },
      {
        title: "Find the threshold wavelength",
        work: ["λ_{0} = [[hc|φ]] = [[1240|2.3]] ≈ 539 nm"],
        why: "At the threshold, a photon has just enough energy to free an electron, with nothing left over.",
        smaller: [
          "Set the photon energy equal to φ: [[hc|λ_{0}]] = 2.3 eV.",
          "1240 ÷ 2.3 = 539.",
          "310 nm is shorter than 539 nm, so the photons have enough energy. This agrees with the first part.",
        ],
      },
    ],
    answer: "V_{0} = 1.7 V, v ≈ 7.7 × 10^{5} m/s and λ_{0} ≈ 539 nm",
    practice: [
      {
        question: "Light of 248 nm falls on a metal with a work function of 3.2 eV. What is the stopping potential? Take hc = 1240 eV nm.",
        options: ["5.0 V", "3.2 V", "8.2 V", "1.8 V"],
        answerIndex: 3,
        hint: "1240 ÷ 248 is a whole number.",
        solution: ["E = [[1240|248]] = 5.0 eV", "K_{max} = 5.0 − 3.2 = 1.8 eV", "V_{0} = 1.8 V"],
      },
      {
        question:
          "With light of 310 nm, the stopping potential of a metal is 1.5 V. What is its threshold wavelength? Take hc = 1240 eV nm.",
        options: ["310 nm", "496 nm", "827 nm", "225 nm"],
        answerIndex: 1,
        hint: "Work backwards: φ = E − eV_{0}. Then λ_{0} = [[hc|φ]].",
        solution: ["E = [[1240|310]] = 4.0 eV", "φ = 4.0 − 1.5 = 2.5 eV", "λ_{0} = [[1240|2.5]] = 496 nm"],
      },
    ],
  },
  {
    id: "physics-binding-energy",
    subject: "Physics",
    chapter: 13,
    chapterName: "Nuclei",
    title: "Binding energy of helium",
    question:
      "Find the binding energy and the binding energy per nucleon of ^{4}He. The atomic masses are 4.002603 u for ^{4}He and 1.007825 u for ^{1}H. The neutron mass is 1.008665 u. Take 1 u = 931.5 MeV/c^{2}.",
    given: ["Mass of a ^{4}He atom = 4.002603 u", "Mass of a ^{1}H atom = 1.007825 u", "Mass of a neutron = 1.008665 u"],
    find: "the binding energy, and the binding energy per nucleon",
    parts: [
      {
        title: "Count the particles",
        work: ["^{4}He has 2 protons and 4 − 2 = 2 neutrons."],
        why: "You will compare the nucleus with its separate parts, so you need the full list of parts.",
        smaller: [
          "Helium has atomic number 2, so it has 2 protons.",
          "The mass number 4 counts protons and neutrons together.",
          "So the neutrons are 4 − 2 = 2.",
        ],
      },
      {
        title: "Add the masses of the parts",
        work: [
          "2 × 1.007825 = 2.015650 u",
          "2 × 1.008665 = 2.017330 u",
          "Total = 4.032980 u",
        ],
        why: "Using the mass of ^{1}H instead of a bare proton brings in 2 electrons. They cancel the 2 electrons in the helium atom's mass.",
        smaller: [
          "Multiply each mass by how many there are.",
          "Keep all six decimal places. The answer comes from a small difference, so rounding early spoils it.",
          "Add: 2.015650 + 2.017330 = 4.032980.",
        ],
      },
      {
        title: "Find the mass defect",
        work: ["Δm = 4.032980 − 4.002603 = 0.030377 u"],
        why: "The nucleus is lighter than its parts. The missing mass was released as energy when they joined.",
        smaller: ["Mass of the parts minus mass of the whole atom.", "The result must be positive for a stable nucleus."],
      },
      {
        title: "Change mass into energy",
        work: ["E = 0.030377 × 931.5 ≈ 28.3 MeV", "Per nucleon: 28.3 ÷ 4 ≈ 7.07 MeV"],
        why: "This comes from E = mc^{2}. Energy per nucleon lets you compare how tightly different nuclei are held together.",
        smaller: [
          "1 u of mass is worth 931.5 MeV, so multiply.",
          "0.030377 × 931.5 = 28.296, which rounds to 28.3.",
          "Divide by the number of nucleons, 4: 28.296 ÷ 4 = 7.07.",
        ],
      },
    ],
    answer: "28.3 MeV in all, or 7.07 MeV per nucleon",
    practice: [
      {
        question:
          "Find the binding energy per nucleon of ^{7}Li, which has 3 protons and 4 neutrons. Its atomic mass is 7.016004 u. Use the other masses from the problem above.",
        options: ["39.2 MeV", "9.81 MeV", "5.61 MeV", "13.1 MeV"],
        answerIndex: 2,
        hint: "Add 3 × 1.007825 and 4 × 1.008665, then subtract 7.016004.",
        solution: [
          "Parts: 3.023475 + 4.034660 = 7.058135 u",
          "Δm = 7.058135 − 7.016004 = 0.042131 u",
          "E = 0.042131 × 931.5 ≈ 39.2 MeV",
          "Per nucleon: 39.245 ÷ 7 ≈ 5.61 MeV",
        ],
      },
      {
        question:
          "How much energy is released when two ^{2}H nuclei fuse to make ^{3}He and a neutron? The atomic masses are 2.014102 u for ^{2}H and 3.016029 u for ^{3}He. The neutron mass is 1.008665 u.",
        options: ["3.27 MeV", "32.7 MeV", "0.327 MeV", "6.54 MeV"],
        answerIndex: 0,
        hint: "Energy released = (mass before − mass after) × 931.5 MeV.",
        solution: [
          "Before: 2 × 2.014102 = 4.028204 u",
          "After: 3.016029 + 1.008665 = 4.024694 u",
          "Δm = 4.028204 − 4.024694 = 0.003510 u",
          "Energy = 0.003510 × 931.5 ≈ 3.27 MeV",
        ],
      },
    ],
  },
];
