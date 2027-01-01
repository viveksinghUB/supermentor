import type { RichChapter } from "./types";

export const TRIGONOMETRY_CHAPTER: RichChapter = {
  id: "c10m-08",
  tagline: "How tall is a tower you cannot climb? Stand back, measure one angle, and a triangle tells you the rest.",
  hero: "trig-hero",
  book: { label: "NCERT Mathematics, Class 10, Chapter 8", url: "https://ncert.nic.in/textbook.php?jemh1=8-14" },
  sections: [
    {
      id: "ratios",
      title: "Three sides, six ratios",
      goal: "name the sides of a right triangle and write its six ratios.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          body: [
            "Trigonometry links the **angles** of a triangle to the **lengths** of its sides. In this chapter every triangle has one right angle.",
            "Pick one of the two smaller angles and stand there. We will call it *A*. The three sides now get names, as seen from where you stand.",
          ],
        },
        {
          type: "terms",
          items: [
            { term: "Hypotenuse", meaning: "The longest side. It faces the right angle, and it never changes its name." },
            { term: "Opposite side", meaning: "The side across from angle *A*. It does not touch *A*." },
            { term: "Adjacent side", meaning: "The side that joins angle *A* to the right angle." },
          ],
        },
        {
          type: "figure",
          id: "trig-sides",
          caption: "Stand at *A*, then at *C*, and watch the names swap. Then change only the size. The sides grow, but the ratio stays still.",
        },
        {
          type: "formula",
          lines: [
            "sin *A* = [[opposite|hypotenuse]]",
            "cos *A* = [[adjacent|hypotenuse]]",
            "tan *A* = [[opposite|adjacent]] = [[sin *A*|cos *A*]]",
          ],
          note: "sin, cos and tan are short for sine, cosine and tangent.",
        },
        {
          type: "callout",
          tone: "why",
          title: "Size does not matter",
          body: [
            "Two right triangles that share the same angle *A* also share their third angle. So they are similar, and their sides are in the same proportion.",
            "That is why sin *A* depends on the angle alone. A triangle in your notebook and a triangle as big as a tower give the same value.",
          ],
        },
        {
          type: "text",
          body: ["The other three ratios are the first three turned upside down. They are called **reciprocals**."],
        },
        {
          type: "formula",
          lines: [
            "cosec *A* = [[1|sin *A*]]   sec *A* = [[1|cos *A*]]",
            "cot *A* = [[1|tan *A*]] = [[cos *A*|sin *A*]]",
          ],
        },
        {
          type: "callout",
          tone: "mistake",
          title: "sin A is not “sin times A”",
          body: ["sin *A* is one number. You cannot split it, so sin (*A* + *B*) is not the same as sin *A* + sin *B*. On its own, “sin” means nothing."],
        },
      ],
      checks: [
        {
          prompt: "In triangle *PQR*, the right angle is at *Q*. Seen from angle *P*, which side is opposite?",
          options: ["*PQ*", "*QR*", "*PR*", "There is none"],
          answerIndex: 1,
          why: "*QR* is the only side that does not touch *P*, so it is opposite.",
          traps: {
            0: "*PQ* touches *P*. It joins *P* to the right angle, so it is the adjacent side.",
            2: "*PR* faces the right angle, so it is the hypotenuse.",
            3: "Every angle has a side across from it. Find the side without the letter *P*.",
          },
        },
        {
          prompt: "Every side of a right triangle is made three times as long. What happens to cos *A*?",
          options: ["It becomes 3 times as big", "It becomes [[1|3]] as big", "It stays the same", "It becomes 9 times as big"],
          answerIndex: 2,
          why: "Both sides in the ratio grow by 3, and the 3 cancels. The angle has not changed.",
          traps: {
            0: "The sides grow 3 times. The ratio divides one side by another, so the 3 cancels.",
            1: "Nothing makes the ratio smaller. Both sides grow together.",
            3: "9 is how the area grows. cos *A* compares two lengths.",
          },
        },
        {
          prompt: "Which one is equal to sec *A*?",
          options: ["[[1|sin *A*]]", "[[1|cos *A*]]", "[[1|tan *A*]]", "[[sin *A*|cos *A*]]"],
          answerIndex: 1,
          why: "sec goes with cos, and cosec goes with sin. Each pair has exactly one “co”.",
          traps: {
            0: "That is cosec *A*. Each pair has exactly one “co”: sec with cos, cosec with sin.",
            2: "That is cot *A*.",
            3: "That is tan *A*.",
          },
        },
      ],
    },
    {
      id: "one-to-all",
      title: "One ratio gives you all six",
      goal: "start from a single ratio and work out the other five.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          body: [
            "A ratio tells you two sides of the triangle. Pythagoras’ theorem gives you the third. After that, every ratio can be read from the picture.",
          ],
        },
        {
          type: "formula",
          lines: ["(hypotenuse)^{2} = (opposite)^{2} + (adjacent)^{2}"],
        },
        {
          type: "worked",
          title: "From cos to sin and tan",
          question: "cos *A* = [[20|29]]. Find sin *A* and tan *A*.",
          figure: "trig-missing-side",
          steps: [
            { say: "cos is adjacent over hypotenuse. Let the adjacent side be 20*k* and the hypotenuse 29*k*, for some positive number *k*." },
            { say: "Use Pythagoras’ theorem for the opposite side.", work: "(29*k*)^{2} − (20*k*)^{2} = 841*k*^{2} − 400*k*^{2} = 441*k*^{2}" },
            { say: "Take the positive root, because a length is positive.", work: "opposite = 21*k*" },
            { say: "Write each ratio. The *k* cancels.", work: "sin *A* = [[21*k*|29*k*]]   tan *A* = [[21*k*|20*k*]]" },
          ],
          answer: "sin *A* = [[21|29]] and tan *A* = [[21|20]].",
        },
        {
          type: "callout",
          tone: "why",
          title: "Why we write k",
          body: ["cos *A* = [[20|29]] does not say that the sides *are* 20 and 29. They could be 40 and 58. The letter *k* stands for that unknown scale."],
        },
        {
          type: "callout",
          tone: "exam",
          title: "Check your answer in two seconds",
          body: ["The hypotenuse is the longest side. So sin and cos of an acute angle are always less than 1, and sec and cosec are always more than 1. If you get sin *A* = [[29|21]], you have flipped it."],
        },
      ],
      checks: [
        {
          prompt: "tan *A* = [[12|35]]. What is the hypotenuse if the opposite side is 12 cm?",
          options: ["23 cm", "37 cm", "47 cm", "\\r{1081} cm"],
          answerIndex: 1,
          why: "12^{2} + 35^{2} = 144 + 1225 = 1369, and 37^{2} = 1369.",
          traps: {
            0: "You subtracted the sides. Square them first, then add.",
            2: "You added the sides. Square them first, add, then take the root.",
            3: "You subtracted the squares. The hypotenuse is the longest side, so add them.",
          },
        },
        {
          prompt: "Which value is impossible when *A* is acute?",
          options: ["tan *A* = 5", "sin *A* = 1.2", "sec *A* = 3", "cos *A* = 0.01"],
          answerIndex: 1,
          why: "sin is opposite over hypotenuse, and the hypotenuse is the longest side. So sin cannot be more than 1.",
          traps: {
            0: "tan compares the two shorter sides, so it can be any positive number.",
            2: "sec is hypotenuse over adjacent, so it is always more than 1.",
            3: "A very small cos is fine. It means the angle is close to 90°.",
          },
        },
      ],
    },
    {
      id: "special-angles",
      title: "The angles worth knowing by heart",
      goal: "build the values for 0°, 30°, 45°, 60° and 90° instead of only memorising them.",
      minutes: 12,
      blocks: [
        {
          type: "text",
          body: ["You do not need a calculator for five special angles. Three of them come from folding two simple shapes in half."],
        },
        {
          type: "figure",
          id: "trig-halves",
          caption: "A square cut along its diagonal gives 45°. An equilateral triangle cut down the middle gives 30° and 60°.",
        },
        {
          type: "text",
          body: [
            "**45°.** In the half-square both short sides are *a*. By Pythagoras’ theorem the long side is *a*\\r{2}. So sin 45° = [[1|\\r{2}]], cos 45° = [[1|\\r{2}]] and tan 45° = 1.",
            "**30° and 60°.** In the half-triangle the sides are *a*, *a*\\r{3} and 2*a*. Stand at 60° and the opposite side is *a*\\r{3}, so sin 60° = [[\\r{3}|2]]. Stand at 30° and the opposite side is *a*, so sin 30° = [[1|2]].",
            "**0° and 90°.** Here the triangle folds flat, so we watch what the sides approach. Move the angle all the way to each end.",
          ],
        },
        {
          type: "figure",
          id: "trig-sweep",
          caption: "The long side is fixed at 1. So the height *is* sin *A*, and the base *is* cos *A*.",
        },
        {
          type: "figure",
          id: "trig-table",
          caption: "Hide the table, say each value aloud, then tap to check.",
        },
        {
          type: "callout",
          tone: "why",
          title: "A pattern to remember",
          body: [
            "For sin, write \\r{0}, \\r{1}, \\r{2}, \\r{3}, \\r{4} and divide each by 2. You get 0, [[1|2]], [[1|\\r{2}]], [[\\r{3}|2]] and 1.",
            "cos is the same row read backwards. tan is sin divided by cos.",
          ],
        },
        {
          type: "callout",
          tone: "mistake",
          title: "“Not defined” is an answer",
          body: ["tan 90° would mean [[1|0]], and you cannot divide by 0. Write “not defined”. Do not write 0."],
        },
      ],
      checks: [
        {
          prompt: "What is sin 30° + cos 60°?",
          options: ["[[1|2]]", "1", "\\r{3}", "0"],
          answerIndex: 1,
          why: "Both values are [[1|2]], so the sum is 1.",
          traps: {
            0: "That is only one of the two values. Add them both.",
            2: "You used [[\\r{3}|2]] for each. That is sin 60° and cos 30°.",
            3: "Both values are positive, so the sum cannot be 0.",
          },
        },
        {
          prompt: "As *A* grows from 0° to 90°, what happens?",
          options: ["sin *A* and cos *A* both grow", "sin *A* grows and cos *A* shrinks", "sin *A* shrinks and cos *A* grows", "Neither one changes"],
          answerIndex: 1,
          why: "The height rises towards 1 while the base closes to 0.",
          traps: {
            0: "Watch the base in the moving picture. It closes up as the angle opens.",
            2: "That is what happens when the angle closes from 90° back to 0°.",
            3: "The ratios stay fixed when the *size* changes. Here the *angle* is changing.",
          },
        },
        {
          prompt: "Which of these is not defined?",
          options: ["cot 90°", "sec 0°", "cosec 0°", "tan 0°"],
          answerIndex: 2,
          why: "cosec 0° = [[1|sin 0°]] = [[1|0]], and you cannot divide by 0.",
          traps: {
            0: "cot 90° = [[cos 90°|sin 90°]] = [[0|1]] = 0. That is fine.",
            1: "sec 0° = [[1|cos 0°]] = [[1|1]] = 1. That is fine.",
            3: "tan 0° = [[0|1]] = 0. That is fine.",
          },
        },
      ],
    },
    {
      id: "find-sides",
      title: "Find a length you cannot measure",
      goal: "choose the right ratio and use it to find a side or an angle.",
      minutes: 8,
      blocks: [
        {
          type: "text",
          body: ["This is what trigonometry is for. If you know one side and one acute angle, you can find the rest. The only skill is choosing the ratio."],
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Draw the triangle and mark the right angle.",
            "Name the side you **know** and the side you **want**.",
            "Choose the ratio that uses exactly those two sides.",
            "Put in the value and solve.",
          ],
        },
        {
          type: "worked",
          title: "A ladder on a wall",
          question: "A 6 m ladder leans on a wall and makes 60° with the ground. How high does it reach, and how far is its foot from the wall?",
          figure: "trig-ladder",
          steps: [
            { say: "The ladder is the hypotenuse. The height is opposite the 60° angle. Opposite and hypotenuse means sin.", work: "sin 60° = [[height|6]]" },
            { say: "Put in sin 60° = [[\\r{3}|2]].", work: "height = 6 × [[\\r{3}|2]] = 3\\r{3} m ≈ 5.2 m" },
            { say: "The distance along the ground is adjacent. Adjacent and hypotenuse means cos.", work: "distance = 6 × cos 60° = 6 × [[1|2]] = 3 m" },
            { say: "Check with Pythagoras’ theorem.", work: "(3\\r{3})^{2} + 3^{2} = 27 + 9 = 36 = 6^{2}" },
          ],
          answer: "It reaches 3\\r{3} m (about 5.2 m) up the wall, and its foot is 3 m away.",
        },
        {
          type: "worked",
          title: "Now find the angle",
          question: "A ramp is 4 m long and rises 2 m. What angle does it make with the ground?",
          steps: [
            { say: "You know the opposite side (2 m) and the hypotenuse (4 m). That is sin.", work: "sin *A* = [[2|4]] = [[1|2]]" },
            { say: "Look for [[1|2]] in the sin row of the table.", work: "sin 30° = [[1|2]]" },
          ],
          answer: "The ramp makes 30° with the ground.",
        },
        {
          type: "callout",
          tone: "activity",
          title: "Measure a tree with your shadow",
          body: ["When the sun is at 45°, tan 45° = 1, so every upright object is exactly as tall as its shadow is long. Wait until your own shadow matches your height. Then measure the shadow of a tree on flat ground. Never look straight at the sun."],
        },
      ],
      checks: [
        {
          prompt: "You know the adjacent side and want the opposite side. Which ratio should you use?",
          options: ["sin", "cos", "tan", "sec"],
          answerIndex: 2,
          why: "tan is the one that joins opposite and adjacent, with no hypotenuse.",
          traps: {
            0: "sin needs the hypotenuse, and you do not have it.",
            1: "cos needs the hypotenuse, and you do not have it.",
            3: "sec is hypotenuse over adjacent, so it leaves out the side you want.",
          },
        },
        {
          prompt: "A kite string is 40 m long and straight. It makes 30° with the ground. How high is the kite above the hand that holds it?",
          options: ["20 m", "20\\r{3} m", "40\\r{3} m", "80 m"],
          answerIndex: 0,
          why: "height = 40 × sin 30° = 40 × [[1|2]] = 20 m.",
          traps: {
            1: "You used cos 30°, which gives the distance along the ground. Height is opposite the angle, so use sin.",
            2: "The height cannot be more than the 40 m string.",
            3: "You divided by sin 30°. The string is the hypotenuse, so multiply.",
          },
        },
      ],
    },
    {
      id: "identities",
      title: "Three identities that are always true",
      goal: "prove sin^{2} *A* + cos^{2} *A* = 1 and use it to simplify expressions.",
      minutes: 12,
      blocks: [
        {
          type: "text",
          body: [
            "An **identity** is an equation that is true for every value it can take. You have already met this one. It is Pythagoras’ theorem, dressed in new clothes.",
          ],
        },
        {
          type: "figure",
          id: "trig-identity",
          caption: "Each part of the square shows one squared ratio. Turn the angle. The parts trade area, but together they always fill the whole square.",
        },
        {
          type: "worked",
          title: "Prove the first identity",
          question: "Show that sin^{2} *A* + cos^{2} *A* = 1 for an acute angle *A*.",
          steps: [
            { say: "Start with Pythagoras’ theorem.", work: "opposite^{2} + adjacent^{2} = hypotenuse^{2}" },
            { say: "Divide every term by hypotenuse^{2}.", work: "[[opposite^{2}|hypotenuse^{2}]] + [[adjacent^{2}|hypotenuse^{2}]] = 1" },
            { say: "The first fraction is sin *A* squared. The second is cos *A* squared.", work: "sin^{2} *A* + cos^{2} *A* = 1" },
          ],
          answer: "The identity is proved. At 0° and 90° it also holds, because 0 + 1 = 1.",
        },
        {
          type: "text",
          body: ["Divide that identity by cos^{2} *A*, or by sin^{2} *A*, and you get two more for free."],
        },
        {
          type: "formula",
          lines: [
            "sin^{2} *A* + cos^{2} *A* = 1",
            "1 + tan^{2} *A* = sec^{2} *A*",
            "1 + cot^{2} *A* = cosec^{2} *A*",
          ],
          note: "The second needs A below 90°, and the third needs A above 0°. Otherwise a term is not defined.",
        },
        {
          type: "callout",
          tone: "mistake",
          title: "Read the little 2 carefully",
          body: ["sin^{2} *A* means (sin *A*)^{2}. Find sin *A* first, then square it. It does not mean sin (*A*^{2})."],
        },
        {
          type: "worked",
          title: "A proof, one line at a time",
          question: "Prove that (sec *A* − cos *A*) × cot *A* = sin *A*.",
          steps: [
            { say: "Start with the harder side. Write everything in sin and cos.", work: "([[1|cos *A*]] − cos *A*) × [[cos *A*|sin *A*]]" },
            { say: "Make one fraction inside the bracket.", work: "[[1 − cos^{2} *A*|cos *A*]] × [[cos *A*|sin *A*]]" },
            { say: "Use the identity: 1 − cos^{2} *A* = sin^{2} *A*.", work: "[[sin^{2} *A*|cos *A*]] × [[cos *A*|sin *A*]]" },
            { say: "Cancel cos *A* and one sin *A*.", work: "= sin *A*" },
          ],
          answer: "The left side equals sin *A*, which is the right side. Proved.",
        },
        {
          type: "callout",
          tone: "exam",
          title: "When you are stuck on a proof",
          body: ["Change every ratio to sin and cos, make one fraction, then look for 1 − sin^{2} *A* or 1 − cos^{2} *A*. Work on one side only. Never move terms across the equals sign, because that assumes what you are proving."],
        },
      ],
      checks: [
        {
          prompt: "What is 9 sin^{2} *A* + 9 cos^{2} *A*?",
          options: ["1", "9", "18", "81"],
          answerIndex: 1,
          why: "Take out the 9: 9(sin^{2} *A* + cos^{2} *A*) = 9 × 1 = 9.",
          traps: {
            0: "The bracket is 1, but it is still multiplied by 9.",
            2: "You added 9 + 9. Take 9 outside the bracket instead.",
            3: "Nothing squares the 9. Only sin and cos are squared.",
          },
        },
        {
          prompt: "sec^{2} *A* − tan^{2} *A* is equal to:",
          options: ["0", "1", "−1", "sin^{2} *A*"],
          answerIndex: 1,
          why: "1 + tan^{2} *A* = sec^{2} *A*, so sec^{2} *A* − tan^{2} *A* = 1.",
          traps: {
            0: "They are not equal. sec^{2} *A* is always 1 more than tan^{2} *A*.",
            2: "Check the order. sec^{2} *A* is the larger one.",
            3: "The identity gives a plain number, whatever *A* is.",
          },
        },
        {
          prompt: "sin *A* = 0.6 and *A* is acute. What is cos *A*?",
          options: ["0.4", "0.8", "0.64", "1.6"],
          answerIndex: 1,
          why: "cos^{2} *A* = 1 − 0.36 = 0.64, so cos *A* = 0.8.",
          traps: {
            0: "You used sin *A* + cos *A* = 1. The identity needs the squares.",
            2: "That is cos^{2} *A*. Take the square root.",
            3: "cos is never more than 1.",
          },
        },
      ],
    },
  ],
  formulas: [
    { label: "Sine", formula: "sin *A* = [[opposite|hypotenuse]]" },
    { label: "Cosine", formula: "cos *A* = [[adjacent|hypotenuse]]" },
    { label: "Tangent", formula: "tan *A* = [[opposite|adjacent]] = [[sin *A*|cos *A*]]" },
    { label: "Cosecant", formula: "cosec *A* = [[1|sin *A*]]" },
    { label: "Secant", formula: "sec *A* = [[1|cos *A*]]" },
    { label: "Cotangent", formula: "cot *A* = [[1|tan *A*]]" },
    { label: "First identity", formula: "sin^{2} *A* + cos^{2} *A* = 1" },
    { label: "Second identity", formula: "1 + tan^{2} *A* = sec^{2} *A*" },
    { label: "Third identity", formula: "1 + cot^{2} *A* = cosec^{2} *A*" },
  ],
  recap: [
    "Opposite and adjacent depend on which angle you stand at. The hypotenuse does not.",
    "A ratio depends only on the angle, not on the size of the triangle.",
    "One ratio and Pythagoras’ theorem give you all six ratios.",
    "From 0° to 90°, sin goes from 0 to 1 and cos goes from 1 to 0.",
    "tan 90°, sec 90°, cot 0° and cosec 0° are not defined.",
    "To find a side, choose the ratio that uses the side you know and the side you want.",
  ],
  examTips: [
    "Draw and label the triangle, even when the question does not ask for it.",
    "Write the ratio in words before you put in numbers.",
    "Keep \\r{2} and \\r{3} in your answer unless the question gives a decimal value.",
    "In a proof, name the identity at the step where you use it.",
  ],
};
