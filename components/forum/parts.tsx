import type { ReactNode } from "react";
import styles from "./forum.module.css";

export function SavedNote({ shared }: { shared: boolean }) {
  if (shared) return null;
  return (
    <p className={styles.note}>
      <strong>Only you can see what you post here for now.</strong> Your questions, answers and likes are saved in this
      browser. They are not shared with other students yet.
    </p>
  );
}

export function SampleTag() {
  return <span className={styles.sample}>Sample</span>;
}

export function Byline({ by, at, sample, children }: { by: string; at: number; sample: boolean; children?: ReactNode }) {
  return (
    <p className={styles.byline}>
      <span className={styles.avatar} aria-hidden="true">{by.charAt(0)}</span>
      <span>{by}</span>
      {sample ? <SampleTag /> : <time dateTime={new Date(at).toISOString()}>{ago(at)}</time>}
      {children}
    </p>
  );
}

function ago(at: number) {
  const minutes = Math.floor((Date.now() - at) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return days === 1 ? "yesterday" : `${days} days ago`;
  return new Date(at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function Rules() {
  return (
    <ul className={styles.rules}>
      <li>Keep your name, school, phone number and social media private.</li>
      <li>Be kind. Explain the step, not only the answer.</li>
      <li>Report a post that is rude, unsafe or shares private details.</li>
      <li>If you feel unsafe, tell an adult you trust or call Childline on 1098.</li>
    </ul>
  );
}
