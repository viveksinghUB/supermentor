"use client";

import { useMemo, useState } from "react";
import { ToolPage } from "@/components/tools/ToolPage";
import { flashcardsFor } from "@/lib/deck";
import type { TopicPack } from "@/lib/types";

export default function FlashcardsPage() {
  return (
    <ToolPage tool="flashcards" title="Flashcards">
      {(pack) => <Deck key={pack.id} pack={pack} />}
    </ToolPage>
  );
}

function Deck({ pack }: { pack: TopicPack }) {
  const cards = useMemo(() => flashcardsFor(pack), [pack]);
  const [queue, setQueue] = useState(() => cards.map((_, index) => index));
  const [flipped, setFlipped] = useState(false);
  const known = cards.length - queue.length;
  const card = cards[queue[0]];

  function answer(knew: boolean) {
    setQueue(([first, ...rest]) => (knew ? rest : [...rest, first]));
    setFlipped(false);
  }

  return (
    <section className="deck">
      <div className="deck-count">
        <div className="bar">
          <span style={{ width: `${(known / cards.length) * 100}%` }} />
        </div>
        <p>
          {known} of {cards.length} known
        </p>
      </div>
      {card ? (
        <>
          <button
            key={`${card.id}-${queue.length}`}
            type="button"
            className={`flashcard ${flipped ? "is-flipped" : ""}`}
            onClick={() => setFlipped((value) => !value)}
          >
            <span className="flash-face" aria-hidden={flipped}>
              <em>{card.label}</em>
              <strong>{card.front}</strong>
              <small>Say the answer, then tap to flip</small>
            </span>
            <span className="flash-face is-back" aria-hidden={!flipped}>
              <em>Answer</em>
              <strong>{card.back}</strong>
              <span>{card.note}</span>
            </span>
          </button>
          <div className="deck-actions">
            {flipped ? (
              <>
                <button type="button" className="btn btn-outline" onClick={() => answer(false)}>Show me again</button>
                <button type="button" className="btn btn-primary" onClick={() => answer(true)}>I knew it</button>
              </>
            ) : (
              <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>Flip the card</button>
            )}
          </div>
        </>
      ) : (
        <div className="card panel text-center">
          <h2>You know all {cards.length} cards</h2>
          <p className="muted">Come back tomorrow and try the deck again. Recalling it later is what makes it stick.</p>
          <button type="button" className="btn btn-primary mt-4" onClick={() => setQueue(cards.map((_, index) => index))}>
            Start the deck again
          </button>
        </div>
      )}
    </section>
  );
}
