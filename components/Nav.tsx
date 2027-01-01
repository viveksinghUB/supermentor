"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Item = { href: string; label: string; icon: keyof typeof ICONS; match?: string[]; children?: Item[] };

const ICONS = {
  home: (
    <>
      <path d="M3 13L16 3l13 10-2 3H5z" fill="#347879" />
      <path d="M6 14h20v14H6z" fill="#8fd6cf" />
      <path d="M13 19h6v9h-6z" fill="#245a5b" />
    </>
  ),
  learn: (
    <>
      <path d="M3 7c5-2 9-1 13 2v19c-4-3-8-4-13-2z" fill="#fff6e3" stroke="#c9823c" strokeWidth="2" />
      <path d="M29 7c-5-2-9-1-13 2v19c4-3 8-4 13-2z" fill="#ffe9bf" stroke="#c9823c" strokeWidth="2" />
    </>
  ),
  books: (
    <>
      <path d="M5 21l17-4 5 4-17 5z" fill="#5b6fb5" />
      <path d="M5 14l17-4 5 4-17 5z" fill="#7f4bb0" />
      <path d="M5 7l17-4 5 4-17 5z" fill="#a877d6" />
      <path d="M5 7v4l5 5v-4zM5 14v4l5 5v-4zM5 21v4l5 5v-4z" fill="#4b2f78" />
    </>
  ),
  courses: (
    <>
      <path d="M6 3h14l6 6v20H6z" fill="#fff" stroke="#c6556a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 3v6h6" fill="#f3c9d0" stroke="#c6556a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 14l9 5-9 5z" fill="#347879" />
    </>
  ),
  breakdown: (
    <>
      <rect x="3" y="4" width="26" height="7" rx="2.5" fill="#4f9ef0" />
      <rect x="9" y="13" width="20" height="7" rx="2.5" fill="#6a4fd0" />
      <rect x="15" y="22" width="14" height="7" rx="2.5" fill="#f2b84b" />
      <path d="M5 14v11h6" stroke="#6a4fd0" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  marking: (
    <>
      <path d="M9 20l-2 10 9-4 9 4-2-10z" fill="#f2b84b" />
      <circle cx="16" cy="13" r="11" fill="#63bf6b" />
      <path d="M11 13l4 4 7-7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  practice: (
    <>
      <path d="M4 28l3-9L22 4l6 6-15 15z" fill="#f2b84b" />
      <path d="M22 4l6 6-4 4-6-6z" fill="#e2687a" />
      <path d="M4 28l3-9 6 6z" fill="#f7e3c4" />
    </>
  ),
  tools: (
    <>
      <path d="M11 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="#2c3f8f" strokeWidth="3" fill="none" />
      <rect x="3" y="9" width="26" height="18" rx="4" fill="#5b6fd8" />
      <path d="M3 17h26" stroke="#2c3f8f" strokeWidth="2" />
      <rect x="13" y="14" width="6" height="6" rx="1.5" fill="#f2b84b" />
    </>
  ),
  stats: (
    <>
      <rect x="4" y="17" width="6" height="11" rx="2" fill="#3fb6c4" />
      <rect x="13" y="10" width="6" height="18" rx="2" fill="#5b8bf2" />
      <rect x="22" y="4" width="6" height="24" rx="2" fill="#8a5be8" />
    </>
  ),
  activity: (
    <>
      <path d="M4 22h7v6H4zM12 17h7v11h-7zM20 11h7v17h-7z" fill="#e2687a" />
      <path d="M4 13L13 7l4 3 9-7" stroke="#b83a58" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  results: (
    <>
      <path d="M7 3h18v26l-9-6-9 6z" fill="#3a5bdc" />
      <path d="M16 8l2 4 4.5.6-3.3 3.1.8 4.4-4-2.1-4 2.1.8-4.400L9.5 12.6 14 12z" fill="#ffd25e" />
    </>
  ),
  forum: (
    <>
      <path d="M3 8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-7l-6 5v-5.2A4 4 0 0 1 3 14z" fill="#3a8fd9" />
      <path d="M13 20h7a5 5 0 0 0 5-5v-3.5a4 4 0 0 1 4 4V21a4 4 0 0 1-3 3.9V29l-5-4h-4a4 4 0 0 1-4-4z" fill="#f2b84b" />
      <path d="M8 9h10M8 13h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
} satisfies Record<string, ReactNode>;

const MAIN: Item[] = [
  { href: "/", label: "Home", icon: "home" },
  {
    href: "/shelf",
    label: "Learn",
    icon: "learn",
    children: [
      { href: "/shelf", label: "My Books", icon: "books", match: ["/shelf", "/chapters", "/chapter", "/session"] },
      { href: "/courses", label: "My courses", icon: "courses" },
      { href: "/breakdown", label: "Problem breakdown", icon: "breakdown" },
      { href: "/marking", label: "Answer marking", icon: "marking" },
    ],
  },
  { href: "/practise", label: "Practice", icon: "practice" },
  { href: "/forum", label: "Discussion forum", icon: "forum" },
  { href: "/tools", label: "Study Tools", icon: "tools", match: ["/tools", "/bank"] },
  { href: "/stats", label: "Question stats", icon: "stats" },
];

const MINE: Item[] = [
  { href: "/progress", label: "My Progress", icon: "activity" },
  { href: "/results", label: "My Results", icon: "results" },
];

const TABS: Item[] = [
  MAIN[0],
  { href: "/shelf", label: "Books", icon: "books", match: ["/shelf", "/chapters", "/chapter", "/session", "/marking", "/courses"] },
  MAIN[2],
  { href: "/tools", label: "Tools", icon: "tools", match: ["/tools", "/bank", "/stats", "/breakdown", "/forum"] },
  { href: "/progress", label: "Progress", icon: "activity", match: ["/progress", "/results"] },
];

function isOn(item: Item, pathname: string) {
  if (item.href === "/") return pathname === "/";
  return (item.match ?? [item.href]).some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

function NavLink({ item, pathname }: { item: Item; pathname: string }) {
  const on = isOn(item, pathname);
  return (
    <Link href={item.href} className={on ? "is-active" : ""} aria-current={on ? "page" : undefined}>
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">{ICONS[item.icon]}</svg>
      <span>{item.label}</span>
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  return (
    <>
      <aside className="side-rail">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>
            <span className="brand-name">RajSchool<wbr />SuperMentor</span>
            <span className="brand-sub">CBSE, class 9 to 12</span>
          </span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          {MAIN.map((item) =>
            item.children ? (
              <details key={item.label} open>
                <summary>
                  <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">{ICONS[item.icon]}</svg>
                  <span>{item.label}</span>
                </summary>
                <div className="nav-branch">
                  {item.children.map((child) => (
                    <NavLink key={child.label} item={child} pathname={pathname} />
                  ))}
                </div>
              </details>
            ) : (
              <NavLink key={item.label} item={item} pathname={pathname} />
            ),
          )}
          <hr />
          {MINE.map((item) => (
            <NavLink key={item.label} item={item} pathname={pathname} />
          ))}
        </nav>
      </aside>
      <nav className="tab-bar" aria-label="Main">
        {TABS.map((item) => (
          <NavLink key={item.label} item={item} pathname={pathname} />
        ))}
      </nav>
    </>
  );
}
