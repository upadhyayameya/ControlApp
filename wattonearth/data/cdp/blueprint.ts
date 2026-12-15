/**
 * ASHRAE Certified Decarbonization Professional (CDP) — exam blueprint.
 *
 * Domains, subdomains, weightings and task statements are transcribed from
 * ASHRAE's "CDP Exam Blueprint" (Candidate Guidebook, Appendix A). Task text is
 * kept verbatim so candidates study against the official wording. If ASHRAE
 * revises the blueprint, update this file only — pages and the question bank
 * read from it, and `tests/cdp.test.ts` checks the weights still add to 100.
 *
 * `notes` are Watt on Earth study notes, not ASHRAE material.
 */

export const blueprintSource = {
  title: "ASHRAE CDP Exam Blueprint (Candidate Guidebook, Appendix A)",
  url: "https://www.ashrae.org/File%20Library/Professional%20Development/ASHRAE%20Certification/CDP-Exam-Blueprint.pdf",
  lastChecked: "2026-12-08",
};

export type SubdomainId =
  | "1.1" | "1.2"
  | "2.1" | "2.2" | "2.3" | "2.4"
  | "3.1" | "3.2" | "3.3" | "3.4"
  | "4.1" | "4.2" | "4.3" | "4.4" | "4.5"
  | "5.1" | "5.2"
  | "6.1" | "6.2" | "6.3" | "6.4" | "6.5"
  | "7.1" | "7.2" | "7.3" | "7.4" | "7.5"
  | "8.1" | "8.2" | "8.3" | "8.4" | "8.5";

export interface CdpSubdomain {
  id: SubdomainId;
  title: string;
  /** Percent of the exam; equals the number of questions on the 100-question exam. */
  weight: number;
  tasks: string[];
}

export interface StudyNote {
  term: string;
  detail: string;
}

export interface CdpDomain {
  n: number;
  slug: string;
  title: string;
  weight: number;
  summary: string;
  subdomains: CdpSubdomain[];
  notes: StudyNote[];
  /** Standards and guides worth reading for this domain (our selection). */
  references: string[];
}

