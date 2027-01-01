const KEY = "supermentor.breakdown";

/** Ids of problems whose practice the student has answered correctly, kept in this browser. */
export function readSolved(): string[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function markSolved(id: string) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...new Set([...readSolved(), id])]));
  } catch {
    // Storage can be full or blocked. The page still works without the mark.
  }
}
