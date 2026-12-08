/**
 * Facts about the AEE CEM® exam, taken from the CEM Candidate Handbook.
 * Re-check against the current handbook whenever AEE publishes a new version.
 */
export const cemExam = {
  source: "AEE CEM Candidate Handbook, version 2.15 (effective 1 July 2026)",
  sourceUrl: "https://www.aeecenter.org/certified-energy-manager/",
  lastChecked: "2026-12-08",
  durationHours: 4,
  minimumScore: 700,
  facts: [
    "Multiple-choice questions across 14 mandatory Body of Knowledge sections.",
    "Four hours of testing time, with no scheduled breaks.",
    "Open book and open notes: printed references organised in a binder. A stand-alone scientific, financial or graphing calculator is required. Phones, laptops, tablets and internet-capable calculators are not allowed.",
    "There is no penalty for a wrong answer, so answer every question.",
    "You need a minimum score of 700 points. Results arrive by email within 30 days, and a candidate who fails gets a diagnostic report.",
    "You can take it after in-person training or online with a remote proctor. You must attend an approved training program before sitting the exam.",
    "If you fail, you must wait at least 60 days before your next attempt.",
  ],
} as const;

/**
 * Pace used for timed mocks. The handbook gives the 4-hour limit but not a question count;
 * 130 questions is the commonly cited length, so a mock allows 240/130 ≈ 1.85 minutes per question.
 */
export const MINUTES_PER_QUESTION = 240 / 130;
