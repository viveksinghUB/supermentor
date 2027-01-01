"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/chapters/types";

const KEY = "supermentor.lang";
const CHANGED = "supermentor:lang";

function subscribe(notify: () => void) {
  window.addEventListener(CHANGED, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(CHANGED, notify);
    window.removeEventListener("storage", notify);
  };
}

/** The language the student reads chapters in, remembered in this browser. */
export function useReadingLang(): [Lang, (lang: Lang) => void] {
  const lang = useSyncExternalStore<Lang>(
    subscribe,
    () => (window.localStorage.getItem(KEY) === "hi" ? "hi" : "en"),
    () => "en",
  );
  const choose = (next: Lang) => {
    window.localStorage.setItem(KEY, next);
    window.dispatchEvent(new Event(CHANGED));
  };
  return [lang, choose];
}

const LangContext = createContext<Lang>("en");
export const LangProvider = LangContext.Provider;

/** Inside a figure or block: `const t = useText()`, then `t("Object", "बिंब")`. */
export function useText() {
  const lang = useContext(LangContext);
  return (en: string, hi: string) => (lang === "hi" ? hi : en);
}