export const domains: CdpDomain[] = [
  {
    n: 1,
    slug: "decarbonization-drivers",
    title: "Decarbonization Drivers",
    weight: 13,
    summary:
      "Why buildings decarbonize: climate risk and resilience on one side, owner goals, regulation, asset value and social impact on the other.",
    subdomains: [
      {
        id: "1.1",
        title: "Climate-Related Decarbonization Drivers",
        weight: 7,
        tasks: [
          "Describe the impact of climate change on building energy systems and operation",
          "Describe climate change impacts on facility resilience",
          "Identify owner’s goals for sustainability, resiliency, and carbon neutrality",
          "Identify climate change risk mitigation methods",
        ],
      },
      {
        id: "1.2",
        title: "Organization-Related Decarbonization Drivers",
        weight: 6,
        tasks: [
          "Describe owner requirements for facility resilience",
          "Identify requirements for building occupant comfort, IEQ, health, and safety",
          "Identify the drivers of building asset value",
          "Recognize government regulations, requirements, and building decarbonization standards",
          "Identify the associated social impacts of reducing carbon",
        ],
      },
    ],
    notes: [
      { term: "Physical vs transition risk", detail: "Physical risk is acute (heatwaves, floods, storms) or chronic (rising mean temperature, sea level). Transition risk comes from policy, technology, market and reputation shifts toward low carbon (TCFD / ISSB framing)." },
      { term: "Warming climate, changing loads", detail: "More cooling degree-days and fewer heating degree-days: peak cooling loads and run hours rise, heating falls. Design with future weather files, not only historical TMY data." },
      { term: "Resilience", detail: "Passive survivability (habitable conditions during an outage), thermal autonomy, on-site generation plus storage, and redundancy for critical loads." },
      { term: "Operational vs embodied carbon", detail: "Operational carbon comes from energy use in operation. Embodied carbon comes from materials and construction (upfront), maintenance and replacement, and end of life." },
      { term: "GHG scopes", detail: "Scope 1 covers direct emissions: on-site combustion and refrigerant leakage. Scope 2 covers purchased electricity, steam, heat and cooling. Scope 3 covers the value chain, including embodied carbon in materials and tenant emissions." },
      { term: "Asset value", detail: "Stranding risk means a building's emissions intensity crosses a decarbonization pathway such as CRREM. Building performance standards (BPS) add fines; green leases, tenant demand and lender ESG criteria add pressure." },
      { term: "Social impact", detail: "Removing on-site combustion cuts NOx and PM2.5 locally. Health co-benefits, energy equity and a just transition for disadvantaged communities." },
    ],
    references: [
      "ANSI/ASHRAE Standard 55 — Thermal Environmental Conditions for Human Occupancy",
      "ANSI/ASHRAE Standard 62.1 — Ventilation and Acceptable Indoor Air Quality",
      "ANSI/ASHRAE Standard 100 — Energy and Emissions Building Performance Standard for Existing Buildings",
      "GHG Protocol Corporate Standard and Scope 2 Guidance",
      "TCFD / IFRS S2 climate-related disclosures",
    ],
  },
  {
    n: 2,
    slug: "project-planning",
    title: "Project Planning",
    weight: 14,
    summary:
      "Auditing a building for decarbonization, reading the policy landscape, building the financial case, and turning it into a phased roadmap.",
    subdomains: [
      {
        id: "2.1",
        title: "Building (Built Environment) Decarbonization Audit",
        weight: 4,
        tasks: [
          "Conduct technical assessments, including: energy efficiency; electrification; building operations and maintenance; energy types",
          "Analyze project opportunities for building decarbonization improvements, including return on investment",
          "Use methods and tools to measure embodied and real-world operational carbon and greenhouse gas emissions",
          "Define a project’s decarbonization measures and specific strategies to be incorporated",
          "Develop pathway roadmaps, including interim goals and timeline",
          "Validate the building measurement and verification plan and conformance to industry standards (e.g., International Performance Measurement and Verification Protocol (IPMVP))",
        ],
      },
      {
        id: "2.2",
        title: "Policy and Regulation Review",
        weight: 3,
        tasks: [
          "Recognize and evaluate current and planned government policies, codes, and regulations that relate to building decarbonization for the project",
        ],
      },
      {
        id: "2.3",
        title: "Financial Planning",
        weight: 4,
        tasks: [
          "Evaluate utility and government financial incentives and rebates to support investment in building decarbonization measures for the project",
          "Create and present a life cycle cost analysis for financial advantages of decarbonization that does not focus just on first cost",
          "Estimate the cost of different building decarbonization measures",
          "Use Measurement & Verification to identify energy conservation measures and validate sustained performance",
          "Identify funding sources (considering energy tariffs, incentives, and grants) and assist in application preparation",
        ],
      },
      {
        id: "2.4",
        title: "Emissions Reduction Roadmap",
        weight: 3,
        tasks: [
          "Develop plans for implementing decarbonization measures aligned with regulatory requirements, emissions reduction targets, and owner goals",
        ],
      },
    ],
    notes: [
      { term: "ASHRAE Standard 211 audit levels", detail: "Level 1 is a walk-through with low-cost measures. Level 2 adds an energy survey and engineering analysis of measures with savings and costs. Level 3 is a detailed analysis of capital-intensive measures, often with monitoring or simulation." },
      { term: "IPMVP options", detail: "A: retrofit isolation, key parameters measured, others stipulated. B: retrofit isolation, all parameters measured. C: whole facility, utility meters with regression. D: calibrated simulation." },
      { term: "ASHRAE Guideline 14 calibration", detail: "Monthly data: NMBE within ±5% and CV(RMSE) ≤ 15%. Hourly data: NMBE within ±10% and CV(RMSE) ≤ 30%." },
      { term: "Life-cycle cost metrics", detail: "Net present value, savings-to-investment ratio (SIR > 1 is cost-effective), adjusted internal rate of return, discounted payback. Simple payback ignores the time value of money and savings beyond payback." },
      { term: "Marginal abatement cost curve", detail: "Ranks measures by cost per tonne CO2e avoided (x-axis is cumulative abatement). Measures below zero save money over their life." },
      { term: "Roadmap sequencing", detail: "Reduce loads first (envelope, controls, Cx), then electrify right-sized systems, then add on-site renewables, then procure off-site renewables for the remainder. Align replacements with end-of-life equipment cycles to avoid stranded capital." },
      { term: "Building performance standards", detail: "Laws such as NYC Local Law 97, BERDO (Boston) or BEPS that set declining limits on EUI or carbon intensity for existing buildings, with penalties." },
    ],
    references: [
      "ANSI/ASHRAE/ACCA Standard 211 — Standard for Commercial Building Energy Audits",
      "ASHRAE Guideline 14 — Measurement of Energy, Demand, and Water Savings",
      "IPMVP Core Concepts (EVO)",
      "NIST Handbook 135 — Life-Cycle Costing Manual",
      "ANSI/ASHRAE Standard 100 and ASHRAE Standard 228 (zero net energy / zero net carbon evaluation)",
    ],
  },
  {
    n: 3,
    slug: "project-development",
    title: "Project Development",
    weight: 13,
    summary:
      "Delivering the design: integrated project delivery, energy modelling, whole-building life-cycle assessment and BIM.",
    subdomains: [
      {
        id: "3.1",
        title: "Integrated Project Delivery",
        weight: 2,
        tasks: [
          "Identify the benefits of the Integrated Project Delivery (IPD) method of delivery through the use of building information management",
          "Assemble project participants, stakeholders, and communities at the beginning of a project to work together through all phases of design, fabrication, construction, commissioning, and occupancy",
          "Facilitate coordination of all stakeholders and feedback integration into design approaches",
          "Ensure decarbonization strategies are clear and concise in model used by all stakeholders",
        ],
      },
      {
        id: "3.2",
        title: "Building Performance Simulation and Analysis",
        weight: 4,
        tasks: [
          "Model building energy consumption, costs, and related GHG emissions.",
          "Utilize standard-approach calculations for estimating energy savings, considering baseline development and calibration against benchmarks or utility bills",
          "Identify energy conservation measures and construct a holistic approach to reduce operational carbon",
        ],
      },
      {
        id: "3.3",
        title: "Whole Building Life-Cycle Assessment",
        weight: 6,
        tasks: [
          "Describe the benefit of conducting a Whole life cycle assessment for the project.",
          "Adopt a Whole Building Life Cycle Assessment (WLCA) that complies with a recognized and standardized methodology so that benchmarks and targets can be established in a consistent way (i.e., EN 15978)",
          "Evaluate the carbon impact of design decisions and material and systems specifications while considering its entire life cycle (Production, Construction, Use, and End of life)",
          "Utilize environmental product declaration (EPD) to enable comparisons between products fulfilling the same function",
          "Identify refrigerants used in HVAC/R equipment with low relative global warming potential, such as natural refrigerants, hydrocarbons, hydrofluoroolefins (HFOs)",
          "Utilize end of life opportunities to optimize circular economy approaches",
        ],
      },
      {
        id: "3.4",
        title: "Building Information Modeling (BIM)",
        weight: 1,
        tasks: [
          "Leverage Building Information Modeling (BIM) tools to optimize operation and maintenance and reduce embodied and operational carbon emissions.",
        ],
      },
    ],
    notes: [
      { term: "EN 15978 life-cycle modules", detail: "A1–A3 product stage (raw material, transport, manufacturing). A4–A5 construction (transport to site, installation). B1–B7 use (B6 is operational energy, B7 operational water). C1–C4 end of life. D covers benefits and loads beyond the system boundary." },
      { term: "Upfront carbon", detail: "A1–A5 emissions, released before the building is occupied. They cannot be reduced later, which is why early design decisions matter most." },
      { term: "EPDs", detail: "Type III environmental declarations (ISO 14025), developed under product category rules (EN 15804 / ISO 21930). Only compare EPDs on the same functional unit, under the same PCR, with the same system boundary." },
      { term: "Energy model uses", detail: "Design-phase comparisons of alternatives, code compliance (ASHRAE 90.1 Appendix G, Performance Cost Index), and calibrated models for M&V (IPMVP Option D)." },
      { term: "Emissions from a model", detail: "Hourly energy × time-varying emission factors gives a better carbon picture than annual average factors, especially for electrification and storage." },
      { term: "IPD", detail: "A multi-party agreement with shared risk and reward and early involvement of the owner, designer, builder and key trades. Decisions are made when they cost least to change (the MacLeamy curve)." },
      { term: "BIM for operations", detail: "COBie hands asset data over to the CMMS. Material quantity take-offs feed embodied-carbon tools, and the model links to the BMS and digital twins." },
    ],
    references: [
      "EN 15978 — Sustainability of construction works: assessment of environmental performance of buildings",
      "EN 15804 / ISO 21930 — Product category rules for construction product EPDs; ISO 14025",
      "ANSI/ASHRAE/IES Standard 90.1, Appendix G — Performance Rating Method",
      "ANSI/ASHRAE Standard 209 — Energy Simulation-Aided Design",
      "ANSI/ASHRAE Standard 140 — Evaluation of Building Energy Analysis Computer Programs",
    ],
  },
  {
    n: 4,
    slug: "construction-and-renovation",
    title: "Construction and Renovation",
    weight: 15,
    summary:
      "The heaviest-weighted domain: reuse, low-carbon materials, low-GWP refrigerants, construction waste and commissioning.",
    subdomains: [
      {
        id: "4.1",
        title: "Building Material Reuse",
        weight: 2,
        tasks: [
          "Retain existing building structures, construction elements and materials for new use (or adaptive reuse)",
          "Identify code limits on materials reuse",
        ],
      },
      {
        id: "4.2",
        title: "Low-Carbon Building Materials",
        weight: 4,
        tasks: [
          "Install construction materials with a low carbon footprint in terms of greenhouse gas emissions generated during their manufacturing, transportation, installation, maintenance, and disposal",
        ],
      },
      {
        id: "4.3",
        title: "Low Global Warming Potential (GWP) Refrigerants",
        weight: 3,
        tasks: [
          "Ensure refrigerants used in HVAC/R equipment with low relative global warming potential, such as natural refrigerants, hydrocarbons, hydrofluoroolefins (HFOs), and some hydrofluorocarbons (HFCs)",
          "Minimize volume and improve management of refrigerants",
          "Review refrigerant management plan",
        ],
      },
      {
        id: "4.4",
        title: "Construction Material Waste Reduction",
        weight: 2,
        tasks: [
          "Divert construction and demolition materials from disposal by using recycled products, practicing source reduction, preserving existing structures, salvaging construction structures, and reusing existing materials",
        ],
      },
      {
        id: "4.5",
        title: "Building Commissioning",
        weight: 4,
        tasks: [
          "Work with the commissioning service provider to inform the commissioning scope and ensure decarbonization design goals are monitored",
          "Verify that owner’s project requirements (OPR) documentation incorporates decarbonization strategies",
          "Participate in a commissioning review of a project design",
        ],
      },
    ],
    notes: [
      { term: "Reuse first", detail: "The structure and foundations usually hold most of a building's upfront carbon, so keeping them (adaptive reuse) is often the single largest embodied-carbon saving." },
      { term: "Concrete", detail: "Cement clinker drives concrete's carbon. Reduce it with SCMs (fly ash, slag, calcined clay), performance-based specs (strength at 56 or 90 days), limestone cement (Type IL) and right-sized mixes." },
      { term: "Steel and timber", detail: "Recycled-content steel from an electric arc furnace is far lower carbon than blast furnace / BOF steel. Mass timber stores biogenic carbon, but report it separately and account for end of life." },
      { term: "Refrigerant safety classes", detail: "ASHRAE Standard 34 classes: A/B for lower or higher toxicity; 1, 2L, 2 and 3 for flammability. A2L (for example R-32, R-454B) means mildly flammable, with burning velocity ≤ 10 cm/s. Standard 15 sets charge limits and machinery-room requirements." },
      { term: "Low-GWP options", detail: "Natural refrigerants: CO2 (R-744, GWP 1), ammonia (R-717, GWP 0) and propane (R-290, GWP about 3). HFOs: R-1234yf and R-1234ze, GWP < 1. Blends such as R-454B and R-513A sit between those and legacy HFCs like R-410A (GWP about 2,000)." },
      { term: "Waste hierarchy", detail: "Prevent (source reduction, design for disassembly), then reuse or salvage, then recycle, then recover, and only then dispose. Track the diversion rate by weight." },
      { term: "Commissioning roles", detail: "The owner sets the OPR. The design team writes the Basis of Design (BOD) to meet it. The CxP verifies, across design reviews, functional tests, systems manual and training, that the delivered building meets the OPR (ASHRAE Standard 202, Guideline 0)." },
    ],
    references: [
      "ANSI/ASHRAE Standard 15 — Safety Standard for Refrigeration Systems",
      "ANSI/ASHRAE Standard 34 — Designation and Safety Classification of Refrigerants",
      "ANSI/ASHRAE Standard 147 — Reducing the Release of Halogenated Refrigerants",
      "ANSI/ASHRAE/IES Standard 202 — Commissioning Process for Buildings and Systems",
      "ASHRAE Guideline 0 — The Commissioning Process",
    ],
  },
  {
    n: 5,
    slug: "passive-efficiency",
    title: "Passive Efficiency",
    weight: 11,
    summary:
      "Cut loads before you size equipment: envelope, thermal bridges, airtightness, orientation, shading, reflectivity and natural ventilation.",
    subdomains: [
      {
        id: "5.1",
        title: "Building Envelope",
        weight: 7,
        tasks: [
          "Prioritize materials for a building’s thermal envelope to reduce carbon emissions by optimizing thermal loads",
          "Identify methods and metrics for evaluating thermal envelope performance, including fenestration",
          "Analyze the impacts of building location, orientation, shading, and geometry on passive efficiency",
          "Evaluate the interaction between climate change and thermal envelope performance over the lifecycle of the facility",
          "Reduce building’s thermal bridge losses to optimize building envelope performance for lower operational carbon",
          "Evaluate infiltration and exfiltration impacts on operational carbon",
          "Evaluate surface reflectivity characteristics of exterior thermal envelope components to reduce carbon emissions by optimizing thermal loads",
        ],
      },
      {
        id: "5.2",
        title: "Natural Ventilation",
        weight: 4,
        tasks: [
          "Apply principles and reference standards of natural ventilation, climate psychrometrics, and indoor air quality standards to reduce operational carbon",
          "Compare baseline envelope systems against low-carbon alternative systems according to operability, maintainability, reliability, and useful life",
        ],
      },
    ],
    notes: [
      { term: "Envelope metrics", detail: "U-factor (lower insulates better), R-value (higher insulates better), SHGC (solar heat gain), VT (visible transmittance), light-to-solar-gain ratio (LSG = VT/SHGC), and air leakage (ACH50 or cfm/ft² at 75 Pa, from a blower-door test)." },
      { term: "Thermal bridges", detail: "Linear (ψ, W/m·K) at slab edges, balconies, shelf angles and window perimeters; point (χ, W/K) at fasteners and girts. Clear-field R-value overstates real performance when bridges are ignored (ASHRAE 1365-RP)." },
      { term: "Orientation and shading", detail: "In the northern hemisphere, horizontal overhangs suit south façades. East and west façades need vertical fins or dynamic shading because the sun is low. Window-to-wall ratio is a major driver of both loads and glare." },
      { term: "Cool roofs", detail: "High solar reflectance plus high thermal emittance, combined in the Solar Reflectance Index (SRI). This cuts cooling load and the urban heat island effect, with a small heating penalty in cold climates." },
      { term: "Embodied vs operational trade-off", detail: "Insulation has carbon too. Some foams with high-GWP blowing agents can take decades to pay back their carbon, while mineral wool, cellulose, wood fibre and HFO-blown foams pay back faster." },
      { term: "Natural ventilation rules of thumb", detail: "Single-sided ventilation works to a depth of about 2–2.5 × floor-to-ceiling height; cross-ventilation to about 5 ×. Stack effect is driven by height and indoor–outdoor temperature difference." },
      { term: "Standards", detail: "ASHRAE 62.1 Natural Ventilation Procedure: openable area at least 4% of net occupiable floor area. ASHRAE 55 adaptive comfort model: occupant-controlled, naturally conditioned spaces with no mechanical cooling." },
    ],
    references: [
      "ANSI/ASHRAE/IES Standard 90.1 — Energy Standard for Sites and Buildings Except Low-Rise Residential",
      "ASHRAE Handbook — Fundamentals (heat transfer, fenestration, psychrometrics, airflow around buildings)",
      "ANSI/ASHRAE Standard 55 — adaptive comfort model",
      "ANSI/ASHRAE Standard 62.1 — Natural Ventilation Procedure",
    ],
  },
  {
    n: 6,
    slug: "active-efficiency",
    title: "Active Efficiency",
    weight: 13,
    summary:
      "Efficient HVAC&R, electrification, controls, lighting and plug loads, and water — the systems that burn energy every hour.",
    subdomains: [
      {
        id: "6.1",
        title: "High Performance HVAC&R Equipment",
        weight: 3,
        tasks: [
          "Refine the owner’s project requirements (OPR)",
          "Identify, analyze, and compare base and alternative systems: selection; optimization; operability; maintainability; reliability",
          "Prepare the basis of design (BOD) based on the OPR",
          "Review and comment on the design of heating, ventilating, air-conditioning, and refrigeration (HVAC&R) systems",
          "Ensure applicable codes, standards, and guidelines are incorporated in the design and construction documents",
          "Evaluate applicable incentive opportunities",
        ],
      },
      {
        id: "6.2",
        title: "Beneficial Electrification",
        weight: 2,
        tasks: [
          "Evaluate and recommend electrification strategies for buildings",
          "Recommend an advanced metering strategy for electricity consumption of the building",
          "Determine available electrical system capacity to accommodate electrification",
          "Evaluate the replacement of fossil-fuel systems with electric alternatives that reduce greenhouse gas emissions",
          "Explain how buildings interact with the electric grid",
        ],
      },
      {
        id: "6.3",
        title: "Building Management and Control Systems",
        weight: 4,
        tasks: [
          "Review and comment on the design of the building management system (BMS) and control sequences",
          "Ensure that controls are compatible with the equipment and systems",
        ],
      },
      {
        id: "6.4",
        title: "Lighting and Plug-Load Management",
        weight: 2,
        tasks: [
          "Develop strategies to reduce energy consumption and select devices for automatic switching and dimming of general indoor and outdoor lighting and the control of plug loads",
          "Utilize energy modeling to assess the efficiency of various indoor and outdoor lighting options",
        ],
      },
      {
        id: "6.5",
        title: "Water Conservation",
        weight: 2,
        tasks: [
          "Recommend strategies to reduce potable water use.",
          "Recommend low water usage equipment and systems",
          "Recommend energy efficient systems and strategies",
        ],
      },
    ],
    notes: [
      { term: "Heat pump efficiency", detail: "COP = useful heat ÷ electrical input. Air-source capacity and COP fall as outdoor temperature drops. Cold-climate units, dual-fuel backup, ground-source and heat-recovery chillers address cold-weather performance." },
      { term: "Low-temperature hot water", detail: "Heat pumps are far more efficient supplying 40–50 °C water than 80 °C water. Converting a building often means re-checking coil capacity at lower supply temperatures and reducing loads first." },
      { term: "Electrical capacity", detail: "Before electrifying, confirm service capacity from measured peak demand (12 months of interval or demand data). Load management, storage and efficiency can avoid a service upgrade." },
      { term: "Guideline 36", detail: "Standardized high-performance sequences for air and water systems, including trim & respond resets of duct static pressure and supply air temperature, and dual-maximum VAV logic." },
      { term: "Open protocols", detail: "BACnet (ANSI/ASHRAE Standard 135) gives interoperability between vendors. Specify BIBBs and device profiles, naming conventions and tagging (Haystack / ASHRAE 223P) so analytics can use the data." },
      { term: "Lighting controls", detail: "Occupancy and vacancy sensing, daylight harvesting, high-end trim (task tuning), scheduling, and luminaire-level lighting controls (LLLC). Automatic receptacle control cuts plug loads after hours." },
      { term: "Water–energy nexus", detail: "Hot water saved saves heating energy. Raising cooling-tower cycles of concentration reduces blowdown. Condensate recovery, rainwater and greywater offset potable use." },
    ],
    references: [
      "ANSI/ASHRAE/IES Standard 90.1 — mechanical, lighting and power sections",
      "ASHRAE Guideline 36 — High-Performance Sequences of Operation for HVAC Systems",
      "ANSI/ASHRAE Standard 135 — BACnet",
      "ASHRAE Handbook — HVAC Systems and Equipment; HVAC Applications",
      "ANSI/ASHRAE/ICC/USGBC/IES Standard 189.1 — high-performance green buildings (water efficiency)",
    ],
  },
  {
    n: 7,
    slug: "facility-management",
    title: "Facility Management",
    weight: 12,
    summary:
      "Keeping carbon down after handover: IEQ, refrigerant management, integrated FM and analytics, retro- and ongoing commissioning.",
    subdomains: [
      {
        id: "7.1",
        title: "Indoor Environment Quality Management",
        weight: 2,
        tasks: [
          "Identify indoor environment quality (IEQ) requirements",
          "Recommend building systems to provide a comfortable, safe, and healthy environment",
          "Recommend systems and strategies to monitor and control IEQ within and around buildings",
        ],
      },
      {
        id: "7.2",
        title: "Refrigerant Management",
        weight: 2,
        tasks: [
          "Recommend refrigerant management plan(s) for high global warming potential refrigerants in buildings to minimize leakages and ensure their recovery, recycling, and destruction at the end of life",
          "Recommend strategies to transition to and manage low global warming potential refrigerants",
        ],
      },
      {
        id: "7.3",
        title: "Integrated Facility Management",
        weight: 3,
        tasks: [
          "Recommend technologies, systems, and processes to optimize the operations and maintenance of buildings while enhancing sustainability, productivity, and tenant experiences",
          "Recommend Facility Condition Assessments (FCAs) are performed systematically and the Whole Life Cycle (WLC) assessment be updated as applicable",
          "Utilize energy analytics and data management to track, benchmark and verify the performance, identify energy savings, and reduce operational carbon",
          "Recommend integration of various building systems under a centralized control platform to highlight carbon-intensive operations and address as applicable",
          "Recommend facility staff training and education on decarbonization",
        ],
      },
      {
        id: "7.4",
        title: "Retrocommissioning",
        weight: 3,
        tasks: [
          "Explain the role of retrocommissioning in the decarbonization of building assets",
          "Recommend decarbonization strategies for retrocommissioning of buildings",
          "Verify that current facility requirements (CFR) documentation incorporates decarbonization strategies",
        ],
      },
      {
        id: "7.5",
        title: "Ongoing Commissioning",
        weight: 2,
        tasks: [
          "Explain the role of ongoing commissioning in the decarbonization of building assets",
          "Recommend decarbonization strategies for ongoing commissioning of buildings",
          "Verify that current facility requirements (CFR) documentation incorporates decarbonization strategies",
        ],
      },
    ],
    notes: [
      { term: "IEQ pillars", detail: "Thermal comfort (Standard 55), IAQ and ventilation (62.1), infectious aerosol control (Standard 241, equivalent clean airflow), lighting and acoustics. Efficiency measures must not degrade IEQ." },
      { term: "CO2 and DCV", detail: "Indoor CO2 is a proxy for occupant-related ventilation per person, not a full IAQ metric. Demand-controlled ventilation cuts outdoor air (and energy) at part occupancy." },
      { term: "Refrigerant management plan", detail: "Inventory of systems, charges and GWP; leak detection and periodic leak-rate tracking; certified technicians; recovery, reclaim and destruction at end of life; a phased replacement plan. Leaked refrigerant counts as Scope 1 emissions." },
      { term: "CFR vs OPR", detail: "In existing-building commissioning, the Current Facility Requirements (CFR) document how the building is used now. It plays the role the OPR plays in new construction (ASHRAE Guideline 0.2)." },
      { term: "RCx vs OCx/MBCx", detail: "Retrocommissioning is a one-time optimization of a building that was never commissioned. Ongoing or monitoring-based commissioning uses continuous data and FDD so savings persist. Without it, savings typically decay over a few years." },
      { term: "FDD and analytics", detail: "Automated fault detection and diagnostics (rules such as APAR for AHUs, or model-based) and energy information systems (interval meters, benchmarking, Portfolio Manager)." },
      { term: "Facility Condition Assessment", detail: "A systematic inventory of asset condition and remaining useful life that drives capital planning. Pair end-of-life replacements with decarbonization upgrades." },
    ],
    references: [
      "ANSI/ASHRAE Standard 241 — Control of Infectious Aerosols",
      "ANSI/ASHRAE Standard 147 — refrigerant release reduction",
      "ASHRAE Guideline 0.2 — Commissioning Process for Existing Systems and Assemblies",
      "ANSI/ASHRAE/ACCA Standard 180 — Inspection and Maintenance of Commercial HVAC Systems",
      "ASHRAE Standard 100 — operations and maintenance requirements",
    ],
  },
  {
    n: 8,
    slug: "distributed-energy-resources",
    title: "Distributed Energy Resources",
    weight: 9,
    summary:
      "On-site and off-site renewables, storage, EV charging, demand flexibility and emission factors that change by hour and by year.",
    subdomains: [
      {
        id: "8.1",
        title: "On-Site Renewable Energy",
        weight: 2,
        tasks: [
          "Recommend opportunities for generating renewable energy on-site (solar, wind, hydro, biofuels)",
          "Integrate and coordinate adding renewable energy sources into the grid and other existing energy infrastructure, interconnection",
          "Navigate the challenges and solutions for managing variable renewable energy supply, energy storage",
          "Understand current electric grid emission factors and future trends.",
          "Identify current emission factors for other energy sources",
        ],
      },
      {
        id: "8.2",
        title: "Energy Storage Systems",
        weight: 2,
        tasks: [
          "Evaluate energy storage system technologies and their related benefits and limitations",
          "Recommend the use of technologies (thermal and electric storage) for later use powering electrical",
        ],
      },
      {
        id: "8.3",
        title: "Electric Vehicle Charging",
        weight: 1,
        tasks: [
          "Review site energy control objectives, vehicle energy needs and site infrastructure constraints for EV charging plan",
        ],
      },
      {
        id: "8.4",
        title: "Demand Flexibility",
        weight: 2,
        tasks: [
          "Evaluate the capability for demand-side building loads to manage short-term electricity consumption patterns on based on time-of-use energy pricing or utility requests",
          "Identify opportunities and measures to shed and shift a building’s electricity demand.",
          "Evaluate incentive programs from electricity utility companies (e.g., rebates for every KW of demand reduced) and ensure these have been communicated to staff and/or tenants",
        ],
      },
      {
        id: "8.5",
        title: "Off-Site Renewable Energy",
        weight: 2,
        tasks: [
          "Inform stakeholders of laws, policies, and regulations surrounding carbon reduction and REC purchasing",
          "Evaluate and recommend the procurement of low/no carbon electricity from off-site renewable energy projects, renewable energy certificates (RECs), power purchase agreements (PPAs) or green power utility contracts",
          "Identify current and forecasted electric grid emission factors",
        ],
      },
    ],
    notes: [
      { term: "Emission factors", detail: "Average factors describe the grid mix. Marginal factors describe the generator that responds to a change in load, and are better for evaluating measures. Long-run marginal factors include future grid build-out. Grids are decarbonizing, so electric loads get cleaner over time while gas does not." },
      { term: "Location- vs market-based Scope 2", detail: "Location-based uses the average grid factor where you consume. Market-based reflects contractual instruments (RECs, PPAs, green tariffs) and the residual mix." },
      { term: "Additionality", detail: "Whether a purchase causes new renewable generation that would not otherwise exist. Long-term PPAs for new projects are generally more additional than short-term unbundled RECs." },
      { term: "Physical vs virtual PPA", detail: "A physical PPA delivers the power and its RECs. A virtual (financial) PPA is a contract for differences that settles against the market price; the buyer receives the RECs and keeps its utility supply." },
      { term: "Storage", detail: "Batteries (Li-ion, about 85–95% round-trip efficiency, used for peak shaving, backup and arbitrage). Thermal storage (ice or chilled water, hot water) shifts HVAC load cheaply at scale." },
      { term: "Demand flexibility modes", detail: "Efficiency (lower load at all times), shed (temporary reduction), shift (move consumption in time), modulate (fast up/down for grid services), and generate (DOE Grid-interactive Efficient Buildings framing)." },
      { term: "EV charging", detail: "Level 1 is 120 V AC. Level 2 is 208/240 V AC, typically about 7–19 kW. DC fast charging is 50 kW and more. Managed or smart charging and load sharing avoid service upgrades, and bidirectional charging (V2B/V2G) is emerging." },
    ],
    references: [
      "GHG Protocol Scope 2 Guidance (location- and market-based methods)",
      "ASHRAE Standard 228 — zero net energy / zero net carbon (on-site and off-site renewable treatment)",
      "US DOE — Grid-interactive Efficient Buildings technical reports",
      "ASHRAE Handbook — HVAC Applications (thermal storage)",
    ],
  },
];

