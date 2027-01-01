import type { ReactNode } from "react";

/** Small colourful marks for the subject tabs. */
export function SubjectIcon({ subject }: { subject: string }) {
  const art: Record<string, ReactNode> = {
    Mathematics: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#f0705c" />
        <path d="M6 8h5M8.5 5.500v5M14 8h4.500M6.5 14.500l4 4M10.5 14.500l-4 4M14 15h4.500M14 18h4.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
    Physics: (
      <g fill="none" stroke="#3a5bdc" strokeWidth="1.7">
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
        <circle cx="12" cy="12" r="2" fill="#f2b84b" stroke="none" />
      </g>
    ),
    Biology: (
      <>
        <path d="M4 20C3 10 9 3 21 3c0 12-7 18-17 17z" fill="#63bf6b" />
        <path d="M4 20C8 14 12 10 17 7" stroke="#2c8f6a" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </>
    ),
  };
  const flask = (
    <>
      <path d="M9 3h6v6l5 9a2 2 0 0 1-2 3H6a2 2 0 0 1-2-3l5-9z" fill="#cfeee9" />
      <path d="M7 14h10l3 4a2 2 0 0 1-2 3H6a2 2 0 0 1-2-3z" fill={subject === "Chemistry" ? "#ea7b3c" : "#63bf6b"} />
      <path d="M8 3h8" stroke="#347879" strokeWidth="2" strokeLinecap="round" />
    </>
  );
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {art[subject] ?? flask}
    </svg>
  );
}
