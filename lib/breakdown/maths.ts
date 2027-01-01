import type { Problem } from "./types";

/** Written for this app. Text uses the markup that components/chapter/Rich.tsx draws. */
export const MATHS_PROBLEMS: Problem[] = [
  {
    id: "maths-determinants",
    subject: "Mathematics",
    chapter: 4,
    chapterName: "Determinants",
    title: "Find three prices with a matrix",
    question:
      "1 pen, 1 notebook and 1 file cost ₹60. 2 pens, 1 notebook and 3 files cost ₹110. 1 pen, 2 notebooks and 1 file cost ₹90. Use the matrix method to find the price of each item.",
    given: ["x + y + z = 60", "2x + y + 3z = 110", "x + 2y + z = 90"],
    find: "x, y and z, the prices of a pen, a notebook and a file",
    parts: [
      {
        title: "Write the equations as AX = B",
        work: [
          { before: "A =", rows: [["1", "1", "1"], ["2", "1", "3"], ["1", "2", "1"]] },
          { before: "X =", rows: [["x"], ["y"], ["z"]], after: "and" },
          { before: "B =", rows: [["60"], ["110"], ["90"]] },
        ],
        why: "One matrix equation holds all three equations. If A has an inverse, X = A^{-1}B gives every price together.",
        smaller: [
          "Each row of A comes from one equation. Read off the numbers in front of x, y and z, in that order.",
          "A letter with no number in front of it counts as 1.",
          "The totals on the right side make the column B.",
          "Check the first row: 1·x + 1·y + 1·z = 60.",
        ],
      },
      {
        title: "Check that A has an inverse",
        work: [
          "|A| = 1(1×1 − 3×2) − 1(2×1 − 3×1) + 1(2×2 − 1×1)",
          "|A| = 1(−5) − 1(−1) + 1(3) = −1",
          "|A| ≠ 0, so A^{-1} exists and there is exactly one solution.",
        ],
        why: "A^{-1} needs a division by |A|, so the method works only when |A| is not zero.",
        smaller: [
          "Expand along the first row. The signs go +, −, +.",
          "For the first entry, hide its row and column. What is left gives 1×1 − 3×2 = −5.",
          "For the second entry: 2×1 − 3×1 = −1. Its sign is −, so it adds 1.",
          "For the third entry: 2×2 − 1×1 = 3.",
          "Add them: −5 + 1 + 3 = −1.",
        ],
      },
      {
        title: "Find adj A from the cofactors",
        work: [
          { before: "Cofactors:", rows: [["−5", "1", "3"], ["1", "0", "−1"], ["2", "−1", "−1"]] },
          { before: "adj A =", rows: [["−5", "1", "2"], ["1", "0", "−1"], ["3", "−1", "−1"]] },
        ],
        why: "adj A is the transpose of the cofactor matrix: rows become columns. Forgetting to transpose is the most common slip here.",
        smaller: [
          "For each entry, hide its row and column and work out the 2 × 2 determinant that is left.",
          "Multiply by the sign pattern + − + / − + − / + − +.",
          "Example: for row 2, column 1, the 2 × 2 determinant is 1×1 − 1×2 = −1. The sign is −, so the cofactor is 1.",
          "Write all nine cofactors, then turn each row into a column.",
        ],
      },
      {
        title: "Find the inverse",
        work: [
          "A^{-1} = [[1|det A]] adj A, with det A = −1",
          { before: "A^{-1} =", rows: [["5", "−1", "−2"], ["−1", "0", "1"], ["−3", "1", "1"]] },
        ],
        why: "Dividing by −1 only changes every sign.",
        smaller: [
          "Here [[1|det A]] = −1.",
          "Multiply every entry of adj A by −1. So −5 becomes 5, 1 becomes −1, and 0 stays 0.",
          "Quick check: row 1 of A^{-1} times column 1 of A is 5×1 − 1×2 − 2×1 = 1, as it should be.",
        ],
      },
      {
        title: "Multiply to get the prices",
        work: [
          "x = 5×60 − 1×110 − 2×90 = 10",
          "y = −1×60 + 0×110 + 1×90 = 30",
          "z = −3×60 + 1×110 + 1×90 = 20",
        ],
        why: "X = A^{-1}B, in that order. BA^{-1} is not even defined here.",
        smaller: [
          "For x, multiply row 1 of A^{-1} by the column B: 300 − 110 − 180 = 10.",
          "For y, use row 2: −60 + 0 + 90 = 30.",
          "For z, use row 3: −180 + 110 + 90 = 20.",
          "Put them back in the second equation: 2×10 + 30 + 3×20 = 110. It works.",
        ],
      },
    ],
    answer: "A pen costs ₹10, a notebook ₹30 and a file ₹20.",
    practice: [
      {
        question: "Use the matrix method to solve:\nx + y + z = 4\nx − y + 2z = 9\n2x + y − z = 0",
        options: ["x = 2, y = 3, z = −1", "x = 2, y = −1, z = 3", "x = −1, y = 2, z = 3", "x = 3, y = −1, z = 2"],
        answerIndex: 1,
        hint: "First show that |A| = 7. Then find the nine cofactors and transpose them.",
        solution: [
          "|A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = −1 + 5 + 3 = 7",
          { before: "adj A =", rows: [["−1", "2", "3"], ["5", "−3", "−1"], ["3", "1", "−2"]] },
          "x = [[−1×4 + 2×9 + 3×0|7]] = [[14|7]] = 2",
          "y = [[5×4 − 3×9 − 1×0|7]] = [[−7|7]] = −1",
          "z = [[3×4 + 1×9 − 2×0|7]] = [[21|7]] = 3",
        ],
      },
      {
        question: "Use the matrix method to solve:\nx + 2y + z = 3\n2x − y + z = 3\nx + y − z = 6",
        options: ["x = 3, y = −2, z = 1", "x = 1, y = 3, z = −2", "x = −2, y = 1, z = 3", "x = 3, y = 1, z = −2"],
        answerIndex: 3,
        hint: "|A| = 9. After you find adj A, work out the three numbers in (adj A)B and divide each by 9.",
        solution: [
          "|A| = 1(1 − 1) − 2(−2 − 1) + 1(2 + 1) = 0 + 6 + 3 = 9",
          { before: "adj A =", rows: [["0", "3", "3"], ["3", "−2", "1"], ["3", "1", "−5"]] },
          "x = [[0×3 + 3×3 + 3×6|9]] = [[27|9]] = 3",
          "y = [[3×3 − 2×3 + 1×6|9]] = [[9|9]] = 1",
          "z = [[3×3 + 1×3 − 5×6|9]] = [[−18|9]] = −2",
        ],
      },
    ],
  },
  {
    id: "maths-differentiability",
    subject: "Mathematics",
    chapter: 5,
    chapterName: "Continuity and Differentiability",
    title: "Join a parabola and a line smoothly",
    question:
      "f(x) = ax^{2} + b for x ≤ 2, and f(x) = 8x − 3 for x > 2. Find a and b so that f is differentiable at x = 2.",
    given: ["f(x) = ax^{2} + b for x ≤ 2", "f(x) = 8x − 3 for x > 2", "f is differentiable at x = 2"],
    find: "a and b",
    parts: [
      {
        title: "Use continuity at x = 2",
        work: ["Left side: a(2)^{2} + b = 4a + b", "Right side: 8×2 − 3 = 13", "So 4a + b = 13. … (1)"],
        why: "A differentiable function must be continuous. So the two pieces must meet at x = 2, with no jump.",
        smaller: [
          "There are two unknowns, so you need two equations. Continuity gives the first.",
          "Coming from the left, use ax^{2} + b. At x = 2 it gives 4a + b.",
          "Coming from the right, use 8x − 3. At x = 2 it gives 13.",
          "For no jump, the two values must be equal.",
        ],
      },
      {
        title: "Find the slope on each side",
        work: ["Left derivative at 2: 2ax = 4a", "Right derivative at 2: 8"],
        why: "Meeting is not enough. A graph can meet at a sharp corner, where no single slope exists.",
        smaller: [
          "Differentiate ax^{2} + b. The constant b disappears and you get 2ax.",
          "Put x = 2: the left slope is 4a.",
          "Differentiate 8x − 3. The slope of the line is 8 everywhere.",
        ],
      },
      {
        title: "Make the slopes equal",
        work: ["4a = 8", "a = 2"],
        why: "f is differentiable at 2 only when the left and right derivatives are equal.",
        smaller: ["Set left slope = right slope: 4a = 8.", "Divide both sides by 4: a = 2."],
      },
      {
        title: "Go back for b, then check",
        work: ["From (1): 4×2 + b = 13, so b = 5", "Check: 2(2)^{2} + 5 = 13 and 8×2 − 3 = 13"],
        why: "The slope equation fixed a. The meeting equation now fixes b.",
        smaller: [
          "Put a = 2 in 4a + b = 13.",
          "This gives 8 + b = 13.",
          "Subtract 8 from both sides: b = 5.",
          "Both pieces give 13 at x = 2 and both slopes are 8, so the join is smooth.",
        ],
      },
    ],
    answer: "a = 2 and b = 5",
    practice: [
      {
        question: "f(x) = x^{2} + px + q for x ≤ 1, and f(x) = 5x + 1 for x > 1. Find p and q so that f is differentiable at x = 1.",
        options: ["p = 3, q = 2", "p = 2, q = 3", "p = 5, q = 0", "p = 3, q = 3"],
        answerIndex: 0,
        hint: "Make the slopes at x = 1 equal first. That equation has only p in it.",
        solution: [
          "Slopes: 2×1 + p = 5, so p = 3",
          "Values: 1 + p + q = 6",
          "1 + 3 + q = 6, so q = 2",
        ],
      },
      {
        question: "f(x) = ax^{3} + b for x ≤ 1, and f(x) = 9x − 2 for x > 1. Find a and b so that f is differentiable at x = 1.",
        options: ["a = 9, b = −2", "a = 4, b = 3", "a = 3, b = 4", "a = 3, b = −2"],
        answerIndex: 2,
        hint: "The derivative of ax^{3} is 3ax^{2}. Match it with the slope of the line at x = 1.",
        solution: ["Slopes: 3a = 9, so a = 3", "Values: a + b = 9 − 2 = 7", "3 + b = 7, so b = 4"],
      },
    ],
  },
  {
    id: "maths-maximum-volume",
    subject: "Mathematics",
    chapter: 6,
    chapterName: "Application of Derivatives",
    title: "Fold the largest open box",
    question:
      "A square sheet of card has side 30 cm. Equal squares are cut from its four corners and the sides are folded up to make an open box. What size of square gives the largest volume, and what is that volume?",
    given: ["Side of the sheet = 30 cm", "Side of each cut square = x cm"],
    find: "x for the largest volume, and that volume",
    parts: [
      {
        title: "Write the volume in terms of x",
        work: ["Height = x, base side = 30 − 2x", "V = x(30 − 2x)^{2}, with 0 < x < 15"],
        why: "Calculus needs one quantity written as a function of one variable. Here every length depends on x.",
        smaller: [
          "When the sides fold up, the height is the side of the cut square, x.",
          "Each edge loses x at both ends, so the base side is 30 − 2x.",
          "Volume = base area × height = (30 − 2x)^{2} × x.",
          "The base must have a positive length, so 30 − 2x > 0, which means x < 15.",
        ],
      },
      {
        title: "Differentiate V",
        work: [
          "[[dV|dx]] = (30 − 2x)^{2} + x · 2(30 − 2x)(−2)",
          "[[dV|dx]] = (30 − 2x)(30 − 2x − 4x) = (30 − 2x)(30 − 6x)",
        ],
        why: "The derivative tells you whether the volume is rising or falling as you cut a bigger square.",
        smaller: [
          "V is a product, x times (30 − 2x)^{2}, so use the product rule.",
          "The derivative of x is 1. This gives the first term, (30 − 2x)^{2}.",
          "By the chain rule, the derivative of (30 − 2x)^{2} is 2(30 − 2x)(−2) = −4(30 − 2x).",
          "Take the common factor (30 − 2x) out.",
        ],
      },
      {
        title: "Find where the derivative is zero",
        work: ["(30 − 2x)(30 − 6x) = 0", "x = 15 or x = 5", "x = 15 leaves no base, so x = 5"],
        why: "At a maximum inside the allowed range, the graph is flat for a moment, so its slope is zero.",
        smaller: [
          "A product is zero when one of its factors is zero.",
          "30 − 2x = 0 gives x = 15. 30 − 6x = 0 gives x = 5.",
          "With x = 15 the base side is 30 − 30 = 0, so there is no box. Reject it.",
        ],
      },
      {
        title: "Prove that it is a maximum",
        work: [
          "[[dV|dx]] = 12x^{2} − 240x + 900",
          "[[d^{2}V|dx^{2}]] = 24x − 240",
          "At x = 5: 24×5 − 240 = −120 < 0, so V is a maximum.",
        ],
        why: "A zero slope could also mean a minimum. A negative second derivative shows that the curve bends downwards, like the top of a hill.",
        smaller: [
          "Multiply out (30 − 2x)(30 − 6x) = 900 − 180x − 60x + 12x^{2}.",
          "Differentiate once more: 24x − 240.",
          "Put x = 5: 120 − 240 = −120. It is negative, so this is a maximum.",
        ],
      },
      {
        title: "Work out the largest volume",
        work: ["V = 5(30 − 10)^{2}", "V = 5 × 400 = 2000 cm^{3}"],
        why: "The question asks for the volume as well as x. Stopping at x = 5 would lose marks.",
        smaller: ["Base side = 30 − 2×5 = 20 cm.", "Base area = 20 × 20 = 400 cm^{2}.", "Volume = 400 × 5 = 2000 cm^{3}."],
      },
    ],
    answer: "Cut squares of side 5 cm. The largest volume is 2000 cm^{3}.",
    practice: [
      {
        question: "An open box is made in the same way from a square sheet of side 24 cm. What is its largest volume?",
        options: ["512 cm^{3}", "1024 cm^{3}", "864 cm^{3}", "1152 cm^{3}"],
        answerIndex: 1,
        hint: "V = x(24 − 2x)^{2}. Its derivative is (24 − 2x)(24 − 6x).",
        solution: [
          "[[dV|dx]] = (24 − 2x)(24 − 6x) = 0 gives x = 4, because x = 12 leaves no base.",
          "[[d^{2}V|dx^{2}]] = 24x − 192, which is −96 at x = 4, so V is a maximum.",
          "V = 4 × 16^{2} = 1024 cm^{3}",
        ],
      },
      {
        question: "An open tank with a square base must hold 32 m^{3} of water. Which size uses the least sheet metal?",
        options: [
          "Base side 2 m, height 8 m",
          "Base side 3.2 m, height 3.125 m",
          "Base side 4 m, height 2 m",
          "Base side 8 m, height 0.5 m",
        ],
        answerIndex: 2,
        hint: "Let the base side be x. Then the height is [[32|x^{2}]], and the metal needed is the base plus four walls.",
        solution: [
          "S = x^{2} + 4x · [[32|x^{2}]] = x^{2} + [[128|x]]",
          "[[dS|dx]] = 2x − [[128|x^{2}]] = 0 gives x^{3} = 64, so x = 4",
          "[[d^{2}S|dx^{2}]] = 2 + [[256|x^{3}]] > 0, so S is a minimum.",
          "Height = [[32|16]] = 2 m",
        ],
      },
    ],
  },
  {
    id: "maths-by-parts",
    subject: "Mathematics",
    chapter: 7,
    chapterName: "Integrals",
    title: "Integrate a product by parts",
    question: "Evaluate ∫_{0}^{1} x e^{2x} dx.",
    given: ["The integrand is x times e^{2x}", "Limits: x = 0 to x = 1"],
    find: "the exact value of the integral",
    parts: [
      {
        title: "Choose u and dv",
        work: ["u = x and dv = e^{2x} dx", "du = dx and v = [[e^{2x}|2]]"],
        why: "x becomes simpler when you differentiate it, and e^{2x} stays easy to integrate. ILATE also puts algebra before exponentials.",
        smaller: [
          "The integral is a product of two different kinds of function, so think of integration by parts.",
          "Choose u as the part that gets simpler when differentiated. x becomes 1.",
          "Integrate the other part: the integral of e^{2x} is [[e^{2x}|2]]. Divide by 2 because of the 2x.",
        ],
      },
      {
        title: "Use the by-parts formula",
        work: ["∫ u dv = uv − ∫ v du", "∫ x e^{2x} dx = [[x e^{2x}|2]] − ∫ [[e^{2x}|2]] dx"],
        why: "The formula swaps a hard integral for an easier one. The x has gone from the integral that is left.",
        smaller: [
          "uv is x times [[e^{2x}|2]].",
          "∫ v du is the integral of [[e^{2x}|2]] dx.",
          "Put a minus sign between them.",
        ],
      },
      {
        title: "Finish the easier integral",
        work: ["∫ [[e^{2x}|2]] dx = [[e^{2x}|4]]", "∫ x e^{2x} dx = [[x e^{2x}|2]] − [[e^{2x}|4]] + C"],
        why: "Integrating e^{2x} divides by 2 again, which turns the 2 below into a 4.",
        smaller: [
          "Take the half outside: [[1|2]] ∫ e^{2x} dx.",
          "That is [[1|2]] × [[e^{2x}|2]] = [[e^{2x}|4]].",
          "Check by differentiating: [[x e^{2x}|2]] gives [[e^{2x}|2]] + x e^{2x}, and [[e^{2x}|4]] gives [[e^{2x}|2]]. Subtract, and x e^{2x} is left.",
        ],
      },
      {
        title: "Put in the limits",
        work: [
          "At x = 1: [[e^{2}|2]] − [[e^{2}|4]] = [[e^{2}|4]]",
          "At x = 0: 0 − [[1|4]] = −[[1|4]]",
          "Value = [[e^{2}|4]] − (−[[1|4]]) = [[e^{2} + 1|4]]",
        ],
        why: "The lower limit does not give zero here, because e^{0} = 1. Many students lose the [[1|4]].",
        smaller: [
          "Upper limit: put x = 1 in both terms. Half of e^{2} minus a quarter of e^{2} is a quarter of e^{2}.",
          "Lower limit: the first term has x, so it is 0. The second is [[e^{0}|4]] = [[1|4]].",
          "Upper minus lower: subtracting −[[1|4]] adds [[1|4]].",
        ],
      },
    ],
    answer: "[[e^{2} + 1|4]], which is about 2.10",
    practice: [
      {
        question: "Evaluate ∫_{0}^{π/2} x cos x dx.",
        options: ["[[π|2]]", "[[π|2]] + 1", "1", "[[π|2]] − 1"],
        answerIndex: 3,
        hint: "Take u = x. Then v = sin x.",
        solution: [
          "∫ x cos x dx = x sin x − ∫ sin x dx = x sin x + cos x + C",
          "At x = [[π|2]]: [[π|2]] × 1 + 0 = [[π|2]]",
          "At x = 0: 0 + 1 = 1",
          "Value = [[π|2]] − 1",
        ],
      },
      {
        question: "Evaluate ∫_{1}^{e} x^{2} log x dx, where log is the natural logarithm.",
        options: ["[[2e^{3} + 1|9]]", "[[2e^{3} − 1|9]]", "[[e^{3} + 1|9]]", "[[e^{3}|3]]"],
        answerIndex: 0,
        hint: "This time take u = log x, because you can differentiate it easily. Then v = [[x^{3}|3]].",
        solution: [
          "∫ x^{2} log x dx = [[x^{3}|3]] log x − ∫ [[x^{2}|3]] dx = [[x^{3}|3]] log x − [[x^{3}|9]] + C",
          "At x = e: [[e^{3}|3]] − [[e^{3}|9]] = [[2e^{3}|9]]",
          "At x = 1: 0 − [[1|9]] = −[[1|9]]",
          "Value = [[2e^{3} + 1|9]]",
        ],
      },
    ],
  },
  {
    id: "maths-area",
    subject: "Mathematics",
    chapter: 8,
    chapterName: "Application of Integrals",
    title: "Area cut off from a parabola",
    question: "Find the area of the region bounded by the parabola y^{2} = 12x and the line x = 3.",
    given: ["Curve: y^{2} = 12x", "Line: x = 3"],
    find: "the area between them",
    parts: [
      {
        title: "Picture the region",
        work: ["The parabola opens to the right from (0, 0).", "The line x = 3 closes it. So x runs from 0 to 3."],
        why: "A rough sketch gives you the limits and shows any symmetry. Draw one before every area question.",
        smaller: [
          "y^{2} is never negative, so 12x cannot be negative. The curve exists only for x ≥ 0.",
          "At x = 0, y = 0. This is the tip of the parabola.",
          "At x = 3, y^{2} = 36, so y = 6 or y = −6.",
          "The region is a shape like the nose of a rocket, closed by the vertical line.",
        ],
      },
      {
        title: "Use symmetry",
        work: ["Area = 2 × (area above the x-axis)", "Above the axis, y = \\r{12x} = 2\\r{3} · \\r{x}"],
        why: "Replacing y by −y gives the same equation, so the lower half is a mirror image of the upper half.",
        smaller: [
          "From y^{2} = 12x, y = +\\r{12x} on top and y = −\\r{12x} below.",
          "Work with the top half only, then double it.",
          "Simplify the root: \\r{12} = \\r{4 × 3} = 2\\r{3}.",
        ],
      },
      {
        title: "Write the integral",
        work: ["Area = 2∫_{0}^{3} 2\\r{3} · \\r{x} dx", "Area = 4\\r{3} ∫_{0}^{3} x^{1/2} dx"],
        why: "The integral adds up thin vertical strips, each of height y and width dx.",
        smaller: [
          "One strip has height 2\\r{3} · \\r{x} and width dx.",
          "Add the strips from x = 0 to x = 3.",
          "Take the constants outside: 2 × 2\\r{3} = 4\\r{3}.",
        ],
      },
      {
        title: "Integrate and put in the limits",
        work: ["∫_{0}^{3} x^{1/2} dx = [[2|3]] × 3^{3/2} = 2\\r{3}", "Area = 4\\r{3} × 2\\r{3} = 24"],
        why: "An area must come out positive. If you get a negative number, check which limit came first.",
        smaller: [
          "Add 1 to the power, then divide by the new power: x^{1/2} becomes [[2|3]] x^{3/2}.",
          "At x = 3, 3^{3/2} = 3\\r{3}, so [[2|3]] × 3\\r{3} = 2\\r{3}. At x = 0 it is 0.",
          "4\\r{3} × 2\\r{3} = 8 × 3 = 24.",
          "Check: the rectangle around the region is 3 by 12, with area 36. An area of 24 fits inside it.",
        ],
      },
    ],
    answer: "24 square units",
    practice: [
      {
        question: "Find the area bounded by the parabola y^{2} = 16x and the line x = 1.",
        options: ["[[8|3]] square units", "8 square units", "[[16|3]] square units", "[[32|3]] square units"],
        answerIndex: 2,
        hint: "Above the x-axis, y = 4\\r{x}. Remember to double the area.",
        solution: ["Area = 2∫_{0}^{1} 4\\r{x} dx", "= 8 × [[2|3]] = [[16|3]]"],
      },
      {
        question: "Find the area enclosed by the ellipse [[x^{2}|25]] + [[y^{2}|9]] = 1.",
        options: ["15π square units", "34π square units", "225π square units", "[[15π|4]] square units"],
        answerIndex: 0,
        hint: "Find the area in the first quadrant, where y = [[3|5]]\\r{25 − x^{2}}, and multiply by 4.",
        solution: [
          "Area = 4∫_{0}^{5} [[3|5]]\\r{25 − x^{2}} dx",
          "∫_{0}^{5} \\r{25 − x^{2}} dx is a quarter of a circle of radius 5, so it is [[25π|4]]",
          "Area = 4 × [[3|5]] × [[25π|4]] = 15π",
        ],
      },
    ],
  },
  {
    id: "maths-linear-de",
    subject: "Mathematics",
    chapter: 9,
    chapterName: "Differential Equations",
    title: "Solve a linear differential equation",
    question: "Solve x[[dy|dx]] + 2y = 5x^{3} for x > 0, given that y = 3 when x = 1.",
    given: ["x[[dy|dx]] + 2y = 5x^{3}", "x > 0", "y = 3 when x = 1"],
    find: "y as a function of x",
    parts: [
      {
        title: "Put it in standard form",
        work: ["Divide by x: [[dy|dx]] + [[2|x]]y = 5x^{2}", "So P = [[2|x]] and Q = 5x^{2}"],
        why: "The method works only when [[dy|dx]] stands alone. If you read P before dividing, everything after it goes wrong.",
        smaller: [
          "The pattern you want is [[dy|dx]] + Py = Q.",
          "Divide all three terms by x. You can, because x is not 0.",
          "P is whatever multiplies y. Q is the right side.",
        ],
      },
      {
        title: "Find the integrating factor",
        work: ["IF = e^{∫ P dx} = e^{2 log x}", "IF = x^{2}"],
        why: "Multiplying by this factor turns the left side into the derivative of one product, which is easy to integrate.",
        smaller: [
          "∫ [[2|x]] dx = 2 log x. There is no need for |x|, because x > 0.",
          "2 log x = log x^{2}.",
          "e and log undo each other, so e^{log x^{2}} = x^{2}.",
        ],
      },
      {
        title: "Multiply and integrate",
        work: ["[[d|dx]](x^{2}y) = x^{2} × 5x^{2} = 5x^{4}", "x^{2}y = x^{5} + C"],
        why: "The standard result is y × IF = ∫ Q × IF dx + C. Add C now, before you divide.",
        smaller: [
          "Multiply the standard form by x^{2}: x^{2}[[dy|dx]] + 2xy = 5x^{4}.",
          "By the product rule, the left side is exactly the derivative of x^{2}y.",
          "Integrate both sides: ∫ 5x^{4} dx = x^{5}.",
        ],
      },
      {
        title: "Use the given point to find C",
        work: ["x = 1, y = 3: 1 × 3 = 1 + C", "C = 2"],
        why: "The general solution is a whole family of curves. The given point picks one of them.",
        smaller: ["Put x = 1 and y = 3 in x^{2}y = x^{5} + C.", "Left side: 1 × 3 = 3. Right side: 1 + C.", "So C = 2."],
      },
      {
        title: "Write y, then check",
        work: [
          "y = x^{3} + [[2|x^{2}]]",
          "[[dy|dx]] = 3x^{2} − [[4|x^{3}]]",
          "x[[dy|dx]] + 2y = 3x^{3} − [[4|x^{2}]] + 2x^{3} + [[4|x^{2}]] = 5x^{3}",
        ],
        why: "You can always test a solution by putting it back. It takes a few lines and catches most slips.",
        smaller: [
          "Divide x^{2}y = x^{5} + 2 by x^{2}. Divide both terms on the right.",
          "[[x^{5}|x^{2}]] = x^{3}, and the other term is [[2|x^{2}]].",
          "At x = 1, y = 1 + 2 = 3, as given.",
        ],
      },
    ],
    answer: "y = x^{3} + [[2|x^{2}]]",
    practice: [
      {
        question: "Solve x[[dy|dx]] + y = 3x^{2} for x > 0, given that y = 4 when x = 1.",
        options: ["y = x^{2} + 3", "y = x^{2} + [[3|x]]", "y = 3x + [[1|x]]", "y = x^{3} + 3"],
        answerIndex: 1,
        hint: "After dividing by x, P = [[1|x]], so the integrating factor is x.",
        solution: [
          "[[dy|dx]] + [[1|x]]y = 3x, so IF = x",
          "xy = ∫ 3x^{2} dx = x^{3} + C",
          "x = 1, y = 4 gives C = 3",
          "y = x^{2} + [[3|x]]",
        ],
      },
      {
        question: "Solve [[dy|dx]] + 2y = 3e^{x}, given that y = 3 when x = 0.",
        options: ["y = 3e^{x}", "y = e^{x} + 2e^{2x}", "y = e^{x} + 2", "y = e^{x} + 2e^{−2x}"],
        answerIndex: 3,
        hint: "P = 2, so the integrating factor is e^{2x}. Divide C by it too at the end.",
        solution: [
          "IF = e^{2x}",
          "y e^{2x} = ∫ 3e^{3x} dx = e^{3x} + C",
          "x = 0, y = 3 gives C = 2",
          "y = e^{x} + 2e^{−2x}",
        ],
      },
    ],
  },
  {
    id: "maths-triangle-area",
    subject: "Mathematics",
    chapter: 10,
    chapterName: "Vector Algebra",
    title: "Area of a triangle in space",
    question: "Use vectors to find the area of the triangle with vertices A(1, 0, 2), B(2, 2, 4) and C(3, 0, 4).",
    given: ["A(1, 0, 2)", "B(2, 2, 4)", "C(3, 0, 4)"],
    find: "the area of triangle ABC",
    parts: [
      {
        title: "Find two sides from the same corner",
        work: ["**AB** = B − A = î + 2ĵ + 2k̂", "**AC** = C − A = 2î + 2k̂"],
        why: "Two sides that start at the same corner describe the whole triangle.",
        smaller: [
          "Subtract the first point from the second: end minus start.",
          "**AB**: (2 − 1, 2 − 0, 4 − 2) = (1, 2, 2).",
          "**AC**: (3 − 1, 0 − 0, 4 − 2) = (2, 0, 2).",
          "The ĵ part of **AC** is 0. Keep the 0 for the next part.",
        ],
      },
      {
        title: "Take the cross product",
        work: [
          { before: "**AB** × **AC** =", rows: [["î", "ĵ", "k̂"], ["1", "2", "2"], ["2", "0", "2"]], bars: true },
          "= î(2×2 − 2×0) − ĵ(1×2 − 2×2) + k̂(1×0 − 2×2)",
          "= 4î + 2ĵ − 4k̂",
        ],
        why: "The length of the cross product is the area of the parallelogram on these two sides.",
        smaller: [
          "î: hide its column. 2×2 − 2×0 = 4.",
          "ĵ: 1×2 − 2×2 = −2. The middle term has a minus sign, so it becomes +2.",
          "k̂: 1×0 − 2×2 = −4.",
          "Check: the result must be perpendicular to **AB**. 4×1 + 2×2 − 4×2 = 0, so it is.",
        ],
      },
      {
        title: "Find its length",
        work: ["|**AB** × **AC**| = \\r{4^{2} + 2^{2} + (−4)^{2}}", "= \\r{36} = 6"],
        why: "An area is a number, so you need the length of the vector, not the vector itself.",
        smaller: ["Square each part: 16, 4 and 16.", "Add them: 36.", "Take the square root: 6."],
      },
      {
        title: "Take half",
        work: ["Area = [[1|2]] × 6 = 3"],
        why: "The diagonal of the parallelogram cuts it into two equal triangles. Forgetting the half is the usual mistake.",
        smaller: ["The parallelogram has area 6.", "The triangle is half of it: 6 ÷ 2 = 3."],
      },
    ],
    answer: "3 square units",
    practice: [
      {
        question: "Find the area of the parallelogram with adjacent sides **a** = 2î + ĵ + 2k̂ and **b** = 4î + 2k̂.",
        options: ["3 square units", "12 square units", "6 square units", "36 square units"],
        answerIndex: 2,
        hint: "A parallelogram needs the full length of **a** × **b**, not half of it.",
        solution: [
          "**a** × **b** = î(1×2 − 2×0) − ĵ(2×2 − 2×4) + k̂(2×0 − 1×4)",
          "= 2î + 4ĵ − 4k̂",
          "Area = \\r{4 + 16 + 16} = 6",
        ],
      },
      {
        question: "Find the area of the triangle with vertices A(2, 1, 0), B(4, 3, 1) and C(2, 5, 4).",
        options: ["12 square units", "6 square units", "3 square units", "24 square units"],
        answerIndex: 1,
        hint: "**AB** = (2, 2, 1) and **AC** = (0, 4, 4).",
        solution: [
          "**AB** × **AC** = î(2×4 − 1×4) − ĵ(2×4 − 1×0) + k̂(2×4 − 2×0)",
          "= 4î − 8ĵ + 8k̂",
          "Length = \\r{16 + 64 + 64} = 12",
          "Area = [[12|2]] = 6",
        ],
      },
    ],
  },
  {
    id: "maths-skew-lines",
    subject: "Mathematics",
    chapter: 11,
    chapterName: "Three Dimensional Geometry",
    title: "Shortest distance between two lines",
    question:
      "Find the shortest distance between the lines\n**r** = (î + 2ĵ + k̂) + λ(î + 2ĵ + 2k̂) and\n**r** = (4î + 4ĵ − k̂) + μ(î + k̂).",
    given: ["**a**_{1} = (1, 2, 1) and **b**_{1} = (1, 2, 2)", "**a**_{2} = (4, 4, −1) and **b**_{2} = (1, 0, 1)"],
    find: "the shortest distance d between the lines",
    parts: [
      {
        title: "Read off the points and directions",
        work: [
          "**a**_{2} − **a**_{1} = (4 − 1, 4 − 2, −1 − 1) = (3, 2, −2)",
          "**b**_{1} and **b**_{2} are not parallel, so use the skew-lines formula.",
        ],
        why: "Parallel lines need a different formula, so compare the directions before you start.",
        smaller: [
          "In **r** = **a** + λ**b**, **a** is a point on the line and **b** is its direction.",
          "The second direction has no ĵ part, so **b**_{2} = (1, 0, 1).",
          "If the lines were parallel, (1, 2, 2) would be a multiple of (1, 0, 1). It is not.",
          "Subtract the points: this vector joins one line to the other.",
        ],
      },
      {
        title: "Find the common perpendicular",
        work: [
          { before: "**b**_{1} × **b**_{2} =", rows: [["î", "ĵ", "k̂"], ["1", "2", "2"], ["1", "0", "1"]], bars: true },
          "= 2î + ĵ − 2k̂",
        ],
        why: "The shortest path between two skew lines meets both at right angles. The cross product points along that path.",
        smaller: [
          "î: 2×1 − 2×0 = 2.",
          "ĵ: 1×1 − 2×1 = −1, and the minus sign in front makes it +1.",
          "k̂: 1×0 − 2×1 = −2.",
        ],
      },
      {
        title: "Find its length",
        work: ["|**b**_{1} × **b**_{2}| = \\r{2^{2} + 1^{2} + (−2)^{2}} = \\r{9} = 3"],
        why: "Dividing by this length later turns the perpendicular into a direction of length 1.",
        smaller: ["Square the parts: 4, 1 and 4.", "Their sum is 9, and its square root is 3."],
      },
      {
        title: "Project the joining vector",
        work: [
          "(**b**_{1} × **b**_{2}) · (**a**_{2} − **a**_{1}) = 2×3 + 1×2 + (−2)×(−2) = 12",
          "d = [[12|3]] = 4",
        ],
        why: "The joining vector is usually slanted. Only its part along the common perpendicular counts as the shortest distance.",
        smaller: [
          "Multiply matching parts of (2, 1, −2) and (3, 2, −2): 6, 2 and 4.",
          "Add them: 12. If this were negative, you would drop the sign, because a distance is never negative.",
          "Divide by the length from the last part: 12 ÷ 3 = 4.",
        ],
      },
    ],
    answer: "4 units",
    practice: [
      {
        question:
          "Find the shortest distance between **r** = ĵ + λ(2î + ĵ + 2k̂) and **r** = (2î + 4ĵ + k̂) + μ(2î + k̂).",
        options: ["6 units", "3 units", "[[2|3]] units", "2 units"],
        answerIndex: 3,
        hint: "**a**_{2} − **a**_{1} = (2, 3, 1). The cross product of the directions has length 3.",
        solution: [
          "**b**_{1} × **b**_{2} = î + 2ĵ − 2k̂, with length \\r{1 + 4 + 4} = 3",
          "Dot product with (2, 3, 1): 1×2 + 2×3 − 2×1 = 6",
          "d = [[6|3]] = 2",
        ],
      },
      {
        question:
          "These lines are parallel. Find the distance between them:\n**r** = (î + k̂) + λ(2î + 2ĵ + k̂) and **r** = (4î + 4k̂) + μ(2î + 2ĵ + k̂).",
        options: ["3 units", "9 units", "3\\r{2} units", "1 unit"],
        answerIndex: 0,
        hint: "For parallel lines, d is the length of **b** × (**a**_{2} − **a**_{1}) divided by the length of **b**.",
        solution: [
          "**a**_{2} − **a**_{1} = (3, 0, 3) and **b** = (2, 2, 1), with length \\r{4 + 4 + 1} = 3",
          "**b** × (**a**_{2} − **a**_{1}) = 6î − 3ĵ − 6k̂, with length \\r{36 + 9 + 36} = 9",
          "d = [[9|3]] = 3",
        ],
      },
    ],
  },
  {
    id: "maths-linear-programming",
    subject: "Mathematics",
    chapter: 12,
    chapterName: "Linear Programming",
    title: "Plan the best day at a workshop",
    question:
      "A workshop makes trays and photo frames. A tray needs 2 hours on a machine and a frame needs 1 hour. The machine can run for 60 hours, and at most 40 items can be sold. The profit is ₹50 on a tray and ₹40 on a frame. How many of each should it make for the largest profit?",
    given: ["Machine time: 2 h for a tray, 1 h for a frame, 60 h in all", "At most 40 items", "Profit: ₹50 for a tray, ₹40 for a frame"],
    find: "the number of trays x and frames y that make the profit Z largest",
    parts: [
      {
        title: "Turn the story into inequalities",
        work: ["Maximise Z = 50x + 40y", "2x + y ≤ 60 (machine hours)", "x + y ≤ 40 (items sold)", "x ≥ 0, y ≥ 0"],
        why: "Each limit in the story becomes one inequality. x and y count things, so they cannot be negative.",
        smaller: [
          "Name the unknowns first: x trays and y frames.",
          "x trays use 2x hours and y frames use y hours. Together they cannot pass 60.",
          "The number of items is x + y, and it cannot pass 40.",
          "x trays earn 50x and y frames earn 40y.",
        ],
      },
      {
        title: "Draw the lines and find the region",
        work: [
          "2x + y = 60 passes through (30, 0) and (0, 60)",
          "x + y = 40 passes through (40, 0) and (0, 40)",
          "(0, 0) satisfies both limits, so the region is on the origin's side of both lines.",
        ],
        why: "Every point in the shared region is a plan that the workshop can carry out.",
        smaller: [
          "For each line, put y = 0 to get one point and x = 0 to get another. Join them.",
          "Test (0, 0) in 2x + y ≤ 60: 0 ≤ 60 is true, so shade that side.",
          "Test (0, 0) in x + y ≤ 40: 0 ≤ 40 is true as well.",
          "Keep only the part where both shadings overlap, with x ≥ 0 and y ≥ 0.",
        ],
      },
      {
        title: "Find the corner points",
        work: [
          "Where the lines cross: (2x + y) − (x + y) = 60 − 40, so x = 20 and y = 20",
          "Corners: (0, 0), (30, 0), (20, 20) and (0, 40)",
        ],
        why: "For a linear profit over a closed region, the largest value is always at a corner.",
        smaller: [
          "Subtract the equations: y cancels and x = 20 is left.",
          "Put x = 20 in x + y = 40 to get y = 20.",
          "On the x-axis the nearer line is the first one, at 30. The point (40, 0) breaks the machine limit.",
          "On the y-axis the nearer line is the second one, at 40.",
        ],
      },
      {
        title: "Test the profit at each corner",
        work: [
          "(0, 0): Z = 0",
          "(30, 0): Z = 50×30 + 40×0 = 1500",
          "(20, 20): Z = 50×20 + 40×20 = 1800",
          "(0, 40): Z = 50×0 + 40×40 = 1600",
        ],
        why: "The region is closed on all sides, so the largest of these values is the true maximum.",
        smaller: [
          "Put each corner into Z = 50x + 40y.",
          "At (20, 20): 1000 + 800 = 1800.",
          "Compare the four values. 1800 is the largest.",
          "Check the limits at (20, 20): the machine runs 2×20 + 20 = 60 hours, and there are 40 items.",
        ],
      },
    ],
    answer: "Make 20 trays and 20 frames, for a profit of ₹1800.",
    practice: [
      {
        question: "Maximise Z = 3x + 5y subject to x + y ≤ 10, x + 3y ≤ 18, x ≥ 0 and y ≥ 0.",
        options: ["30 at (10, 0)", "38 at (6, 4)", "50 at (0, 10)", "30 at (0, 6)"],
        answerIndex: 1,
        hint: "Subtract the two equations to find where the lines cross. Then test all four corners.",
        solution: [
          "The lines cross where 2y = 8, so y = 4 and x = 6",
          "Corners: (0, 0), (10, 0), (6, 4) and (0, 6)",
          "Z = 0, 30, 38 and 30",
          "The maximum is 38 at (6, 4). The point (0, 10) is outside the region.",
        ],
      },
      {
        question: "Minimise Z = 4x + 3y subject to 2x + y ≥ 8, x + y ≥ 5, x ≥ 0 and y ≥ 0.",
        options: ["15 at (0, 5)", "20 at (5, 0)", "24 at (0, 8)", "18 at (3, 2)"],
        answerIndex: 3,
        hint: "Both limits say ≥, so the region is away from the origin. Its corners are (0, 8), (3, 2) and (5, 0).",
        solution: [
          "The lines cross at x = 3, y = 2",
          "Z at (0, 8) is 24, at (3, 2) is 18 and at (5, 0) is 20",
          "The region is open, so check further: 4x + 3y = (2x + y) + 2(x + y) ≥ 8 + 10 = 18",
          "So the minimum is 18 at (3, 2). The point (0, 5) breaks 2x + y ≥ 8.",
        ],
      },
    ],
  },
  {
    id: "maths-bayes",
    subject: "Mathematics",
    chapter: 13,
    chapterName: "Probability",
    title: "Trace a faulty bulb with Bayes' theorem",
    question:
      "In a factory, machine A makes 60% of the bulbs and machine B makes 40%. Of A's bulbs, 2% are faulty. Of B's bulbs, 5% are faulty. A bulb is picked at random and it is faulty. What is the probability that machine B made it?",
    given: ["P(A) = 0.6 and P(B) = 0.4", "P(F|A) = 0.02", "P(F|B) = 0.05"],
    find: "P(B|F), the chance that B made it, given that it is faulty",
    parts: [
      {
        title: "Name the events",
        work: ["A: machine A made the bulb. B: machine B made it. F: the bulb is faulty.", "You know P(F|B). You want P(B|F)."],
        why: "These two look alike but ask opposite questions. Seeing that the condition is turned round tells you to use Bayes' theorem.",
        smaller: [
          "Read P(F|B) as: if B made it, how likely is a fault? The question gives this, 5%.",
          "Read P(B|F) as: if it is faulty, how likely is it that B made it? This is what you want.",
          "Every bulb comes from A or B, never both, so P(A) + P(B) = 1.",
        ],
      },
      {
        title: "Find the chance of each faulty route",
        work: ["From A and faulty: 0.6 × 0.02 = 0.012", "From B and faulty: 0.4 × 0.05 = 0.020"],
        why: "P(A and F) = P(A) × P(F|A). These are the two branches of a tree diagram that end in a faulty bulb.",
        smaller: [
          "Imagine 1000 bulbs. A makes 600 and B makes 400.",
          "2% of 600 is 12 faulty bulbs from A.",
          "5% of 400 is 20 faulty bulbs from B.",
        ],
      },
      {
        title: "Add the routes",
        work: ["P(F) = 0.012 + 0.020 = 0.032"],
        why: "This is the theorem of total probability. A faulty bulb must come by one route or the other.",
        smaller: ["Out of 1000 bulbs, 12 + 20 = 32 are faulty.", "So P(F) = 32 ÷ 1000 = 0.032."],
      },
      {
        title: "Use Bayes' theorem",
        work: ["P(B|F) = [[P(B) × P(F given B)|P(F)]]", "= [[0.020|0.032]] = [[5|8]] = 0.625"],
        why: "B makes fewer bulbs, but it makes most of the faulty ones. So the fault makes B more likely than its 40% share.",
        smaller: [
          "Only the 32 faulty bulbs matter now, because you already know that the bulb is faulty.",
          "20 of those 32 came from B.",
          "[[20|32]] = [[5|8]]. Divide top and bottom by 4.",
        ],
      },
    ],
    answer: "[[5|8]], or 62.5%",
    practice: [
      {
        question:
          "Bag I has 3 red and 2 black balls. Bag II has 1 red and 4 black balls. A bag is chosen at random and one ball is drawn. It is red. What is the probability that it came from Bag I?",
        options: ["[[3|5]]", "[[1|2]]", "[[3|4]]", "[[3|10]]"],
        answerIndex: 2,
        hint: "Each bag has probability [[1|2]]. Find the chance of red by each route first.",
        solution: [
          "Bag I and red: [[1|2]] × [[3|5]] = [[3|10]]",
          "Bag II and red: [[1|2]] × [[1|5]] = [[1|10]]",
          "P(red) = [[4|10]]",
          "P(Bag I given red) = [[3|10]] ÷ [[4|10]] = [[3|4]]",
        ],
      },
      {
        question:
          "1% of people in a town have an illness. A test is positive for 90% of people who have it, and for 5% of people who do not. A person tests positive. What is the probability that the person has the illness?",
        options: ["[[2|13]]", "[[9|10]]", "[[1|100]]", "[[11|13]]"],
        answerIndex: 0,
        hint: "Imagine 10,000 people. 100 have the illness and 9,900 do not. Count the positive tests in each group.",
        solution: [
          "Ill and positive: 0.01 × 0.90 = 0.009",
          "Not ill and positive: 0.99 × 0.05 = 0.0495",
          "P(positive) = 0.0585",
          "P(ill given positive) = [[0.009|0.0585]] = [[2|13]], about 15%",
        ],
      },
    ],
  },
];
