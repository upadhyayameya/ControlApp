import { domains } from "@/data/cem/domains";
import { questions } from "@/data/cem/questions";

/**
 * Learner progress, kept in the browser (localStorage). Pure functions here; the React binding
 * lives in lib/cem/useProgress.ts. Shaped so it can move to a database later without changes.
 */

export interface QuestionStat {
  seen: number;
  correct: number;
  /** Whether the most recent attempt was right. */
  lastCorrect: boolean;
  /** Epoch ms of the most recent attempt. */
  at: number;
}

export interface MockRecord {
  at: number;
  total: number;
  correct: number;
  /** Minutes used. */
  minutes: number;
}

export interface ProgressState {
  v: 1;
  questions: Record<string, QuestionStat>;
  mocks: MockRecord[];
}

export const STORAGE_KEY = "woe-cem-progress-v1";
export const MAX_MOCKS = 20;

export function emptyProgress(): ProgressState {
  return { v: 1, questions: {}, mocks: [] };
}

/** Parses stored JSON defensively: anything unexpected yields empty progress. */
export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress();
  try {
    const data = JSON.parse(raw) as Partial<ProgressState>;
    if (data?.v !== 1 || typeof data.questions !== "object" || data.questions === null) return emptyProgress();
    return { v: 1, questions: data.questions, mocks: Array.isArray(data.mocks) ? data.mocks : [] };
  } catch {
    return emptyProgress();
  }
}

export function recordAnswer(state: ProgressState, questionId: string, correct: boolean, now = Date.now()): ProgressState {
  const prev = state.questions[questionId];
  return {
    ...state,
    questions: {
      ...state.questions,
      [questionId]: {
        seen: (prev?.seen ?? 0) + 1,
        correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
        lastCorrect: correct,
        at: now,
      },
    },
  };
}

export function recordMock(state: ProgressState, mock: MockRecord): ProgressState {
  return { ...state, mocks: [...state.mocks, mock].slice(-MAX_MOCKS) };
}

export interface DomainProgress {
  domainId: string;
  /** Questions in the bank for this domain. */
  bank: number;
  /** Distinct questions attempted at least once. */
  attempted: number;
  /** Distinct questions whose latest attempt was right. */
  mastered: number;
  /** mastered ÷ attempted, 0–1 (null if nothing attempted). */
  accuracy: number | null;
}

export function domainProgress(state: ProgressState): DomainProgress[] {
  return domains.map((d) => {
    const ids = questions.filter((q) => q.domain === d.id).map((q) => q.id);
    const stats = ids.map((id) => state.questions[id]).filter((s): s is QuestionStat => Boolean(s));
    const mastered = stats.filter((s) => s.lastCorrect).length;
    return {
      domainId: d.id,
      bank: ids.length,
      attempted: stats.length,
      mastered,
      accuracy: stats.length ? mastered / stats.length : null,
    };
  });
}

/** Ids of questions whose latest attempt was wrong. */
export function missedIds(state: ProgressState): Set<string> {
  return new Set(
    Object.entries(state.questions)
      .filter(([, s]) => !s.lastCorrect)
      .map(([id]) => id),
  );
}

/** Domains attempted enough to judge (≥3 questions), weakest first, below the threshold. */
export function weakDomains(state: ProgressState, threshold = 0.7): DomainProgress[] {
  return domainProgress(state)
    .filter((p) => p.attempted >= 3 && p.accuracy !== null && p.accuracy < threshold)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));
}
