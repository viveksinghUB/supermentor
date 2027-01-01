import { getPack } from "./packs";
import { decideFamiliarity, detectStatedFamiliarity } from "./decision";
import { answerQuestion, unmatchedReply } from "./followup";
import { notesForBeat } from "./notes";
import type { Familiarity, TopicPack, TutorReply, TutorState } from "./types";

export function initialState(topicId: string): TutorState {
  const pack = getPack(topicId);
  return {
    topicId,
    phase: "awaiting-start",
    familiarity: null,
    decision: null,
    mcqIndex: 0,
    mcqResults: [],
    weakConcepts: [],
    lessonStep: 0,
    viz: pack?.beats[0]?.viz ?? "overview",
    repairConcept: null,
    repairChecked: false,
  };
}

function clone(state: TutorState): TutorState {
  return {
    ...state,
    mcqResults: [...state.mcqResults],
    weakConcepts: [...state.weakConcepts],
    decision: state.decision ? { ...state.decision } : null,
  };
}

function packOf(state: TutorState): TopicPack {
  const pack = getPack(state.topicId);
  if (!pack) throw new Error("Unknown topic");
  return pack;
}

function parseChoice(text: string): number | null {
  const trimmed = text.trim().toLowerCase();
  const letter = trimmed.match(/^(?:option\s*)?([a-d])\b/);
  if (letter) return letter[1].charCodeAt(0) - 97;
  const number = trimmed.match(/^(?:option\s*)?([1-4])\b/);
  if (number) return Number(number[1]) - 1;
  return null;
}

function mcqText(pack: TopicPack, index: number): string {
  const question = pack.mcqs[index];
  return `Question ${index + 1} of ${pack.mcqs.length}\n${question.prompt}\n\n${question.options
    .map((option, optionIndex) => `${String.fromCharCode(65 + optionIndex)}. ${option}`)
    .join("\n")}`;
}

export function startRepair(state: TutorState, concept: string): TutorReply {
  const pack = packOf(state);
  const item = pack.repairs.find((repair) => repair.concept === concept) ?? pack.repairs[0];
  const next = clone(state);
  next.phase = "repair";
  next.familiarity = "seen";
  next.repairConcept = item?.concept ?? concept;
  next.repairChecked = false;
  next.viz = item?.viz ?? "overview";
  return {
    state: next,
    suggestions: ["Check me", "Explain this again"],
    messages: [
      {
        role: "mentor",
        text: `${item?.title ?? pack.topic}\n\n${item?.text ?? pack.beats[0].text}\n\nWhen you are ready, answer one check question.`,
      },
    ],
  };
}

function startNew(state: TutorState): TutorReply {
  const pack = packOf(state);
  const next = clone(state);
  next.phase = "explaining";
  next.familiarity = "new";
  next.lessonStep = 0;
  next.viz = pack.beats[0].viz;
  return {
    state: next,
    suggestions: ["Next", "Practise the unit test"],
    messages: [
      { role: "system", text: next.decision?.explanation ?? "Starting from the beginning." },
      { role: "mentor", text: `${pack.beats[0].title}\n\n${pack.beats[0].text}` },
    ],
  };
}

function startSeen(state: TutorState): TutorReply {
  const pack = packOf(state);
  const next = clone(state);
  next.phase = "mcq";
  next.familiarity = "seen";
  next.mcqIndex = 0;
  next.mcqResults = [];
  next.weakConcepts = [];
  next.viz = pack.beats[0].viz;
  return {
    state: next,
    suggestions: ["A", "B", "C", "D"],
    messages: [
      { role: "system", text: next.decision?.explanation ?? "Starting a short check." },
      {
        role: "mentor",
        text: `You have seen this topic, so we will not repeat the whole chapter. First, ${pack.mcqs.length} short questions. Your answers decide what to repair.\n\n${mcqText(pack, 0)}`,
      },
    ],
  };
}

