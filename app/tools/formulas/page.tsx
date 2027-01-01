"use client";

import Link from "next/link";
import { ToolPage } from "@/components/tools/ToolPage";
import { formulasFor } from "@/lib/formulas";

export default function FormulasPage() {
  return (
    <ToolPage tool="formulas" title="Formula sheet">
      {(pack) => {
        const items = formulasFor(pack.id);
        if (items.length === 0) {
          return (
            <section className="card panel mt-5">
              <h2>No formulas to learn here</h2>
              <p className="muted">
                {pack.chapterName} is about ideas, not formulas. Flashcards are the quicker way to revise it.
              </p>
              <Link className="btn btn-primary mt-4" href={`/tools/flashcards?topic=${pack.id}`}>
                Open Flashcards
              </Link>
            </section>
          );
        }
        return (
          <ol className="formula-list">
            {items.map((item) => (
              <li key={item.name} className="card">
                <h2>{item.name}</h2>
                <p className="formula">{item.formula}</p>
                <p className="muted">{item.where}</p>
                <p className="formula-example">
                  <b>Example</b> {item.example}
                </p>
              </li>
            ))}
          </ol>
        );
      }}
    </ToolPage>
  );
}
