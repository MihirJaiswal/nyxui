"use client";

import { useCallback, useRef, useState } from "react";

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

export interface History<T> {
  present: T;
  canUndo: boolean;
  canRedo: boolean;
  /** Replace the present and record the old one as an undo step. */
  commit: (next: T) => void;
  /** Start a gesture: remembers `snapshot` as the step to undo to. */
  begin: (snapshot: T) => void;
  /** Replace the present without recording (live drag). */
  replace: (next: T) => void;
  /** End a gesture started with `begin`, recording one undo step. */
  end: () => void;
  undo: () => void;
  redo: () => void;
}

const LIMIT = 100;

/** Undo/redo over immutable snapshots, with gesture grouping for drags. */
export function useHistory<T>(initial: () => T): History<T> {
  const [state, setState] = useState<HistoryState<T>>(() => ({
    past: [],
    present: initial(),
    future: [],
  }));
  const pending = useRef<{ snapshot: T } | null>(null);

  const commit = useCallback((next: T) => {
    setState((s) => ({
      past: [...s.past, s.present].slice(-LIMIT),
      present: next,
      future: [],
    }));
  }, []);

  const begin = useCallback((snapshot: T) => {
    pending.current = { snapshot };
  }, []);

  const replace = useCallback((next: T) => {
    setState((s) => ({ ...s, present: next }));
  }, []);

  const end = useCallback(() => {
    const p = pending.current;
    pending.current = null;
    if (!p) return;
    setState((s) =>
      s.present === p.snapshot
        ? s
        : {
            past: [...s.past, p.snapshot].slice(-LIMIT),
            present: s.present,
            future: [],
          },
    );
  }, []);

  const undo = useCallback(() => {
    setState((s) => {
      const prev = s.past[s.past.length - 1];
      if (prev === undefined) return s;
      return {
        past: s.past.slice(0, -1),
        present: prev,
        future: [s.present, ...s.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((s) => {
      const [next, ...rest] = s.future;
      if (next === undefined) return s;
      return { past: [...s.past, s.present], present: next, future: rest };
    });
  }, []);

  return {
    present: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    commit,
    begin,
    replace,
    end,
    undo,
    redo,
  };
}