function finishCheck(state: TutorState): TutorReply {
  const pack = packOf(state);
  const next = clone(state);
  next.phase = "ready";
  const score = next.mcqResults.filter((result) => result.correct).length;
  if (next.weakConcepts.length === 0) {
    next.viz = pack.beats[pack.beats.length - 1].viz;
    return {
      state: next,
      suggestions: ["Practise the unit test", "Ask a follow-up"],
      messages: [
        {
          role: "mentor",
          text: `You got ${score} of ${pack.mcqs.length}. No weak spot showed up, so I will not reteach the topic.\n\n${pack.examTip}\n\nAsk a follow-up, or practise the unit test for this chapter.`,
        },
      ],
    };
  }

  const parts = [
    `You got ${score} of ${pack.mcqs.length}. We will repair only these ideas: ${next.weakConcepts
      .map((concept) => pack.repairs.find((item) => item.concept === concept)?.title ?? concept)
      .join("; ")}.`,
  ];
  for (const concept of next.weakConcepts) {
    const item = pack.repairs.find((repair) => repair.concept === concept);
    if (item) {
      parts.push(`${item.title}. ${item.text}`);
      next.viz = item.viz;
    }
  }
  parts.push("Ask a follow-up, or open Progress to see these weak spots.");
  return {
    state: next,
    suggestions: ["Practise the unit test", "Explain the missed idea again"],
    messages: [{ role: "mentor", text: parts.join("\n\n") }],
  };
}

function currentBeat(pack: TopicPack, state: TutorState) {
  const index = Math.min(Math.max(state.lessonStep, 0), pack.beats.length - 1);
  return pack.beats[index];
}

function explainWhy(state: TutorState): TutorReply {
  const pack = packOf(state);
  const next = clone(state);
  const beat = currentBeat(pack, state);
  next.viz = beat.viz;
  const parts = beat.text.split("\n\n");
  const reason = parts.find((part) => /^why\b/i.test(part.trim())) ?? parts[Math.min(1, parts.length - 1)];
  const canContinue = next.phase === "explaining" && next.lessonStep + 1 < pack.beats.length;
  return {
    open: true,
    state: next,
    suggestions: canContinue ? ["Next", "Why does this happen?"] : ["Why does this happen?"],
    messages: [
      {
        role: "mentor",
        text: `Why this step matters: ${reason}\n\nAsk about a term in ${beat.title.toLowerCase()}, or say Next to continue.`,
      },
    ],
  };
}

/** The step that is on the board, in full. */
export function explainStep(state: TutorState): TutorReply {
  const beat = currentBeat(packOf(state), state);
  return {
    open: true,
    state,
    suggestions: ["Why does this happen?"],
    messages: [{ role: "mentor", text: beat.text }],
  };
}

/** The main point of every step, then the exam tip. */
export function summarizeTopic(state: TutorState): TutorReply {
  const pack = packOf(state);
  const points = pack.beats.map((beat) => `• ${beat.title}: ${notesForBeat(beat, pack.topic).bullets[0]}`);
  return {
    open: true,
    state,
    suggestions: ["Why does this happen?"],
    messages: [{ role: "mentor", text: `${points.join("\n\n")}\n\nExam tip: ${pack.examTip}` }],
  };
}

