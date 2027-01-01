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

/** The official chapter, from the PDF a student downloaded. The file stays in their browser. */
export function PdfBook({ chapter, rich, lang }: { chapter: ChapterRef; rich: RichChapter; lang: Lang }) {
  const t = useText();
  const key = `${rich.id}:${lang}`;
  const file = officialFile(chapter, lang);
  const [pdf, setPdf] = useState<OpenedPdf | null>(null);
  const [state, setState] = useState<"looking" | "empty" | "opening" | "open">("looking");
  const [problem, setProblem] = useState<string | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  // A file opened on an earlier visit opens by itself.
  useEffect(() => {
    let closed = false;
    (async () => {
      const stored = await loadPdf(key);
      const opened = stored && (await openPdf(stored.data));
      if (closed) return opened?.close();
      if (opened) {
        setPdf(opened);
        setPage(Math.min(opened.pages - 1, Number(readPlace(`${key}:pdf`)) || 0));
      }
      setState(opened ? "open" : "empty");
    })().catch(() => {
      if (!closed) setState("empty");
    });
    return () => {
      closed = true;
    };
  }, [key]);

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
      setUnsaved(!(await savePdf(key, { name: chosen.name, data }).then(() => true, () => false)));
    } catch (error) {
      setProblem(say(error instanceof PdfError ? error.problem : "broken"));
      setState("empty");
    }
  }

  async function forget() {
    await removePdf(key).catch(() => {});
    setPdf(null);
    setState("empty");
  }

  if (state === "looking") return <p className={styles.wait}>{t("Opening the book…", "पुस्तक खुल रही है…")}</p>;

  if (!pdf || state !== "open") {
    return (
      <section className={styles.start}>
        <h2>{t("Read the official NCERT chapter here", "NCERT का असली अध्याय यहाँ पढ़िए")}</h2>
        <ol>
          <li>
            <p>
              {t("Download the chapter from NCERT's website. It is free.", "NCERT की वेबसाइट से अध्याय डाउनलोड कीजिए। यह मुफ़्त है।")}{" "}
              {file && t(`The file is usually called ${file}.`, `फ़ाइल का नाम आम तौर पर ${file} होता है।`)}
            </p>
            <a className="btn btn-outline" href={rich.book.url} target="_blank" rel="noreferrer">{t("Open NCERT's page", "NCERT का पेज खोलिए")}</a>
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
        {unsaved
          ? t("This browser could not keep the file, so choose it again next time.", "यह ब्राउज़र फ़ाइल नहीं रख सका, इसलिए अगली बार इसे फिर चुनिए।")
          : t("This PDF is kept only in this browser.", "यह PDF सिर्फ़ इसी ब्राउज़र में रखी है।")}{" "}
        <button type="button" onClick={forget}>{t("Remove it", "इसे हटाइए")}</button>
      </p>
    </>
  );
}
