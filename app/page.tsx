"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookCover } from "@/components/BookCover";
import { LineIcon } from "@/components/LineIcon";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ToolIcon } from "@/components/tools/ToolIcon";
import { ToolTiles } from "@/components/tools/ToolTiles";
import { chaptersFor } from "@/lib/curriculum";
import { chapterStatus, readWork, setClassLevel } from "@/lib/progress";
import { subjectsFor } from "@/lib/subjects";
import { HOME_TOOLS, toolById, type Tool } from "@/lib/tools";

const CLASSES = [9, 10, 11, 12] as const;
const TILES = HOME_TOOLS.map(toolById).filter((tool): tool is Tool => Boolean(tool));

export default function HomePage() {
  const [classLevel, setClass] = useState(10);
  const [subject, setSubject] = useState("Science");
  const [last, setLast] = useState<ReturnType<typeof readWork>["last"]>();
  const [lastPercent, setLastPercent] = useState(0);
  const subjects = subjectsFor(classLevel);
  const current = subjects.includes(subject) ? subject : subjects[0];

  useEffect(() => {
    const work = readWork();
    setClass(work.classLevel);
    if (work.last) {
      setSubject(work.last.subject);
      setLast(work.last);
      setLastPercent(chapterStatus(work.last.classLevel, work.last.subject, work.last.chapter).percent);
    }
  }, []);

  function choose(level: number) {
    setClass(level);
    setClassLevel(level);
  }

  return (
    <main className="home page-enter">
      <h1 className="sr-only">RajSchoolSuperMentor home</h1>
      <div className="home-top">
        <div className="subject-tabs" role="group" aria-label="Subject">
          {subjects.map((item) => (
            <button key={item} type="button" aria-pressed={item === current} onClick={() => setSubject(item)}>
              <SubjectIcon subject={item} />
              {item}
            </button>
          ))}
        </div>
        <label className="class-select">
          <span className="sr-only">Your class</span>
          <select value={classLevel} onChange={(event) => choose(Number(event.target.value))}>
            {CLASSES.map((level) => (
              <option key={level} value={level}>Class {level}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="home-body">
        {last && (
          <Link
            className="continue-card"
            href={`/chapter/${last.classLevel}/${encodeURIComponent(last.subject)}/${last.chapter}`}
          >
            <span>
              <small>Continue learning</small>
              <strong>{last.chapterName}</strong>
              <span>
                Class {last.classLevel} {last.subject} · {lastPercent}% done
              </span>
            </span>
            <span className="round-btn is-send"><LineIcon name="right" /></span>
          </Link>
        )}

        <section>
          <h2 className="section-title">Study tools</h2>
          <p className="lead">Study smarter, one chapter at a time.</p>
          <ToolTiles tools={TILES} classLevel={classLevel} subject={current} key={`${classLevel}-${current}`}>
            <Link className="tool-tile" href="/tools">
              <ToolIcon id="all" />
              <span>
                <strong>View All Tools</strong>
                <span>Everything your tutor can do</span>
              </span>
            </Link>
          </ToolTiles>
        </section>

        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">My Books</h2>
              <p className="lead">Read, watch, practice, ask</p>
            </div>
            <Link className="view-all" href={`/shelf?class=${classLevel}`}>
              View all <LineIcon name="right" size={14} />
            </Link>
          </div>
          <div className="book-row">
            {subjects.map((item) => (
              <Link
                key={item}
                className="book-wide"
                href={`/chapters?class=${classLevel}&subject=${encodeURIComponent(item)}`}
              >
                <BookCover classLevel={classLevel} subject={item} />
                <span>
                  <strong>{item}</strong>
                  <span>{chaptersFor(classLevel, item).length} chapters</span>
                  <b>Open the book</b>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
