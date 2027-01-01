"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { LineIcon } from "@/components/LineIcon";
import { chaptersFor } from "@/lib/curriculum";
import { getPack } from "@/lib/packs";
import { setClassLevel } from "@/lib/progress";
import { subjectsFor } from "@/lib/subjects";
import { toolHref, type Tool } from "@/lib/tools";
import { DeskArt } from "./DeskArt";
import { ToolIcon } from "./ToolIcon";

const CLASSES = [9, 10, 11, 12];

type Props = {
  tool: Tool;
  classLevel: number;
  subject?: string;
  onClose: () => void;
};

/** Asks for the subject, chapter and topic, then opens the tool there. */
export function ToolDialog({ tool, classLevel, subject, onClose }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [level, setLevel] = useState(classLevel);
  const subjects = useMemo(() => subjectsFor(level), [level]);
  const [picked, setPicked] = useState(subject ?? "");
  const current = subjects.includes(picked) ? picked : subjects[0];
  const chapters = useMemo(
    () => chaptersFor(level, current).filter((chapter) => getPack(chapter.topicId)),
    [level, current],
  );
  const [number, setNumber] = useState(0);
  const [step, setStep] = useState(0);
  const chapter = chapters.find((item) => item.number === number) ?? chapters[0];
  const pack = chapter ? getPack(chapter.topicId) : undefined;

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  function open() {
    if (!chapter || !pack) return;
    setClassLevel(level);
    router.push(toolHref(tool.id, chapter, pack.id, step));
  }

  return (
    <dialog
      ref={dialog}
      className="tool-dialog"
      aria-labelledby="tool-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="tool-dialog-inner">
        <DeskArt />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            open();
          }}
        >
          <header>
            <ToolIcon id={tool.id} size={34} />
            <h2 id="tool-dialog-title">{tool.name}</h2>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
              <LineIcon name="close" size={22} />
            </button>
          </header>
          <div className="tool-fields">
            <div className="segmented" role="group" aria-label="Class">
              {CLASSES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === level}
                  onClick={() => {
                    setLevel(item);
                    setNumber(0);
                    setStep(0);
                  }}
                >
                  Class {item}
                </button>
              ))}
            </div>
            <label className="field">
              Subject
              <select
                value={current}
                onChange={(event) => {
                  setPicked(event.target.value);
                  setNumber(0);
                  setStep(0);
                }}
              >
                {subjects.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Chapter
              <select
                value={chapter?.number}
                onChange={(event) => {
                  setNumber(Number(event.target.value));
                  setStep(0);
                }}
              >
                {chapters.map((item) => (
                  <option key={item.number} value={item.number}>
                    {item.number}. {item.name}
                  </option>
                ))}
              </select>
            </label>
            {tool.id === "explainer" && pack && (
              <label className="field">
                Topic
                <select value={step} onChange={(event) => setStep(Number(event.target.value))}>
                  {pack.beats.map((beat, index) => (
                    <option key={beat.title} value={index}>
                      {pack.chapter}.{index + 1} {beat.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {chapter && pack && chapter.name !== pack.chapterName && (
              <p className="muted">
                {tool.name} opens with {pack.topic}, the {chapter.subject} topic ready in Class {level}.
              </p>
            )}
          </div>
          <footer>
            <button type="button" className="text-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!pack}>
              Open {tool.name}
            </button>
          </footer>
        </form>
      </div>
    </dialog>
  );
}
