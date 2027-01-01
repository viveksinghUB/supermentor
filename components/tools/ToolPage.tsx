"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { LineIcon } from "@/components/LineIcon";
import { getPack } from "@/lib/packs";
import type { ToolId } from "@/lib/tools";
import type { TopicPack } from "@/lib/types";
import { ToolPills } from "./ToolPills";

type Props = { tool: ToolId; title: string; children: (pack: TopicPack) => ReactNode };

/** Frame for a tool that works on one chapter: back button, title and the chapter's tools. */
export function ToolPage(props: Props) {
  return (
    <Suspense fallback={<main className="page">Opening…</main>}>
      <Inner {...props} />
    </Suspense>
  );
}

function Inner({ tool, title, children }: Props) {
  const pack = getPack(useSearchParams().get("topic") ?? "");
  if (!pack) {
    return (
      <main className="page">
        <h1>{title}</h1>
        <p className="lead">Choose a chapter first.</p>
        <Link className="btn btn-primary mt-4" href="/tools">Open Study Tools</Link>
      </main>
    );
  }
  return (
    <main className="page page-enter">
      <header className="page-bar">
        <Link
          className="round-btn"
          href={`/chapter/${pack.classLevel}/${encodeURIComponent(pack.subject)}/${pack.chapter}`}
          aria-label="Back to the chapter"
        >
          <LineIcon name="back" />
        </Link>
        <div>
          <h1>{title}</h1>
          <p>
            Class {pack.classLevel} {pack.subject} · {pack.chapterName}
          </p>
        </div>
      </header>
      <ToolPills pack={pack} active={tool} />
      {children(pack)}
    </main>
  );
}
