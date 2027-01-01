"use client";

import { useState, type DragEvent, type ReactNode } from "react";
import styles from "./book.module.css";

/** A box to choose or drop one PDF. What happens to the file is up to `onPick`. */
export function PdfPicker({
  label,
  hint,
  busy,
  error,
  onPick,
}: {
  label: string;
  hint?: ReactNode;
  busy?: boolean;
  error?: string | null;
  onPick: (file: File) => void;
}) {
  const [over, setOver] = useState(false);

  function drop(event: DragEvent) {
    event.preventDefault();
    setOver(false);
    const file = event.dataTransfer.files[0];
    if (file && !busy) onPick(file);
  }

  return (
    <div
      className={styles.picker}
      data-over={over || undefined}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
    >
      <label className="btn btn-primary" aria-disabled={busy || undefined}>
        {label}
        <input
          className="sr-only"
          type="file"
          accept="application/pdf,.pdf"
          disabled={busy}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = ""; // so the same file can be chosen again
            if (file) onPick(file);
          }}
        />
      </label>
      {hint && <p>{hint}</p>}
      <p role="alert" className={styles.problem}>{error}</p>
    </div>
  );
}
