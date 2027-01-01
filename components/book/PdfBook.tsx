"use client";

import { useEffect, useState } from "react";
import { useText } from "@/components/chapter/lang";
import { officialFile, readPlace, savePlace } from "@/lib/books";
import type { Lang, RichChapter } from "@/lib/chapters/types";
import { openPdf, PdfError, type OpenedPdf, type PdfProblem } from "@/lib/pdf/open";
import { loadPdf, removePdf, savePdf } from "@/lib/pdf/store";
import type { ChapterRef } from "@/lib/types";
import { BookStage } from "./BookStage";
import { PdfPage } from "./PdfPage";
import { PdfPicker } from "./PdfPicker";
import styles from "./book.module.css";

const ZOOMS = [1, 1.5, 2];

/** Gets the official PDF through the app's server, because NCERT does not let other sites read its files directly. */
async function fetchOfficial(file: string) {
  const answer = await fetch(`/api/ncert/${file}`);
  if (!answer.ok) throw new Error(`status ${answer.status}`);
  return answer.arrayBuffer();
}

/** The official chapter. It is kept in this browser after the first visit, and a student can also open their own download. */
export function PdfBook({ chapter, rich, lang }: { chapter: ChapterRef; rich: RichChapter; lang: Lang }) {
  const t = useText();
  const key = `${rich.id}:${lang}`;
  const file = officialFile(chapter, lang);
  const [pdf, setPdf] = useState<OpenedPdf | null>(null);
  const [state, setState] = useState<"looking" | "fetching" | "empty" | "opening" | "open">("looking");
  const [problem, setProblem] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  // A file kept from an earlier visit opens by itself. Otherwise the official one is fetched.
  useEffect(() => {
    let closed = false;
    (async () => {
      const stored = await loadPdf(key).catch(() => undefined);
      if (!stored && file && !closed) setState("fetching");
      const data = stored?.data ?? (file && !closed ? await fetchOfficial(file) : undefined);
      const opened = data && (await openPdf(data));
      if (closed) return opened?.close();
      if (opened) {
        setPdf(opened);
        setPage(Math.min(opened.pages - 1, Number(readPlace(`${key}:pdf`)) || 0));
      }
      setState(opened ? "open" : "empty");
      if (!stored && data && file) await savePdf(key, { name: file, data }).catch(() => {});
    })().catch(() => {
      if (closed) return;
      setFailed(true);
      setState("empty");
    });
    return () => {
      closed = true;
    };
  }, [key, file, attempt]);

  useEffect(() => () => pdf?.close(), [pdf]);

  const say = (why: PdfProblem) =>
    ({
      "not-pdf": t("That file is not a PDF. Choose the chapter file you downloaded.", "यह PDF फ़ाइल नहीं है। डाउनलोड किए हुए अध्याय की फ़ाइल चुनिए।"),
      zip: t("That is a zip of the whole book. Open the zip first, then choose the chapter's PDF from it.", "यह पूरी पुस्तक की zip फ़ाइल है। पहले zip खोलिए, फिर उसमें से अध्याय की PDF चुनिए।"),
      locked: t("That PDF is locked with a password, so it cannot be opened here.", "इस PDF पर पासवर्ड लगा है, इसलिए यह यहाँ नहीं खुल सकती।"),
      broken: t("That PDF could not be opened. Download it again, then try once more.", "यह PDF नहीं खुल सकी। इसे फिर से डाउनलोड करके कोशिश कीजिए।"),
    })[why];

  async function pick(chosen: File) {
    setProblem(null);
    setState("opening");
    try {
      const data = await chosen.arrayBuffer();
      const opened = await openPdf(data);
      setPdf(opened);
      setPage(0);
      setZoom(1);
      savePlace(`${key}:pdf`, "0");
      setState("open");
      await savePdf(key, { name: chosen.name, data }).catch(() => {}); // it still opens when it cannot be kept
    } catch (error) {
      setProblem(say(error instanceof PdfError ? error.problem : "broken"));
      setState("empty");
    }
  }

  async function forget() {
    await removePdf(key).catch(() => {});
    setPdf(null);
    setFailed(false);
    setState("empty");
  }

  if (state === "looking") return <p className={styles.wait}>{t("Opening the book…", "पुस्तक खुल रही है…")}</p>;

  if (state === "fetching") {
    return (
      <p className={styles.wait} role="status">
        {t("Getting the chapter from NCERT. The first time can take up to a minute…", "NCERT से अध्याय आ रहा है। पहली बार में एक मिनट तक लग सकता है…")}
      </p>
    );
  }

  if (!pdf || state !== "open") {
    return (
      <section className={styles.start}>
        <h2>{t("Read the official NCERT chapter here", "NCERT का असली अध्याय यहाँ पढ़िए")}</h2>
        <p role="status">{failed && t("NCERT's website did not answer just now. Try again, or download the chapter yourself.", "NCERT की वेबसाइट ने अभी जवाब नहीं दिया। फिर कोशिश कीजिए, या अध्याय ख़ुद डाउनलोड कीजिए।")}</p>
        {file && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={state === "opening"}
            onClick={() => {
              setFailed(false);
              setProblem(null);
              setState("looking");
              setAttempt(attempt + 1);
            }}
          >
            {failed ? t("Try again", "फिर कोशिश कीजिए") : t("Open the chapter", "अध्याय खोलिए")}
          </button>
        )}
        <h3>{t("Or use your own download", "या अपनी डाउनलोड की हुई फ़ाइल खोलिए")}</h3>
        <ol>
          <li>
            <p>
              {t("Download the chapter from NCERT's website. It is free.", "NCERT की वेबसाइट से अध्याय डाउनलोड कीजिए। यह मुफ़्त है।")}{" "}
              {file && t(`The file is usually called ${file}.`, `फ़ाइल का नाम आम तौर पर ${file} होता है।`)}
            </p>
            {rich.book && <a className="btn btn-outline" href={rich.book.url} target="_blank" rel="noreferrer">{t("Open NCERT's page", "NCERT का पेज खोलिए")}</a>}
          </li>
          <li>
            <p>{t("Choose the PDF. It opens as a book with pages that turn.", "वह PDF चुनिए। वह पन्ने पलटने वाली पुस्तक बनकर खुलेगी।")}</p>
            <PdfPicker
              label={state === "opening" ? t("Opening…", "खुल रही है…") : t("Choose the PDF", "PDF चुनिए")}
              busy={state === "opening"}
              error={problem}
              onPick={pick}
              hint={t("The file stays in this browser on your device. We do not get a copy.", "फ़ाइल आपके डिवाइस के इसी ब्राउज़र में रहती है। हमें इसकी कॉपी नहीं मिलती।")}
            />
          </li>
        </ol>
      </section>
    );
  }

  return (
    <>
      <BookStage ratio={pdf.ratio}>
        {(sheet, frame) =>
          frame({
            id: `${sheet.width}x${sheet.height}`,
            count: pdf.pages,
            page,
            onPage: (next) => {
              setPage(next);
              savePlace(`${key}:pdf`, String(next));
            },
            swipe: zoom === 1,
            renderPage: (index) => (
              <PdfPage doc={pdf.doc} index={index} width={sheet.width} height={sheet.height} zoom={zoom} label={t(`Page ${index + 1}`, `पृष्ठ ${index + 1}`)} />
            ),
            pageName: (index) => t(`Page ${index + 1} of ${pdf.pages}`, `पृष्ठ ${index + 1} / ${pdf.pages}`),
            tools: (
              <button type="button" className="chip" onClick={() => setZoom(ZOOMS[(ZOOMS.indexOf(zoom) + 1) % ZOOMS.length])}>
                {t("Zoom", "ज़ूम")} {zoom * 100}%
              </button>
            ),
          })
        }
      </BookStage>
      <p className={styles.note}>
        {t("Source:", "स्रोत:")} {rich.book && <a href={rich.book.url} target="_blank" rel="noreferrer">{rich.book.label}</a>}{t(". © NCERT. This app is not run by NCERT.", "। © NCERT। यह ऐप NCERT का नहीं है।")}{" "}
        <button type="button" onClick={forget}>{t("Use another file", "दूसरी फ़ाइल चुनिए")}</button>
      </p>
    </>
  );
}
