import { useId, type ReactNode } from "react";
import type { ToolId } from "@/lib/tools";

const TONES: Record<ToolId, [string, string]> = {
  explainer: ["#f0705c", "#d9497c"],
  flashcards: ["#d65a72", "#7f4bb0"],
  formulas: ["#5cc59a", "#2f9c84"],
  quiz: ["#5b8bf2", "#3a5bdc"],
  rapid: ["#8a5be8", "#d0488f"],
  bank: ["#f3b04a", "#ea7b3c"],
  stats: ["#3fb6c4", "#2c7fb8"],
  marking: ["#63bf6b", "#2c8f6a"],
  breakdown: ["#4f9ef0", "#6a4fd0"],
  course: ["#e0728a", "#a8456f"],
  all: ["#1d2b2b", "#1d2b2b"],
};

/** Colourful study-tool icons, drawn for this app. */
export function ToolIcon({ id, size = 40 }: { id: ToolId; size?: number }) {
  const gradient = useId();
  const [from, to] = TONES[id];
  const fill = `url(#${gradient})`;
  const white = { stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

  const art: Record<ToolId, ReactNode> = {
    explainer: (
      <>
        <rect x="7" y="5" width="24" height="30" rx="5" fill={fill} />
        <path d="M13 13h12M13 19h12M13 25h7" {...white} />
        <path d="M22 33l2-6 9-9 4 4-9 9z" fill="#f2b84b" />
        <path d="M22 33l2-6 4 4z" fill="#f7e3c4" />
      </>
    ),
    flashcards: (
      <>
        <rect x="20" y="9" width="16" height="23" rx="3" transform="rotate(18 28 20)" fill="#9db4f5" />
        <rect x="13" y="7" width="16" height="23" rx="3" transform="rotate(4 21 18)" fill="#b48ae0" />
        <rect x="6" y="6" width="17" height="24" rx="3" transform="rotate(-10 14 18)" fill={fill} />
      </>
    ),
    formulas: (
      <>
        <path d="M8 9a4 4 0 0 1 4-4h13l8 8v18a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill={fill} />
        <path d="M25 5l8 8h-5a3 3 0 0 1-3-3z" fill="#bfe9d8" />
        <path d="M13 23l2.5 0 3 6 4-11h6" {...white} />
      </>
    ),
    quiz: (
      <>
        <rect x="7" y="7" width="26" height="29" rx="5" fill={fill} />
        <rect x="13" y="3" width="14" height="8" rx="3" fill="#f2b84b" />
        <path d="M12 19l2 2 4-4M22 19h6M12 28l2 2 4-4M22 28h6" {...white} />
      </>
    ),
    rapid: (
      <>
        <rect x="16" y="2" width="8" height="5" rx="2" fill={to} />
        <circle cx="20" cy="22" r="15" fill={fill} />
        <path d="M22 11l-8 13h6l-2 9 9-13h-6z" fill="#ffd25e" />
      </>
    ),
    bank: (
      <>
        <rect x="5" y="6" width="30" height="24" rx="6" fill={fill} />
        <path d="M12 29v7l8-7z" fill={to} />
        <path d="M16.5 15a3.5 3.5 0 1 1 5 3.200c-1.2.6-1.5 1.3-1.5 2.300M20 24.500v.1" {...white} />
      </>
    ),
    stats: (
      <>
        <rect x="5" y="5" width="30" height="30" rx="7" fill={fill} />
        <path d="M13 27v-7M20 27V13M27 27v-10" {...white} strokeWidth="3.4" />
      </>
    ),
    marking: (
      <>
        <circle cx="19" cy="17" r="14" fill={fill} />
        <path d="M12 28l-2 10 9-4 9 4-2-10z" fill="#f2b84b" />
        <circle cx="19" cy="17" r="14" fill={fill} />
        <path d="M13 17l4 4 8-8" {...white} strokeWidth="3" />
      </>
    ),
    breakdown: (
      <>
        <rect x="4" y="5" width="32" height="8" rx="3" fill={fill} />
        <rect x="10" y="16" width="26" height="8" rx="3" fill={fill} opacity="0.8" />
        <rect x="16" y="27" width="20" height="8" rx="3" fill="#f2b84b" />
        <path d="M7 17v14h5" stroke={to} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </>
    ),
    course: (
      <>
        <path d="M8 8a4 4 0 0 1 4-4h12l9 9v19a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill={fill} />
        <path d="M24 4l9 9h-6a3 3 0 0 1-3-3z" fill="#f7d3dc" />
        <path d="M16 17l10 6-10 6z" fill="#fff" />
      </>
    ),
    all: (
      <g fill="none" stroke={fill} strokeWidth="2.2">
        <rect x="11" y="11" width="7" height="7" rx="2" />
        <rect x="22" y="11" width="7" height="7" rx="2" />
        <rect x="11" y="22" width="7" height="7" rx="2" />
        <rect x="22" y="22" width="7" height="7" rx="2" />
      </g>
    ),
  };

  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="6" y1="4" x2="34" y2="36">
          <stop stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      {art[id]}
    </svg>
  );
}
