"use client";

import type { PDFDocumentProxy } from "pdfjs-dist";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PdfPicker } from "@/components/book/PdfPicker";
import { makePart, makePlan, Trouble } from "@/lib/courses/make";
import { saveCourse } from "@/lib/courses/mine";
import { toCourse } from "@/lib/courses/own";
import { drawPage, readBookmarks, type Bookmark } from "@/lib/courses/pictures";
import { MOST_PAGES, type Course, type CoursePart, type Plan } from "@/lib/courses/types";
import { openPdf, PdfError, type PdfProblem } from "@/lib/pdf/open";
import styles from "./courses.module.css";

type Opened = { name: string; doc: PDFDocumentProxy; close: () => void; bookmarks: Bookmark[] };
type Stage = "waiting" | "writing" | "checking" | "done" | "failed";
type Work = { plan?: Plan; parts: (CoursePart | undefined)[]; stages: Stage[]; course?: Course };

const PROBLEMS: Record<PdfProblem, string> = {
  "not-pdf": "That file isn't a PDF. Choose one that ends in .pdf.",
  zip: "That is a zip file. Open it first, then choose one PDF from inside it.",
  locked: "This PDF is locked with a password. Choose a copy without one.",
  broken: "This PDF seems damaged. Download it again, then try once more.",
};

const STAGES: Record<Stage, string> = {
  waiting: "Waiting",
  writing: "Writing…",
  checking: "Checking the answers…",
  done: "Ready",
  failed: "Couldn't be made",
};

/** Parts made side by side. More would finish sooner but reach the AI's own limits. */
const SIDE_BY_SIDE = 3;

function trouble(error: unknown) {
  return error instanceof Trouble ? error.message : "That didn't work. Check your connection and try again.";
}

