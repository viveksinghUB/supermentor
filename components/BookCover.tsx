type BookCoverProps = {
  classLevel: number;
  subject: string;
};

const PALETTE: Record<string, { sky: string; ground: string; ink: string }> = {
  Science: { sky: "#d7efe8", ground: "#1f6f62", ink: "#123f38" },
  Mathematics: { sky: "#fdeecb", ground: "#b4420f", ink: "#5c2408" },
  Physics: { sky: "#dce6f7", ground: "#2a4578", ink: "#172848" },
  Chemistry: { sky: "#f6e4d6", ground: "#8a4b32", ink: "#4d2818" },
  Mathematics: { sky: "#fbe3dc", ground: "#c4503f", ink: "#6b2419" },
  Biology: { sky: "#e4efd6", ground: "#3f6a38", ink: "#23401e" },
};

export function BookCover({ classLevel, subject }: BookCoverProps) {
  const tone = PALETTE[subject] ?? PALETTE.Science;
  return (
    <svg className="book-art" viewBox="0 0 180 240" role="img" aria-label={`${subject}, Class ${classLevel}`}>
      <rect width="180" height="240" rx="10" fill={tone.sky} />
      <rect x="0" y="168" width="180" height="72" fill={tone.ground} />
      {subject === "Mathematics" ? (
        <>
          <path d="M44 134H132V58z" fill="none" stroke={tone.ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M120 134v-12h12" fill="none" stroke={tone.ink} strokeWidth="2" />
          <path d="M66 134a22 22 0 0 0-5-15" fill="none" stroke={tone.ground} strokeWidth="3" />
        </>
      ) : subject === "Physics" ? (
        <>
          <circle cx="90" cy="92" r="28" fill="none" stroke={tone.ink} strokeWidth="3" />
          <ellipse cx="90" cy="92" rx="46" ry="16" fill="none" stroke={tone.ink} strokeWidth="2" />
          <circle cx="128" cy="84" r="5" fill={tone.ground} />
        </>
      ) : subject === "Chemistry" ? (
        <>
          <path d="M74 48h32v28l22 52H52l22-52z" fill="none" stroke={tone.ink} strokeWidth="3" />
          <circle cx="78" cy="118" r="6" fill={tone.ground} />
          <circle cx="98" cy="128" r="4" fill={tone.ink} />
        </>
      ) : subject === "Mathematics" ? (
        <>
          <path d="M48 134V58l84 76z" fill="none" stroke={tone.ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 120h14v14" fill="none" stroke={tone.ink} strokeWidth="2" />
          <path d="M108 112a26 26 0 0 0-6 22" fill="none" stroke={tone.ground} strokeWidth="3" />
        </>
      ) : subject === "Biology" ? (
        <>
          <path d="M90 42c28 24 28 62 0 92-28-30-28-68 0-92z" fill="none" stroke={tone.ink} strokeWidth="3" />
          <path d="M90 58v62" stroke={tone.ink} strokeWidth="2" />
        </>
      ) : (
        <>
          <circle cx="68" cy="96" r="22" fill="none" stroke={tone.ink} strokeWidth="3" />
          <circle cx="112" cy="108" r="16" fill="none" stroke={tone.ink} strokeWidth="3" />
          <circle cx="68" cy="96" r="6" fill={tone.ground} />
          <circle cx="112" cy="108" r="4" fill={tone.ground} />
        </>
      )}
      <text x="16" y="198" fill="#f7fbff" fontSize="13">
        Class {classLevel}
      </text>
      <text x="16" y="222" fill="#ffffff" fontSize={subject.length > 10 ? 20 : 22} fontWeight="700">
        {subject}
      </text>
    </svg>
  );
}
