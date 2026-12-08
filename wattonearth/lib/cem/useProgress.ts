"use client";

import { useCallback, useSyncExternalStore } from "react";
import { STORAGE_KEY, emptyProgress, parseProgress, type ProgressState } from "@/lib/cem/progress";

/*
 * localStorage-backed store for CEM progress. useSyncExternalStore keeps every component in sync
 * (and other tabs, via the storage event) and renders empty progress on the server, so there is
 * no hydration mismatch.
 */

const listeners = new Set<() => void>();
const SERVER_SNAPSHOT = emptyProgress();
let cachedRaw: string | null | undefined;
let cachedState: ProgressState = SERVER_SNAPSHOT;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage disabled (private mode, policy)
  }
}

function getSnapshot(): ProgressState {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedState = parseProgress(raw);
  }
  return cachedState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: ProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Quota or disabled storage: keep the in-memory copy so the session still works.
    cachedRaw = JSON.stringify(next);
    cachedState = next;
  }
  listeners.forEach((l) => l());
}

export function useProgress() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT);
  const update = useCallback((fn: (s: ProgressState) => ProgressState) => write(fn(getSnapshot())), []);
  const reset = useCallback(() => write(emptyProgress()), []);
  return { state, update, reset };
}
