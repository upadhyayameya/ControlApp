import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { domains as cdpDomains } from "@/data/cdp/blueprint";
import { getPublishedPosts } from "@/lib/news";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/check"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/tracker"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/cdp"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/cdp/practice"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/news"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
  const servicePages = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const cdpPages = cdpDomains.map((d) => ({
    url: absoluteUrl(`/cdp/domains/${d.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const posts = getPublishedPosts().map((p) => ({
    url: absoluteUrl(`/news/${p.slug}`),
    lastModified: p.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticPages, ...servicePages, ...cdpPages, ...posts];
}
