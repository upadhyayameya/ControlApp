/** Domain types for the AEE Certified Energy Manager (CEM®) exam-prep section. */

export interface Domain {
  /** Stable slug used in URLs and progress storage, e.g. "hvac". Never rename. */
  id: string;
  /** Section number in the CEM Body of Knowledge 2.0 (1–14). */
  number: number;
  title: string;
  /** Share of the exam, as published in the CEM Candidate Handbook: [min %, max %]. */
  weight: [number, number];
  /** What the section covers, in one sentence. */
  focus: string;
  /** Points worth having in your head (and your binder) on exam day. */
  keyPoints: string[];
  /** Formulas, conversions and rules of thumb, written as plain text. */
  formulas: { label: string; expr: string }[];
}

export interface Question {
  /** Stable id: never reuse or renumber, since learner progress is keyed on it. */
  id: string;
  domain: string;
  q: string;
  options: [string, string, string, string];
  /** Index (0–3) of the correct option. */
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Numerical {
  id: string;
  domain: string;
  title: string;
  problem: string;
  /** Worked solution, one step per entry. */
  steps: string[];
  answer: string;
}
