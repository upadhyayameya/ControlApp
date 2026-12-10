"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/cem", label: "Overview" },
  { href: "/cem/study/policy", match: "/cem/study", label: "Study notes" },
  { href: "/cem/practice", label: "Practice" },
  { href: "/cem/mock", label: "Mock exam" },
  { href: "/cem/problems", label: "Worked problems" },
  { href: "/cem/formulas", label: "Formula sheet" },
];

/** Section navigation shared by every CEM page. */
export function CemNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="CEM prep" className="border-b border-line print:hidden">
      <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 sm:px-8">
        {links.map((l) => {
          const target = l.match ?? l.href;
          const active = l.href === "/cem" ? pathname === "/cem" : pathname.startsWith(target);
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block border-b-2 px-3 py-3 text-sm transition-colors ${
                  active ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
