"use client";

import Link from "next/link";
import { LineIcon } from "@/components/LineIcon";
import { findChapter } from "@/lib/curriculum";
import { toolById, toolHref, type ToolId } from "@/lib/tools";
import type { TopicPack } from "@/lib/types";
import { ToolIcon } from "./ToolIcon";

const PILLS: ToolId[] = ["explainer", "flashcards", "formulas", "rapid"];

/** The row of tools for one chapter, with the open tool filled in. */
export function ToolPills({ pack, active }: { pack: TopicPack; active?: ToolId }) {
  const chapter = findChapter(pack.classLevel, pack.subject, pack.chapter);
  if (!chapter) return null;
  return (
    <nav className="tool-pills" aria-label="Tools for this chapter">
      {PILLS.map((id) => (
        <Link
          key={id}
          href={toolHref(id, chapter, pack.id)}
          className={id === active ? "is-on" : ""}
          aria-current={id === active ? "page" : undefined}
        >
          <ToolIcon id={id} size={20} />
          {toolById(id)?.name}
        </Link>
      ))}
      <Link href="/tools">
        <LineIcon name="plus" size={16} />
        Explore Tools
      </Link>
    </nav>
  );
}
