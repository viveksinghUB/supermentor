/** The tutor, drawn. Used in the chat panel and standing in the board's dock. */
export function TutorAvatar({ bust = false }: { bust?: boolean }) {
  return (
    <svg
      className={bust ? "tutor-bust" : "tutor-face"}
      viewBox={bust ? "0 0 120 150" : "22 8 76 76"}
      aria-hidden="true"
    >
      {!bust && <rect x="22" y="8" width="76" height="76" fill="#d8efec" />}
      <path d="M12 150c0-36 14-52 34-57h28c20 5 34 21 34 57z" fill="#bcd6ea" />
      <path d="M46 93l14 16 14-16-4-12H50z" fill="#c98f63" />
      <path d="M46 92l14 18-9 9-10-24zM74 92l-14 18 9 9 10-24z" fill="#dcebf6" />
      <path d="M60 112v38" stroke="#93b6d1" strokeWidth="1.5" />
      <circle cx="36" cy="54" r="5" fill="#c98f63" />
      <circle cx="84" cy="54" r="5" fill="#c98f63" />
      <path d="M38 44c0-16 10-24 22-24s22 8 22 24v12c0 15-10 27-22 27S38 71 38 56z" fill="#dba574" />
      <path d="M38 60c3 4 7 4 11 2 4-3 18-3 22 0 4 2 8 2 11-2-1 15-10 25-22 25S39 75 38 60z" fill="#2b211c" />
      <path d="M52 68c4 4 12 4 16 0-3-2-13-2-16 0z" fill="#f6e6dc" />
      <path d="M36 50c-3-22 8-36 26-35 17 0 25 13 22 35-3-6-4-12-8-16-9 3-20 3-30-1-5 4-7 10-10 17z" fill="#2b211c" />
      <g fill="none" stroke="#1d2b2b" strokeWidth="2">
        <rect x="42" y="47" width="15" height="11" rx="4" />
        <rect x="63" y="47" width="15" height="11" rx="4" />
        <path d="M57 51h6" />
      </g>
      <circle cx="50" cy="52" r="1.8" fill="#1d2b2b" />
      <circle cx="70" cy="52" r="1.8" fill="#1d2b2b" />
    </svg>
  );
}
