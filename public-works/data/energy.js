/* Mumbai electricity: consumption, buying, sources, generation, the supply gap and plans.
 * Researched, then every fact re-checked against its source by a second reviewer (2026-12-15). */
window.PUBLIC_WORKS_ENERGY = {
 "updated": "2026-12-15",
 "verified": "2026-12-15",
 "title": "Where Mumbai’s electricity comes from",
 "intro": "Mumbai is supplied by four electricity companies: BEST in the island city, Adani Electricity (AEML) in the suburbs, Tata Power across both, and the state’s MSEDCL in Mulund and Bhandup. Here is how much power the city uses, who uses it, how the companies buy it and from where, the power plants and lines that serve the city, and the plans. Most figures come from the state electricity regulator’s (MERC) orders; figures a company filed or announced itself are labelled as the company’s own.",
 "headline": [
  {
   "id": "peak-1",
   "label": "Highest peak in the regulator’s records",
   "display": "4,108 MW",
   "sub": "June 2023. Press reports put the 2026 peak higher; see below."
  },
  {
   "id": "deficit-1",
   "label": "Power plants dedicated to Mumbai",
   "display": "1,877 MW",
   "sub": "Trombay, Tata hydro and Dahanu (2023)"
  },
  {
   "id": "deficit-2",
   "label": "What the lines into the city could carry",
   "display": "1,905 MW",
   "sub": "usable import capacity in 2023, of 2,522 MW on paper"
  },
  {
   "id": "transmission-1",
   "label": "New link into the city",
   "display": "1,000 MW",
   "sub": "Kudus–Aarey HVDC line, commissioned 2026 (Adani)"
  }
 ],
 "sections": [
  {
   "key": "consumption",
   "topics": [
    "peak"
   ],
   "title": "How much electricity Mumbai uses",
   "short": "Consumption",
   "eyebrow": "Consumption and peak",
   "lede": "Each company reports sales for its own licence area; Tata Power’s and Adani’s areas include Mira-Bhayandar. MU = million units (kWh)."
  },
  {
   "key": "users",
   "topics": [
    "distributors"
   ],
   "title": "Who supplies it, and who uses it",
   "short": "Who uses it",
   "eyebrow": "Companies and consumers"
  },
  {
   "key": "buying",
   "topics": [
    "tariffs"
   ],
   "title": "How the companies buy power, and what you pay",
   "short": "Buying",
   "eyebrow": "Buying and tariffs",
   "lede": "The regulator (MERC) approves each company’s costs and tariffs for five years at a time. The latest orders, of 28 March 2025, cut average tariffs from 1 April 2025."
  },
  {
   "key": "sourcing",
   "title": "Where the power comes from",
   "short": "Sources",
   "eyebrow": "Sources: coal, gas, hydro, solar, wind"
  },
  {
   "key": "generation",
   "title": "Power plants that serve Mumbai",
   "short": "Generation",
   "eyebrow": "Generation"
  },
  {
   "key": "deficit",
   "topics": [
    "transmission",
    "reliability"
   ],
   "title": "The gap: more demand than the city’s plants and lines can carry",
   "short": "The gap",
   "eyebrow": "Deficit, transmission and blackouts",
   "lede": "Mumbai’s peak demand is higher than both the power plants dedicated to it and the lines that bring power in. That is why the city keeps its own plants running, and why grid failures hit it hard."
  },
  {
   "key": "plans",
   "title": "What’s planned",
   "short": "Plans",
   "eyebrow": "Future plans",
   "note": "MERC’s tariff orders for BEST and Tata Power assume they stop buying from Trombay Unit 5 from FY 2029-30, while its generation order for Tata Power still approves output from Unit 5 in that year."
  },
  {
   "key": "other",
   "title": "Also worth knowing",
   "short": "More",
   "eyebrow": "Losses and costs"
  }
 ],
 "gaps": [
  "One figure for all of Mumbai’s consumption: each company reports its own licence area, and Tata Power’s and Adani’s include Mira-Bhayandar, so they can’t simply be added.",
  "MSEDCL’s sales and consumers in Mulund and Bhandup.",
  "Rooftop solar installed in Mumbai.",
  "Official grid-operator (SLDC or CEA) figures for Mumbai’s peaks in 2024–2026; those above are from press reports.",
  "The central inquiry report into the 12 October 2020 blackout, and an official figure for how long it lasted.",
  "Regulator-approved power-purchase quantities and costs for each company: the full tariff orders are not online, so the companies’ own figures are shown and labelled.",
  "How much power Adani Electricity buys in MU, and Tata Power’s renewable share."
 ],
 "facts": [
  {
   "id": "consumption-1",
   "topic": "consumption",
   "entity": "BEST",
   "claim": "MERC provisionally approved BEST energy sales of 4,858.49 MU for FY 2024-25 (actuals to January 2025, February-March estimated).",
   "value": 4858.49,
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "132"
   }
  },
  {
   "id": "consumption-2",
   "topic": "consumption",
   "entity": "BEST",
   "claim": "MERC approved BEST actual energy sales of 4,740.15 MU in FY 2023-24 and 4,483.32 MU in FY 2022-23 (true-up).",
   "value": 4740.15,
   "unit": "MU",
   "period": "FY 2023-24 (actual, trued up)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "48"
   }
  },
  {
   "id": "consumption-3",
   "topic": "consumption",
   "entity": "Tata Power-D (licence area: Mumbai city and suburbs and Mira-Bhayandar, MBMC)",
   "claim": "MERC approved TPC-D total sales of 5,676.69 MU in FY 2023-24: 4,124.04 MU to direct consumers and 1,552.66 MU to change-over consumers supplied over AEML-D's wires.",
   "value": 5676.69,
   "unit": "MU",
   "period": "FY 2023-24 (actual, trued up)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-Case-No.-210-of-2024_TPC-D-280325.pdf",
    "title": "MERC Multi Year Tariff Order for TPC-D for 5th Control Period (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "38"
   }
  },
  {
   "id": "consumption-4",
   "topic": "consumption",
   "entity": "Tata Power-D (licence area: Mumbai city and suburbs and Mira-Bhayandar, MBMC)",
   "claim": "MERC provisionally approved TPC-D total sales of 5,926.82 MU for FY 2024-25 (4,321.45 MU direct + 1,605.37 MU change-over).",
   "value": 5926.82,
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-Case-No.-210-of-2024_TPC-D-280325.pdf",
    "title": "MERC Multi Year Tariff Order for TPC-D for 5th Control Period (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "99"
   }
  },
  {
   "id": "consumption-5",
   "topic": "consumption",
   "entity": "AEML (Adani Electricity Mumbai Ltd; licence area: Mumbai suburbs and MBMC)",
   "claim": "MERC approved AEML-D own sales of 9,863.18 MU in FY 2023-24 (trued up), versus 9,057.80 MU in FY 2022-23.",
   "value": 9863.18,
   "unit": "MU",
   "period": "FY 2023-24 (actual, trued up)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/AEML-D-Complete-Final-MYT-Order-28.03.2025-SD.pdf",
    "title": "MERC MYT Order for AEML-D for FY 2025-26 to FY 2029-30 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "73"
   }
  },
  {
   "id": "consumption-6",
   "topic": "consumption",
   "entity": "AEML (Adani Electricity Mumbai Ltd; licence area: Mumbai suburbs and MBMC)",
   "claim": "MERC provisionally approved AEML-D own sales of 10,435.16 MU for FY 2024-25.",
   "value": 10435.16,
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/AEML-D-Complete-Final-MYT-Order-28.03.2025-SD.pdf",
    "title": "MERC MYT Order for AEML-D for FY 2025-26 to FY 2029-30 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "205"
   }
  },
  {
   "id": "users-1",
   "topic": "users",
   "entity": "BEST",
   "claim": "BEST told MERC it had 10,50,150 consumers in FY 2023-24 (10,48,116 in FY 2022-23); as a local authority it has no open-access consumers.",
   "value": 1050150,
   "unit": "consumers",
   "period": "FY 2023-24",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "75"
   }
  },
  {
   "id": "users-2",
   "topic": "users",
   "entity": "BEST",
   "claim": "Residential (LT-I(B)) sales were 2,221.84 MU of BEST's 4,858.49 MU approved for FY 2024-25.",
   "value": 2221.84,
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "133"
   }
  },
  {
   "id": "users-3",
   "topic": "users",
   "entity": "BEST",
   "claim": "Commercial sales (LT-II a+b+c and HT-II) approved for BEST FY 2024-25: LT-II(a) 899.67 MU, LT-II(b) 188.88 MU, LT-II(c) 411.00 MU, HT-II 220.32 MU.",
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "133"
   }
  },
  {
   "id": "users-4",
   "topic": "users",
   "entity": "BEST",
   "claim": "BEST industrial sales approved for FY 2024-25: HT-I Industry 144.62 MU; LT-III(A) 108.34 MU; LT-III(b) 77.71 MU. Public lighting 17.67 MU; EV charging (LT VI) 44.44 MU; railways/metro/monorail (HT IV) 2.47 MU.",
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order_BEST_207-of-2024_for-uploading-_1.pdf",
    "title": "MERC Order in Case No. 207 of 2024: BEST true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25 and MYT FY 2025-26 to FY 2029-30",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "133"
   }
  },
  {
   "id": "users-5",
   "topic": "users",
   "entity": "Tata Power-D",
   "claim": "TPC-D LT residential sales were 2,090.04 MU in FY 2023-24, of which 1,437.23 MU went to change-over consumers on AEML-D's network and 652.81 MU to direct consumers.",
   "value": 2090.04,
   "unit": "MU",
   "period": "FY 2023-24 (actual, as submitted and approved)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-Case-No.-210-of-2024_TPC-D-280325.pdf",
    "title": "MERC Multi Year Tariff Order for TPC-D for 5th Control Period (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "37"
   }
  },
  {
   "id": "users-6",
   "topic": "users",
   "entity": "Tata Power-D",
   "claim": "TPC-D HT/EHT category sales totalled 2,652.87 MU in FY 2023-24, including EHT industry 780.75 MU, HT industry 1,035.66 MU, HT railways/metros/monorails 128.57 MU and EHT railways (metro/monorail) 30.24 MU.",
   "value": 2652.87,
   "unit": "MU",
   "period": "FY 2023-24",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-Case-No.-210-of-2024_TPC-D-280325.pdf",
    "title": "MERC Multi Year Tariff Order for TPC-D for 5th Control Period (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "36-37"
   }
  },
  {
   "id": "users-7",
   "topic": "users",
   "entity": "AEML",
   "claim": "AEML-D LT residential sales (single-phase and three-phase, all slabs) approved for FY 2024-25 include 1,798.64 MU in the 0-100 unit single-phase slab; LT-II(a) commercial 0-20 kW was 1,965.82 MU; HT industry 505.70 MU; EHT metro & monorail 70.32 MU.",
   "unit": "MU",
   "period": "FY 2024-25 (provisional)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/AEML-D-Complete-Final-MYT-Order-28.03.2025-SD.pdf",
    "title": "MERC MYT Order for AEML-D for FY 2025-26 to FY 2029-30 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "204"
   }
  },
  {
   "id": "users-8",
   "topic": "users",
   "entity": "AEML",
   "claim": "MERC projects AEML-D LT residential consumers at 18,58,514 single-phase and 3,46,811 three-phase in FY 2025-26, out of 27,01,027 LT consumers (projection, based on FY 2024-25 actuals).",
   "value": 2701027,
   "unit": "consumers (LT, projected)",
   "period": "FY 2025-26 (projection)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/AEML-D-Complete-Final-MYT-Order-28.03.2025-SD.pdf",
    "title": "MERC MYT Order for AEML-D for FY 2025-26 to FY 2029-30 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "272"
   }
  },
  {
   "id": "users-9",
   "topic": "users",
   "entity": "AEML (Adani Electricity Mumbai Ltd), as submitted by AEML-D",
   "claim": "AEML-D told MERC that around 40% of its consumers are in the consumption bracket of 300 units or less, and that it has a poor per capita consumption.",
   "value": 40,
   "unit": "% of consumers",
   "period": "as of March 2025 order",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/AEML-D-Complete-Final-MYT-Order-28.03.2025-SD.pdf",
    "title": "MERC MYT Order for AEML-D for FY 2025-26 to FY 2029-30 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "52"
   }
  },
  {
   "id": "peak-1",
   "topic": "peak",
   "entity": "Mumbai total (TPC-D, BEST, AEML-D; per MERC)",
   "claim": "MERC recorded Mumbai's highest peak demand as 4,108 MW in June 2023.",
   "value": 4108,
   "unit": "MW",
   "period": "June 2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "42"
   }
  },
  {
   "id": "peak-2",
   "topic": "peak",
   "entity": "Mumbai total (as submitted by MSLDC)",
   "claim": "MSLDC's table of annual Mumbai peak demand: FY15-16 3,368 MW; FY16-17 3,310; FY17-18 3,592; FY18-19 3,670; FY19-20 3,744; FY20-21 3,038; FY21-22 3,368; FY22-23 3,851; FY23-24 4,108 MW.",
   "value": 4108,
   "unit": "MW",
   "period": "FY 2015-16 to FY 2023-24 (annual peak)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "12"
   }
  },
  {
   "id": "peak-3",
   "topic": "peak",
   "entity": "Mumbai system demand (BEST + Tata Power-D + AEML-D; FPJ 'supply data', coverage not stated)",
   "claim": "Mumbai's demand crossed an all-time high of nearly 4,500 MW in the week of 23 May 2026, above the previous peak of 4,300 MW in May 2024.",
   "value": 4500,
   "unit": "MW (approx.)",
   "period": "week ending 2026-05-23",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/relentless-heat-and-recurring-power-outages-worsen-woes-across-mumbais-island-city-as-demand-hits-record-high",
    "title": "Relentless heat and recurring power outages worsen woes across Mumbai's island city as demand hits record high",
    "publisher": "Free Press Journal",
    "date": "2026-05-23"
   }
  },
  {
   "id": "peak-4",
   "topic": "peak",
   "entity": "Mumbai system demand (BEST + Tata Power-D + AEML-D licence areas, the latter two including Mira-Bhayandar), as reported",
   "claim": "Tata Power figures reported in the press put Mumbai's 2026 peak demand at a record 4,642 MW: Navbharat Live (Hindi, 23 July 2026) says it was recorded in June, and ANI (19 June 2026, from a Tata Power interview) says peak demand 'touched 4,642 MW this year'. Not confirmed by SLDC/CEA data.",
   "value": 4642,
   "unit": "MW",
   "period": "2026 (June per Navbharat Live; on or before 19 June 2026 per ANI)",
   "source": {
    "url": "https://navbharatlive.com/maharashtra/mumbai/power-demand-mumbai-peak-record-tata-power-2031-infrastructure-expansion-1882728.html/amp",
    "title": "Mumbai Power Demand (Hindi)",
    "publisher": "Navbharat Live",
    "date": "2026-07-23"
   }
  },
  {
   "id": "peak-5",
   "topic": "peak",
   "entity": "Mumbai total",
   "claim": "Mumbai's consumption peaked at 4,306 MW on Tuesday 21 May 2024.",
   "value": 4306,
   "unit": "MW",
   "period": "2024-05-21",
   "source": {
    "url": "https://www.mumbailive.com/en/civic/mumbai's-electricity-demand-hits-an-all-time-high-due-to-scorching-heat-84190",
    "title": "Mumbai's electricity demand hits an all-time high due to scorching heat",
    "publisher": "Mumbai Live",
    "date": "2024-05-23"
   }
  },
  {
   "id": "peak-6",
   "topic": "peak",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML's own peak demand reached 2,253 MW on 21 May 2024 at 3:45 pm, above its previous record of 2,161 MW (June 2023).",
   "value": 2253,
   "unit": "MW",
   "period": "2024-05-21 15:45",
   "source": {
    "url": "https://www.mumbailive.com/en/civic/mumbai's-electricity-demand-hits-an-all-time-high-due-to-scorching-heat-84190",
    "title": "Mumbai's electricity demand hits an all-time high due to scorching heat",
    "publisher": "Mumbai Live",
    "date": "2024-05-23"
   }
  },
  {
   "id": "peak-7",
   "topic": "peak",
   "entity": "Mumbai total",
   "claim": "Mumbai Live reported demand peaking at 3,973 MW on Monday 15 April 2024 and 4,041 MW on 16 April 2024, when the city hit 38 degrees C, against a usual summer need of 3,400-3,600 MW. (Mumbai's demand had already exceeded 4,000 MW in June 2023, per MERC's 4,108 MW record.)",
   "value": 4041,
   "unit": "MW",
   "period": "2024-04-16",
   "source": {
    "url": "https://www.mumbailive.com/en/civic/power-demand-skyrockets-beyond-4000-mw-due-to-heatwave-in-mumbai-83725",
    "title": "Power demand skyrockets beyond 4000 MW due to heatwave in Mumbai",
    "publisher": "Mumbai Live",
    "date": "2024-04-17"
   }
  },
  {
   "id": "peak-8",
   "topic": "peak",
   "entity": "Mumbai total (FPJ; Tata Power Mumbai distribution 1,003 MW in the same interval)",
   "claim": "Mumbai's peak demand was 4,129 MW between 3.30 and 3.45 pm on Friday 9 June 2023.",
   "value": 4129,
   "unit": "MW",
   "period": "2023-06-09 15:30-15:45",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/mumbai-news-power-consumption-at-all-time-high",
    "title": "Mumbai News: Power consumption at all-time high",
    "publisher": "Free Press Journal",
    "date": "2023-06-10"
   }
  },
  {
   "id": "peak-9",
   "topic": "peak",
   "entity": "Mumbai total (CEA 20th EPS projection, cited by MERC)",
   "claim": "CEA's 20th Electric Power Survey projects Mumbai discoms' peak demand at 4,538 MW in FY 2025-26, rising to 5,452 MW by FY 2031-32.",
   "value": 5452,
   "unit": "MW (projection)",
   "period": "FY 2031-32",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "43"
   }
  },
  {
   "id": "deficit-1",
   "topic": "deficit",
   "entity": "Mumbai embedded generation",
   "claim": "STU told MERC (Sept 2023) that Mumbai has 1,877 MW of 'embedded' generation tied to its distribution companies: Tata Power's 930 MW thermal (Trombay) and 447 MW hydro, and AEML-G's 500 MW thermal (Dahanu). Only the Trombay units are inside the city; the hydro stations and Dahanu are outside it but dedicated to Mumbai.",
   "value": 1877,
   "unit": "MW",
   "period": "as of Sept 2023 (STU submission; Dahanu since transferred to Adani Power, Sept 2024)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "12"
   }
  },
  {
   "id": "deficit-2",
   "topic": "deficit",
   "entity": "Mumbai transmission (tie lines into Mumbai)",
   "claim": "The Available Transmission Capacity of the tie lines into Mumbai is 2,522 MW, but because of constraints on 400 kV lines the Mumbai system's TTC is limited to 1,979 MW and ATC to 1,905 MW.",
   "value": 2522,
   "unit": "MW",
   "period": "as of 2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "42"
   }
  },
  {
   "id": "deficit-3",
   "topic": "deficit",
   "entity": "Mumbai total",
   "claim": "MERC concluded that with transmission capacity of 2,522 MW/1,905 MW against a peak of 4,108 MW, embedded generation is essential to meet Mumbai's demand.",
   "period": "2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "42"
   }
  },
  {
   "id": "deficit-4",
   "topic": "deficit",
   "entity": "Mumbai transmission (planned)",
   "claim": "STU-planned projects would raise Mumbai ATC to 4,415 MW by FY 2024-25, only slightly above the 4,108 MW peak; MERC noted delays were possible.",
   "value": 4415,
   "unit": "MW (planned ATC)",
   "period": "FY 2024-25 (plan as of 2023)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "42"
   }
  },
  {
   "id": "deficit-5",
   "topic": "deficit",
   "entity": "Mumbai transmission (MSLDC/STU studies)",
   "claim": "STU and MSLDC simulation studies found that at a Mumbai demand of 3,800-3,940 MW the 400 kV lines are not N-1 compliant even with all embedded generation running, so load trimming is the only option.",
   "period": "2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "14"
   }
  },
  {
   "id": "deficit-6",
   "topic": "deficit",
   "entity": "Mumbai power system",
   "claim": "Mumbai connects to the rest of the Maharashtra grid through 16 tie lines (220 kV and 110 kV) at MSETCL's four receiving stations: Trombay, Kalwa, Borivali and Boisar.",
   "value": 16,
   "unit": "tie lines",
   "period": "as of Sept 2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "13"
   }
  },
  {
   "id": "deficit-7",
   "topic": "deficit",
   "entity": "Mumbai islanding scheme (AEML-D submission)",
   "claim": "AEML-D told MERC (Sept 2023) that Mumbai's islanding scheme, operational for more than 30 years, has kept critical loads supplied when the state or national grid failed, and that continuing embedded generation is essential for the islanding system.",
   "period": "2023",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2023/11/Order-39-of-2023-1.pdf",
    "title": "MERC Order in Case No. 39 of 2023 (TPC-D power procurement plan FY 2024-25 to FY 2034-35)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2023-11-28",
    "page": "23"
   }
  },
  {
   "id": "deficit-8",
   "topic": "deficit",
   "entity": "Mumbai transmission (Union Ministry of Power, per FPJ)",
   "claim": "The Union Ministry of Power warned Maharashtra about delayed Mumbai transmission projects, noting constraints for the Mumbai region when its demand crosses 3,000 MW.",
   "value": 3000,
   "unit": "MW",
   "period": "letters dated January 2022",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/power-ministry-raps-maharashtra-government-for-inordinate-delays-slippages-in-execution-of-mumbai-transmission-projects",
    "title": "Power ministry raps Maharashtra government for inordinate delays, slippages in execution of Mumbai transmission projects",
    "publisher": "Free Press Journal",
    "date": "2022-02-28"
   }
  },
  {
   "id": "reliability-1",
   "topic": "reliability",
   "entity": "Mumbai Metropolitan Region",
   "claim": "MERC recorded the grid failure in MMR as occurring on 12 October 2020 at 10.02 hrs, and ordered MSLDC to report on the reasons, including why Mumbai islanding failed.",
   "period": "2020-10-12",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/hearings_data/2020/Events%201602914875816.pdf",
    "title": "MERC Notice, Case No. 202 of 2020: Grid Failure in the Mumbai Metropolitan Region (MMR) on 12 October 2020",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2020-10-17",
    "page": "1"
   }
  },
  {
   "id": "reliability-2",
   "topic": "reliability",
   "entity": "Mumbai",
   "claim": "On the day, the Union power minister said more than 2,000 MW of supply had been disrupted, about 1,900 MW was restored, the national grid was fine and the failure was in the state grid. A CEA-led central team was sent to Mumbai.",
   "value": 2000,
   "unit": "MW (load disrupted, more than)",
   "period": "2020-10-12",
   "source": {
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1663828",
    "title": "PIB release (Hindi): CEA-led central team sent to Mumbai to study the power outage",
    "publisher": "Press Information Bureau, Ministry of Power",
    "date": "2020-10-12"
   }
  },
  {
   "id": "reliability-3",
   "topic": "reliability",
   "entity": "Mumbai / MMR",
   "claim": "Per WRLDC event data reported by Power Line, the 400 kV Kalwa-Padghe line 2 tripped at 09:58 and at 10:05 the Pune-Kharghar and Kalwa-Kharghar lines tripped (the Pune-Kalwa line was already under forced shutdown since 10 Oct), causing the Mumbai blackout. Load loss was about 2,600 MW, 2,200 MW of it in Mumbai.",
   "value": 2200,
   "unit": "MW (load lost in Mumbai)",
   "period": "2020-10-12",
   "source": {
    "url": "https://powerline.net.in/2020/11/04/tripping-up/",
    "title": "Tripping Up: Emerging concerns in the wake of the Mumbai power outage",
    "publisher": "Power Line",
    "date": "2020-11-04"
   }
  },
  {
   "id": "reliability-4",
   "topic": "reliability",
   "entity": "Mumbai",
   "claim": "Islanding failed: generation available when it kicked in was reportedly 1,394 MW against demand above 2,800 MW; outages lasted 2 to 15 hours depending on area (Power Line).",
   "value": 1394,
   "unit": "MW (generation at islanding)",
   "period": "2020-10-12",
   "source": {
    "url": "https://powerline.net.in/2020/11/04/tripping-up/",
    "title": "Tripping Up: Emerging concerns in the wake of the Mumbai power outage",
    "publisher": "Power Line",
    "date": "2020-11-04"
   }
  },
  {
   "id": "reliability-5",
   "topic": "reliability",
   "entity": "Mumbai",
   "claim": "Union power minister R.K. Singh said in March 2021 that two investigating teams found the October 2020 outage was caused by human error, not a cyber attack (one team found cyber attacks occurred but were not linked to the grid failure). A day earlier, Maharashtra's home minister had said a state cyber police preliminary report pointed to 'cyber-sabotage'.",
   "period": "statement 2021-03-02",
   "source": {
    "url": "https://www.lokmattimes.com/national/human-error-not-chinese-cyber-attack-says-union-power-minister-on-mumbai-2020-blackout/amp",
    "title": "'Human error, not Chinese cyber attack', says Union Power Minister on Mumbai 2020 blackout",
    "publisher": "Lokmat Times (ANI)",
    "date": "2021-03-02"
   }
  },
  {
   "id": "reliability-6",
   "topic": "reliability",
   "entity": "Mumbai",
   "claim": "The state technical committee led by IIT Bombay's Prof B.G. Fernandes recommended upgrading the islanding system, adding generation and strengthening transmission, finding that the 1981 islanding scheme cannot work in its present form.",
   "period": "2020-11",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/mumbai-blackout-panel-opines-revamp-to-end-power-struggle",
    "title": "Mumbai Blackout: Panel opines revamp to end 'power struggle'",
    "publisher": "Free Press Journal",
    "date": "2020-11-11"
   }
  },
  {
   "id": "reliability-7",
   "topic": "reliability",
   "entity": "Mumbai (all discoms)",
   "claim": "On 27 February 2022 at about 9:50 am, an MSETCL line tripped at the Trombay receiving station. This tripped Trombay generation and cut about 850 MW of load (Mumbai demand fell from 2,000 MW to about 1,200 MW). Supply was restored in about an hour.",
   "value": 850,
   "unit": "MW (load lost)",
   "period": "2022-02-27",
   "source": {
    "url": "https://www.tndindia.com/power-outage-in-mumbai-restored-in-an-hour/",
    "title": "Power outage in Mumbai, restored in an hour",
    "publisher": "T&D India",
    "date": "2022-02-27"
   }
  },
  {
   "id": "distributors-1",
   "topic": "distributors",
   "entity": "BEST",
   "claim": "MERC describes BEST (Brihanmumbai Electric Supply and Transport Undertaking) as the electricity distribution licensee for the island city area of Mumbai.",
   "period": "as of March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "distributors-2",
   "topic": "distributors",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC describes AEML-D as the distribution licensee for Mumbai suburbs and the Mira-Bhayandar Municipal Corporation (MBMC) area.",
   "period": "as of March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "distributors-3",
   "topic": "distributors",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC describes Tata Power's distribution business (TPC-D) as a licensee across Mumbai city and suburbs and MBMC, i.e. overlapping the BEST and AEML areas.",
   "period": "as of March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-1",
   "topic": "tariffs",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC issued Tata Power-D's multi-year tariff order for FY 2025-26 to FY 2029-30 on 28 March 2025 (Case No. 210 of 2024); tariffs effective 1 April 2025.",
   "period": "MYT 5th Control Period FY 2025-26 to FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-2",
   "topic": "tariffs",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC approved an average cost of supply of Rs 7.56/kWh for Tata Power-D for FY 2025-26 (Rs 6.98/kWh for FY 2026-27).",
   "value": 7.56,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-3",
   "topic": "tariffs",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC approved an 18% average tariff decrease for Tata Power-D in FY 2025-26, followed by -8% in FY 2026-27.",
   "value": -18,
   "unit": "%",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-4",
   "topic": "tariffs",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D's average billing rate for LT residential consumers falls from Rs 7.73/kWh (FY 2024-25) to Rs 7.57/kWh in FY 2025-26, a 2.08% cut.",
   "value": 7.57,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "Annexure 1, p.6"
   }
  },
  {
   "id": "tariffs-5",
   "topic": "tariffs",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC issued AEML-D's multi-year tariff order on 28 March 2025 (Case No. 211 of 2024), with revised tariffs effective 1 April 2025.",
   "period": "MYT FY 2025-26 to FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-6",
   "topic": "tariffs",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC approved an average cost of supply of Rs 9.00/kWh for AEML-D for FY 2025-26 (Rs 7.95/kWh for FY 2026-27).",
   "value": 9.0,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-7",
   "topic": "tariffs",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC approved an average tariff reduction of about 10.0% for AEML-D in FY 2025-26 and 11.7% in FY 2026-27, then increases of 4.5%, 4.5% and 5.7%.",
   "value": -10.0,
   "unit": "%",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-8",
   "topic": "tariffs",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D's approved average billing rate for LT residential consumers (total) is Rs 9.27/kWh in FY 2025-26, falling to Rs 7.80/kWh (-16%) in FY 2026-27.",
   "value": 9.27,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "Annexure 1, p.5"
   }
  },
  {
   "id": "tariffs-9",
   "topic": "tariffs",
   "entity": "BEST",
   "claim": "MERC issued BEST's multi-year tariff order on 28 March 2025 (Case No. 207 of 2024); tariffs effective 1 April 2025.",
   "period": "MYT 5th Control Period FY 2025-26 to FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-10",
   "topic": "tariffs",
   "entity": "BEST",
   "claim": "MERC approved an average cost of supply of Rs 8.67/kWh for BEST for FY 2025-26 (Rs 8.31/kWh for FY 2026-27).",
   "value": 8.67,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-11",
   "topic": "tariffs",
   "entity": "BEST",
   "claim": "MERC approved a 9.82% average tariff decrease for BEST in FY 2025-26 and 4.16% in FY 2026-27.",
   "value": -9.82,
   "unit": "%",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-12",
   "topic": "tariffs",
   "entity": "BEST",
   "claim": "BEST's average billing rate for LT residential consumers (total) goes from Rs 8.50/kWh (FY 2024-25) to Rs 8.39/kWh in FY 2025-26 (-1%) and Rs 8.08/kWh in FY 2026-27 (-4%).",
   "value": 8.39,
   "unit": "Rs/kWh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "Annexure 1, p.6"
   }
  },
  {
   "id": "buying-1",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC approved Tata Power-D's Aggregate Revenue Requirement of Rs 4,709.04 crore for FY 2025-26 (Rs 4,590.97 crore for FY 2026-27).",
   "value": 4709.04,
   "unit": "Rs crore",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "buying-2",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "For Tata Power-D's tariff, MERC assumed short-term power purchase at Rs 4.33/kWh, against Rs 5.08/kWh claimed by the company, and cited buying from Tata Power's thermal units at technical minimum.",
   "value": 4.33,
   "unit": "Rs/kWh",
   "period": "MYT FY 2025-26 to FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of The Tata Power Company Limited (TPC-D) applicable from 1 April 2025 (MYT Order, Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "buying-3",
   "topic": "buying",
   "entity": "BEST",
   "claim": "MERC cited BEST buying from Tata Power's (TPC-G) thermal units at technical minimum, stopping purchases from TPC-G Unit 5 from FY 2029-30, and buying the balance as short-term renewable energy.",
   "period": "MYT FY 2025-26 to FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "buying-4",
   "topic": "buying",
   "entity": "BEST",
   "claim": "MERC approved BEST's Aggregate Revenue Requirement of Rs 4,473.74 crore for FY 2025-26.",
   "value": 4473.74,
   "unit": "Rs crore",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (MYT Order, Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "buying-5",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC approved AEML-D's Aggregate Revenue Requirement of Rs 9,920.41 crore for FY 2025-26 (Rs 9,263.36 crore for FY 2026-27).",
   "value": 9920.41,
   "unit": "Rs crore",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of Adani Electricity Mumbai Limited applicable from 1 April 2025 (MYT Order, Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "buying-6",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC adopted AEML-D's medium-term purchase of 275 MW round-the-clock power for 1 April 2025 to 31 May 2027: 100 MW from Jindal Power (Rs 5.36/kWh), 125 MW from Dhariwal Infrastructure (Rs 5.47/kWh) and 50 MW from Tata Power Trading (Rs 5.47/kWh).",
   "value": 275,
   "unit": "MW",
   "period": "1 April 2025 to 31 May 2027",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-in-Case-No.-53-of-2025-and-IA-40-of-2025.pdf",
    "title": "MERC Order in Case No. 53 of 2025: AEML-D adoption of tariff for 500 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "Order para 3"
   }
  },
  {
   "id": "buying-7",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D told MERC its long-term contracted capacity for FY 2025-26 totals 1,290 MW: Adani Power Dahanu thermal (APL-ADTPS) 500 MW, a 700 MW hybrid PPA (AHEJ4L), 45 MW wind (JSW, expiring June 2026), 40 MW solar (DSPPL) and 4.5 MW small hydro (Tembhu).",
   "value": 1290,
   "unit": "MW",
   "period": "FY 2025-26 (as submitted by AEML-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-in-Case-No.-53-of-2025-and-IA-40-of-2025.pdf",
    "title": "MERC Order in Case No. 53 of 2025: AEML-D adoption of tariff for 500 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "pp.2-3, para 3.4"
   }
  },
  {
   "id": "buying-8",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D told MERC it faced a power shortfall of approximately 617 MW that had to be met from the short-term open market; it projected peak demand of 2,337 MW in FY 2025-26, against 2,056 MW in FY 2024-25.",
   "value": 617,
   "unit": "MW",
   "period": "FY 2025-26 (as submitted by AEML-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-in-Case-No.-53-of-2025-and-IA-40-of-2025.pdf",
    "title": "MERC Order in Case No. 53 of 2025: AEML-D adoption of tariff for 500 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "p.3, para 3.5"
   }
  },
  {
   "id": "buying-9",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D's earlier 500 MW medium-term contract (1 Sept 2022 to 14 Oct 2024) expired and was not renewed by the supplier; AEML-D is separately bidding for 1,500 MW of long-term RE+RTC power (750 MW plus 750 MW green-shoe).",
   "value": 1500,
   "unit": "MW",
   "period": "status as of May 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-in-Case-No.-53-of-2025-and-IA-40-of-2025.pdf",
    "title": "MERC Order in Case No. 53 of 2025: AEML-D adoption of tariff for 500 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "p.3, para 3.8"
   }
  },
  {
   "id": "buying-10",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC approved AEML-D's long-term purchase of 250 MW wind power at Rs 3.65/kWh for 25 years, counted towards its renewable purchase obligation.",
   "value": 250,
   "unit": "MW",
   "period": "25 years (order dated 17 March 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Final-Order-in-Case-No.-160-of-2024.pdf",
    "title": "MERC Order in Case No. 160 of 2024: AEML-D procurement of 250 MW wind power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-17",
    "page": "p.11, Order para 2"
   }
  },
  {
   "id": "buying-11",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "MERC allowed AEML-D to buy 50 MW of solar power for 25 years from SECI (Tranche-XI) at a levelised Rs 2.60/kWh plus Rs 0.07/kWh trading margin.",
   "value": 50,
   "unit": "MW",
   "period": "25 years (order dated 1 March 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Order-Case-No.-166-of-2024.pdf",
    "title": "MERC Order in Case No. 166 of 2024: AEML-D procurement of 50 MW solar power under SECI Tranche-XI",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-01",
    "page": "Order para 2"
   }
  },
  {
   "id": "buying-12",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC adopted Tata Power-D's medium-term purchase of 145 MW round-the-clock power for 1 May 2025 to 30 April 2027: 70 MW from Jindal Power at Rs 5.45/kWh and 75 MW from Dhariwal Infrastructure at Rs 5.47/kWh.",
   "value": 145,
   "unit": "MW",
   "period": "1 May 2025 to 30 April 2027",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-56-of-2025-and-IA-38-of-2025.pdf",
    "title": "MERC Order in Case No. 56 of 2025: TPC-D adoption of tariff for 145 MW medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "p.13, Order para 3"
   }
  },
  {
   "id": "buying-13",
   "topic": "buying",
   "entity": "BEST",
   "claim": "MERC adopted BEST's 7-year medium-term purchase of 125 MW round-the-clock power from Sai Wardha Power Generation (Chandrapur, Maharashtra) for FY 2024-25 to FY 2030-31 at Rs 5.56/kWh, a rate fixed for the first five years and escalated under the PPA in years six and seven.",
   "value": 125,
   "unit": "MW",
   "period": "FY 2024-25 to FY 2030-31",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/09/Order-Case-No.-135-of-2024.pdf",
    "title": "MERC Order in Case No. 135 of 2024: BEST adoption of tariff for 125 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-09-20",
    "page": "p.19, para 14.5"
   }
  },
  {
   "id": "buying-14",
   "topic": "buying",
   "entity": "BEST",
   "claim": "BEST's existing PPA with Tata Power's generation business (TPC-G) was for 676.69 MW, and it had a 100 MW PPA with Manikaran Power expiring February 2025.",
   "value": 676.69,
   "unit": "MW",
   "period": "as described in Sept 2024 order",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/09/Order-Case-No.-135-of-2024.pdf",
    "title": "MERC Order in Case No. 135 of 2024: BEST adoption of tariff for 125 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-09-20",
    "page": "p.2, para 3.3"
   }
  },
  {
   "id": "buying-15",
   "topic": "buying",
   "entity": "BEST",
   "claim": "Because of transmission constraints, MERC (order of 28 November 2023, Case No. 39 of 2023) directed Tata Power-G to extend its PPAs with Tata Power-D and BEST by five more years, up to March 2029.",
   "period": "up to March 2029",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/09/Order-Case-No.-135-of-2024.pdf",
    "title": "MERC Order in Case No. 135 of 2024: BEST adoption of tariff for 125 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-09-20",
    "page": "para 9"
   }
  },
  {
   "id": "sourcing-1",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "When BEST floated its medium-term power tender (2023), its tied-up capacity for FY 2025-26 was 654 MW: 20 MW Welspun solar, 400 MW SECI wind-solar hybrid and 234 MW SECI solar (in process); the Tata Power-G hydro and thermal units were shown at 0 MW because that PPA was then due to expire in March 2024 (it was later extended to March 2029).",
   "value": 654,
   "unit": "MW",
   "period": "FY 2025-26 (BEST's position at the time of floating the tender, as described in MERC's Sept 2024 order)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/09/Order-Case-No.-135-of-2024.pdf",
    "title": "MERC Order in Case No. 135 of 2024: BEST adoption of tariff for 125 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-09-20",
    "page": "p.2, para 3.3"
   }
  },
  {
   "id": "sourcing-2",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "BEST said the variable (energy) charge of Tata Power-G's thermal units had reached Rs 8 to 11/kWh, which is why it wanted to drop those PPAs.",
   "unit": "Rs/kWh",
   "period": "recent past (as of 2024)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/09/Order-Case-No.-135-of-2024.pdf",
    "title": "MERC Order in Case No. 135 of 2024: BEST adoption of tariff for 125 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-09-20",
    "page": "p.3, para 3.5"
   }
  },
  {
   "id": "buying-16",
   "topic": "buying",
   "entity": "BEST",
   "claim": "BEST reported buying 5,112.02 MU of power in FY 2023-24 at a total cost of Rs 2,931.86 crore (Rs 5.74/kWh), against 5,114.61 MU and Rs 3,207.05 crore approved by MERC in its mid-term review order. These are BEST's claimed actuals, filed for true-up.",
   "value": 5112.02,
   "unit": "MU",
   "period": "FY 2023-24 (actual, as claimed by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.12, Table 5: Summary of Power Purchase Expenses for FY 2023-24 (Approved in MTR Order vs Actual)"
   }
  },
  {
   "id": "buying-17",
   "topic": "buying",
   "entity": "BEST",
   "claim": "In FY 2023-24 BEST bought 3,335.24 MU from Tata Power-G at Rs 2,035.93 crore (Rs 6.10/kWh), the largest single source; it also bought 827.19 MU from Manikaran Power at Rs 4.25/kWh and 723.82 MU on IEX at Rs 4.44/kWh (BEST's claimed actuals).",
   "value": 3335.24,
   "unit": "MU",
   "period": "FY 2023-24 (actual, as claimed by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.11, Table 5"
   }
  },
  {
   "id": "buying-18",
   "topic": "buying",
   "entity": "BEST",
   "claim": "BEST reported 4,836.32 MU purchased in FY 2022-23 at Rs 3,519.53 crore (Rs 7.28/kWh) (claimed actuals, for trend).",
   "value": 4836.32,
   "unit": "MU",
   "period": "FY 2022-23 (actual, as claimed by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.10, Table 4: Summary of Power Purchase Expenses for FY 2022-23"
   }
  },
  {
   "id": "buying-19",
   "topic": "buying",
   "entity": "BEST",
   "claim": "BEST estimated FY 2024-25 power purchase at 5,149.83 MU costing Rs 2,814.51 crore (Rs 5.47/kWh), versus 5,414.52 MU and Rs 3,433.38 crore approved in the mid-term review order.",
   "value": 5149.83,
   "unit": "MU",
   "period": "FY 2024-25 (estimate, as submitted by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.18, Table 12: Estimated Power Purchase for FY 2024-25"
   }
  },
  {
   "id": "buying-20",
   "topic": "buying",
   "entity": "BEST",
   "claim": "BEST projected FY 2025-26 power purchase of 5,194.11 MU at Rs 2,886.68 crore (Rs 5.56/kWh), with Tata Power-G at 3,361.32 MU and Sai Wardha at 984.36 MU. These are BEST's petition projections, not MERC-approved figures.",
   "value": 5194.11,
   "unit": "MU",
   "period": "FY 2025-26 (projection in BEST's MYT petition)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.28, Table 21: Summary of Power Purchase Expenses from FY 2025-26 to FY 2029-30"
   }
  },
  {
   "id": "buying-21",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D reported actual power purchase cost (including intra-state transmission, standby and SLDC charges) of Rs 5,786.73 crore for FY 2023-24, against Rs 6,053.20 crore approved in MERC's mid-term review order. These are AEML's claimed actuals.",
   "value": 5786.73,
   "unit": "Rs crore",
   "period": "FY 2023-24 (actual, as claimed by AEML-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/AEML-D-MYT-Petition_Executive-Summary.pdf",
    "title": "AEML-D Multi Year Tariff Petition: Executive Summary",
    "publisher": "Adani Electricity Mumbai Ltd (filed with MERC)",
    "date": "2025-01",
    "page": "p.5, Table 2: Revenue Gap/(surplus) of Wires and Supply Business for FY 2023-24 (MTR Order vs Actuals)"
   }
  },
  {
   "id": "buying-22",
   "topic": "buying",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML-D reported actual power purchase cost (including transmission, standby and SLDC) of Rs 6,028.93 crore for FY 2022-23, against Rs 6,588.43 crore approved (claimed actuals, for trend).",
   "value": 6028.93,
   "unit": "Rs crore",
   "period": "FY 2022-23 (actual, as claimed by AEML-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/AEML-D-MYT-Petition_Executive-Summary.pdf",
    "title": "AEML-D Multi Year Tariff Petition: Executive Summary",
    "publisher": "Adani Electricity Mumbai Ltd (filed with MERC)",
    "date": "2025-01",
    "page": "p.3, Table 1: Revenue Gap/(surplus) of Wires and Supply Business for FY 2022-23"
   }
  },
  {
   "id": "buying-23",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D reported a total power purchase cost of Rs 3,389.08 crore for FY 2023-24, against Rs 3,353.52 crore approved by MERC in Case No. 237 of 2023 (claimed actual).",
   "value": 3389.08,
   "unit": "Rs crore",
   "period": "FY 2023-24 (actual, as claimed by Tata Power-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/5.-Tata-Power-D_MYT-Tariff-Petition_Executive-Summary_English.pdf",
    "title": "Tata Power-D MYT Tariff Petition: Executive Summary",
    "publisher": "The Tata Power Company Ltd (filed with MERC)",
    "date": "2025-01",
    "page": "p.3, para 8"
   }
  },
  {
   "id": "buying-24",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D estimated a provisional power purchase cost of Rs 3,559.93 crore for FY 2024-25.",
   "value": 3559.93,
   "unit": "Rs crore",
   "period": "FY 2024-25 (estimate, as claimed by Tata Power-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/5.-Tata-Power-D_MYT-Tariff-Petition_Executive-Summary_English.pdf",
    "title": "Tata Power-D MYT Tariff Petition: Executive Summary",
    "publisher": "The Tata Power Company Ltd (filed with MERC)",
    "date": "2025-01",
    "page": "para 22"
   }
  },
  {
   "id": "sourcing-3",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "According to BEST's MYT petition (January 2025), BEST has power supply agreements via SECI for renewable power: 234 MW solar at Khavda (Adani Green Energy Twenty Six A, Rs 2.71/kWh, scheduled January 2026 but delayed) and solar-wind hybrids of 216.22 MW (Adani Renewable Holding Eight), 136.94 MW (ABC Renewable, under termination litigation) and 46.85 MW (AMP Energy Green), all at Rs 2.48/kWh.",
   "period": "as of MYT petition, Jan 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.24, Table 19: Details of RE Power – PSA with SECI"
   }
  },
  {
   "id": "sourcing-4",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "BEST says in its MYT petition that it has a long-term PPA with Walwhan Solar Maharashtra (formerly Welspun) for 31.5 MU of solar power a year at Rs 8.56/kWh.",
   "value": 31.5,
   "unit": "MU per year",
   "period": "ongoing PPA",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.24, para 4.4.3"
   }
  },
  {
   "id": "sourcing-5",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "In FY 2024-25 BEST's renewable purchases were mainly from the exchange: 574.85 MU solar on IEX (Rs 3.75/kWh), 45.17 MU non-solar and 5.62 MU hydro, plus Rs 29.82 crore of Renewable Energy Certificates (BEST's estimates).",
   "value": 574.85,
   "unit": "MU",
   "period": "FY 2024-25 (estimate, as submitted by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.17, Table 12"
   }
  },
  {
   "id": "sourcing-6",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "BEST asked MERC to let it make up a cumulative renewable purchase obligation (RPO) shortfall of 1,976.25 MU at the end of FY 2023-24 during FY 2024-25.",
   "value": 1976.25,
   "unit": "MU",
   "period": "cumulative shortfall at end of FY 2023-24 (as submitted by BEST)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/3-Executive-Summary-207-of-2024.pdf",
    "title": "BEST Undertaking: Executive Summary of MYT Petition (Case No. 207 of 2024) - true-up FY 2022-23 & FY 2023-24, provisional true-up FY 2024-25, ARR FY 2025-26 to FY 2029-30",
    "publisher": "BEST Undertaking (filed with MERC)",
    "date": "2025-01",
    "page": "p.15, para 2.5.1"
   }
  },
  {
   "id": "distributors-4",
   "topic": "distributors",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "Adani's FY 2024-25 annual report says AEML powers over 3.2 million customers across 400 sq km, covering 85% of Mumbai's geography and 67% of its population; the same page gives the FY 2024-25 customer base as 3.18 million (company figures).",
   "value": 3.2,
   "unit": "million customers",
   "period": "FY 2024-25",
   "source": {
    "url": "https://connect.adani.com/annual_report/2025/aesl/retail-power-distribution-vertical.html",
    "title": "Adani Energy Solutions Integrated Annual Report 2024-25: Retail power distribution vertical",
    "publisher": "Adani Energy Solutions Ltd",
    "date": "2025"
   }
  },
  {
   "id": "distributors-5",
   "topic": "distributors",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML's units sold rose from 9,916 million units to 10,558 million units in FY 2024-25 (company figures).",
   "value": 10558,
   "unit": "MU",
   "period": "FY 2024-25",
   "source": {
    "url": "https://connect.adani.com/annual_report/2025/aesl/retail-power-distribution-vertical.html",
    "title": "Adani Energy Solutions Integrated Annual Report 2024-25: Retail power distribution vertical",
    "publisher": "Adani Energy Solutions Ltd",
    "date": "2025"
   }
  },
  {
   "id": "distributors-6",
   "topic": "distributors",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "Adani Transmission, AEML's parent, announced in December 2019 that it had signed definitive agreements to sell a 25.1% stake in AEML to a Qatar Investment Authority subsidiary; QIA's total investment, including shareholder subordinated debt, was put at about Rs 3,200 crore (Adani press release).",
   "value": 25.1,
   "unit": "% stake (QIA)",
   "period": "announced December 2019",
   "source": {
    "url": "https://www.adani.com/newsroom/media-releases/qatar-investment-authority-to-invest-inr-3200-crore-in-adani-electricity-mumbai-limited",
    "title": "Qatar Investment Authority to invest INR 3,200 crore in Adani Electricity Mumbai Limited",
    "publisher": "Adani Group (media release)",
    "date": "2019-12-10"
   }
  },
  {
   "id": "distributors-7",
   "topic": "distributors",
   "entity": "BEST",
   "claim": "BEST officials told the Free Press Journal (September 2026) that BEST has an existing base of around 10.60 lakh electricity consumers and aims to add more than 1 lakh more.",
   "value": 10.6,
   "unit": "lakh consumers",
   "period": "as of September 2026",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/mumbai-best-targets-1-lakh-new-electricity-consumers-with-aggressive-ganesh-festival-outreach-as-rivals-target-new-towers",
    "title": "Mumbai: BEST targets 1 lakh new electricity consumers with aggressive Ganesh festival outreach as rivals target new towers",
    "publisher": "Free Press Journal",
    "date": "2026-09-05"
   }
  },
  {
   "id": "distributors-8",
   "topic": "distributors",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "The Free Press Journal reported in September 2026 that Tata Power's consumer base had touched 8 lakh, up by more than one lakh in the last few years.",
   "value": 8,
   "unit": "lakh consumers",
   "period": "as of September 2026",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/mumbai-best-targets-1-lakh-new-electricity-consumers-with-aggressive-ganesh-festival-outreach-as-rivals-target-new-towers",
    "title": "Mumbai: BEST targets 1 lakh new electricity consumers with aggressive Ganesh festival outreach as rivals target new towers",
    "publisher": "Free Press Journal",
    "date": "2026-09-05"
   }
  },
  {
   "id": "distributors-9",
   "topic": "distributors",
   "entity": "MSEDCL (Mumbai suburbs it serves: Mulund, Bhandup)",
   "claim": "According to a PTI report (June 2025), state-owned MSEDCL (Mahavitaran) already supplies the Mumbai suburbs of Mulund and Bhandup and has petitioned MERC for a parallel licence to supply electricity across Mumbai, from Colaba to Dahisar and up to Mira-Bhayandar.",
   "period": "as of June 2025",
   "source": {
    "url": "https://www.outlookbusiness.com/amp/story/news/state-run-power-firm-mahavitaran-files-plea-to-distribute-electricity-across-mumbai",
    "title": "State-run power firm Mahavitaran files plea to distribute electricity across Mumbai",
    "publisher": "Outlook Business",
    "date": "2025-06-13"
   }
  },
  {
   "id": "sourcing-7",
   "topic": "sourcing",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML says it integrated 35.2% renewable energy into its energy mix in FY 2024-25 (company figure).",
   "value": 35.2,
   "unit": "%",
   "period": "FY 2024-25",
   "source": {
    "url": "https://connect.adani.com/annual_report/2025/aesl/retail-power-distribution-vertical.html",
    "title": "Adani Energy Solutions Integrated Annual Report 2024-25: Retail power distribution vertical",
    "publisher": "Adani Energy Solutions Ltd",
    "date": "2025"
   }
  },
  {
   "id": "sourcing-8",
   "topic": "sourcing",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "Of AEML-D's long-term contracts for FY 2025-26, 500 MW is thermal (Adani Power's Dahanu plant) and the rest is renewable: a 700 MW hybrid, 45 MW wind, 40 MW solar and 4.5 MW small hydro (AEML submission).",
   "value": 500,
   "unit": "MW thermal",
   "period": "FY 2025-26 (as submitted by AEML-D)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/05/Final-Order-in-Case-No.-53-of-2025-and-IA-40-of-2025.pdf",
    "title": "MERC Order in Case No. 53 of 2025: AEML-D adoption of tariff for 500 MW RTC medium-term power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-05-15",
    "page": "p.2, para 3.4"
   }
  },
  {
   "id": "sourcing-10",
   "topic": "sourcing",
   "entity": "BEST",
   "claim": "BEST's share of Tata Power-G capacity is 677 MW: 448 MW thermal (256 MW of Trombay Unit 5, which runs on coal, oil and gas; 92 MW of gas-fired Unit 7; 100 MW of coal-fired Unit 8) and 229 MW hydro (Bhira, Bhivpuri, Khopoli).",
   "value": 677,
   "unit": "MW",
   "period": "as stated in MYT order of 28 March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC MYT Order for Tata Power Company - Generation (TPC-G), Case No. 189 of 2024",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "PDF p.15, Table 2.1"
   }
  },
  {
   "id": "sourcing-11",
   "topic": "sourcing",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D's share of Tata Power-G capacity is 700 MW: 482 MW thermal (244 MW Unit 5, 88 MW Unit 7, 150 MW Unit 8) and 218 MW hydro.",
   "value": 700,
   "unit": "MW",
   "period": "as stated in MYT order of 28 March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC MYT Order for Tata Power Company - Generation (TPC-G), Case No. 189 of 2024",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "PDF p.15, Table 2.1"
   }
  },
  {
   "id": "buying-25",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai) and BEST",
   "claim": "MERC states that supply from Tata Power-G's 1,377 MW to BEST and Tata Power-D is governed by PPAs approved up to FY 2028-29.",
   "period": "up to FY 2028-29",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC MYT Order for Tata Power Company - Generation (TPC-G), Case No. 189 of 2024",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "PDF p.11, para 1.1.1"
   }
  },
  {
   "id": "sourcing-12",
   "topic": "sourcing",
   "entity": "AEML (Adani Electricity Mumbai Ltd)",
   "claim": "AEML's 700 MW wind-solar hybrid supply comes from Adani Hybrid Energy Jaisalmer Four's project at Fatehgarh, Jaisalmer (Rajasthan), under a PPA executed on 7 July 2020 at Rs 3.24/kWh.",
   "value": 3.24,
   "unit": "Rs/kWh",
   "period": "PPA dated 7 July 2020 (long-term)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/05/Order-Case-No.-154-of-2023.pdf",
    "title": "MERC Order in Case No. 154 of 2023 (Adani Hybrid Energy Jaisalmer Four Ltd, change-in-law petition re 700 MW hybrid PPA with AEML)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-05-22",
    "page": "p.2-3, para 3.2"
   }
  },
  {
   "id": "buying-26",
   "topic": "buying",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC adopted tariffs for Tata Power-D's long-term wind-solar hybrid purchase: 75 MW from Juniper Green Energy at Rs 3.27/kWh, 150 MW from Tata Power Renewable Energy at Rs 3.28/kWh, plus 150 MW more from TPREL under a green-shoe option at Rs 3.27/kWh.",
   "value": 375,
   "unit": "MW",
   "period": "order dated 28 February 2024",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/02/Order_Case-No.195-of-2023-1.pdf",
    "title": "MERC Order in Case No. 195 of 2023: TPC-D adoption of tariff for wind-solar hybrid power",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-02-28",
    "page": "p.11-12, Order paras 2-3"
   }
  },
  {
   "id": "sourcing-13",
   "topic": "sourcing",
   "entity": "All Maharashtra distribution licensees (incl. BEST, AEML, Tata Power-D, MSEDCL)",
   "claim": "MERC's RPO (First Amendment) Regulations, 2024 require obligated entities to buy 29.91% of their electricity from renewable sources in FY 2024-25, rising to 33.01% in FY 2025-26 and 43.33% by FY 2029-30.",
   "value": 33.01,
   "unit": "% of total procurement",
   "period": "FY 2025-26 (29.91% FY 2024-25; 43.33% FY 2029-30)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2024/02/SoR_for-1st-Amendment-to-RPO.pdf",
    "title": "Statement of Reasons for MERC (Renewable Purchase Obligation, its compliance and implementation of REC framework) (First Amendment) Regulations, 2024",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2024-02",
    "page": "p.9, Regulation 7.5(A) (Total RPO column; 2029-30 row: 43.33%, p.3 trajectory table)"
   }
  },
  {
   "id": "distributors-10",
   "topic": "distributors",
   "entity": "MSEDCL (company-wide, Maharashtra)",
   "claim": "MSEDCL is a state-wide distribution licensee with around 3.16 crore consumers across Maharashtra, including some areas in Mumbai (company-wide figure, not Mumbai).",
   "value": 3.16,
   "unit": "crore consumers",
   "period": "as of March 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_MSEDCL_English.pdf",
    "title": "Press Note: Retail electricity tariff of MSEDCL from FY 2025-26 to FY 2029-30 (applicable from 1 April 2025)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "1"
   }
  },
  {
   "id": "tariffs-13",
   "topic": "tariffs",
   "entity": "MSEDCL (company-wide, Maharashtra)",
   "claim": "In its 28 March 2025 MYT order MERC approved an average cost of supply of Rs 8.46/unit for MSEDCL for FY 2025-26 (down from Rs 9.45 in FY 2024-25), a 10.5% cut (state-wide figure).",
   "value": 8.46,
   "unit": "Rs/unit",
   "period": "FY 2025-26 (original MYT order)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_MSEDCL_English.pdf",
    "title": "Press Note: Retail electricity tariff of MSEDCL from FY 2025-26 to FY 2029-30 (applicable from 1 April 2025)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03",
    "page": "PDF p.4 (table following the 'Page | 3' footer), Approved by MERC"
   }
  },
  {
   "id": "tariffs-14",
   "topic": "tariffs",
   "entity": "MSEDCL (company-wide, Maharashtra)",
   "claim": "On MSEDCL's review petition, MERC on 25 June 2025 revised the modified average cost of supply to Rs 9.25/unit for FY 2025-26, a 2.16% cut on existing tariff rather than the original 10.5% (state-wide figure).",
   "value": 9.25,
   "unit": "Rs/unit",
   "period": "FY 2025-26 (as revised by review order)",
   "source": {
    "url": "https://www.mahadiscom.in/consumer/wp-content/uploads/2025/06/Order_Case-No.75-of-2025.pdf",
    "title": "MERC Order in Case No. 75 of 2025: MSEDCL review of MYT Order dated 28 March 2025 (Case No. 217 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission (hosted by MSEDCL)",
    "date": "2025-06-25",
    "page": "p.34-35, Table 6"
   }
  },
  {
   "id": "generation-1",
   "topic": "generation",
   "entity": "Tata Power Generation (TPC-G), supplying BEST and Tata Power-D in Mumbai",
   "claim": "Tata Power's generation business that supplies Mumbai has 1,377 MW installed: 930 MW thermal at Trombay and 447 MW hydro, all contracted to BEST and Tata Power-D.",
   "value": 1377,
   "unit": "MW",
   "period": "as on 1 April 2022 (stated in MYT order of 28 Mar 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.11, para 1.1.1"
   }
  },
  {
   "id": "generation-2",
   "topic": "generation",
   "entity": "Tata Power Trombay Unit 5",
   "claim": "Trombay Unit 5 is 500 MW and burns coal, oil and gas; BEST takes 256 MW (51.17%) and Tata Power-D 244 MW (48.83%).",
   "value": 500,
   "unit": "MW",
   "period": "current (MYT order, Mar 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.15, Table 2.1"
   }
  },
  {
   "id": "generation-3",
   "topic": "generation",
   "entity": "Tata Power Trombay Unit 7",
   "claim": "Trombay Unit 7 is a 180 MW gas-fired unit.",
   "value": 180,
   "unit": "MW",
   "period": "current (MYT order, Mar 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.15, Table 2.1"
   }
  },
  {
   "id": "generation-4",
   "topic": "generation",
   "entity": "Tata Power Trombay Unit 8",
   "claim": "Trombay Unit 8 is a 250 MW coal-fired unit commissioned on 29 March 2009; its power is split 40:60 between BEST and Tata Power-D.",
   "value": 250,
   "unit": "MW",
   "period": "commissioned 2009-03-29",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.57, para 2.27.1"
   }
  },
  {
   "id": "generation-5",
   "topic": "generation",
   "entity": "Tata Power hydro stations (Bhira, Bhivpuri, Khopoli)",
   "claim": "Tata Power's three hydro stations serving Mumbai are Bhira (300 MW), Bhivpuri (75 MW) and Khopoli (72 MW), totalling 447 MW.",
   "value": 447,
   "unit": "MW",
   "period": "current (MYT order, Mar 2025)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.15, Table 2.1"
   }
  },
  {
   "id": "generation-6",
   "topic": "generation",
   "entity": "Tata Power Trombay Units 5 and 7 (thermal, excl. Unit 8)",
   "claim": "Trombay Units 5 and 7 generated 3,925.69 MU in FY 2023-24 (Unit 5: 2,921.50 MU; Unit 7: 1,004.19 MU), up from 3,399.80 MU in FY 2022-23.",
   "value": 3925.69,
   "unit": "MU",
   "period": "FY 2023-24 (actual, approved in true-up)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.17-18, Table 2.4"
   }
  },
  {
   "id": "generation-7",
   "topic": "generation",
   "entity": "Tata Power hydro stations (Bhira, Bhivpuri, Khopoli)",
   "claim": "Tata Power's hydro stations generated 1,551.86 MU in FY 2023-24 (Bhira 954.87, Bhivpuri 319.28, Khopoli 277.71), against 1,567.71 MU in FY 2022-23.",
   "value": 1551.86,
   "unit": "MU",
   "period": "FY 2023-24 (actual, approved in true-up)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.17-18, Table 2.4"
   }
  },
  {
   "id": "generation-8",
   "topic": "generation",
   "entity": "Tata Power Trombay Unit 8",
   "claim": "Trombay Unit 8 generated 1,405.43 MU in FY 2023-24 at 62.60% PLF, down from 1,511.05 MU in FY 2022-23.",
   "value": 1405.43,
   "unit": "MU",
   "period": "FY 2023-24 (actual)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.57, Table 2.36"
   }
  },
  {
   "id": "plans-1",
   "topic": "plans",
   "entity": "Tata Power Generation (TPC-G), all units",
   "claim": "MERC approved, as projected by Tata Power, gross generation from its Mumbai-dedicated plants of 7,224.68 MU in FY 2025-26, dropping to 6,330.48 MU in FY 2026-27 and recovering to 6,630.56 MU in FY 2029-30; actual output will follow merit-order dispatch.",
   "value": 7224.68,
   "unit": "MU",
   "period": "FY 2025-26 (approved projection)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.107, Table 5.4"
   }
  },
  {
   "id": "plans-2",
   "topic": "plans",
   "entity": "Tata Power-D (Mumbai) / Trombay Unit 5",
   "claim": "MERC's tariff order for Tata Power-D assumes power purchase from Trombay Unit 5 is discontinued from FY 2029-30, one reason for lower tariffs.",
   "period": "from FY 2029-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of TPC-D applicable from 1 April 2025 (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.1"
   }
  },
  {
   "id": "other-1",
   "topic": "other",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC set Tata Power-D's AT&C loss trajectory at 1.02% for every year from FY 2025-26 to FY 2029-30.",
   "value": 1.02,
   "unit": "% AT&C loss",
   "period": "FY 2025-26 to FY 2029-30 (approved trajectory)",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of TPC-D applicable from 1 April 2025 (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.2"
   }
  },
  {
   "id": "plans-3",
   "topic": "plans",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "MERC set a single-part tariff for EV charging stations on Tata Power-D's network: Rs 8.24/kVAh (HT) and Rs 8.07/kVAh (LT) in FY 2025-26.",
   "value": 8.24,
   "unit": "Rs/kVAh",
   "period": "FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_TPC_English.pdf",
    "title": "Press Note: Retail electricity tariff of TPC-D applicable from 1 April 2025 (Case No. 210 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.2"
   }
  },
  {
   "id": "plans-4",
   "topic": "plans",
   "entity": "Tata Power Bhira (pumped storage)",
   "claim": "MERC provisionally allowed Rs 56.32 crore capitalisation for installing control gates to operate the Bhira pumped storage unit in pumping mode, a scheme estimated to finish in FY 2025-26.",
   "value": 56.32,
   "unit": "Rs crore",
   "period": "FY 2024-25 (capitalisation); completion est. FY 2025-26",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/04/Final-MYT-Order-TPC-G-Case-No.-189-of-2024.pdf",
    "title": "MERC Multi-Year Tariff Order for TPC-G for 5th MYT Control Period (Case No. 189 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.84, para 3.9.3"
   }
  },
  {
   "id": "transmission-1",
   "topic": "transmission",
   "entity": "AEML / Adani Energy Solutions (Adani Electricity Mumbai Infra)",
   "claim": "Adani Energy Solutions announced on 14 April 2026 that it had commissioned the 1,000 MW Kudus-Aarey HVDC link, with a 30 km overhead line and a 50 km underground corridor, using VSC technology.",
   "value": 1000,
   "unit": "MW",
   "period": "commissioned, announced 2026-04-14",
   "source": {
    "url": "https://adani.com/newsroom/media-releases/adani-energy-commissions-1000-mw-power-link-to-bring-more-clean-energy-into-mumbai",
    "title": "Adani Energy Commissions 1,000 MW Power Link to Bring More Clean Energy into Mumbai",
    "publisher": "Adani Group",
    "date": "2026-04-14"
   }
  },
  {
   "id": "other-2",
   "topic": "other",
   "entity": "AEML (Adani Electricity Mumbai Ltd), distribution",
   "claim": "AEML-D's existing AT&C loss level is 5.45%; MERC set a trajectory falling from 5.40% in FY 2025-26 to 5.20% in FY 2029-30.",
   "value": 5.45,
   "unit": "% AT&C loss",
   "period": "existing level stated in MYT order of 28 Mar 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_AEML_English.pdf",
    "title": "Press Note: Retail electricity tariff of AEML applicable from 1 April 2025 (Case No. 211 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.2"
   }
  },
  {
   "id": "other-3",
   "topic": "other",
   "entity": "BEST Undertaking (electricity distribution, island city)",
   "claim": "BEST's existing AT&C loss level is 4.18%; MERC set a trajectory falling from 4.16% in FY 2025-26 to 4.08% in FY 2029-30.",
   "value": 4.18,
   "unit": "% AT&C loss",
   "period": "existing level stated in MYT order of 28 Mar 2025",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.2"
   }
  },
  {
   "id": "other-5",
   "topic": "other",
   "entity": "BEST Undertaking (electricity distribution, island city)",
   "claim": "After truing up FY 2022-23 to FY 2024-25, MERC found a net surplus of Rs 297.30 crore for BEST's electricity business, against the Rs 71.50 crore surplus BEST had claimed.",
   "value": 297.3,
   "unit": "Rs crore",
   "period": "true-up FY 2022-23 to FY 2024-25",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.1"
   }
  },
  {
   "id": "plans-5",
   "topic": "plans",
   "entity": "BEST Undertaking",
   "claim": "MERC approved BEST's smart meter scheme under the OPEX model, expected to be completed by March 2026.",
   "period": "completion expected March 2026",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/03/Press-Note_MYT-Order_BEST_English.pdf",
    "title": "Press Note: Retail electricity tariff of BEST Undertaking applicable from 1 April 2025 (Case No. 207 of 2024)",
    "publisher": "Maharashtra Electricity Regulatory Commission",
    "date": "2025-03-28",
    "page": "p.2"
   }
  },
  {
   "id": "transmission-2",
   "topic": "transmission",
   "entity": "Kharghar Vikhroli Transmission Ltd (Adani Energy Solutions subsidiary)",
   "claim": "Adani Energy Solutions announced on 2 October 2023 that the Kharghar-Vikhroli transmission project, Mumbai's first 400 kV connection, was commissioned; the company says it will bring an additional 1,000 MW into Mumbai and includes about 74 circuit km of 400 kV and 220 kV lines and a 1,500 MVA 400 kV GIS substation at Vikhroli.",
   "value": 1000,
   "unit": "MW (additional supply)",
   "period": "commissioned, announced 2023-10-02",
   "source": {
    "url": "https://www.adanienergysolutions.com/newsroom/media-releases/Mumbai-is-now-400-KV-national-grid-Integrated",
    "title": "Mumbai is now 400 KV national grid integrated",
    "publisher": "Adani Energy Solutions Ltd",
    "date": "2023-10-02"
   }
  },
  {
   "id": "transmission-3",
   "topic": "transmission",
   "entity": "Adani Electricity Mumbai Infra Ltd (AEMIL), Kudus-Aarey HVDC",
   "claim": "SolarQuarter reported (22 July 2026) that MERC, in AEMIL's petition (Case No. 193 of 2025), confirmed 12 March 2026 as the Kudus-Aarey HVDC link's commercial operation date and provisionally admitted a capital cost of Rs 6,888.28 crore, against Rs 7,344.70 crore claimed and a 2021 DPR estimate of Rs 6,691.83 crore. The MERC order itself has not been located.",
   "value": 6888.28,
   "unit": "Rs crore (provisional capital cost)",
   "period": "COD 2026-03-12; order reported 2026-07",
   "source": {
    "url": "https://solarquarter.com/2026/07/22/merc-approves-provisional-tariff-for-aemil-1000-mw-hvdc-kudus-aarey-transmission-project/",
    "title": "MERC approves provisional tariff for AEMIL 1000 MW HVDC Kudus-Aarey transmission project",
    "publisher": "SolarQuarter",
    "date": "2026-07-22"
   }
  },
  {
   "id": "transmission-4",
   "topic": "transmission",
   "entity": "Adani Electricity Mumbai Infra Ltd (AEMIL), Kudus-Aarey HVDC",
   "claim": "SolarQuarter reported (22 July 2026) that MERC approved a provisional annual revenue requirement for the Kudus-Aarey HVDC link of Rs 1,468.66 crore for FY 2026-27 and Rs 63.68 crore for its 20 operating days in FY 2025-26. The MERC order itself has not been located.",
   "value": 1468.66,
   "unit": "Rs crore",
   "period": "FY 2026-27 (provisional ARR)",
   "source": {
    "url": "https://solarquarter.com/2026/07/22/merc-approves-provisional-tariff-for-aemil-1000-mw-hvdc-kudus-aarey-transmission-project/",
    "title": "MERC approves provisional tariff for AEMIL 1000 MW HVDC Kudus-Aarey transmission project",
    "publisher": "SolarQuarter",
    "date": "2026-07-22"
   }
  },
  {
   "id": "plans-7",
   "topic": "plans",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power says it has 60 MWh of battery storage operating on its Mumbai distribution network at Mahalaxmi, Saki and Mankhurd, part of a 200 MWh programme across 10 Mumbai locations that MERC approved in April 2025.",
   "value": 60,
   "unit": "MWh (operational)",
   "period": "as of 2026-11-06",
   "source": {
    "url": "https://www.tatapower.com/news-and-media/media-releases/tata-power-deploys-60-mwh-of-battery-energy-storage-systems--bess-to-strengthen-mumbai-s-power-reliability",
    "title": "Tata Power deploys 60 MWh of Battery Energy Storage Systems (BESS) to strengthen Mumbai's power reliability",
    "publisher": "Tata Power",
    "date": "2026-11-06"
   }
  },
  {
   "id": "plans-8",
   "topic": "plans",
   "entity": "Tata Power (pumped storage, Maharashtra)",
   "claim": "Tata Power says it signed an MoU with the Government of Maharashtra for two pumped hydro storage projects totalling 2,800 MW, at Shirawta, Pune (1,800 MW) and Bhivpuri, Raigad (1,000 MW), with an estimated investment of about Rs 13,000 crore.",
   "value": 2800,
   "unit": "MW",
   "period": "MoU signed August 2023",
   "source": {
    "url": "https://www.tatapower.com/news-and-media/media-releases/tata-power-signs-mou-with-the-government-of-maharashtra-for-development-of-2800-mw-of-pumped-hydro-storage-projects",
    "title": "Tata Power signs MoU with the Government of Maharashtra for Development of 2800 MW of Pumped Hydro Storage Projects",
    "publisher": "Tata Power",
    "date": "2023-08"
   }
  },
  {
   "id": "plans-9",
   "topic": "plans",
   "entity": "Tata Power, Bhivpuri pumped storage project (Raigad)",
   "claim": "Tata Power says it received a Letter of Award from SECI to supply 324 MW from its 1,000 MW Bhivpuri pumped storage project in Raigad, which will provide 8 hours of storage under a 40-year agreement and is scheduled for commissioning by 2029.",
   "value": 324,
   "unit": "MW",
   "period": "award July 2026; commissioning by 2029",
   "source": {
    "url": "https://www.tatapower.com/news-and-media/media-releases/tata-power-secures-loa-from-seci-for-supply-of-324-mw-power-from-its-1000-mw-pumped-hydro-storage-project-at-bhivpuri-maharashtra",
    "title": "Tata Power secures LoA from SECI for supply of 324 MW power from its 1000 MW Pumped Hydro Storage Project at Bhivpuri, Maharashtra",
    "publisher": "Tata Power",
    "date": "2026-07-20"
   }
  },
  {
   "id": "plans-10",
   "topic": "plans",
   "entity": "Tata Power, Bhivpuri pumped storage project (Raigad)",
   "claim": "pv magazine India reports that Tata Power received a Letter of Award from SJVN for 330 MW / 2,640 MWh from its Bhivpuri pumped storage project under a proposed 40-year agreement, taking contracted capacity from the project to 654 MW.",
   "value": 654,
   "unit": "MW (cumulative contracted)",
   "period": "as of 2026-12-03",
   "source": {
    "url": "https://www.pv-magazine-india.com/2026/12/03/tata-powers-bhivpuri-psp-secures-330-mw-2640-mwh-energy-storage-contract-from-sjvn/",
    "title": "Tata Power's Bhivpuri PSP secures 330 MW/2,640 MWh energy storage contract from SJVN",
    "publisher": "pv magazine India",
    "date": "2026-12-03"
   }
  },
  {
   "id": "plans-11",
   "topic": "plans",
   "entity": "AEML (Adani Electricity Mumbai Ltd), distribution",
   "claim": "Mercom India reports that MERC adopted a weighted-average levelised tariff of Rs 6.38/kWh for AEML-D to procure 750 MW of round-the-clock power from grid-connected renewable projects, complemented by power from other sources.",
   "value": 750,
   "unit": "MW",
   "period": "approved July 2026",
   "source": {
    "url": "https://mercomindia.com/merc-clears-tariff-for-adani-electricitys-750-mw-renewable-power-procurement",
    "title": "MERC clears tariff for Adani Electricity's 750 MW renewable power procurement",
    "publisher": "Mercom India",
    "date": "2026-07-22"
   }
  },
  {
   "id": "plans-12",
   "topic": "plans",
   "entity": "Mumbai transmission (MTC approvals, per trade press); demand projection source not stated",
   "claim": "Power Peak Digest reports that the Maharashtra Transmission Committee approved creating a 400 kV level at Tata Power's existing 220 kV Trombay substation, among other Mumbai transmission upgrades, citing peak load projected to rise from 4,642 MW to around 6,500 MW by 2031 (a projection other reports attribute to a Tata Power study).",
   "value": 6500,
   "unit": "MW",
   "period": "projection for 2031 (reported 2026-08-07)",
   "source": {
    "url": "https://powerpeakdigest.com/mtc-approves-mumbai-400kv-transmission-grid/",
    "title": "MTC approves Mumbai 400 kV transmission grid",
    "publisher": "Power Peak Digest",
    "date": "2026-08-07"
   }
  },
  {
   "id": "generation-9",
   "topic": "generation",
   "entity": "Adani Dahanu Thermal Power Station (ADTPS), supplying AEML-D",
   "claim": "Adani Power Ltd says Dahanu thermal station is 500 MW (two 250 MW units), commissioned in 1995, and was transferred from AEML to Adani Power on 30 September 2024; its petition says MERC allowed AEML-D to keep buying its power after the transfer (PPA tenure to March 2025).",
   "value": 500,
   "unit": "MW",
   "period": "commissioned 1995; ownership transferred 2024-09-30",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/APL-Dahanu-MYT-Petition-Executive-Summary-English.pdf",
    "title": "Executive Summary: APL (Adani Dahanu Thermal Power Station) petition for truing up FY 2022-23, FY 2023-24 and MYT ARR FY 2025-26 to FY 2029-30 (Case No. 188 of 2024)",
    "publisher": "Adani Power Ltd (petition hosted by MERC)",
    "date": "2025-01",
    "page": "p.2"
   }
  },
  {
   "id": "generation-10",
   "topic": "generation",
   "entity": "Adani Dahanu Thermal Power Station (ADTPS)",
   "claim": "Adani Power Ltd says Dahanu achieved a plant load factor of 73.96% with 91.03% availability in FY 2023-24, down from 79.88% PLF (95.83% availability) in FY 2022-23.",
   "value": 73.96,
   "unit": "% PLF",
   "period": "FY 2023-24",
   "source": {
    "url": "https://merc.gov.in/wp-content/uploads/2025/01/APL-Dahanu-MYT-Petition-Executive-Summary-English.pdf",
    "title": "Executive Summary: APL (Adani Dahanu Thermal Power Station) petition for truing up FY 2022-23, FY 2023-24 and MYT ARR FY 2025-26 to FY 2029-30 (Case No. 188 of 2024)",
    "publisher": "Adani Power Ltd (petition hosted by MERC)",
    "date": "2025-01",
    "page": "p.4"
   }
  },
  {
   "id": "plans-13",
   "topic": "plans",
   "entity": "Tata Power (Mumbai transmission and distribution)",
   "claim": "Tata Power announced a Rs 15,000 crore upgrade of its Mumbai distribution network by 2029, including a 400 kV bulk power ring network across Mumbai.",
   "value": 15000,
   "unit": "Rs crore",
   "period": "planned by 2029 (announced 2026-06-19)",
   "source": {
    "url": "https://thedailyguardian.com/business/tata-power-outlines-rs-15000-crore-mumbai-distribution-upgrade-plan-to-meet-surging-green-energy-demand20260619174400-717129/",
    "title": "Tata Power outlines Rs 15,000 crore Mumbai distribution upgrade plan to meet surging green energy demand",
    "publisher": "ANI (via The Daily Guardian)",
    "date": "2026-06-19"
   }
  },
  {
   "id": "plans-14",
   "topic": "plans",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D expects its own network's peak demand to reach 2,000 MW by FY 2030-31.",
   "value": 2000,
   "unit": "MW",
   "period": "FY 2030-31 (company projection)",
   "source": {
    "url": "https://thedailyguardian.com/business/tata-power-outlines-rs-15000-crore-mumbai-distribution-upgrade-plan-to-meet-surging-green-energy-demand20260619174400-717129/",
    "title": "Tata Power outlines Rs 15,000 crore Mumbai distribution upgrade plan to meet surging green energy demand",
    "publisher": "ANI (via The Daily Guardian)",
    "date": "2026-06-19"
   }
  },
  {
   "id": "plans-15",
   "topic": "plans",
   "entity": "Mumbai total (peak demand), per Tata Power",
   "claim": "ANI, reporting an interview with Tata Power (19 June 2026), said Mumbai's overall daily peak demand touched 4,642 MW this year and is projected to rise about 40% to 6,500 MW by 2031, driven heavily by data centres.",
   "value": 6500,
   "unit": "MW",
   "period": "projection for 2031; 4,642 MW peak in 2026",
   "source": {
    "url": "https://thedailyguardian.com/business/tata-power-outlines-rs-15000-crore-mumbai-distribution-upgrade-plan-to-meet-surging-green-energy-demand20260619174400-717129/",
    "title": "Tata Power outlines Rs 15,000 crore Mumbai distribution upgrade plan to meet surging green energy demand",
    "publisher": "ANI (via The Daily Guardian)",
    "date": "2026-06-19"
   }
  },
  {
   "id": "plans-16",
   "topic": "plans",
   "entity": "Tata Power-D (Mumbai)",
   "claim": "Tata Power-D aims to install 8 lakh smart meters in Mumbai by 2027 and to double its battery storage from 100 MW to 200 MW by FY 2026-27.",
   "value": 800000,
   "unit": "smart meters (target)",
   "period": "target by 2027 (stated June 2026 as 'by next year')",
   "source": {
    "url": "https://thedailyguardian.com/business/tata-power-outlines-rs-15000-crore-mumbai-distribution-upgrade-plan-to-meet-surging-green-energy-demand20260619174400-717129/",
    "title": "Tata Power outlines Rs 15,000 crore Mumbai distribution upgrade plan to meet surging green energy demand",
    "publisher": "ANI (via The Daily Guardian)",
    "date": "2026-06-19"
   }
  },
  {
   "id": "other-7",
   "topic": "other",
   "entity": "BMC (Brihanmumbai Municipal Corporation), streetlights",
   "claim": "BMC allocated Rs 290.20 crore for electricity expenditure under its Roads and Traffic department in the 2026-27 budget, which it says is insufficient, and had Rs 54.80 crore of unpaid streetlight electricity and maintenance bills for November 2025 to March 2026.",
   "value": 290.2,
   "unit": "Rs crore",
   "period": "BMC budget 2026-27",
   "source": {
    "url": "https://www.freepressjournal.in/mumbai/mumbai-bmc-faces-5480-crore-streetlight-bill-dues-proposes-fund-diversion-from-20-departments",
    "title": "Mumbai: BMC Faces ₹54.80 Crore Streetlight Bill Dues, Proposes Fund Diversion From 20 Departments",
    "publisher": "Free Press Journal",
    "date": "2026-11-17"
   }
  }
 ],
 "glossary": [
  [
   "MERC",
   "Maharashtra Electricity Regulatory Commission: approves each company’s costs, power purchases and tariffs."
  ],
  [
   "BEST, AEML-D, TPC-D",
   "The distribution companies: BEST Undertaking, Adani Electricity Mumbai Ltd’s distribution business, and Tata Power’s distribution business."
  ],
  [
   "TPC-G",
   "Tata Power’s generation business: the Trombay plants and three hydro stations that supply BEST and Tata Power-D."
  ],
  [
   "MU",
   "Million units, i.e. million kilowatt-hours, of electricity."
  ],
  [
   "Peak demand (MW)",
   "The most power drawn at one moment, in megawatts."
  ],
  [
   "Embedded generation",
   "Power plants tied to Mumbai’s companies that can supply the city directly (Trombay, Tata hydro, Dahanu)."
  ],
  [
   "ATC / TTC",
   "Available and total transfer capability: how much power the lines into Mumbai can safely carry."
  ],
  [
   "N-1",
   "A grid that can lose any one line without cutting supply."
  ],
  [
   "Islanding",
   "Cutting Mumbai off from a failing state grid so its own plants keep the city running."
  ],
  [
   "AT&C loss",
   "Power lost in the wires plus power not billed or not paid for, as a share of power bought."
  ],
  [
   "ARR",
   "Aggregate revenue requirement: the total a company may recover from tariffs in a year."
  ],
  [
   "PPA",
   "Power purchase agreement: a contract to buy power from a plant or supplier."
  ],
  [
   "RPO",
   "Renewable purchase obligation: the share of power each company must buy from renewable sources."
  ],
  [
   "SECI",
   "Solar Energy Corporation of India, a central agency that contracts renewable power and resells it to distribution companies."
  ]
 ]
 ,
 "charts": [
  {"section": "consumption", "kind": "columns", "unit": "MW", "xPrefix": "FY 20",
   "title": "Mumbai's highest demand each year",
   "sub": "Annual peak demand in megawatts, financial years (April to March)",
   "facts": ["peak-2"],
   "rows": [
    {"label": "15-16", "value": 3368}, {"label": "16-17", "value": 3310}, {"label": "17-18", "value": 3592},
    {"label": "18-19", "value": 3670}, {"label": "19-20", "value": 3744}, {"label": "20-21", "value": 3038},
    {"label": "21-22", "value": 3368}, {"label": "22-23", "value": 3851}, {"label": "23-24", "value": 4108}
   ],
   "note": "From the state load despatch centre's table in a regulator order. The 2020-21 dip was the Covid year. Tata Power figures reported in the press put the 2026 peak at 4,642 MW; this has not yet appeared in official tables."},
  {"section": "consumption", "kind": "bars", "unit": "MU",
   "title": "Electricity sold by each distributor",
   "sub": "FY 2024-25, million units (provisional figures approved by the regulator)",
   "facts": ["consumption-6", "consumption-4", "consumption-1"],
   "rows": [
    {"label": "Adani Electricity", "value": 10435.16, "facts": ["consumption-6"]},
    {"label": "Tata Power", "value": 5926.82, "facts": ["consumption-4"]},
    {"label": "BEST", "value": 4858.49, "facts": ["consumption-1"]}
   ],
   "note": "Tata Power's figure includes 1,605.37 MU sold to customers who switched to Tata but are still on Adani's wires. Areas supplied by the state utility MSEDCL, such as Mulund and Bhandup, are not included."},
  {"section": "users", "kind": "bars", "unit": "MU",
   "title": "Who uses BEST's electricity",
   "sub": "Island city, FY 2024-25, million units by customer type (provisional)",
   "facts": ["users-2", "users-3", "users-4"],
   "rows": [
    {"label": "Homes", "value": 2221.84, "facts": ["users-2"]},
    {"label": "Shops and offices", "sum": [899.67, 188.88, 411.00, 220.32], "facts": ["users-3"], "tip": "Commercial tariffs LT-II(a), (b), (c) and HT-II added together"},
    {"label": "Industry", "sum": [144.62, 108.34, 77.71], "facts": ["users-4"], "tip": "Tariffs HT-I, LT-III(A) and LT-III(b) added together"},
    {"label": "EV charging", "value": 44.44, "facts": ["users-4"]},
    {"label": "Street lights", "value": 17.67, "facts": ["users-4"]},
    {"label": "Railways, metro, monorail", "value": 2.47, "facts": ["users-4"]}
   ],
   "note": "Of BEST's 4,858.49 MU total. The rest is sold under tariff categories not covered by the figures we checked. Adani and Tata do not publish an equally complete split."},
  {"section": "buying", "kind": "stack", "unit": "MU",
   "title": "Where BEST bought its power",
   "sub": "FY 2023-24, million units, as BEST reported to the regulator",
   "facts": ["buying-16", "buying-17"],
   "bars": [
    {"label": "BEST", "segs": [
     {"label": "Tata Power's plants", "value": 3335.24, "facts": ["buying-17"]},
     {"label": "Manikaran Power (trader)", "value": 827.19, "facts": ["buying-17"]},
     {"label": "Power exchange (IEX)", "value": 723.82, "facts": ["buying-17"]},
     {"label": "Other sources", "total": 5112.02, "minus": [3335.24, 827.19, 723.82], "facts": ["buying-16", "buying-17"]}
    ]}
   ],
   "note": "BEST's own claimed figures, before the regulator's final check. Other sources is the total minus the three named sources."},
  {"section": "buying", "kind": "bars", "unit": "Rs/kWh",
   "title": "What it costs each distributor to supply one unit",
   "sub": "Average cost of supply approved for FY 2025-26, rupees per unit (kWh)",
   "facts": ["tariffs-6", "tariffs-10", "tariffs-2"],
   "rows": [
    {"label": "Adani Electricity", "value": 9.00, "facts": ["tariffs-6"]},
    {"label": "BEST", "value": 8.67, "facts": ["tariffs-10"]},
    {"label": "Tata Power", "value": 7.56, "facts": ["tariffs-2"]}
   ]},
  {"section": "buying", "kind": "bars", "unit": "Rs/kWh",
   "title": "What homes pay per unit, on average",
   "sub": "Average billing rate for residential customers, FY 2025-26, rupees per unit",
   "facts": ["tariffs-8", "tariffs-12", "tariffs-4"],
   "rows": [
    {"label": "Adani Electricity", "value": 9.27, "facts": ["tariffs-8"]},
    {"label": "BEST", "value": 8.39, "facts": ["tariffs-12"]},
    {"label": "Tata Power", "value": 7.57, "facts": ["tariffs-4"]}
   ],
   "note": "An average across all residential slabs. A small household pays less per unit and a large one pays more."},
  {"section": "sourcing", "kind": "stack", "unit": "MW",
   "title": "Long-term power contracts, by type",
   "sub": "Megawatts. Each row is a different slice, so read the labels",
   "facts": ["sourcing-8", "sourcing-10", "sourcing-11"],
   "bars": [
    {"label": "Adani Electricity: all long-term contracts, FY 2025-26", "segs": [
     {"label": "Thermal (coal or gas)", "value": 500, "facts": ["sourcing-8"]},
     {"label": "Wind-solar hybrid", "value": 700, "facts": ["sourcing-8"]},
     {"label": "Other renewables", "sum": [45, 40, 4.5], "facts": ["sourcing-8"], "tip": "45 MW wind, 40 MW solar, 4.5 MW small hydro"}
    ]},
    {"label": "Tata Power: its share of Tata's Mumbai plants", "segs": [
     {"label": "Thermal (coal or gas)", "value": 482, "facts": ["sourcing-11"]},
     {"label": "Hydro", "value": 218, "facts": ["sourcing-11"]}
    ]},
    {"label": "BEST: its share of Tata's Mumbai plants", "segs": [
     {"label": "Thermal (coal or gas)", "value": 448, "facts": ["sourcing-10"]},
     {"label": "Hydro", "value": 229, "facts": ["sourcing-10"]}
    ]}
   ],
   "note": "Tata Power and BEST also have other contracts (for example BEST's 125 MW from Sai Wardha and its solar contracts through SECI), listed below."},
  {"section": "sourcing", "kind": "bars", "unit": "%",
   "title": "How much of their power must be renewable",
   "sub": "Minimum share set by the state regulator for distributors",
   "facts": ["sourcing-13"],
   "rows": [
    {"label": "FY 2024-25", "value": 29.91, "facts": ["sourcing-13"]},
    {"label": "FY 2025-26", "value": 33.01, "facts": ["sourcing-13"]},
    {"label": "FY 2029-30", "value": 43.33, "facts": ["sourcing-13"]}
   ]},
  {"section": "generation", "kind": "stack", "unit": "MW",
   "title": "Power plants dedicated to Mumbai",
   "sub": "Installed capacity, megawatts",
   "facts": ["generation-1", "generation-9", "deficit-1"],
   "bars": [
    {"label": "All dedicated plants", "segs": [
     {"label": "Trombay, Tata Power (coal and gas, in the city)", "value": 930, "facts": ["generation-1"]},
     {"label": "Tata Power hydro (Bhira, Bhivpuri, Khopoli)", "value": 447, "facts": ["generation-1"]},
     {"label": "Dahanu, Adani Power (coal)", "value": 500, "facts": ["generation-9"]}
    ]}
   ],
   "note": "Only Trombay is inside the city. The hydro stations and Dahanu are outside it but supply Mumbai."},
  {"section": "generation", "kind": "bars", "unit": "MU",
   "title": "What Tata Power's Mumbai plants generated",
   "sub": "FY 2023-24, million units (actuals approved by the regulator)",
   "facts": ["generation-6", "generation-7", "generation-8"],
   "rows": [
    {"label": "Trombay Units 5 and 7", "value": 3925.69, "facts": ["generation-6"]},
    {"label": "Hydro stations", "value": 1551.86, "facts": ["generation-7"]},
    {"label": "Trombay Unit 8", "value": 1405.43, "facts": ["generation-8"]}
   ]},
  {"section": "deficit", "kind": "stack", "unit": "MW",
   "title": "Can Mumbai meet its peak on its own?",
   "sub": "Megawatts, 2023",
   "facts": ["peak-1", "deficit-1", "deficit-2"],
   "derived": [{"value": 3782, "sum": [1877, 1905]}],
   "bars": [
    {"label": "Peak demand, June 2023", "segs": [
     {"label": "Peak demand", "value": 4108, "facts": ["peak-1"], "ink": true}
    ]},
    {"label": "Local plants plus import lines", "segs": [
     {"label": "Plants dedicated to Mumbai", "value": 1877, "facts": ["deficit-1"]},
     {"label": "Usable capacity of lines into the city", "value": 1905, "facts": ["deficit-2"]}
    ]}
   ],
   "note": "Even if every dedicated plant ran at full capacity, the two would add up to 3,782 MW, below the 4,108 MW peak. That is why the regulator called local generation essential. The 1,000 MW Kudus–Aarey line was added in 2026."},
  {"section": "plans", "kind": "bars", "unit": "MW",
   "title": "Peak demand: the record so far, and where it is heading",
   "sub": "Megawatts. Hatched bars are projections",
   "facts": ["peak-1", "peak-4", "peak-9", "plans-15"],
   "rows": [
    {"label": "Record in official tables, June 2023", "value": 4108, "facts": ["peak-1"]},
    {"label": "2026 peak, Tata Power figures in the press", "value": 4642, "facts": ["peak-4"]},
    {"label": "Central Electricity Authority projection, FY 2031-32", "value": 5452, "facts": ["peak-9"], "proj": true},
    {"label": "Tata Power projection, 2031", "value": 6500, "facts": ["plans-15"], "proj": true}
   ],
   "note": "The two projections come from different bodies and use different methods. Tata Power links its higher figure mainly to data centres."}
 ]
};
