"use client";

import { useCallback, useState } from "react";

const LIMIT = 100;

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

export interface History<T> {
  present: T;
  /** Replace the present and record the old value as an undo step. */
  commit: (next: T) => void;
  /** Update the present without recording (live dragging). */
  preview: (update: (prev: T) => T) => void;
  /** Record `before` as an undo step for changes already previewed. */
  checkpoint: (before: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

/**
 * Structural equality for plain JSON-like values, so a change that lands on
 * the same value (e.g. nudging a point already clamped at the edge) records
 * no undo step and keeps the redo stack.
 */
function same<T>(a: T, b: T): boolean {
  return a === b || JSON.stringify(a) === JSON.stringify(b);
}

/** Undo/redo stack for a single immutable value. */
export function useHistory<T>(initial: T): History<T> {
  const [state, setState] = useState<HistoryState<T>>({
    past: [],
    present: initial,
    future: [],
  });

  const commit = useCallback((next: T) => {
    setState((s) =>
      same(next, s.present)
        ? s
        : {
            past: [...s.past, s.present].slice(-LIMIT),
            present: next,
            future: [],
          },
    );
  }, []);

  const preview = useCallback((update: (prev: T) => T) => {
    setState((s) => ({ ...s, present: update(s.present) }));
  }, []);

  const checkpoint = useCallback((before: T) => {
    setState((s) =>
      same(before, s.present)
        ? s
        : {
            past: [...s.past, before].slice(-LIMIT),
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
    commit,
    preview,
    checkpoint,
    undo,
    redo,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
  };
}
