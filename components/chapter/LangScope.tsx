"use client";

import { Noto_Sans_Devanagari } from "next/font/google";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/chapters/types";
import styles from "./chapter.module.css";
import { LangProvider } from "./lang";

const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", preload: false });

/** Sets the language, and a Hindi font when needed, for everything inside. */
export function LangScope({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <LangProvider value={lang}>
      <div lang={lang} className={lang === "hi" ? `${devanagari.variable} ${styles.hindi}` : undefined}>
        {children}
      </div>
    </LangProvider>
  );
}

export function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  return (
    <div className={`${styles.segments} ${styles.langSwitch}`} role="group" aria-label="Language / भाषा">
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => onChange("en")}>English</button>
      <button type="button" lang="hi" aria-pressed={lang === "hi"} onClick={() => onChange("hi")}>हिन्दी</button>
    </div>
  );
}
