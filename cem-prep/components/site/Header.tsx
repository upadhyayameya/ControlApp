"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70 print:hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight" aria-current={pathname === "/" ? "page" : undefined}>
          <Mark />
          {site.name}
        </Link>
        <ThemeToggle />
      </div>
      <nav aria-label="Main" className="border-t border-line/60">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 sm:px-8">
          {site.nav.map((l) => {
            const target = "match" in l ? l.match : l.href;
            const active = pathname.startsWith(target);
            return (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`-mb-px block border-b-2 px-3 py-2.5 text-sm transition-colors ${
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
    </header>
  );
}

/** A small gauge mark: the product's logo. */
export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <path d="M8 21a8 8 0 0 1 16 0" fill="none" stroke="var(--accent-fg)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 21l4.5-6" stroke="var(--accent-fg)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