function answerFollowUp(state: TutorState, text: string): TutorReply {
  const pack = packOf(state);
  const next = clone(state);
  next.phase = next.phase === "explaining" ? "explaining" : "ready";
  const q = text.toLowerCase().trim();

  if (/^(ask a follow-up|why does this happen\??|why\??)$/.test(q)) {
    return explainWhy(next);
  }

  if (/^(next|continue|go on)\b/.test(q) && next.phase === "ready") {
    next.viz = currentBeat(pack, next).viz;
    return {
      state: next,
      suggestions: ["Why does this happen?"],
      messages: [
        {
          role: "mentor",
          text: `That is the explanation for ${pack.topic}. Ask why a step happens, or practise the unit test for this chapter.`,
        },
      ],
    };
  }

  if (/practise/.test(q)) {
    next.viz = currentBeat(pack, next).viz;
    return {
      state: next,
      suggestions: ["Why does this happen?"],
      messages: [
        {
          role: "mentor",
          text: `Use Practise unit test when you want the ${pack.chapterName} questions. I can stay with ${pack.topic} until then.`,
        },
      ],
    };
  }

  if (/another chapter|open chapter|different chapter|class \d/.test(q)) {
    return {
      state: next,
      suggestions: ["Open chapters"],
      messages: [
        {
          role: "mentor",
          text: `This session is Class ${pack.classLevel} ${pack.subject}, Chapter ${pack.chapter}: ${pack.chapterName}. If you want another chapter, open Chapters and choose it. I can keep answering questions on ${pack.topic}.`,
        },
      ],
    };
  }

  const hit = answerQuestion(pack, text);
  if (hit) {
    next.viz = hit.viz;
    return {
      open: true,
      state: next,
      suggestions: next.phase === "explaining" ? ["Next", "Why does this happen?"] : ["Why does this happen?"],
      messages: [{ role: "mentor", text: hit.text }],
    };
  }

  const step = currentBeat(pack, next);
  next.viz = step.viz;
  return {
    open: true,
    state: next,
    suggestions: next.phase === "explaining" ? ["Why does this happen?", "Next"] : ["Why does this happen?"],
    messages: [{ role: "mentor", text: unmatchedReply(pack, text) }],
  };
}

