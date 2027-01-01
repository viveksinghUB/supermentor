"use client";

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
    </main>
  );
}