export const allSubdomains: CdpSubdomain[] = domains.flatMap((d) => d.subdomains);

export function getDomain(slug: string): CdpDomain | undefined {
  return domains.find((d) => d.slug === slug);
}

export function domainOfSubdomain(id: SubdomainId): CdpDomain {
  const d = domains.find((dd) => dd.subdomains.some((s) => s.id === id));
  if (!d) throw new Error(`Unknown subdomain ${id}`);
  return d;
}

/**
 * Exam facts. Each carries its source; `verified: false` means we could only
 * find it in a secondary source and the candidate should confirm it with ASHRAE.
 */
export const examFacts = [
  { label: "Questions", value: "100 multiple-choice", source: "ASHRAE CDP Exam Blueprint", verified: true },
  { label: "Time", value: "2.5 hours", source: "ASHRAE CDP badge description (Credly)", verified: true },
  { label: "Format", value: "Proctored, closed book, computer-based at test centres", source: "ASHRAE CDP badge description (Credly)", verified: true },
  { label: "Cognitive levels", value: "Recall, application, analysis", source: "ASHRAE CDP badge description (Credly)", verified: true },
  { label: "Pass mark", value: "Set by ASHRAE; not published in the blueprint", source: "Confirm in the Candidate Guidebook", verified: false },
] as const;

export const officialLinks = [
  { label: "CDP certification page (ASHRAE)", href: "https://www.ashrae.org/professional-development/ashrae-certification/certification-types/cdp-certified-decarbonization-professional-certification" },
  { label: "CDP resources and Candidate Guidebook", href: "https://www.ashrae.org/professional-development/ashrae-certification/certification-types/cdp-certified-decarbonization-professional-certification/cdp-resources" },
  { label: "CDP Exam Blueprint (PDF)", href: blueprintSource.url },
  { label: "ASHRAE certification FAQs", href: "https://www.ashrae.org/professional-development/ashrae-certification/certification-faqs" },
] as const;
