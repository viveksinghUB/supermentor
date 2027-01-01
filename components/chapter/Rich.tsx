import type { ReactNode } from "react";
import styles from "./chapter.module.css";

const OPENERS = [
  { open: "**", close: "**", wrap: (kids: ReactNode, key: number) => <strong key={key}>{kids}</strong> },
  { open: "^{", close: "}", wrap: (kids: ReactNode, key: number) => <sup key={key}>{kids}</sup> },
  { open: "_{", close: "}", wrap: (kids: ReactNode, key: number) => <sub key={key}>{kids}</sub> },
  {
    open: "\\r{",
    close: "}",
    wrap: (kids: ReactNode, key: number) => (
      <span key={key} className={styles.root}>
        <span aria-hidden="true">√</span>
        <span className="sr-only">root </span>
        <span className={styles.rootBody}>{kids}</span>
      </span>
    ),
  },
  { open: "*", close: "*", wrap: (kids: ReactNode, key: number) => <em key={key}>{kids}</em> },
];

/** Index of the matching close, skipping nested braces or brackets. */
function findClose(text: string, from: number, open: string, close: string) {
  if (close === "}") {
    let depth = 1;
    for (let i = from; i < text.length; i += 1) {
      if (text[i] === "{") depth += 1;
      if (text[i] === "}" && --depth === 0) return i;
    }
    return -1;
  }
  return text.indexOf(close, from);
}

function parse(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let plain = "";
  let i = 0;
  const flush = () => {
    if (plain) out.push(plain);
    plain = "";
  };
  while (i < text.length) {
    if (text.startsWith("[[", i)) {
      const end = text.indexOf("]]", i);
      const bar = text.indexOf("|", i);
      if (end > 0 && bar > 0 && bar < end) {
        flush();
        out.push(
          <span key={i} className={styles.frac}>
            <span>{parse(text.slice(i + 2, bar))}</span>
            <span className="sr-only"> over </span>
            <span>{parse(text.slice(bar + 1, end))}</span>
          </span>,
        );
        i = end + 2;
        continue;
      }
    }
    const rule = OPENERS.find((item) => text.startsWith(item.open, i));
    if (rule) {
      const start = i + rule.open.length;
      const end = findClose(text, start, rule.open, rule.close);
      if (end > start) {
        flush();
        out.push(rule.wrap(parse(text.slice(start, end)), i));
        i = end + rule.close.length;
        continue;
      }
    }
    plain += text[i];
    i += 1;
  }
  flush();
  return out;
}

export function Rich({ children }: { children: string }) {
  return <>{parse(children)}</>;
}
