"use client";

import { useSearchParams } from "next/navigation";
import { Practice, type Source } from "@/components/cem/Practice";
import { getDomain } from "@/data/domains";

const SOURCES: Source[] = ["all", "unseen", "missed"];

/** Reads ?domain= and ?source= and starts the practice setup with them. */
export function PracticeFromUrl() {
  const sp = useSearchParams();
  const domainParam = sp.get("domain");
  const sourceParam = sp.get("source") ?? "";
  const domain = domainParam && getDomain(domainParam) ? domainParam : null;
  const source = (SOURCES as string[]).includes(sourceParam) ? (sourceParam as Source) : "all";
  // key resets the session when the URL filter changes
  return <Practice key={`${domain}-${source}`} initialDomain={domain} initialSource={source} />;
}
