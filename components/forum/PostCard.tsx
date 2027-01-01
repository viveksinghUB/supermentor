"use client";

import { useState } from "react";
import { LineIcon } from "@/components/LineIcon";
import { REPORT_REASONS, type ForumAction, type PostView } from "@/lib/forum/types";
import { Byline } from "./parts";
import styles from "./forum.module.css";

type Props = {
  post: PostView;
  threadId: string;
  canChoose?: boolean;
  moderator: boolean;
  busy: boolean;
  onAct: (input: ForumAction) => void;
};

export function PostCard({ post, threadId, canChoose, moderator, busy, onAct }: Props) {
  const [open, setOpen] = useState<"" | "report" | "delete">("");
  const at = { id: threadId, post: post.id };
  const vote = (value: 1 | -1) => onAct({ action: "vote", ...at, value: post.myVote === value ? 0 : value });

  if (post.state !== "shown" && !moderator) {
    return (
      <p className={styles.hidden}>
        {post.state === "reported"
          ? "You reported this post, so it is hidden for you."
          : "This post is hidden while it is being checked."}
        {post.mine && (
          <button type="button" className="text-btn" disabled={busy} onClick={() => onAct({ action: "delete", ...at })}>
            Delete my post
          </button>
        )}
      </p>
    );
  }

  return (
    <>
      {post.best && <p className={styles.best}><LineIcon name="tick" size={18} /> This answer helped</p>}
      {post.state !== "shown" && <p className={styles.best}>Hidden from students until it is checked</p>}
      {post.body && <p className={styles.body}>{post.body}</p>}
      <Byline by={post.by} at={post.at} sample={post.sample}>{post.mine && <span>(you)</span>}</Byline>
      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.vote} ${post.myVote === 1 ? styles.voted : ""}`}
          aria-pressed={post.myVote === 1}
          aria-label={`Like, ${post.likes}`}
          title={post.mine ? "You cannot like your own post" : "Like"}
          disabled={busy || post.mine}
          onClick={() => vote(1)}
        >
          <LineIcon name="thumb" /> {post.likes}
        </button>
        <button
          type="button"
          className={`${styles.vote} ${styles.down} ${post.myVote === -1 ? styles.voted : ""}`}
          aria-pressed={post.myVote === -1}
          aria-label={`Dislike, ${post.dislikes}`}
          title={post.mine ? "You cannot dislike your own post" : "Dislike"}
          disabled={busy || post.mine}
          onClick={() => vote(-1)}
        >
          <LineIcon name="thumb" /> {post.dislikes}
        </button>
        {canChoose && (
          <button type="button" className={styles.quiet} disabled={busy} onClick={() => onAct({ action: "best", ...at })}>
            <LineIcon name="tick" size={16} /> {post.best ? "Undo “this helped”" : "This helped"}
          </button>
        )}
        <span className={styles.gap} />
        {(post.mine || moderator) && (
          <button type="button" className={styles.quiet} aria-expanded={open === "delete"} onClick={() => setOpen(open === "delete" ? "" : "delete")}>
            {post.mine ? "Delete" : "Remove"}
          </button>
        )}
        {!post.mine && !moderator && (
          <button type="button" className={styles.quiet} aria-expanded={open === "report"} onClick={() => setOpen(open === "report" ? "" : "report")}>
            <LineIcon name="flag" size={16} /> Report
          </button>
        )}
      </div>
      {open === "report" && (
        <div className={styles.ask}>
          <p>What is wrong with this post?</p>
          <div>
            {REPORT_REASONS.map((reason) => (
              <button key={reason} type="button" className="chip" disabled={busy} onClick={() => onAct({ action: "report", ...at, reason })}>
                {reason}
              </button>
            ))}
          </div>
        </div>
      )}
      {open === "delete" && (
        <div className={styles.ask}>
          <p>{post.id === threadId ? "Delete this question and all its answers?" : "Delete this answer?"} This cannot be undone.</p>
          <div>
            <button type="button" className="chip" disabled={busy} onClick={() => onAct({ action: "delete", ...at })}>Yes, delete</button>
            <button type="button" className="chip" onClick={() => setOpen("")}>No, keep it</button>
          </div>
        </div>
      )}
    </>
  );
}
