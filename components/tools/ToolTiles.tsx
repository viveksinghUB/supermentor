"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Tool } from "@/lib/tools";
import { ToolDialog } from "./ToolDialog";
import { ToolIcon } from "./ToolIcon";

type Props = {
  tools: Tool[];
  classLevel: number;
  subject?: string;
  /** "tile" stacks the icon over the words; "row" puts it beside longer words. */
  look?: "tile" | "row";
  children?: ReactNode;
};

export function ToolTiles({ tools, classLevel, subject, look = "tile", children }: Props) {
  const [open, setOpen] = useState<Tool | null>(null);
  return (
    <>
      <div className={`tool-grid is-${look}`}>
        {tools.map((tool) => {
          const inside = (
            <>
              <ToolIcon id={tool.id} />
              <span>
                <strong>{tool.name}</strong>
                <span>{look === "tile" ? tool.short : tool.long}</span>
              </span>
            </>
          );
          return tool.page ? (
            <Link key={tool.id} className="tool-tile" href={tool.page}>
              {inside}
            </Link>
          ) : (
            <button key={tool.id} type="button" className="tool-tile" onClick={() => setOpen(tool)}>
              {inside}
            </button>
          );
        })}
        {children}
      </div>
      {open && <ToolDialog tool={open} classLevel={classLevel} subject={subject} onClose={() => setOpen(null)} />}
    </>
  );
}
