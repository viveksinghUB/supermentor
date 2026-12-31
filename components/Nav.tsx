"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/shelf", label: "Books" },
  { href: "/practise", label: "Practise" },
  { href: "/marking", label: "Marking" },
  { href: "/progress", label: "Progress" },
  { href: "/results", label: "Results" },
  { href: "/stats", label: "Question stats" },
];

function Mark({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true as const };
  if (name === "Home") {
    return (
      <svg {...common}>
        <path d="M4 11.5 12 5l8 6.5V20H4z" />
      </svg>
    );
  }
  if (name === "Books") {
    return (
      <svg {...common}>
        <path d="M5 5h6v14H5zM13 5h6v14h-6z" />
      </svg>
    );
  }
  if (name === "Practise") {
    return (
      <svg {...common}>
        <path d="M5 19 16 8l3 3L8 22H5z" />
        <path d="M14 6l3 3" />
      </svg>
    );
  }
  if (name === "Marking") {
    return (
      <svg {...common}>
        <path d="M5 12.5 10 17l9-10" />
      </svg>
    );
  }
  if (name === "Progress") {
    return (
      <svg {...common}>
        <path d="M5 19V9M12 19V5M19 19v-7" />
      </svg>
    );
  }
  if (name === "Question stats") {
    return (
      <svg {...common}>
        <path d="M4 19h16" />
        <path d="M7 16V9M12 16V5M17 16v-4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6 5h12v14H6z" />
      <path d="M9 9h6M9 13h6" />
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  return (
    <aside className="side-rail">
      <Link href="/" className="brand">
        <span className="brand-mark" aria-hidden="true">R</span>
        <span>
          <span className="display brand-name">RajSchoolSuperMentor</span>
          <span className="brand-sub">CBSE Science</span>
        </span>
      </Link>
      <nav className="site-nav" aria-label="Main">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : link.href === "/shelf"
                ? pathname.startsWith("/shelf") || pathname.startsWith("/chapters") || pathname.startsWith("/chapter") || pathname.startsWith("/session")
                : pathname.startsWith(link.href);
          return (
            <Link key={link.href} href={link.href} className={active ? "is-active" : ""}>
              <Mark name={link.label} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
