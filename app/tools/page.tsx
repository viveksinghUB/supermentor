"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ToolTiles } from "@/components/tools/ToolTiles";
import { readWork } from "@/lib/progress";
import { TOOLS } from "@/lib/tools";

export default function ToolsPage() {
  const [classLevel, setClass] = useState(10);

  useEffect(() => {
    setClass(readWork().classLevel);
  }, []);

  return (
    <main className="page page-enter">
      <h1>Study Tools</h1>
      <p className="lead">Pick a tool, then the chapter you want to use it on.</p>
      <h2 className="section-title">Learn & Understand</h2>
      <ToolTiles look="row" classLevel={classLevel} tools={TOOLS.filter((tool) => tool.group === "learn")} />
      <h2 className="section-title">Practice & Master</h2>
      <ToolTiles look="row" classLevel={classLevel} tools={TOOLS.filter((tool) => tool.group === "practice")} />
      <h2 className="section-title">Ask & Share</h2>
      <div className="tool-grid is-row">
        <Link className="tool-tile" href="/forum">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M4 10a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H15l-7 6v-6.1A5 5 0 0 1 4 18z" fill="#3a8fd9" />
            <path d="M16 26h10a7 7 0 0 0 7-7v-5a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4v5l-6-5h-7a4 4 0 0 1-4-4z" fill="#f2b84b" />
            <path d="M10 12h14M10 17h8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <span>
            <strong>Discussion forum</strong>
            <span>Ask a doubt, answer other students, and like the answers that help.</span>
          </span>
        </Link>
      </div>
    </main>
  );
}
