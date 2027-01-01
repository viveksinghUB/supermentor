"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LessonBoard } from "@/components/board/LessonBoard";
import { useTutor } from "@/components/tutor/useTutor";

function SessionInner() {
  const params = useSearchParams();
  const topicId = params.get("topic") || "c10-05";
  const step = params.get("step");
  const tutor = useTutor(topicId, {
    repair: params.get("repair"),
    path: params.get("path"),
    step: step === null ? null : Number(step) || 0,
    confirm: true,
  });

  if (!tutor.pack || !tutor.beat) {
    return (
      <main className="page">
        <h1>Choose a chapter to start</h1>
        <Link className="btn btn-primary mt-4" href="/shelf">Open my books</Link>
      </main>
    );
  }
  return <LessonBoard tutor={tutor} pack={tutor.pack} beat={tutor.beat} />;
}

export default function SessionPage() {
  return (
    <Suspense fallback={<main className="page">Opening the board…</main>}>
      <SessionInner />
    </Suspense>
  );
}