export function applyStudentTurn(
  state: TutorState,
  rawText: string,
  options: { earlierSession: boolean; override?: Familiarity | null; repair?: string | null },
): TutorReply {
  const pack = packOf(state);
  const text = rawText.trim();
  const next = clone(state);

  if (options.repair && next.phase === "awaiting-start") {
    return startRepair(next, options.repair);
  }

  if (!text && !options.override) {
    return {
      state: next,
      suggestions: ["Explain this topic", "I am new to this", "I have seen this"],
      messages: [{ role: "mentor", text: "Ask a question, or choose how to start." }],
    };
  }

  if (next.phase === "repair") {
    const item = pack.repairs.find((repair) => repair.concept === next.repairConcept) ?? pack.repairs[0];
    if (!next.repairChecked && /check|question|ready|yes/.test(text.toLowerCase())) {
      next.repairChecked = true;
      next.viz = item.viz;
      return {
        state: next,
        suggestions: ["A", "B", "C", "D"],
        messages: [
          {
            role: "mentor",
            text: `${item.check.prompt}\n\n${item.check.options
              .map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`)
              .join("\n")}`,
          },
        ],
      };
    }
    if (next.repairChecked) {
      const choice = parseChoice(text);
      if (choice === null) {
        return {
          state: next,
          suggestions: ["A", "B", "C", "D"],
          messages: [{ role: "mentor", text: "Answer the check with A, B, C, or D." }],
        };
      }
      const correct = choice === item.check.answerIndex;
      next.phase = "ready";
      next.viz = item.viz;
      return {
        state: next,
        suggestions: ["Practise the unit test", "Open weak spots"],
        messages: [
          {
            role: "mentor",
            text: correct
              ? `Correct. ${item.check.why} This weak spot is steadier now.`
              : `Not yet. ${item.check.why} We will keep this on the weak-spot list.`,
          },
        ],
        ...(correct ? {} : {}),
      };
    }
    return { ...startRepair(next, next.repairConcept ?? item.concept), open: true };
  }

  if (next.phase === "mcq") {
    const choice = parseChoice(text);
    const current = pack.mcqs[next.mcqIndex];
    if (choice === null || choice < 0 || choice > 3) {
      return {
        state: next,
        suggestions: ["A", "B", "C", "D"],
        messages: [{ role: "mentor", text: `Please answer with A, B, C, or D.\n\n${current.prompt}` }],
      };
    }
    const correct = choice === current.answerIndex;
    next.mcqResults.push({
      questionId: current.id,
      concept: current.concept,
      chosenIndex: choice,
      correct,
    });
    if (!correct && !next.weakConcepts.includes(current.concept)) next.weakConcepts.push(current.concept);
    const feedback = correct
      ? `Correct. ${current.why}`
      : `Not quite. The answer is ${String.fromCharCode(65 + current.answerIndex)}. ${current.options[current.answerIndex]}. ${current.why}`;
    if (next.mcqIndex + 1 < pack.mcqs.length) {
      next.mcqIndex += 1;
      const missed = pack.repairs.find((item) => item.concept === current.concept);
      if (!correct && missed) next.viz = missed.viz;
      return {
        state: next,
        suggestions: ["A", "B", "C", "D"],
        messages: [
          { role: "mentor", text: feedback },
          { role: "mentor", text: mcqText(pack, next.mcqIndex) },
        ],
      };
    }
    const after = finishCheck(next);
    return { ...after, messages: [{ role: "mentor", text: feedback }, ...after.messages] };
  }

  const stated = text ? detectStatedFamiliarity(text) : null;
  const asking =
    Boolean(options.override) ||
    Boolean(stated) ||
    /explain|teach|understand|start|help|what is|why|how/.test(text.toLowerCase()) ||
    next.phase === "confirm-path";

  if (
    asking &&
    (Boolean(options.override) || (next.phase !== "explaining" && next.phase !== "ready"))
  ) {
    next.decision = decideFamiliarity({
      topic: pack.topic,
      stated,
      earlierSession: options.earlierSession,
      override: options.override ?? null,
    });
    next.familiarity = next.decision.familiarity;
    if (next.decision.source === "student-said" || next.decision.source === "student-override") {
      return next.familiarity === "new" ? startNew(next) : startSeen(next);
    }
    next.phase = "confirm-path";
    next.viz = pack.beats[0].viz;
    return {
      state: next,
      suggestions:
        next.familiarity === "new"
          ? ["Yes, I am new", "I have seen this"]
          : ["Yes, check what I remember", "I am new to this"],
      messages: [
        { role: "system", text: next.decision.explanation },
        {
          role: "mentor",
          text:
            next.familiarity === "new"
              ? "I think this topic is new for you. Confirm, or switch to the short check."
              : "I think you have seen this topic. Confirm to start the short check, or switch if you are new.",
        },
      ],
    };
  }

  if (next.phase === "confirm-path" && /yes|confirm|new|start|check|remember|seen/.test(text.toLowerCase())) {
    const restated = detectStatedFamiliarity(text);
    if (restated) {
      next.decision = decideFamiliarity({
        topic: pack.topic,
        stated: restated,
        earlierSession: options.earlierSession,
      });
      next.familiarity = restated;
    }
    return next.familiarity === "seen" ? startSeen(next) : startNew(next);
  }

  if (next.phase === "explaining" && /^(next|continue|go on)\b/.test(text.toLowerCase())) {
    if (next.lessonStep + 1 < pack.beats.length) {
      next.lessonStep += 1;
      const beat = pack.beats[next.lessonStep];
      next.viz = beat.viz;
      if (next.lessonStep === pack.beats.length - 1) next.phase = "ready";
      return {
        state: next,
        suggestions: next.phase === "ready" ? ["Practise the unit test", "Ask a follow-up"] : ["Next"],
        messages: [{ role: "mentor", text: `${beat.title}\n\n${beat.text}` }],
      };
    }
    next.phase = "ready";
    return {
      state: next,
      suggestions: ["Practise the unit test", "Open weak spots"],
      messages: [
        {
          role: "mentor",
          text: `That is the explanation for ${pack.topic}. ${pack.examTip} You can ask a follow-up or practise the unit test.`,
        },
      ],
    };
  }

  return answerFollowUp(next, text || pack.topic);
}

export function choosePath(state: TutorState, familiarity: Familiarity, earlierSession: boolean): TutorReply {
  return applyStudentTurn(state, "", { earlierSession, override: familiarity });
}
