/** Site-wide configuration. Rename the product or change the domain here. */
export const site = {
  name: "CEM Prep",
  tagline: "Study, practise and pass the Certified Energy Manager exam.",
  description:
    "Free prep for the AEE Certified Energy Manager (CEM®) exam: study notes for all 14 Body of Knowledge sections, explained practice questions, timed mock exams weighted like the real one, worked problems and a printable formula sheet.",
  /** Set NEXT_PUBLIC_SITE_URL at build time to the production address. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_US",
  nav: [
    { href: "/study/policy", match: "/study", label: "Study notes" },
    { href: "/practice", label: "Practice" },
    { href: "/mock", label: "Mock exam" },
    { href: "/problems", label: "Worked problems" },
    { href: "/formulas", label: "Formula sheet" },
  ],
} as const;

export const trademarkNotice =
  "CEM® and Certified Energy Manager® are registered marks of the Association of Energy Engineers (AEE). This site is independent and is not affiliated with or endorsed by AEE. Questions are original practice material, not AEE exam items.";

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
