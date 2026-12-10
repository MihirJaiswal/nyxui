"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WRITE_DELAY = 250;

/**
 * State persisted to localStorage under `nyxui:tools:<key>`. Starts from
 * `initial` on the server and the first client render (no hydration
 * mismatch), then loads the stored value. `isValid` guards against stale or
 * hand-edited data: anything that fails it is ignored.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
): [T, (next: T | ((prev: T) => T)) => void, boolean] {
  const storageKey = `nyxui:tools:${key}`;
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  const guard = useRef(isValid);
  // Writes are debounced: dragging a handle or a slider updates state every
  // frame, but storage only needs the value it settles on.
  const pending = useRef<{ value: T } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const next = pending.current;
    pending.current = null;
    if (!next) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next.value));
    } catch {
      // Quota exceeded or storage disabled: keep it in memory only.
    }
  }, [storageKey]);

  // Write what's pending before the page goes away or the hook unmounts.
  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (guard.current(parsed)) setValue(parsed);
      }
    } catch {
      // Private mode or corrupt JSON: keep the initial value.
    }
    setLoaded(true);
  }, [storageKey]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        pending.current = { value: resolved };
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(flush, WRITE_DELAY);
        return resolved;
      });
    },
    [flush],
  );

  return [value, set, loaded];
}

/** Short random id for saved items. */
export function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}
