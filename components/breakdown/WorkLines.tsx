import { Rich } from "@/components/chapter/Rich";
import type { Line } from "@/lib/breakdown/types";
import styles from "./breakdown.module.css";

/** Lines of working, one under another. Matrices are drawn as grids. */
export function WorkLines({ lines }: { lines: Line[] }) {
  return (
    <div className={styles.work}>
      {lines.map((line, index) =>
        typeof line === "string" ? (
          <p key={index}><Rich>{line}</Rich></p>
        ) : (
          <div key={index} className={styles.matrixLine}>
            {line.before && <span><Rich>{line.before}</Rich></span>}
            <table className={line.bars ? styles.bars : styles.matrix}>
              <tbody>
                {line.rows.map((row, r) => (
                  <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
            {line.after && <span><Rich>{line.after}</Rich></span>}
          </div>
        ),
      )}
    </div>
  );
}
