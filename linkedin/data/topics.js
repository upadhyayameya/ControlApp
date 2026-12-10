// Topic briefs: one per area. Charts named in `charts` are drawn from live data (app.js CHARTS)
// or from `factCharts` below. Facts were checked against the linked source pages on 2026-12-10;
// "reported" in a source name means the figure comes from coverage of the primary source.
// Engineering numbers are worked sums: the assumptions are in the sum, change them freely.
window.TOPICS = [
  {
    id: "india-power", label: "India power", theme: "india-power", objects: ["local-train", "tap-bucket"],
    dek: "India's demand keeps setting records, coal still does most of the work, and solar is growing fastest.",
    charts: ["in-mix", "in-demand", "in-states"],
    facts: [
      { text: "India met an all-time peak demand of 270.82 GW on 21 May 2026, up from the previous record of 250 GW (30 May 2024).", period: "May 2026", source: "Ministry of Power via News On AIR", url: "https://newsonair.gov.in/government-says-indias-electricity-demand-hits-record-270-82-gigawatts-amid-soaring-temperatures/" },
      { text: "Non-fossil sources passed 50% of India's installed capacity by 30 June 2025 (242.8 GW of 484.8 GW), five years ahead of the 2030 target.", period: "June 2025", source: "pv magazine India", url: "https://www.pv-magazine-india.com/2025/07/15/india-achieves-50-clean-power-capacity-five-years-ahead-of-target/" },
      { text: "Transmission and distribution losses fell from about 22% in FY16 to about 17% in FY25.", period: "FY2024-25", source: "MoSPI, Energy Statistics India 2026", url: "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1774858925751_4d9a81ae-3de8-4756-97ed-cf19d69e2588_ES_2026_Press_release.pdf" },
    ],
    eng: [
      { q: "What does India's 270.82 GW peak look like in air conditioners?", sum: "270,820,000 kW ÷ 1.5 kW per 1.5-ton AC at full load", a: "≈ 18 crore ACs running at once" },
      { q: "One gigawatt in homes", sum: "1,000,000 kW ÷ 1.5 kW", a: "≈ 6.7 lakh 1.5-ton ACs at full load" },
    ],
  },
  {
    id: "usa", label: "USA", theme: "usa", objects: ["tap-bucket", "restaurant-bill"],
    dek: "After 15 flat years, US electricity demand is growing again, driven by data centres, and bills are rising.",
    charts: ["us-price", "us-states", "us-mix", "us-demand"],
    facts: [
      { text: "EIA expects US electricity use to grow 1.9% in 2026 and 2.5% in 2027, against 0.1% a year in 2005–2019; data centres are the main driver.", period: "STEO, Feb 2026", source: "US EIA, Today in Energy", url: "https://www.eia.gov/todayinenergy/detail.php?id=67344" },
      { text: "A record 86 GW of new US capacity is planned for 2026: 51% solar and 28% batteries.", period: "2026", source: "US EIA, Today in Energy", url: "https://www.eia.gov/todayinenergy/detail.php?id=67205" },
      { text: "US data centres used 176 TWh in 2023, 4.4% of US electricity, and could use 6.7–12% by 2028.", period: "2023; 2028", source: "US DOE / Lawrence Berkeley National Lab", url: "https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers" },
    ],
    eng: [
      { q: "What does 1,000 kWh cost an average US home?", sum: "1,000 kWh × 17.30¢ (2025 residential average)", a: "≈ $173" },
    ],
  },
  {
    id: "world", label: "World energy", theme: "world", objects: ["terrace-clothes", "car-mileage"],
    dek: "In 2025, renewables overtook coal as the world's largest source of electricity.",
    charts: ["w-coal-re", "w-solar", "co2-pc"],
    facts: [
      { text: "Renewables supplied 33.8% of the world's electricity in 2025 (10,730 TWh), overtaking coal at 33.0%.", period: "2025", source: "Ember, Global Electricity Review 2026", url: "https://ember-energy.org/latest-insights/global-electricity-review-2026/" },
      { text: "Global solar generation rose by a record 636 TWh (+30%) to 2,778 TWh in 2025.", period: "2025", source: "Ember, Global Electricity Review 2026", url: "https://ember-energy.org/latest-insights/global-electricity-review-2026/" },
    ],
    eng: [
      { q: "The world's 2025 solar growth, in Indian homes", sum: "636,000,000,000 kWh ÷ 1,200 kWh per home per year", a: "≈ 53 crore homes powered for a year" },
    ],
  },
  {
    id: "ai", label: "AI & data centres", theme: "ai", objects: ["restaurant-bill", "fridge"],
    dek: "Data centres are the fastest-growing big electricity user; cooling and PUE decide how much of that is overhead.",
    charts: ["ai-iea", "ai-us", "ai-pue"],
    factCharts: [
      { id: "ai-iea", type: "bars", unit: "TWh", x: ["2024", "2030", "2035"], values: [415, 945, 1200], short: "World data centres (IEA)", title: "Electricity used by data centres worldwide, IEA base case (TWh)", finding: "Data centres used about 415 TWh in 2024, around 1.5% of the world's electricity; the IEA's base case has that reaching about 945 TWh by 2030.", srcName: "IEA, Energy and AI (2025)", srcUrl: "https://www.iea.org/reports/energy-and-ai/executive-summary" },
      { id: "ai-us", type: "hbar", unit: "TWh", short: "US data centres (LBNL)", rows: [{ name: "2014", value: 58 }, { name: "2023", value: 176, sub: "4.4% of US use" }, { name: "2028, low case", value: 325, sub: "6.7%" }, { name: "2028, high case", value: 580, sub: "12%" }], title: "Electricity used by US data centres (TWh)", finding: "US data centres tripled their electricity use from 58 TWh in 2014 to 176 TWh in 2023, and could reach 325–580 TWh by 2028.", srcName: "US DOE / LBNL, 2024 US Data Center Energy Usage Report", srcUrl: "https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers" },
    ],
    facts: [
      { text: "The average data-centre PUE in Uptime Institute's 2025 survey was 1.54, about where it has been for six years.", period: "2025 survey", source: "Uptime Institute, Global Data Center Survey 2025", url: "https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2025" },
      { text: "India's top seven markets had 1,789 MW of operational data-centre capacity in H1 2026, with about 3,860 MW more expected by 2030.", period: "H1 2026", source: "Cushman & Wakefield, reported by IBEF", url: "https://www.ibef.org/news/india-data-centre-pipeline-3-860-mw-of-new-capacity-expected-by-2030" },
      { text: "US data centres used 176 TWh in 2023, 4.4% of US electricity.", period: "2023", source: "US DOE / LBNL", url: "https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers" },
    ],
    eng: [
      { q: "Industry-average PUE vs a good one, on 100 MW of IT", sum: "(1.54 − 1.30) × 100,000 kW × 8,760 h", a: "≈ 21 crore kWh a year of overhead: about ₹147 crore at ₹7 per unit" },
      { q: "India's 1,789 MW of data centres, running flat out all year", sum: "1,789 MW × 8,760 h (an upper bound; real load is lower)", a: "≈ 15.7 TWh a year, under 1% of India's demand" },
    ],
  },
  {
    id: "regulation", label: "Regulations", theme: "regulation", objects: ["puc", "health-checkup", "customs"],
    dek: "Carbon targets, border taxes, disclosure and building codes are all moving from voluntary to mandatory.",
    charts: ["reg-timeline"],
    factCharts: [
      { id: "reg-timeline", type: "timeline", short: "Timeline", title: "Energy and carbon rules that affect Indian businesses", finding: "Since June 2023, India and the EU have put in place time-of-day tariffs, BRSR Core assurance, CBAM's definitive phase and CCTS emission-intensity targets for 490 entities.", srcName: "PIB, SEBI, European Commission (see facts)", srcUrl: "",
        events: [
          { date: "2023-06-14", label: "Time-of-day tariff rules notified", key: "s4" },
          { date: "2024-04-01", label: "ToD tariffs due for C&I users above 10 kW", key: "s4" },
          { date: "2025-03-28", label: "SEBI sets BRSR Core assurance glide path", key: "s3" },
          { date: "2025-10-20", label: "EU publishes CBAM simplification (50 t threshold)", key: "s2" },
          { date: "2026-01-01", label: "CBAM definitive period begins", key: "s2" },
          { date: "2026-01-22", label: "CCTS targets extended: 490 entities in all", key: "s1" },
          { date: "2026-04-01", label: "BRSR Core assurance reaches top 1,000 (FY27)", key: "s3" },
        ] },
    ],
    facts: [
      { text: "The EU's CBAM definitive regime has applied since 1 January 2026, after a reporting-only transition in 2023–2025.", period: "2026", source: "European Commission (DG TAXUD)", url: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en" },
      { text: "The CBAM simplification exempts importers bringing in under 50 tonnes a year of CBAM goods, about 182,000 importers, while still covering over 99% of in-scope emissions.", period: "Oct 2025", source: "European Commission", url: "https://taxation-customs.ec.europa.eu/news/officially-published-simplifications-carbon-border-adjustment-mechanism-cbam-2025-10-20_en" },
      { text: "India extended CCTS emission-intensity targets to 208 more entities (refineries, petrochemicals, textiles and others), bringing the total to 490.", period: "Jan 2026", source: "PIB (MoEFCC)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2217239" },
      { text: "SEBI's BRSR Core assurance glide path: top 150 listed companies in FY24, 250 in FY25, 500 in FY26 and 1,000 in FY27.", period: "Circular of 28 Mar 2025", source: "SEBI", url: "https://www.sebi.gov.in/sebi_data/attachdocs/mar-2025/1743159419610.pdf" },
      { text: "ECSBC 2024 covers commercial buildings with a connected load of 100 kW or more (or contract demand of 120 kVA or more), with three tiers: ECSBC, ECSBC+ and Super ECSBC.", period: "2024 code", source: "Bureau of Energy Efficiency", url: "https://beeindia.gov.in/sites/default/files/ECSBC%202024_Building%20Code%20for%20Commercial%20Buildlings.pdf" },
    ],
    eng: [
      { q: "CBAM on one tonne of steel (illustrative)", sum: "2.0 t CO₂ per tonne embedded × €80 per t CO₂ EU carbon price (both assumptions)", a: "≈ €160 a tonne, before any credit for a carbon price paid in India" },
    ],
  },
  {
    id: "tariffs", label: "Electricity tariffs", theme: "tariffs", objects: ["auto-fare", "washing-machine", "local-train"],
    dek: "The same unit of electricity can cost several times more at 7 pm than at 2 pm, and tariffs are starting to say so.",
    charts: ["t-iex", "us-states", "us-price"],
    facts: [
      { text: "India's time-of-day rules set solar-hour tariffs at least 20% below normal and peak tariffs at least 20% above for commercial and industrial users.", period: "Rules of June 2023", source: "PIB / Ministry of Power", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1934673" },
      { text: "A November 2026 draft would push ToD deadlines to 1 April 2028 (above 10 kW) and 2029 (others); comments are open until 23 December 2026. It is not yet final.", period: "Nov 2026", source: "The Policy Edge (reported)", url: "https://www.policyedge.in/p/power-ministry-proposes-new-rooftop-solar-rules-and-more-time-to-introduce-time-of-day-electricity-tariffs" },
      { text: "IEX's day-ahead market averaged ₹3.86/kWh in FY26, down 13.7% on the year, on a record 141 BU traded.", period: "FY2025-26", source: "IEX FY26 results, reported by Kotak Neo", url: "https://www.kotakneo.com/news/market-news/iex-fy26-results-volume-141-bu-power-prices-fall/" },
      { text: "The US average retail price was about 13.6¢/kWh in 2025: 17.3¢ for homes, 13.4¢ for businesses and 8.6¢ for industry.", period: "2025", source: "US EIA, Energy Explained", url: "https://www.eia.gov/energyexplained/electricity/prices-and-factors-affecting-prices.php" },
    ],
    eng: [
      { q: "A plant using 1 lakh units a month shifts 30% of them from peak to solar hours under ToD (₹9 base tariff assumed)", sum: "30,000 kWh × ₹9 × (1.20 − 0.80)", a: "≈ ₹1.08 lakh a month" },
    ],
  },
  {
    id: "efficiency", label: "Efficiency & audits", theme: "efficiency", objects: ["fan-regulator", "fridge", "health-checkup", "weighing-scale"],
    dek: "The cheapest unit is the one you don't use: motors, chillers and controls are where the savings are.",
    charts: ["e-affinity", "e-chiller", "ai-pue"],
    facts: [
      { text: "UJALA distributed 36.87 crore LED bulbs, saving an estimated 47,883 million kWh and ₹19,153 crore a year and avoiding 9,586 MW of peak demand.", period: "As of Jan 2025", source: "PIB backgrounder", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/jan/doc202516481801.pdf" },
      { text: "India's energy intensity fell from 0.2703 MJ per rupee of GDP in 2014-15 to 0.2180 in 2023-24, about 19% lower.", period: "2014-15 to 2023-24", source: "MoSPI, Energy Statistics India 2025", url: "https://mospi.gov.in/sites/default/files/publication_reports/Energy_Statistics_2025/Chapter8_27032025.pdf" },
      { text: "The first cycle of BEE's PAT scheme saved 8.67 Mtoe against a 6.686 Mtoe target, avoiding about 31 Mt of CO₂.", period: "PAT Cycle I", source: "Bureau of Energy Efficiency", url: "https://beeindia.gov.in/objective.php" },
    ],
    eng: [
      { q: "A 30 kW AHU fan slowed to 80% speed with a VFD, 6,000 h a year, ₹9 per unit", sum: "30 kW × (1 − 0.8³) = 14.6 kW saved × 6,000 h", a: "≈ 87,800 kWh ≈ ₹7.9 lakh a year (ideal; expect less with static pressure and drive losses)" },
      { q: "Converting kW/TR to COP", sum: "COP = 3.517 ÷ kW/TR, so 0.65 kW/TR → 3.517 ÷ 0.65", a: "COP ≈ 5.4 (1 TR = 3.517 kW of cooling)" },
    ],
  },
  {
    id: "carbon", label: "Carbon & compliance", theme: "carbon", objects: ["car-mileage", "customs", "data-plan", "puc"],
    dek: "Where and when you use a unit of electricity decides its carbon, and buyers, lenders and the EU are starting to ask.",
    charts: ["c-states", "c-grid", "co2-pc"],
    facts: [
      { text: "CEA's CO₂ Baseline Database v21.0 puts India's grid weighted-average emission factor at 0.710 t CO₂/MWh for FY2024-25 (0.774 in FY2013-14).", period: "FY2024-25", source: "Central Electricity Authority", url: "https://cea.nic.in/api/cdm-report-version/view-pdf/en/78" },
      { text: "India's NDC for 2031–35 targets a 47% cut in the emissions intensity of GDP below 2005 levels by 2035, about 60% non-fossil capacity, and reaffirms net zero by 2070.", period: "Submitted 2026", source: "UNFCCC, India NDC 2031-35", url: "https://unfccc.int/sites/default/files/2026-04/INDIA%20NDC%202031-35.pdf" },
      { text: "India's CCTS now sets emission-intensity targets for 490 obligated entities.", period: "Jan 2026", source: "PIB (MoEFCC)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2217239" },
    ],
    eng: [
      { q: "Scope 2 emissions for a building using 10 lakh units a year", sum: "1,000 MWh × 0.710 t CO₂ per MWh (CEA FY25)", a: "= 710 t CO₂ a year" },
    ],
  },
  {
    id: "renewables", label: "Power & renewables", theme: "renewables", objects: ["terrace-clothes", "water-tank", "power-bank"],
    dek: "India added record solar in FY26; storage is the next bottleneck, because the sun sets at the evening peak.",
    charts: ["r-cap", "r-states", "r-share"],
    facts: [
      { text: "India added a record 44.61 GW of solar and 6.05 GW of wind in FY2025-26; non-fossil additions totalled 55.3 GW, against 29.5 GW the year before.", period: "FY2025-26", source: "MNRE / PIB", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2250039" },
      { text: "India added 8.2 GWh of battery storage in H1 2026; storage tenders totalled 28 GW, about 9 GW of it auctioned.", period: "H1 2026", source: "pv magazine (Mercom data)", url: "https://www.pv-magazine.com/2026/09/14/india-adds-8-2-gwh-of-new-bess-capacity-in-h1/" },
      { text: "CEA projects India will need about 74 GW of storage by 2031-32: about 47 GW of batteries and 27 GW of pumped hydro.", period: "2031-32", source: "News On AIR", url: "https://newsonair.gov.in/india-crosses-300-gw-of-installed-non-fossil-fuel-powered-electricity-generation-capacity/" },
    ],
    eng: [
      { q: "What 1 MW of solar produces in India in a year (18% capacity factor assumed)", sum: "1,000 kW × 8,760 h × 0.18", a: "≈ 15.8 lakh kWh a year" },
      { q: "A 100 kW rooftop plant at the same capacity factor, saving ₹9 a unit", sum: "100 kW × 8,760 h × 0.18 × ₹9", a: "≈ ₹14 lakh a year" },
    ],
  },
];
