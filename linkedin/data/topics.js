// Topic briefs: one per area. Charts named in `charts` are drawn from live data (app.js CHARTS)
// or from `factCharts` below. Facts were checked against the linked source pages on 2026-12-10;
// "reported" in a source name means the figure comes from coverage of the primary source.
// Engineering numbers are worked sums: the assumptions are in the sum, change them freely.
window.TOPICS = [
  {
    id: "india-power", label: "India power", theme: "india-power", objects: ["local-train", "tap-bucket"],
    story: {"quiz": {"q": "India hit a record 270.82 GW of power demand on 21 May 2026. How many 1.5-ton ACs is that, all running at once?", "options": ["18 lakh", "1.8 crore", "18 crore", "180 crore"], "answer": 2, "big": "18 crore ACs", "why": "270.82 GW ÷ 1.5 kW per AC ≈ 18 crore. India's record peak is, above all, a cooling story.", "source": "Ministry of Power via News On AIR"}, "pict": {"n": 50, "icon": "bolt", "label": "Half of India's installed power capacity is now non-fossil: 242.8 of 484.8 GW (June 2025)."}, "ask": "Half of the capacity is clean, yet coal still makes most of the units. What closes that gap fastest: storage, transmission, or demand that follows the sun?"},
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
    story: {"quiz": {"q": "How much faster is US electricity use expected to grow in 2026 than its 2005–2019 average?", "options": ["About the same", "2× faster", "5× faster", "19× faster"], "answer": 3, "big": "19× faster", "why": "EIA expects 1.9% growth in 2026, against 0.1% a year in 2005–2019. Data centres are the main driver.", "source": "US EIA"}, "pict": {"n": 79, "icon": "sun", "label": "79 of every 100 GW of new US capacity planned for 2026 are solar (51%) or batteries (28%)."}, "ask": "The US is meeting its data-centre boom mostly with solar and batteries. Could India's grid do the same?"},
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
    story: {"quiz": {"q": "In 2025, which source made the most of the world's electricity?", "options": ["Coal", "Renewables", "Gas", "Nuclear"], "answer": 1, "big": "Renewables, 33.8%", "why": "Renewables supplied 33.8% of the world's electricity in 2025, just ahead of coal at 33.0%. It's the first time.", "source": "Ember, Global Electricity Review 2026"}, "pict": {"n": 34, "icon": "sun", "label": "34 of every 100 units of the world's electricity came from renewables in 2025."}, "ask": "Renewables just overtook coal worldwide; in India coal still makes about two-thirds. How many years until India crosses that line?"},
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
    story: {"quiz": {"q": "A data centre with a PUE of 1.54 draws how much power for every 1 kW its servers use?", "options": ["1 kW", "1.54 kW", "2 kW", "0.54 kW"], "answer": 1, "big": "1.54 kW", "why": "The extra 0.54 kW goes on cooling, power conversion and lighting. 1.54 was the industry average in 2025.", "source": "Uptime Institute, Global Data Center Survey 2025"}, "pict": {"n": 35, "icon": "bolt", "label": "35 of every 100 units a typical data centre draws (0.54 of 1.54) never reach a server."}, "ask": "Every 0.1 of PUE on a 100 MW site is worth crores a year. So why has the industry average been stuck near 1.5 for six years?"},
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
    story: {"quiz": {"q": "From FY27, how many listed Indian companies must have their BRSR Core sustainability data assured?", "options": ["150", "250", "500", "1,000"], "answer": 3, "big": "1,000 companies", "why": "SEBI's glide path: the top 150 listed companies in FY24, 250 in FY25, 500 in FY26 and 1,000 in FY27.", "source": "SEBI circular, 28 March 2025"}, "pict": {"n": 99, "icon": "dot", "label": "Over 99% of in-scope CBAM emissions stay covered, even after the EU exempted about 182,000 small importers."}, "ask": "Carbon reporting is now a compliance line, not a CSR page. Is your plant's energy data good enough to be audited?"},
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
    story: {"quiz": {"q": "Under India's time-of-day rules, how much cheaper must solar-hour power be than the normal tariff for C&I users?", "options": ["At least 5%", "At least 10%", "At least 20%", "At least 50%"], "answer": 2, "big": "At least 20%", "why": "Solar hours at least 20% below the normal rate, peak hours at least 20% above it. Peak power can cost 1.5× midday power.", "source": "PIB / Ministry of Power, Electricity (Rights of Consumers) Amendment Rules 2023"}, "pict": {"n": 40, "icon": "bolt", "label": "At least 40 points of the normal rate separate the solar-hour and peak tariffs (−20% vs +20%)."}, "ask": "If your peak power cost 1.5× your midday power, which loads would you move first?"},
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
    story: {"quiz": {"q": "Slow a fan or pump down to 80% speed. Roughly what share of full power does it now need?", "options": ["80%", "64%", "51%", "20%"], "answer": 2, "big": "About 51%", "why": "Fan and pump power follows the cube of speed: 0.8³ = 0.51. That's the whole case for VFDs (ideal case; real savings are a little lower).", "source": "Fan and pump affinity laws"}, "pict": {"n": 51, "icon": "bolt", "label": "A fan at 80% speed needs only about 51 units of power for every 100 at full speed."}, "ask": "Most AHUs and pumps I see still run flat out, with a damper or valve doing the throttling. Why do you think that is?"},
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
    story: {"quiz": {"q": "About how much CO₂ does India's grid emit for every unit (kWh) of electricity you use?", "options": ["71 g", "350 g", "710 g", "1.5 kg"], "answer": 2, "big": "≈ 710 g per unit", "why": "CEA puts the grid emission factor at 0.710 t CO₂/MWh for FY2024-25. A building using 10 lakh units a year has about 710 t of Scope 2 emissions.", "source": "Central Electricity Authority, CO₂ Baseline Database v21.0"}, "pict": {"n": 47, "icon": "dot", "label": "India aims to cut the emissions intensity of its GDP by 47% from 2005 levels by 2035."}, "ask": "Your electricity bill is now also your carbon bill. Does your company track kWh and tonnes of CO₂ on the same sheet?"},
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
    story: {"quiz": {"q": "How much solar capacity did India add in FY2025-26?", "options": ["4.5 GW", "15 GW", "44.6 GW", "100 GW"], "answer": 2, "big": "44.61 GW", "why": "A record 44.61 GW of solar and 6.05 GW of wind. Non-fossil additions totalled 55.3 GW, against 29.5 GW the year before.", "source": "MNRE, via PIB"}, "pict": {"n": 81, "icon": "sun", "label": "81 of every 100 GW of non-fossil capacity India added in FY26 were solar (44.61 of 55.3 GW)."}, "ask": "India is adding solar faster than ever, yet the evening peak still runs on coal. Is storage the next bottleneck?"},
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
  {
    id: "water", label: "Water & cities", theme: "water", objects: ["tanker", "leaky-pipe"],
    story: {"quiz": {"q": "Mumbai supplies about 4,100 million litres of water a day. How much of it is lost or never billed?", "options": ["About 5%", "About 15%", "About 34%", "About 50%"], "answer": 2, "big": "≈ 1,394 million litres a day", "why": "About 34% of Mumbai's supply is lost or unbilled, mostly theft and faulty meters. The Netherlands loses 6.5%.", "source": "BMC via Free Press Journal (Oct 2026); EurEau 2026"}, "pict": {"n": 34, "icon": "drop", "label": "34 of every 100 litres Mumbai supplies are lost or never billed."}, "ask": "Before the next dam or desalination plant, should a city have to fix its own losses first?"},
    dek: "Navi Mumbai goes to one morning water slot from 11 December, after a year of cuts. Every fix on the table, from mending leaks to desalination, has a price in kWh.",
    charts: ["w-morbe", "w-nrw", "w-energy", "w-limits"],
    factCharts: [
      { id: "w-morbe", type: "bars", unit: "% full", x: ["22 May", "28 Jun", "6 Aug", "10 Dec"], values: [19.11, 9.36, 86.48, 55.58], short: "Morbe dam, 2026", title: "Morbe dam, Navi Mumbai's own source: usable storage in 2026 (% full)", finding: "Morbe, Navi Mumbai's own dam, never filled in the 2026 monsoon: it peaked around 86% in August and is at 55.58% in December, a 10-year low, so NMMC is cutting what it draws from 480 to 270 MLD.", srcName: "NMMC figures reported by Free Press Journal (May–Aug 2026) and Business Upturn / Angel One (10 Dec 2026)", srcUrl: "https://www.freepressjournal.in/mumbai/navi-mumbai-water-crisis-nmmc-intensifies-conservation-measures-as-morbe-dam-storage-falls-to-936-per-cent" },
      { id: "w-nrw", type: "hbar", unit: "% of water lost or unbilled", short: "Water lost: India vs abroad", rows: [
        { name: "Netherlands", value: 6.5, sub: "99.6% metered" }, { name: "Singapore", value: 7.2, sub: "loss rate, 2025" }, { name: "Denmark", value: 7.3, sub: "100% metered" }, { name: "Germany", value: 12 }, { name: "UK", value: 18.1, sub: "58% metered" }, { name: "US (utility audits)", value: 19.5 }, { name: "India's AMRUT target", value: 20, sub: "an incentive, not a rule" }, { name: "France", value: 21 }, { name: "Mumbai (BMC)", value: 34, sub: "≈1,394 MLD a day" }, { name: "Italy", value: 49 } ],
        title: "Share of treated water lost or not billed (non-revenue water, %)", finding: "Mumbai loses or doesn't bill about 34% of the water it treats, about 1,394 million litres a day; the Netherlands loses 6.5% and Singapore 7.2%.",
        srcName: "EurEau, Europe's Water in Figures 2026; Singapore MSE (Apr 2026); Bluefield Research (US); BMC via Free Press Journal (Oct 2026). Definitions differ slightly.", srcUrl: "https://www.svensktvatten.se/contentassets/1f3e568a52284548ae674d5b485d9f14/europes-water-in-figures-report-2026.pdf" },
      { id: "w-energy", type: "hbar", unit: "kWh per m³ (range midpoint)", short: "Energy per m³ by source", rows: [
        { name: "Saving water", value: 0, sub: "negligible" }, { name: "Groundwater", value: 0.65, sub: "0.32–0.97" }, { name: "Local surface water", value: 0.61, sub: "0.41–0.81" }, { name: "Recycled, non-drinking", value: 0.65, sub: "0.49–0.81" }, { name: "Recycled to drinking", value: 1.42, sub: "1.22–1.62" }, { name: "Piped from far away", value: 2.03, sub: "1.62–2.43" }, { name: "Seawater desalination", value: 3.73, sub: "3.32–4.13" } ],
        title: "Electricity needed per m³ (1,000 litres) of water supplied, by source (kWh)", finding: "Seawater desalination needs about 3.3–4.1 kWh for every 1,000 litres, around five times local surface water (0.4–0.8 kWh); saving a litre costs almost nothing.",
        srcName: "California Energy Commission (US DOE desalination workshop, 2015), converted from kWh per acre-foot", srcUrl: "https://www.energy.gov/sites/default/files/2015/11/f27/Desalination%20Workshop%202015%20Oglesby.pdf" },
      { id: "w-limits", type: "hbar", unit: "litres per person per day", short: "Litres per person", rows: [
        { name: "Cape Town, Day Zero 2018", value: 50, sub: "emergency limit" }, { name: "India norm (with sewerage)", value: 135, sub: "CPHEEO" }, { name: "England, average use", value: 136.9, sub: "2025-26" }, { name: "India norm, metros", value: 150, sub: "CPHEEO" }, { name: "Barcelona, 2024 drought", value: 160, sub: "cap, cut from 200" }, { name: "Navi Mumbai, proposed", value: 175, sub: "June 2026 proposal" }, { name: "Navi Mumbai supply", value: 220, sub: "reported, 2026" } ],
        title: "Water per person per day: norms, limits and supply (litres)", finding: "Navi Mumbai supplies about 220 litres per person a day, more than India's 150-litre norm for metros and more than Barcelona's 2024 drought cap of 160; Cape Town got by on 50 in 2018.",
        srcName: "MoHUA/CPHEEO; Environment Agency (England); 3Cat (Catalonia); SAnews (Cape Town); Free Press Journal (NMMC)", srcUrl: "https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance" },
    ],
    facts: [
      { text: "From 11 December 2026 NMMC stops evening water supply in all eight nodes from Belapur to Digha: one slot, 5:30–8:30 am, for at least seven days. Morbe dam is at 55.58%, a 10-year low, and NMMC is cutting its draw from 480 to 270 MLD, about 44%.", period: "10 Dec 2026", source: "Business Upturn; Angel One (reported)", url: "https://businessupturn.com/nation/navi-mumbai-water-cut-from-december-11-no-evening-supply-in-8-areas-check-new-timings/" },
      { text: "NMMC expects 52 MLD from MIDC, taking supply to about 322 MLD, and has asked for 10 MLD more, plus 50 MLD that may free up when Mira-Bhayandar moves to the Surya project in January.", period: "10 Dec 2026", source: "Angel One (reported)", url: "https://www.angelone.in/news/economy/navi-mumbai-water-cut-evening-supply-to-stop-in-zones-1-and-2-from-december-11-2026" },
      { text: "In September Kharghar got 66.65 MLD against 80 MLD needed and Taloja 17.74 MLD against 24 MLD: a combined shortfall of 17.61 MLD a day.", period: "Sep 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-water-crisis-kharghar-taloja-face-1761-mld-daily-water-shortfall-maharashtra-govt-gives-no-timeline-for-relief" },
      { text: "Navi Mumbai (NMMC) cut water supply 10% from 25 May 2026, when usable storage in its Morbe dam was 19.11%; evening supply stopped twice a week in each node.", period: "May 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/attention-navi-mumbaikars-nmmc-announces-10-per-cent-water-cut-from-may-25-amid-falling-morbe-dam-levels-and-weak-monsoon-concerns-check-details" },
      { text: "In June 2026 NMMC stopped supply to car washes, pools and bottling plants, cut commercial supply 20% and set fines of ₹25,000 to ₹1 lakh for misusing drinking water.", period: "June 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-water-crisis-nmmc-enforces-strict-conservation-measures-suspends-supply-to-pools-bottling-plants-imposes-penalties-upto-1-lakh" },
      { text: "Morbe supplies about 480 MLD and needs about 4,000 mm of catchment rain to overflow; by 22 September 2026 it had 3,421 mm and was below full level.", period: "Sep 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-may-face-10-per-cent-water-cut-after-diwali-if-morbe-dam-fails-to-reach-full-storage" },
      { text: "NMMC treats all its sewage in seven plants (454 MLD) and four tertiary plants (52.5 MLD) supply treated water to 64 industrial units; it won first prize among cities at the National Water Awards 2024.", period: "Nov 2025", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-wins-first-prize-at-national-water-awards-2024" },
      { text: "NMMC sells recycled water to industry at ₹18.50 per m³, against MIDC's ₹22.50 for fresh water; buyers include data centres, chemical plants and ready-mix concrete.", period: "2021 and Apr 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-nmmc-earns-2-crore-from-treated-sewage-water-supply-airport-seeks-7-mld-under-reuse-push" },
      { text: "CIDCO and NAINA areas expect demand of 1,275 MLD by 2050; the Kondhane dam (250 MLD) is targeted for 2029.", period: "Jan 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/navi-mumbai-news-cidco-speeds-up-kondhane-dam-work-targets-completion-by-2029" },
      { text: "Mumbai loses or doesn't bill about 34% of its 4,100 MLD supply (about 1,394 MLD); BMC says cutting losses by 10 percentage points could recover about 400 MLD. Leaks are only 6–7%; most of the rest is theft and faulty meters.", period: "Oct 2026", source: "BMC via Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/bmc-says-mumbai-could-recover-nearly-400-mld-water-by-cutting-distribution-losses-10-per-cent" },
      { text: "Mumbai's lakes were 96.54% full on 29 September 2026, but BMC kept its 10% cut, citing El Niño risk and a 500 MLD deficit; Gargai dam (440 MLD) and Manori desalination (400 MLD) are planned by 2030.", period: "Sep 2026", source: "Free Press Journal (reported)", url: "https://www.freepressjournal.in/mumbai/mumbai-water-cut-bmc-holds-off-on-10-rollback-despite-9654-per-cent-lake-stock-cites-el-nio-risk" },
      { text: "California ordered a 25% statewide cut in urban water use against 2013 in April 2015, with each supplier given a target from 4% to 36%.", period: "2015–16", source: "California State Water Resources Control Board", url: "https://waterboards.ca.gov/waterrights/water_issues/programs/drought/docs/emergency_regulations/digest_25percent.pdf" },
      { text: "Orange County, California recycles sewage to drinking-water standard: 130 million gallons a day (about 492 MLD) for nearly 1 million people, using a third of the energy of seawater desalination.", period: "2023 expansion", source: "Orange County Water District", url: "https://ocwd.com/gwrs/about-gwrs/" },
      { text: "In Catalonia's 2024 drought emergency (about 6 million people, Barcelona included), water use was capped at 200 litres per person per day, falling to 160 in later phases; farming was cut 80% and industry 25%.", period: "Feb 2024", source: "3Cat (reported)", url: "https://www.3cat.cat/3catinfo/dijous-es-decreta-lemergencia-per-sequera-per-a-6-milions-dhabitants-consulta-els-municipis/noticia/3273747/" },
      { text: "Barcelona's El Prat desalination plant can make up to 60 hm³ a year, about 24% of the metropolitan area's consumption; Spain desalinates about 5 million m³ a day, the most in Europe.", period: "2024", source: "Generalitat de Catalunya; La Moncloa", url: "https://www.gencat.cat/especial/prat/eng/que.htm" },
      { text: "The Netherlands loses 6.5% of its water and meters 99.6% of customers; Denmark loses 7.3% and meters all; Italy loses 49%.", period: "2026 edition", source: "EurEau, Europe's Water in Figures 2026", url: "https://www.svensktvatten.se/contentassets/1f3e568a52284548ae674d5b485d9f14/europes-water-in-figures-report-2026.pdf" },
      { text: "Singapore lost 7.2% of its water in 2025, among the lowest in the world.", period: "2025", source: "Singapore Ministry of Sustainability and the Environment", url: "https://www.mse.gov.sg/latest-news/written-reply-to-parliamentary-question-on-water-loss-rate-in-the-national-water-distribution-system-in-2025/" },
      { text: "England leaked 18.6% of the water put into supply in 2025-26; 65.2% of homes are metered, and more than 30 million people were under hosepipe bans in the 2026 drought.", period: "2025-26", source: "Environment Agency", url: "https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance" },
      { text: "Las Vegas pays $5 per square foot to replace decorative lawns and is banning Colorado River water on them; enforcement was pushed to 2028.", period: "Nov 2026", source: "SNWA; Fox5 (reported)", url: "https://snwa.com/conservation/understand-laws-ordinances/index.html" },
      { text: "Cape Town limited residents to 50 litres per person per day from February 2018 to avoid 'Day Zero'.", period: "2018", source: "SAnews (South African government)", url: "https://www.sanews.gov.za/node/37579" },
      { text: "US seawater desalination plants use 3.2–4.5 kWh per m³, more than 25 times New York State's freshwater systems (0.12 kWh per m³).", period: "2018", source: "Lawrence Berkeley National Laboratory", url: "https://eta-publications.lbl.gov/sites/default/files/rao_energy_considerations.pdf" },
      { text: "Electricity is 33–82% of non-labour operating costs at many urban water utilities, and efficiency can cut those costs 20–40%.", period: "2019", source: "World Bank / ESMAP", url: "https://www.worldbank.org/en/topic/water/publication/energy-efficiency-investments-in-urban-water-and-wastewater-utilities" },
    ],
    eng: [
      { q: "Pumping power for Mumbai's planned 400 MLD Manori desalination plant", sum: "400,000 m³ a day × 3.3–4.1 kWh per m³ ÷ 24 h", a: "≈ 55–69 MW, round the clock: 48–60 crore kWh a year" },
      { q: "Energy spent on the water Mumbai loses every day (illustrative)", sum: "1,394,000 m³ × 0.41–0.81 kWh per m³ (CEC range for surface water; BMC's own figure isn't published)", a: "≈ 5.7–11.3 lakh kWh a day, already spent treating and pumping water nobody pays for" },
      { q: "Lifting 1,000 litres to a 30 m terrace tank", sum: "1,000 kg × 9.81 × 30 m = 294 kJ = 0.082 kWh; at 50% wire-to-water efficiency", a: "≈ 0.16 kWh per kL: a leaking float valve or overflowing tank wastes electricity too" },
      { q: "An industry switching 1 MLD from MIDC fresh water to NMMC recycled water", sum: "1,000 m³ a day × (₹22.50 − ₹18.50) × 365", a: "≈ ₹14.6 lakh a year saved, and 1 MLD of drinking water freed for homes" },
    ],
    compare: {
      title: "Navi Mumbai's water cuts: what would fix them, and how the US and Europe do it",
      problem: "From 11 December, most of Navi Mumbai gets water for three hours a day, 5:30 to 8:30 am. Its own Morbe dam is at 55.58% in December, a 10-year low, so NMMC is cutting what it draws from 480 to 270 MLD.",
      why: [
        "One main source: Morbe gives about 480 MLD and only fills if the catchment gets about 4,000 mm of rain. In 2026 it never did, and the city already ran a 10% cut from May.",
        "Demand is climbing with the airport, NAINA and new townships: CIDCO expects 1,275 MLD by 2050.",
        "When it flows, supply is generous: about 220 litres per person per day, against a 150-litre norm for metros.",
      ],
      india: [
        "Short term: a single morning slot, 52 MLD more from MIDC, and since June no supply to car washes or pools and fines up to ₹1 lakh for misuse.",
        "Reuse: treated sewage sold to industry at ₹18.50/m³, cheaper than ₹22.50 for fresh water.",
        "New sources: Kondhane dam (250 MLD, 2029); in Mumbai, Gargai dam and a 400 MLD desalination plant by 2030.",
      ],
      abroad: [
        { where: "California", how: "a 25% statewide cut ordered in 2015, with tiered prices that charge wasteful use the most." },
        { where: "Orange County, US", how: "recycles sewage to drinking standard: ~492 MLD, about Morbe's output, at a third of desalination's energy." },
        { where: "Barcelona", how: "a 200 → 160 litre per person cap in the 2024 drought, backed by a desalination plant covering about a quarter of demand." },
        { where: "Netherlands and Singapore", how: "lose 6.5–7.2% of their water; the Dutch meter 99.6% of customers. Mumbai loses about 34%." },
      ],
      energy: "every new litre costs kWh. Saving water costs almost nothing, local surface water 0.4–0.8 kWh per 1,000 litres, recycling 0.5–1.6, seawater desalination 3.3–4.1. A 400 MLD desalination plant needs roughly 55–69 MW, round the clock.",
      take: "My order for [Navi Mumbai / your city]: [1. find and fix losses and meter every connection; 2. sell recycled water to every industry and data centre; 3. desalination last]. What I'd want published: [losses %, kWh per kL, litres per person by node].",
      ask: "What would you do first if you ran the city's water? I read every comment.",
    },
  },
];
