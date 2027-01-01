import type { SampleThread } from "./types";

/** Made-up discussions, so the page is not empty. They are always labelled as samples. */
export const SAMPLES: SampleThread[] = [
  {
    question: {
      id: "sample-mirror",
      by: "Curious Otter 27",
      title: "Why does a convex mirror always make a small, upright image?",
      body: "In a concave mirror the image changes as the object moves. In a convex mirror my textbook says it is always virtual, erect and diminished. Why doesn't it ever change?",
      classLevel: 10,
      subject: "Science",
      likes: 14,
      dislikes: 0,
    },
    answers: [
      {
        id: "sample-mirror-1",
        by: "Steady Heron 61",
        body: "A convex mirror spreads the reflected rays out, so they never really meet in front of the mirror. Your eye follows them backwards, and they seem to come from a point behind it. That makes the image virtual and upright.\n\nThat point always lies between the pole and the focus, closer to the mirror than the object is. So the image is smaller too. This is why it is used as a rear-view mirror: it fits a wide view into a small space.",
        likes: 19,
        dislikes: 0,
      },
      {
        id: "sample-mirror-2",
        by: "Quick Myna 45",
        body: "You can check it with the formula. For a convex mirror f is positive and u is negative.\n\n1/v = 1/f − 1/u\n\nBoth parts on the right come out positive, so v is always positive, which means behind the mirror. Try f = 15 cm and u = −30 cm. You get v = 10 cm and m = −v/u = +1/3.",
        likes: 11,
        dislikes: 1,
      },
    ],
    best: "sample-mirror-1",
  },
  {
    question: {
      id: "sample-identity",
      by: "Patient Panda 33",
      title: "How do I know which side to start from when proving a trigonometric identity?",
      body: "I keep getting stuck on questions like (1 + tan²A)/(1 + cot²A) = tan²A. Sometimes I start from the wrong side and go round in circles.",
      classLevel: 10,
      subject: "Maths",
      likes: 22,
      dislikes: 1,
    },
    answers: [
      {
        id: "sample-identity-1",
        by: "Wise Crane 18",
        body: "Start from the side that looks more complicated, because it has more to simplify. Here that is the left side.\n\n1 + tan²A = sec²A\n1 + cot²A = cosec²A\n\nSo the left side is sec²A / cosec²A = sin²A / cos²A = tan²A.\n\nIf no identity fits, change everything to sin and cos.",
        likes: 25,
        dislikes: 0,
      },
      {
        id: "sample-identity-2",
        by: "Bold Gecko 72",
        body: "Just cross-multiply both sides and cancel until they match.",
        likes: 2,
        dislikes: 9,
      },
      {
        id: "sample-identity-3",
        by: "Kind Sparrow 54",
        body: "Careful with cross-multiplying. That treats the identity as already true, which is the thing you have to prove. Work on one side only and finish with “= RHS”.",
        likes: 13,
        dislikes: 0,
      },
    ],
    best: "sample-identity-1",
  },
  {
    question: {
      id: "sample-board",
      by: "Eager Squirrel 81",
      title: "How do you revise a whole chapter the night before a test?",
      body: "I read the chapter again and again but forget it in the exam. What works for you?",
      classLevel: 9,
      subject: "Study tips",
      likes: 31,
      dislikes: 2,
    },
    answers: [
      {
        id: "sample-board-1",
        by: "Calm Turtle 29",
        body: "Stop rereading and test yourself. Close the book, write down all you remember, then open it and fill the gaps in another colour. Next day, revise only the coloured parts.",
        likes: 34,
        dislikes: 1,
      },
      {
        id: "sample-board-2",
        by: "Sunny Koel 66",
        body: "I do the solved examples without looking at the solution. And I sleep on time. Staying up late made me forget more.",
        likes: 17,
        dislikes: 3,
      },
    ],
  },
  {
    question: {
      id: "sample-electron",
      by: "Clever Hornbill 40",
      title: "If current flows from + to −, why do electrons move the other way?",
      body: "Our teacher said the direction of current is opposite to the flow of electrons. Then which one is right?",
      classLevel: 10,
      subject: "Science",
      likes: 18,
      dislikes: 0,
    },
    answers: [
      {
        id: "sample-electron-1",
        by: "Honest Camel 58",
        body: "Both are fine. Scientists chose the direction of current before electrons were discovered, and they imagined positive charge moving from + to −.\n\nIn a metal wire it is really the electrons that move, from − to +. Negative charge going one way has the same effect as positive charge going the other way, so the old rule still gives right answers. In the exam, draw current from + to − outside the cell.",
        likes: 21,
        dislikes: 0,
      },
    ],
    best: "sample-electron-1",
  },
  {
    question: {
      id: "sample-hindi",
      by: "Merry Parrot 15",
      title: "श्वसन और साँस लेने में क्या अंतर है?",
      body: "मुझे लगता था कि दोनों एक ही हैं, लेकिन टेस्ट में मेरा उत्तर गलत हो गया।",
      classLevel: 10,
      subject: "Science",
      likes: 9,
      dislikes: 0,
    },
    answers: [
      {
        id: "sample-hindi-1",
        by: "Gentle Deer 77",
        body: "साँस लेना एक भौतिक क्रिया है: हवा फेफड़ों के अंदर जाती है और बाहर आती है।\n\nश्वसन एक रासायनिक क्रिया है, जो कोशिकाओं के अंदर होती है। इसमें ग्लूकोज़ टूटता है और ऊर्जा ATP के रूप में मिलती है।\n\nयाद रखने के लिए: साँस लेना फेफड़ों में, श्वसन हर कोशिका में।",
        likes: 12,
        dislikes: 0,
      },
    ],
    best: "sample-hindi-1",
  },
  {
    question: {
      id: "sample-lift",
      by: "Brave Yak 22",
      title: "Why do I feel heavier when a lift starts going up?",
      body: "My mass does not change, so what is the extra weight I feel?",
      classLevel: 11,
      subject: "Physics",
      likes: 16,
      dislikes: 1,
    },
    answers: [
      {
        id: "sample-lift-1",
        by: "Nimble Falcon 90",
        body: "You feel the push of the floor on your feet, not gravity itself. When the lift speeds up upwards:\n\nN − mg = ma\nN = m(g + a)\n\nSo the floor pushes harder than usual and you feel heavier. Once the lift moves at a steady speed, a = 0 and N = mg again. When it starts going down, N = m(g − a) and you feel lighter.",
        likes: 20,
        dislikes: 0,
      },
    ],
  },
  {
    question: {
      id: "sample-derivative",
      by: "Keen Leopard 36",
      title: "Can a function be continuous but not differentiable?",
      body: "I know every differentiable function is continuous. Is the opposite true? An example would help.",
      classLevel: 12,
      subject: "Maths",
      likes: 12,
      dislikes: 0,
    },
    answers: [
      {
        id: "sample-derivative-1",
        by: "Quiet Owl 84",
        body: "The opposite is not true. Take f(x) = |x| at x = 0.\n\nIt is continuous, because the left limit, the right limit and f(0) are all 0.\n\nThe slope is −1 just to the left and +1 just to the right. They are not equal, so f′(0) does not exist. On the graph you can see a sharp corner there.",
        likes: 15,
        dislikes: 0,
      },
    ],
  },
  {
    question: {
      id: "sample-mitosis",
      by: "Cheerful Firefly 49",
      title: "Any easy way to remember the stages of mitosis in order?",
      body: "I mix up metaphase and anaphase every time.",
      classLevel: 11,
      subject: "Biology",
      likes: 8,
      dislikes: 0,
    },
    answers: [
      {
        id: "sample-mitosis-1",
        by: "Happy Rhino 31",
        body: "PMAT: Prophase, Metaphase, Anaphase, Telophase.\n\nM for Middle: the chromosomes line up in the middle.\nA for Apart: the sister chromatids are pulled apart.",
        likes: 16,
        dislikes: 0,
      },
    ],
  },
  {
    question: {
      id: "sample-salt",
      by: "Lively Dolphin 63",
      title: "Why does solid salt not conduct electricity when salt water does?",
      body: "Sodium chloride has ions in both cases, so what changes when it dissolves?",
      classLevel: 10,
      subject: "Science",
      likes: 5,
      dislikes: 0,
    },
    answers: [],
  },
];
