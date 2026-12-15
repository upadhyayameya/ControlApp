import type { IconName, Service, ServicePillar } from "@/lib/types";

/**
 * Service catalogue. `priceLabel: null` renders as the pricing-model text
 * ("Fixed fee, confirmed before we start" etc.) — set real prices here when
 * ready (listed in README → Placeholders).
 *
 * Copy rules: describe what we deliver, never results we cannot promise. No
 * client names, no savings percentages, no prices that are not set here.
 */
export const services: Service[] = [
  /* ---------------------------------------------------------------- */
  /* Measure                                                           */
  /* ---------------------------------------------------------------- */
  {
    slug: "energy-audit",
    name: "Energy Audit",
    shortName: "Energy Audit",
    pillar: "measure",
    icon: "audit",
    outcome: "Know exactly where energy and money go — and what to fix first.",
    tagline:
      "A fixed-price, data-led audit of your facility, built from your bills, meter data and BMS trends and checked against how the site actually runs.",
    whoFor: [
      "Hotels, offices, hospitals and malls with 12+ months of electricity bills",
      "Plants that want a fast view of where energy is going before a capex decision",
      "Owners and facility managers who need an independent second opinion on vendor proposals",
    ],
    deliverables: [
      "Energy baseline and Energy Performance Index (EPI) or specific energy consumption, benchmarked",
      "End-use breakdown (HVAC, lighting, plug loads, process, utilities) from data and walk-through",
      "Ranked list of energy conservation measures with savings, cost and simple payback in ₹",
      "Tariff and contract-demand review, including power factor and time-of-day opportunities",
      "Scope 1 and Scope 2 emissions baseline aligned with the GHG Protocol",
      "A 60-minute walkthrough of findings with your team",
    ],
    howItWorks: [
      "Share 12–24 months of bills, meter or BMS exports and basic facility details",
      "We analyse the data and walk through the facility with your engineer",
      "You receive the report within an agreed timeline, followed by a findings call",
    ],
    priceLabel: null,
    pricingModel: "fixed",
    relatedRegimes: ["ECBC", "BRSR"],
  },
  {
    slug: "ghg-inventory-roadmap",
    name: "GHG Inventory & Decarbonisation Roadmap",
    shortName: "GHG Inventory & Roadmap",
    pillar: "measure",
    icon: "co2",
    outcome: "A credible carbon footprint and a costed plan to bring it down.",
    tagline:
      "A Scope 1, 2 and (where it matters) Scope 3 inventory under the GHG Protocol, followed by a year-by-year reduction roadmap costed in ₹ and tCO₂e.",
    whoFor: [
      "Companies setting their first emissions baseline or a reduction target",
      "Boards and promoters who need a defensible answer to customer and investor questions",
      "Groups with several sites that want one consistent method across all of them",
    ],
    deliverables: [
      "Organisational and operational boundary, documented",
      "Scope 1 and 2 inventory with emission factors and sources listed",
      "Scope 3 screening to identify the categories that are material for your business",
      "Marginal abatement cost curve: measures ranked by ₹ per tCO₂e",
      "Reduction roadmap with milestones, owners and the data you need to track progress",
    ],
    howItWorks: [
      "Agree boundaries, base year and the questions the inventory must answer",
      "Collect activity data across sites and calculate the inventory",
      "Model reduction options and agree a roadmap with your leadership team",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["BRSR", "CCTS"],
  },

  /* ---------------------------------------------------------------- */
  /* Reduce                                                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "tariff-bill-optimisation",
    name: "Tariff & Bill Optimisation",
    shortName: "Tariff & Bill Optimisation",
    pillar: "reduce",
    icon: "bill",
    outcome: "Lower electricity bills without touching a single machine.",
    tagline:
      "A line-by-line review of your electricity bills and supply contract: contract demand, power factor, time-of-day use, tariff category and billing errors.",
    whoFor: [
      "HT consumers — hotels, hospitals, malls, offices and plants — with sizeable monthly bills",
      "Sites that pay demand penalties, power-factor charges or have never revisited their contract demand",
      "Finance teams that want the bill explained in plain language",
    ],
    deliverables: [
      "12–24 month bill analysis with every charge explained",
      "Contract-demand recommendation based on your actual load profile",
      "Power-factor and time-of-day opportunities, quantified in ₹",
      "List of billing errors or anomalies to raise with your DISCOM",
      "A short action list: what to change, who to write to, and the expected annual effect",
    ],
    howItWorks: [
      "Share your bills and, if available, your supply agreement and meter data",
      "We analyse the tariff structure against how you actually use power",
      "You get a short report and a call to walk through the actions",
    ],
    priceLabel: null,
    pricingModel: "fixed",
    relatedRegimes: [],
  },
  {
    slug: "hvac-chiller-optimisation",
    name: "HVAC & Chiller Plant Optimisation",
    shortName: "HVAC & Chiller Optimisation",
    pillar: "reduce",
    icon: "hvac",
    outcome: "Cut the biggest load in most Indian buildings — cooling.",
    tagline:
      "Chiller plants, cooling towers, pumps and air-side systems analysed from trend data, with control-sequence and setpoint changes that cost little to implement.",
    whoFor: [
      "Hotels, hospitals, malls and offices with central chilled-water plants",
      "Plants with process cooling or large compressed-air and HVAC loads",
      "Facilities where comfort complaints and high bills happen at the same time",
    ],
    deliverables: [
      "Plant efficiency (kW/TR) analysis from trend data or spot measurements",
      "Review of chiller staging, chilled-water and condenser-water setpoints and pump control",
      "Air-side review: schedules, VAV/AHU operation, fresh-air and economiser opportunities",
      "Ranked measures with savings, cost and payback — low-cost controls changes first",
      "Implementation support with your operations team or BMS vendor",
    ],
    howItWorks: [
      "Collect plant data, BMS trends and equipment details",
      "Analyse plant and air-side performance and agree priorities with your team",
      "Support implementation and confirm the result in the data",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["ECBC"],
  },
  {
    slug: "bms-analytics-retro-commissioning",
    name: "BMS Analytics & Retro-commissioning",
    shortName: "BMS Analytics & Retro-Cx",
    pillar: "reduce",
    icon: "bms",
    outcome: "Find the savings hiding in schedules, setpoints and overrides.",
    tagline:
      "Fault detection and diagnostics on your building management system, followed by retro-commissioning so the building runs the way it was designed to.",
    whoFor: [
      "Buildings with a BMS that nobody has looked at closely since handover",
      "Owners who suspect systems run when the building is empty",
      "Portfolios that want the same checks applied across every site",
    ],
    deliverables: [
      "BMS point review: what is monitored, what is controlled and what is missing",
      "Fault and anomaly list from trend data — simultaneous heating/cooling, stuck valves, overrides, schedules",
      "Sequence-of-operations review with recommended changes",
      "Retro-commissioning plan and a before/after check of each fix",
    ],
    howItWorks: [
      "Export trend data from your BMS (we help your vendor set this up)",
      "Run fault detection and review the findings with your engineers",
      "Implement fixes in priority order and verify them in the data",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["ECBC"],
  },
  {
    slug: "solar-renewable-advisory",
    name: "Solar & Renewable Energy Advisory",
    shortName: "Solar & Renewables",
    pillar: "reduce",
    icon: "solar",
    outcome: "Choose the right mix of rooftop solar and green power — on the numbers.",
    tagline:
      "Independent advice on rooftop and ground-mounted solar, green-energy open access and other renewable procurement options, sized to your load and tariff.",
    whoFor: [
      "Facilities comparing vendor solar proposals, capex versus RESCO/PPA",
      "Large consumers exploring green-energy open access or green tariffs",
      "Companies that need renewable electricity for emissions targets or customer requirements",
    ],
    deliverables: [
      "Load-profile analysis and solar sizing matched to self-consumption",
      "Comparison of options: capex, RESCO/PPA, open access and green tariff",
      "Financial model: payback, IRR and ₹ per kWh over the project life",
      "Independent review of vendor proposals and generation estimates",
      "Effect on Scope 2 emissions, with the method stated",
    ],
    howItWorks: [
      "Share bills, load data, roof or land details and any vendor proposals",
      "We model the options against your tariff and state regulations",
      "You get a recommendation and support through vendor selection",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["BRSR"],
  },

  /* ---------------------------------------------------------------- */
  /* Verify                                                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "energy-carbon-portal",
    name: "Energy & Carbon Portal",
    shortName: "Energy & Carbon Portal",
    pillar: "verify",
    icon: "portal",
    outcome: "Your energy, cost and emissions in one place — every month.",
    tagline:
      "A client portal that turns your monthly bills and meter data into EPI, cost and tCO₂e dashboards, flags anomalies and keeps your reporting data ready. Now taking early-access sites.",
    whoFor: [
      "Single sites that want to see energy, cost and emissions without spreadsheets",
      "Hotel groups and portfolios that want every site on one screen",
      "Companies that report energy and emissions for BRSR or to customers",
    ],
    deliverables: [
      "Monthly dashboards for energy, ₹ and tCO₂e by site, meter and fuel",
      "Benchmarks against your own baseline and similar facilities",
      "Alerts for unusual consumption, demand spikes and billing anomalies",
      "Scope 1 and 2 emissions calculated with emission factors that are listed and sourced",
      "Downloadable reports for management, BRSR and customer questionnaires",
    ],
    howItWorks: [
      "Join early access and tell us about your sites",
      "Upload bills or connect meter and BMS exports; we set up your baseline",
      "Log in any time; we review the numbers with you every quarter",
    ],
    priceLabel: null,
    pricingModel: "subscription",
    relatedRegimes: ["BRSR", "CCTS"],
  },
  {
    slug: "monitoring-verification",
    name: "Monitoring & Verification Subscription",
    shortName: "Monitoring & Verification",
    pillar: "verify",
    icon: "chart",
    outcome: "Savings that are measured, not promised.",
    tagline:
      "Monthly tracking of energy, cost and emissions against your baseline — so savings are proven, not promised, and drift is caught early.",
    whoFor: [
      "Facilities that have implemented efficiency measures and need to prove the savings",
      "Portfolios (hotel chains, office parks) that want one consistent view across sites",
      "Companies preparing emissions data for BRSR or buyer questionnaires every year",
    ],
    deliverables: [
      "Weather- and occupancy-normalised baseline model using IPMVP-style methods",
      "Monthly dashboard and short commentary: energy, ₹, tCO₂e, and variance from baseline",
      "Alerts for abnormal consumption, demand spikes and billing anomalies",
      "Quarterly review call and an annual savings and emissions statement",
    ],
    howItWorks: [
      "We build a baseline from historical data and agree the adjustment method with you",
      "Each month you (or your BMS) send data; we analyse and report",
      "Every quarter we review performance and re-prioritise actions",
    ],
    priceLabel: null,
    pricingModel: "subscription",
    relatedRegimes: ["BRSR", "CCTS"],
  },
  {
    slug: "fractional-energy-manager",
    name: "Energy Manager on Retainer",
    shortName: "Energy Manager on Retainer",
    pillar: "verify",
    icon: "person",
    outcome: "A senior energy engineer on your team, without a full-time hire.",
    tagline:
      "Ongoing access to an experienced energy engineer for a fixed monthly fee: reviewing data, vendor proposals and projects, and keeping your energy plan on track.",
    whoFor: [
      "Mid-size companies that cannot justify a full-time energy manager",
      "Facility teams that want a second opinion before signing vendor proposals",
      "Groups running several efficiency projects at once",
    ],
    deliverables: [
      "Monthly review of energy, cost and emissions with written commentary",
      "Technical review of vendor proposals, specifications and claimed savings",
      "Project tracking for efficiency and solar projects",
      "Support with internal reporting and management presentations",
      "An agreed number of hours each month, with priorities set by you",
    ],
    howItWorks: [
      "Agree scope, hours and the metrics that matter to you",
      "Monthly working sessions and on-call technical support",
      "Quarterly review of priorities and results",
    ],
    priceLabel: null,
    pricingModel: "subscription",
    relatedRegimes: [],
  },

  /* ---------------------------------------------------------------- */
  /* Comply                                                            */
  /* ---------------------------------------------------------------- */
  {
    slug: "ccts-readiness",
    name: "CCTS Readiness",
    shortName: "CCTS Readiness",
    pillar: "comply",
    icon: "factory",
    outcome: "Know your exposure to India's carbon market and how to meet it.",
    tagline:
      "Prepare for India's Carbon Credit Trading Scheme: understand your likely obligation, your emissions intensity and the most cost-effective path to meet targets.",
    whoFor: [
      "Plants in energy-intensive sectors that may be notified as obligated entities",
      "Facilities that want to generate credits through the offset mechanism",
      "Management teams that need a clear briefing on exposure and timelines",
    ],
    deliverables: [
      "Applicability screening against the latest notified sectors and thresholds",
      "Baseline GHG emissions intensity (tCO₂e per tonne of product) with a data trail",
      "Target-gap analysis and a ranked abatement plan with ₹/tCO₂e",
      "Monitoring, reporting and verification (MRV) readiness checklist",
    ],
    howItWorks: [
      "Screen applicability using the official notifications linked in our tracker",
      "Build the emissions-intensity baseline from plant records",
      "Model abatement options and agree an implementation plan",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["CCTS"],
  },
  {
    slug: "cbam-emissions-data-pack",
    name: "CBAM Emissions Data Pack",
    shortName: "CBAM Data Pack",
    pillar: "comply",
    icon: "export",
    outcome: "Give your EU buyers the embedded-emissions data they need.",
    tagline:
      "Installation-level embedded-emissions data for exporters of CBAM goods, prepared in the structure your EU importer needs.",
    whoFor: [
      "Exporters of iron & steel, aluminium, cement and other CBAM goods to the EU",
      "Suppliers whose EU customers are asking for embedded-emissions data",
      "Plants that want to understand how their carbon intensity compares before buyers do",
    ],
    deliverables: [
      "Installation boundary, production processes and CN codes mapped",
      "Direct and indirect embedded emissions calculated per tonne of product",
      "Data prepared for the importer's communication template, with a clear audit trail",
      "Gap list: what to meter or record to replace default values with actual data",
    ],
    howItWorks: [
      "Scoping call to confirm products, CN codes and installation boundary",
      "Data collection from production, fuel, electricity and precursor records",
      "Calculation, review with your team and hand-over of the data pack",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["CBAM"],
  },
  {
    slug: "brsr-value-chain",
    name: "BRSR Value-Chain Support",
    shortName: "BRSR Value-Chain",
    pillar: "comply",
    icon: "shield",
    outcome: "Answer your listed customers' energy and emissions questions with confidence.",
    tagline:
      "Energy and emissions data your listed customers can use — for suppliers asked to support BRSR Core value-chain disclosures.",
    whoFor: [
      "MSME and mid-size suppliers to listed companies",
      "Listed companies organising energy and emissions data collection from their value chain",
      "Hotels and commercial buildings that are tenants or vendors of listed groups",
    ],
    deliverables: [
      "Energy consumption and Scope 1 & 2 emissions compiled with sources documented",
      "Intensity metrics (per ₹ turnover, per tonne, per m²) in the format your customer requests",
      "A short data-quality note that makes third-party assurance easier",
      "A reduction roadmap you can share with customers",
    ],
    howItWorks: [
      "Collect the customer's questionnaire and your utility and fuel records",
      "Compile, calculate and review the numbers with you",
      "Deliver the filled questionnaire and supporting workbook",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["BRSR"],
  },
  {
    slug: "ecbc-green-building",
    name: "ECBC & Green Building Support",
    shortName: "ECBC & Green Buildings",
    pillar: "comply",
    icon: "building",
    outcome: "Design new buildings that comply — and cost less to run.",
    tagline:
      "Energy Conservation Building Code compliance checks and energy modelling for new buildings and major renovations, plus the energy sections of green-building certifications.",
    whoFor: [
      "Developers and owners of new commercial buildings in states that have notified ECBC",
      "Projects pursuing IGBC, GRIHA or LEED ratings that need the energy credits done properly",
      "Architects and MEP consultants who want an independent energy review",
    ],
    deliverables: [
      "ECBC applicability check and compliance-path recommendation",
      "Envelope, lighting and HVAC compliance review against the code",
      "Whole-building energy model where the performance path is used",
      "Energy-credit documentation support for green-building certification",
      "Design recommendations that reduce lifetime operating cost",
    ],
    howItWorks: [
      "Review drawings and specifications at concept or design stage",
      "Run compliance checks or energy modelling and share findings with the design team",
      "Support the submission and respond to reviewer comments",
    ],
    priceLabel: null,
    pricingModel: "project",
    relatedRegimes: ["ECBC"],
  },
];

export const pillars: { key: ServicePillar; title: string; icon: IconName; body: string }[] = [
  {
    key: "measure",
    title: "Measure",
    icon: "chart",
    body: "Turn bills, meter data and BMS trends into a clear baseline of energy, cost and emissions — benchmarked against similar Indian facilities.",
  },
  {
    key: "reduce",
    title: "Reduce",
    icon: "bolt",
    body: "Find the measures that pay back: tariff and demand, HVAC and chiller plants, controls, and on-site or open-access renewables.",
  },
  {
    key: "verify",
    title: "Verify",
    icon: "check",
    body: "Prove savings against a normalised baseline every month — in our portal, with an engineer who reviews the numbers with you.",
  },
  {
    key: "comply",
    title: "Comply",
    icon: "shield",
    body: "Be ready for CCTS, CBAM, BRSR and ECBC with emissions and energy data that holds up to buyers, auditors and regulators.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function servicesFor(pillar: ServicePillar): Service[] {
  return services.filter((s) => s.pillar === pillar);
}
