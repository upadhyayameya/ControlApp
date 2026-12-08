import type { Numerical } from "@/data/cem/types";

/** Multi-step worked problems in the style of CEM exam calculations. Original Watt on Earth material. */
export const numericals: Numerical[] = [
  {
    id: "n-econ-npv",
    domain: "economics",
    title: "NPV and IRR of a retrofit",
    problem:
      "A retrofit costs $80,000 and saves $15,000 per year for 10 years. With a MARR of 8%, find the simple payback, NPV and IRR. Should the project go ahead?",
    steps: [
      "Simple payback = 80,000 ÷ 15,000 = 5.33 years.",
      "P/A at 8%, 10 yr = (1.08¹⁰ − 1) ÷ (0.08 × 1.08¹⁰) = 1.1589 ÷ 0.17271 = 6.7101.",
      "PV of savings = 15,000 × 6.7101 = $100,651.",
      "NPV = 100,651 − 80,000 = $20,651.",
      "IRR: find i where 15,000 × (P/A, i, 10) = 80,000, i.e. P/A = 5.333. By trial, P/A at 13% is 5.426 and at 14% is 5.216, so i ≈ 13.4%.",
    ],
    answer: "Payback 5.3 yr, NPV ≈ +$20,700, IRR ≈ 13.4%. IRR > MARR and NPV > 0, so accept.",
  },
  {
    id: "n-econ-lcc",
    domain: "economics",
    title: "Present value of a future replacement",
    problem:
      "A pump motor costs $4,000 to replace in year 6. What amount set aside today covers that replacement, at a 6% discount rate?",
    steps: ["P = F ÷ (1 + i)ⁿ = 4,000 ÷ 1.06⁶.", "1.06⁶ = 1.4185.", "P = 4,000 ÷ 1.4185 = $2,820."],
    answer: "About $2,820 today.",
  },
  {
    id: "n-rates-demand",
    domain: "rates",
    title: "Value of shaving peak demand",
    problem:
      "A building's monthly peak is 800 kW. A demand-limiting strategy holds the peak at 700 kW every month. The demand charge is $15/kW-month and there is no ratchet. What is the annual saving?",
    steps: ["Demand reduction = 800 − 700 = 100 kW.", "Monthly saving = 100 × $15 = $1,500.", "Annual saving = 1,500 × 12 = $18,000."],
    answer: "$18,000 per year. With a ratchet, one missed month could wipe out much of this, so check the tariff.",
  },
  {
    id: "n-elec-pf",
    domain: "electrical",
    title: "Sizing power-factor correction",
    problem:
      "A plant draws 400 kW at 0.75 power factor. The utility bills demand on kVA. How many kVAR of capacitors raise the PF to 0.95, and how much does billed kVA fall?",
    steps: [
      "θ₁ = cos⁻¹(0.75): tan θ₁ = 0.882. θ₂ = cos⁻¹(0.95): tan θ₂ = 0.329.",
      "kVAR = 400 × (0.882 − 0.329) = 221 kVAR.",
      "Before: kVA = 400 ÷ 0.75 = 533 kVA. After: 400 ÷ 0.95 = 421 kVA.",
      "Reduction = 533 − 421 = 112 kVA.",
    ],
    answer: "About 221 kVAR of capacitors, which cuts billed demand by about 112 kVA.",
  },
  {
    id: "n-elec-motor",
    domain: "electrical",
    title: "Premium-efficiency motor replacement",
    problem:
      "A 100 hp motor runs 6,000 h/yr at 75% load. Its efficiency is 91%, and a NEMA Premium replacement is 95.4%. Electricity costs $0.10/kWh and the installed premium is $3,500. Find the savings and payback.",
    steps: [
      "Shaft output = 100 × 0.746 × 0.75 = 55.95 kW.",
      "ΔkW = 55.95 × (1/0.91 − 1/0.954) = 55.95 × 0.05068 = 2.84 kW.",
      "ΔkWh = 2.84 × 6,000 = 17,000 kWh/yr.",
      "Cost saving = 17,000 × 0.10 = $1,700/yr.",
      "Payback = 3,500 ÷ 1,700 = 2.1 years.",
    ],
    answer: "About 17,000 kWh and $1,700 per year, with a 2.1-year payback.",
  },
  {
    id: "n-light-retrofit",
    domain: "lighting",
    title: "LED retrofit with interactive cooling savings",
    problem:
      "400 fixtures drop from 128 W to 48 W and run 3,500 h/yr at $0.12/kWh. Half the operating hours fall in the cooling season, and the chiller plant averages 1.0 kW/ton. Estimate the direct savings and the cooling bonus.",
    steps: [
      "ΔkW = 400 × (128 − 48) ÷ 1,000 = 32 kW.",
      "Direct ΔkWh = 32 × 3,500 = 112,000 kWh, which is $13,440/yr.",
      "Cooling load avoided while cooling = 32 kW × 3,412 Btu/kWh ÷ 12,000 = 9.1 tons.",
      "Cooling bonus = 9.1 tons × 1.0 kW/ton × 1,750 h = 15,900 kWh, which is about $1,900/yr.",
    ],
    answer:
      "About 112,000 kWh direct plus 15,900 kWh of cooling savings, roughly $15,300/yr in total. Winter heating rises by a matching amount, so include it if heat is not free.",
  },
  {
    id: "n-hvac-chiller",
    domain: "hvac",
    title: "Chiller performance from field data",
    problem:
      "A chiller cools 1,200 gpm of water from 54°F to 44°F while drawing 360 kW. Find the load in tons, kW/ton, COP and EER.",
    steps: [
      "Q = 500 × 1,200 × 10 = 6,000,000 Btu/h.",
      "Tons = 6,000,000 ÷ 12,000 = 500 tons.",
      "kW/ton = 360 ÷ 500 = 0.72.",
      "COP = 3.517 ÷ 0.72 = 4.88. EER = 12 ÷ 0.72 = 16.7.",
    ],
    answer: "500 tons at 0.72 kW/ton (COP 4.9, EER 16.7).",
  },
  {
    id: "n-hvac-roof",
    domain: "hvac",
    title: "Annual savings from roof insulation",
    problem:
      "A 20,000 ft² roof is upgraded from R-5 to R-25. The site has 6,000 HDD (base 65°F). Heat comes from an 80% efficient gas boiler and gas costs $1.00/therm. Estimate the annual heating savings.",
    steps: [
      "ΔU = 1/5 − 1/25 = 0.20 − 0.04 = 0.16 Btu/h·ft²·°F.",
      "ΔQ = ΔU × A × HDD × 24 = 0.16 × 20,000 × 6,000 × 24 = 460,800,000 Btu/yr.",
      "Fuel saved = 460.8 MMBtu ÷ 0.80 = 576 MMBtu = 5,760 therms.",
      "Cost saving = 5,760 × $1.00 = $5,760/yr.",
    ],
    answer: "About 5,760 therms, or $5,760 per year. Degree-day methods overstate savings in buildings with large internal gains.",
  },
  {
    id: "n-hvac-oa",
    domain: "hvac",
    title: "Cost of excess outdoor air",
    problem:
      "An AHU brings in 2,000 cfm more outdoor air than required. During 3,000 heating hours, the mean outdoor temperature is 35°F and air is heated to 55°F with a gas furnace that is 80% efficient. Estimate the wasted gas.",
    steps: [
      "Q = 1.08 × 2,000 × (55 − 35) = 43,200 Btu/h.",
      "Annual = 43,200 × 3,000 = 129.6 MMBtu.",
      "Gas = 129.6 ÷ 0.80 = 162 MMBtu = 1,620 therms.",
    ],
    answer: "About 1,620 therms per year, which DCV or a corrected minimum outdoor-air setpoint could recover.",
  },
  {
    id: "n-stor-ice",
    domain: "storage",
    title: "Sizing ice storage",
    problem:
      "A building needs 2,000 ton-hours of on-peak cooling from ice storage. How much ice must be frozen overnight? Ignore tank losses.",
    steps: ["Energy = 2,000 × 12,000 = 24,000,000 Btu.", "Ice = 24,000,000 ÷ 144 Btu/lb = 166,667 lb (about 83 short tons)."],
    answer: "About 167,000 lb of ice. A real design adds a margin for losses and the usable melt fraction.",
  },
  {
    id: "n-boil-eff",
    domain: "boilers",
    title: "Fuel saved by raising boiler efficiency",
    problem:
      "A boiler plant uses 50,000 MMBtu/yr of natural gas at 78% efficiency. Tune-up, O₂ trim and an economizer raise it to 82%. Gas costs $8/MMBtu. Find the savings.",
    steps: [
      "Useful heat = 50,000 × 0.78 = 39,000 MMBtu (unchanged).",
      "New fuel = 39,000 ÷ 0.82 = 47,561 MMBtu.",
      "Savings = 50,000 − 47,561 = 2,439 MMBtu, the same as 50,000 × (1 − 78/82).",
      "Cost saving = 2,439 × $8 = $19,512/yr.",
    ],
    answer: "About 2,440 MMBtu, or $19,500 per year. Note that a 4-point efficiency gain saves 4.9% of the fuel, not 4%.",
  },
  {
    id: "n-boil-ea",
    domain: "boilers",
    title: "Excess air from a flue-gas reading",
    problem: "A combustion analyzer reads 6.5% O₂ in the flue of a gas-fired boiler. Estimate the excess air and comment.",
    steps: ["EA ≈ O₂ ÷ (20.9 − O₂) = 6.5 ÷ 14.4 = 45%."],
    answer: "About 45% excess air, far above the 10–15% typical for gas. Re-tune the burner or add O₂ trim.",
  },
  {
    id: "n-dg-chp",
    domain: "distributed",
    title: "CHP efficiency",
    problem:
      "A 1,000 kW CHP unit has a heat rate of 11,000 Btu/kWh (HHV) and recovers 4,500 Btu of useful heat per kWh generated. Find its electrical and total efficiency.",
    steps: [
      "Electrical η = 3,412 ÷ 11,000 = 31.0%.",
      "Total η = (3,412 + 4,500) ÷ 11,000 = 7,912 ÷ 11,000 = 71.9%.",
    ],
    answer: "31% electrical and 72% total. The heat is only worth counting if the site actually uses it.",
  },
  {
    id: "n-dg-pv",
    domain: "distributed",
    title: "PV output from capacity factor",
    problem: "A 250 kW PV array has an expected capacity factor of 18%. Estimate its annual output.",
    steps: ["kWh = 250 × 8,760 × 0.18 = 394,200 kWh."],
    answer: "About 394,000 kWh per year.",
  },
  {
    id: "n-ind-leak",
    domain: "industrial",
    title: "Cost of compressed-air leaks",
    problem:
      "A 100 hp compressor (motor efficiency 92%) runs 8,760 h/yr. A weekend load/unload test shows 30 s loaded and 70 s unloaded. Assume full-load power while loaded and ignore unloaded power. Electricity costs $0.10/kWh. Estimate the cost of leaks.",
    steps: [
      "Leakage = 30 ÷ (30 + 70) = 30% of capacity.",
      "Full-load kW ≈ 100 × 0.746 ÷ 0.92 = 81.1 kW.",
      "Leak energy = 81.1 × 0.30 × 8,760 = 213,100 kWh/yr.",
      "Cost = 213,100 × 0.10 = $21,300/yr.",
    ],
    answer: "About 213,000 kWh, or $21,300 per year. Unloaded power makes the real figure higher.",
  },
  {
    id: "n-ind-vfd",
    domain: "industrial",
    title: "VFD on a variable-flow pump",
    problem:
      "A pump draws 40 kW at full flow. Its system has negligible static head. With a VFD it would run at 70% flow for 6,000 h/yr. Ignoring drive losses, estimate the savings against running at full speed.",
    steps: ["Power at 70% speed = 0.7³ = 34.3% of full.", "kW = 40 × 0.343 = 13.7 kW, a saving of 26.3 kW.", "ΔkWh = 26.3 × 6,000 = 157,800 kWh/yr."],
    answer:
      "About 158,000 kWh per year. With static head or a 2–3% drive loss the real figure is lower, so take the base case from throttled operation measured on site.",
  },
  {
    id: "n-mv-optc",
    domain: "mv",
    title: "IPMVP Option C savings",
    problem:
      "The baseline regression is kWh/month = 50,000 + 120 × CDD. In a reporting month with 400 CDD, the meter reads 85,000 kWh. There were no non-routine changes. What are the savings?",
    steps: ["Adjusted baseline = 50,000 + 120 × 400 = 98,000 kWh.", "Savings = 98,000 − 85,000 = 13,000 kWh (13.3%)."],
    answer: "13,000 kWh avoided in that month.",
  },
  {
    id: "n-ctrl-schedule",
    domain: "controls",
    title: "Fixing AHU schedules",
    problem:
      "Trend data shows two AHUs with 15 kW supply fans each, running 24/7. The building is occupied 4,760 h/yr. A corrected schedule (with morning start-up) removes 4,000 h/yr of runtime. Estimate the fan savings.",
    steps: ["Load = 2 × 15 = 30 kW.", "ΔkWh = 30 × 4,000 = 120,000 kWh/yr."],
    answer: "About 120,000 kWh per year in fan energy alone, plus heating and cooling savings from not conditioning an empty building.",
  },
  {
    id: "n-audit-eui",
    domain: "audits",
    title: "Benchmarking a facility",
    problem:
      "A 200,000 ft² office uses 2,000,000 kWh and 5,000 MMBtu of gas per year. Find its site EUI and the share of energy from electricity.",
    steps: [
      "Electricity = 2,000,000 × 3,412 = 6,824 MMBtu.",
      "Total = 6,824 + 5,000 = 11,824 MMBtu = 11,824,000 kBtu.",
      "EUI = 11,824,000 ÷ 200,000 = 59.1 kBtu/ft².",
      "Electric share = 6,824 ÷ 11,824 = 58%.",
    ],
    answer: "59 kBtu/ft²·yr, with 58% of site energy from electricity. Compare it against ENERGY STAR or CBECS for the building type.",
  },
];
