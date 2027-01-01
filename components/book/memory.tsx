"use client";

import { createContext, useContext } from "react";

/** What a student has done on the pages: an option chosen, steps shown. Pages far from the open one are not drawn, so this lives above them. */
export type BookMemory = {
  values: Record<string, number>;
  set: (key: string, value: number) => void;
  /** Opens the tutor, with a question when there is one. Absent when the book has no tutor. */
  ask?: (question?: string) => void;
};

const MemoryContext = createContext<BookMemory>({ values: {}, set: () => {} });
export const BookMemoryProvider = MemoryContext.Provider;
export const useBookMemory = () => useContext(MemoryContext);
