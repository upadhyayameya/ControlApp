/**
 * Browser persistence for CDP practice. Everything stays on the learner's
 * device (no account, nothing sent to a server), which the privacy page and
 * the practice screen both state.
 */
import { isValidSession, type AttemptSummary, type ExamSession } from "./exam";

const KEYS = {
  session: "woe.cdp.session.v1",
  history: "woe.cdp.history.v1",
  missed: "woe.cdp.missed.v1",
} as const;

const MAX_HISTORY = 30;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or disabled (private mode): practice still works, it just isn't saved.
  }
}

export function loadSession(): ExamSession | null {
  const s = read<unknown>(KEYS.session, null);
  return isValidSession(s) && !s.submittedAt ? s : null;
}

export function saveSession(s: ExamSession | null) {
  write(KEYS.session, s);
}

export function loadHistory(): AttemptSummary[] {
  const h = read<unknown>(KEYS.history, []);
  return Array.isArray(h) ? (h as AttemptSummary[]) : [];
}

export function pushHistory(a: AttemptSummary): AttemptSummary[] {
  const next = [a, ...loadHistory().filter((x) => x.id !== a.id)].slice(0, MAX_HISTORY);
  write(KEYS.history, next);
  return next;
}

export function loadMissed(): string[] {
  const m = read<unknown>(KEYS.missed, []);
  return Array.isArray(m) ? m.filter((x): x is string => typeof x === "string") : [];
}

export function saveMissed(ids: string[]) {
  write(KEYS.missed, ids);
}

export function clearProgress() {
  write(KEYS.session, null);
  write(KEYS.history, null);
  write(KEYS.missed, null);
}
