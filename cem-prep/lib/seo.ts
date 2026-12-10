import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

/** Per-page metadata with a canonical URL and Open Graph defaults. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} · ${site.name}`, description, url, siteName: site.name, locale: site.locale, type: "website" },
    twitter: { card: "summary", title: `${title} · ${site.name}`, description },
  };
}
