const PATHS = {
  back: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  up: "M12 19V5M6 11l6-6 6 6",
  close: "M6 6l12 12M18 6L6 18",
  panel: "M13 6l-6 6 6 6M19 6l-6 6 6 6",
  plus: "M12 5v14M5 12h14",
  play: "M8 5l11 7-11 7z",
  pause: "M8 5v14M16 5v14",
  replay: "M4 5v5h5M5 10a8 8 0 1 1-1 5",
  sound: "M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
  mute: "M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.4.4.5 1 .5 1.6h6c0-.6.1-1.2.5-1.6A6 6 0 0 0 12 3z",
  doubt: "M5 8h6M8 5v6M14 8h5M5 15l5 5M10 15l-5 5M14 16h5M14 19h5",
  lines: "M5 7h14M5 12h9M5 17h12",
  check: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  thumb: "M7 10v11M15 6l-1 4h5.5a2 2 0 0 1 2 2.5l-2 7a2 2 0 0 1-2 1.5H4A1.5 1.5 0 0 1 2.5 19.5v-8A1.5 1.5 0 0 1 4 10h3l4.5-7A3 3 0 0 1 15 6z",
  flag: "M5 21V4M5 4h13l-2.5 4L18 12H5",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4",
  tick: "M5 12l5 5 9-10",
} as const;

export type LineIconName = keyof typeof PATHS;

export function LineIcon({ name, size = 18 }: { name: LineIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
