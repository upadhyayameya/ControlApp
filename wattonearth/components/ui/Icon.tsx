import type { IconName } from "@/lib/types";

/**
 * Line icons, 24×24, drawn with the current text colour. Decorative by
 * default (aria-hidden); every icon sits next to a visible label.
 */
const paths: Record<IconName, React.ReactNode> = {
  audit: (
    <>
      <path d="M9 4h6l1 2h3v14H5V6h3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  bill: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  hvac: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10c0-4 1-6 4-6 2 0 2 3-1 5" />
      <path d="M14 12c4 0 6 1 6 4 0 2-3 2-5-1" />
      <path d="M12 14c0 4-1 6-4 6-2 0-2-3 1-5" />
      <path d="M10 12c-4 0-6-1-6-4 0-2 3-2 5 1" />
    </>
  ),
  bms: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 12l3-3 3 2 4-4" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  solar: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M12 1.5v1.5M17.5 7H19M5 7h1.5M15.9 3.1l-1 1M8.1 3.1l1 1" />
      <path d="M4 21l2-8h12l2 8z" />
      <path d="M5 17h14M10 13l-1 8M14 13l1 8" />
    </>
  ),
  co2: (
    <>
      <path d="M7 18a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z" />
      <path d="M9.5 13.5a1.5 1.5 0 1 0 0 1.5M13 12.8a1.4 1.4 0 1 1 0 2.4 1.4 1.4 0 0 1 0-2.4z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  portal: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18M9 21V9" />
      <path d="M12.5 17l2-3 2 1.5 2-3.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z" />
      <path d="M7 17h2M12 17h2M17 17h2" />
    </>
  ),
  building: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" />
    </>
  ),
  hotel: (
    <>
      <path d="M3 20V8M21 20v-6a3 3 0 0 0-3-3h-7v9" />
      <path d="M3 17h18" />
      <circle cx="7" cy="12" r="2" />
    </>
  ),
  hospital: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 7v6M9 10h6M10 21v-4h4v4" />
    </>
  ),
  mall: (
    <>
      <path d="M5 8h14l-1 13H6z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  export: (
    <>
      <path d="M3 17l2 4h14l2-4z" />
      <path d="M6 17V9h6v8M12 13h6v4" />
      <path d="M15 3l3 3-3 3M18 6h-6" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  leaf: (
    <>
      <path d="M5 19c0-9 6-15 15-15 0 9-6 15-15 15z" />
      <path d="M5 19l8-8" />
    </>
  ),
  spark: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />,
};

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
