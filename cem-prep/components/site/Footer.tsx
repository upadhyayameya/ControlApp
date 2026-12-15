import Link from "next/link";
import { site, trademarkNotice } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line print:hidden">
      <div className="mx-auto max-w-6xl px-5 py-10 text-sm sm:px-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
            <li><Link href="/" className="hover:text-fg">Overview</Link></li>
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-fg">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-muted">{trademarkNotice}</p>
        <p className="mt-2 text-xs text-muted">
          {site.name} · Your progress is stored only in this browser.
        </p>
      </div>
    </footer>
  );
}
