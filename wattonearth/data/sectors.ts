import type { IconName } from "@/lib/types";

/** Who we work with. Copy describes typical needs — no client names or results. */
export const sectors: {
  key: string;
  name: string;
  icon: IconName;
  need: string;
  services: string[]; // service slugs
}[] = [
  {
    key: "hotels",
    name: "Hotels & hospitality",
    icon: "hotel",
    need: "Round-the-clock cooling, hot water and kitchens make energy one of the largest controllable costs per room.",
    services: ["energy-audit", "hvac-chiller-optimisation", "energy-carbon-portal"],
  },
  {
    key: "commercial",
    name: "Offices & malls",
    icon: "mall",
    need: "Chiller plants and BMS schedules drive the bill. Tenants and owners increasingly ask for energy and emissions data.",
    services: ["bms-analytics-retro-commissioning", "tariff-bill-optimisation", "ecbc-green-building"],
  },
  {
    key: "healthcare",
    name: "Hospitals",
    icon: "hospital",
    need: "Critical loads, strict indoor conditions and 24×7 operation — savings must never compromise patient care.",
    services: ["hvac-chiller-optimisation", "energy-audit", "solar-renewable-advisory"],
  },
  {
    key: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    need: "Specific energy consumption, contract demand and carbon intensity now matter to buyers, banks and regulators.",
    services: ["ccts-readiness", "ghg-inventory-roadmap", "tariff-bill-optimisation"],
  },
  {
    key: "exporters",
    name: "Exporters & suppliers",
    icon: "export",
    need: "EU importers and listed customers are asking for embedded-emissions and energy data — with a clear method behind it.",
    services: ["cbam-emissions-data-pack", "brsr-value-chain", "ghg-inventory-roadmap"],
  },
];

/** Why Watt on Earth — statements about how we work, not claims about results. */
export const principles: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Data first",
    body: "We start from the bills, meters and BMS trends you already have, so you get answers before you spend on new equipment.",
    icon: "chart",
  },
  {
    title: "Engineering-grade",
    body: "Savings are calculated the way an energy engineer would defend them — baselines, normalisation and a documented method.",
    icon: "audit",
  },
  {
    title: "Fixed, clear scopes",
    body: "Every engagement has defined deliverables and a fee agreed in writing before we start.",
    icon: "check",
  },
  {
    title: "Regulation-ready",
    body: "The same data that cuts cost also answers CCTS, CBAM, BRSR and ECBC questions — we build it once, properly.",
    icon: "shield",
  },
];
