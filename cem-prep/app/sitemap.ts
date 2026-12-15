import type { MetadataRoute } from "next";
import { domains } from "@/data/domains";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...["/practice", "/mock", "/problems", "/formulas"].map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...domains.map((d) => ({ url: absoluteUrl(`/study/${d.id}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
