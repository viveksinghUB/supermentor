"use client";

import { Suspense } from "react";
import { ChapterReader } from "@/components/chapter/ChapterReader";
import { LangScope } from "@/components/chapter/LangScope";
import { NoCourse } from "@/components/courses/NoCourse";
import type { ChapterRef } from "@/lib/types";
import { courseLabel, useCourse } from "@/components/courses/useCourse";

export default function CoursePage() {
  return (
    <Suspense fallback={<main className="page">Opening…</main>}>
      <OpenCourse />
    </Suspense>
  );
}

function OpenCourse() {
  const course = useCourse();
  if (course === undefined) return <main className="page">Opening…</main>;
  if (!course) return <NoCourse />;
  const { id, classLevel, subject, rich, lang, test } = course;
  return (
    <LangScope lang={lang}>
      <ChapterReader
        key={id}
        // With `own` set, the reader takes the class and subject from its label, so a class outside 9 to 12 is fine.
        chapter={{ classLevel: classLevel as ChapterRef["classLevel"], subject, number: 0, name: rich.name ?? "", unit: subject, topicId: id, depth: "full" }}
        rich={rich}
        lang={lang}
        own={{
          label: courseLabel(course),
          note:
            lang === "hi"
              ? "यह कोर्स AI ने आपकी PDF से बनाया है। दूसरी बार जाँचने पर जो उत्तर नहीं मिले, वे हटा दिए गए हैं। फिर भी गलती हो सकती है, इसलिए अपनी पुस्तक या शिक्षक से मिलान कीजिए।"
              : "Made by AI from your PDF. A second check removed answers that did not match, but mistakes can remain. Compare it with your book or ask your teacher.",
          testHref: `/courses/test?id=${id}`,
          questions: test.length,
        }}
      />
    </LangScope>
  );
}