/** Opens a PDF, lets the student choose pages, then makes the course part by part. */
export function MakeCourse() {
  const router = useRouter();
  const [opened, setOpened] = useState<Opened | null>(null);
  const [range, setRange] = useState({ from: "1", to: "1" });
  const [work, setWork] = useState<Work | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const stop = useRef<AbortController | null>(null);

  // Leaving the page stops the calls, so a course nobody waits for costs nothing more.
  useEffect(() => () => stop.current?.abort(), []);
  useEffect(() => () => void opened?.close(), [opened]);
  useEffect(() => {
    if (!busy) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  async function pick(file: File) {
    setProblem("");
    setBusy(true);
    try {
      const { doc, close } = await openPdf(await file.arrayBuffer());
      setOpened({ name: file.name, doc, close, bookmarks: await readBookmarks(doc) });
      setRange({ from: "1", to: String(Math.min(doc.numPages, MOST_PAGES)) });
    } catch (error) {
      setProblem(error instanceof PdfError ? PROBLEMS[error.problem] : "This PDF can't be opened in this browser.");
    }
    setBusy(false);
  }

  const count = opened?.doc.numPages ?? 0;
  const from = Number(range.from);
  const to = Number(range.to);
  const inBook = Number.isInteger(from) && Number.isInteger(to) && from >= 1 && to <= count && from <= to;
  const fits = inBook && to - from < MOST_PAGES;

  async function fill(doc: PDFDocumentProxy, now: Work & { plan: Plan }, signal: AbortSignal) {
    const show = () => setWork({ ...now, parts: [...now.parts], stages: [...now.stages] });
    const queue = now.stages.flatMap((stage, index) => (stage === "done" ? [] : [index]));
    const reasons: string[] = [];
    for (const index of queue) now.stages[index] = "waiting";
    show();
    const worker = async () => {
      for (let index = queue.shift(); index !== undefined; index = queue.shift()) {
        const at = index;
        try {
          now.parts[at] = await makePart(doc, now.plan, at, (stage) => { now.stages[at] = stage; show(); }, signal);
          now.stages[at] = "done";
        } catch (error) {
          if (signal.aborted) return;
          now.stages[at] = "failed";
          reasons.push(trouble(error));
        }
        show();
      }
    };
    await Promise.all(Array.from({ length: SIDE_BY_SIDE }, worker));
    if (signal.aborted) return;
    if (reasons.length) setProblem([...new Set(reasons)].join(" "));
    else keep(now);
  }

  /** Saves what is ready. The same course is saved again after a storage problem, not made again. */
  function keep(now: Work) {
    if (!now.plan) return;
    const course = now.course ?? toCourse(now.plan, now.parts.filter((part) => part !== undefined));
    const why = saveCourse(course);
    if (!why) return router.push(`/courses/open?id=${course.id}`);
    setWork({ ...now, course });
    setProblem(why);
  }

  async function run() {
    if (!opened || busy) return;
    stop.current = new AbortController();
    const { signal } = stop.current;
    setProblem("");
    setBusy(true);
    try {
      let now = work;
      if (!now?.plan) {
        setWork({ parts: [], stages: [] });
        const plan = await makePlan(opened.doc, from, to, signal);
        now = { plan, parts: plan.parts.map(() => undefined), stages: plan.parts.map(() => "waiting") };
      }
      await fill(opened.doc, now as Work & { plan: Plan }, signal);
    } catch (error) {
      if (!signal.aborted) {
        setWork(null);
        setProblem(trouble(error));
      }
    }
    setBusy(false);
  }

  if (!opened) {
    return (
      <div className="mt-5">
        <PdfPicker
          label={busy ? "Opening…" : "Choose a PDF"}
          hint={`Or drop it here. A whole book is fine: you choose one chapter next, up to ${MOST_PAGES} pages.`}
          busy={busy}
          error={problem}
          onPick={(file) => void pick(file)}
        />
      </div>
    );
  }

  if (work) {
    const ready = work.parts.filter(Boolean).length;
    return (
      <section className={`card ${styles.box}`} aria-live="polite">
        <h2>{work.plan?.title ?? "Reading the pages…"}</h2>
        <p className="muted">
          {busy ? "This can take a few minutes. Keep this page open." : work.course ? "Your course is ready but not saved yet." : "Some parts are missing."}
        </p>
        {work.plan && (
          <ol className={styles.steps}>
            {work.plan.parts.map((part, index) => (
              <li key={index} data-stage={work.stages[index]}>
                <strong>{index + 1}</strong>
                <span>{part.title}</span>
                <span>{STAGES[work.stages[index]]}</span>
              </li>
            ))}
          </ol>
        )}
        {problem && <p className={styles.wrong}>{problem}</p>}
        {!busy && (
          <div className="flex flex-wrap gap-3">
            {!work.course && <button type="button" className="btn btn-primary" onClick={() => void run()}>Try the missing parts again</button>}
            {ready > 0 && (
              <button type="button" className="btn btn-outline" onClick={() => keep(work)}>
                {work.course ? "Save again" : `Keep the ${ready === 1 ? "part that is" : `${ready} parts that are`} ready`}
              </button>
            )}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className={`card ${styles.box}`}>
      <div className={styles.fileRow}>
        <span><strong>{opened.name}</strong> <span className="muted">· {count} {count === 1 ? "page" : "pages"}</span></span>
        <button type="button" className="chip" onClick={() => { setOpened(null); setProblem(""); }}>Choose another PDF</button>
      </div>
      <h2>Which chapter?</h2>
      <div className={styles.range}>
        <div>
          {opened.bookmarks.length > 1 && (
            <label className={styles.chapters}>
              Chapters listed in this PDF
              <select
                defaultValue=""
                onChange={(event) => {
                  const mark = opened.bookmarks[Number(event.target.value)];
                  setRange({ from: String(mark.from), to: String(mark.to) });
                }}
              >
                <option value="" disabled>Choose a chapter</option>
                {opened.bookmarks.map((mark, index) => (
                  <option key={index} value={index}>{mark.title} (pages {mark.from} to {mark.to})</option>
                ))}
              </select>
            </label>
          )}
          <div className={styles.inputs}>
            {(["from", "to"] as const).map((end) => (
              <label key={end}>
                {end === "from" ? "First page" : "Last page"}
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={count}
                  value={range[end]}
                  onChange={(event) => setRange({ ...range, [end]: event.target.value })}
                />
              </label>
            ))}
          </div>
          <p className={fits ? "muted" : styles.wrong} role="status">
            {fits
              ? `${to - from + 1} ${to === from ? "page" : "pages"} chosen. One course can cover up to ${MOST_PAGES}, which is about one chapter.`
              : inBook
                ? `That is ${to - from + 1} pages. Choose up to ${MOST_PAGES}, which is about one chapter.`
                : `Choose pages between 1 and ${count}.`}
          </p>
        </div>
        {inBook && <Previews doc={opened.doc} pages={from === to ? [from] : [from, to]} />}
      </div>
      <p className="tip">
        <strong>Before you start:</strong> pictures of these pages go to our server and to Claude, the AI that writes the course. The app
        does not keep them. Your PDF and the course stay in this browser. Choose only pages that you may use, with nobody&apos;s personal details.
      </p>
      {problem && <p role="alert" className={styles.wrong}>{problem}</p>}
      <button type="button" className="btn btn-primary" disabled={!fits || busy} onClick={() => void run()}>Make the course</button>
    </section>
  );
}

/** The first and last page, so that the student can see that the numbers are right. */
function Previews({ doc, pages }: { doc: PDFDocumentProxy; pages: number[] }) {
  const [pictures, setPictures] = useState<{ page: number; src: string }[]>([]);
  const key = pages.join();
  useEffect(() => {
    let current = true;
    // Waits until the student has stopped typing.
    const timer = setTimeout(async () => {
      const drawn: { page: number; src: string }[] = [];
      for (const page of key.split(",").map(Number)) drawn.push({ page, src: await drawPage(doc, page, 236, 0.8).catch(() => "") });
      if (current) setPictures(drawn.filter((item) => item.src));
    }, 300);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [doc, key]);
  return (
    <div className={styles.previews}>
      {pictures.map(({ page, src }) => (
        <figure key={page}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn in this browser, so there is nothing to optimise */}
          <img src={src} alt={`Page ${page}`} />
          <figcaption>Page {page}</figcaption>
        </figure>
      ))}
    </div>
  );
}
