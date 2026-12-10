"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { ANCHORS, type Anchor } from "./types";

interface AnchorPickerProps {
  /** Accessible name of the group. */
  label: string;
  value: Anchor;
  onChange: (anchor: Anchor) => void;
  /** Accessible names of the nine cells. */
  labels: Record<Anchor, string>;
}

/**
 * A 3×3 position picker. It is a radiogroup: Tab focuses the selected cell,
 * arrow keys move in two dimensions, Home/End jump to the corners.
 */
export function AnchorPicker({
  label,
  value,
  onChange,
  labels,
}: AnchorPickerProps): React.ReactElement {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = ANCHORS.indexOf(value);

  const move = (next: number): void => {
    const anchor = ANCHORS[next];
    onChange(anchor);
    refs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = row * 3 + Math.min(2, col + 1);
    else if (e.key === "ArrowLeft") next = row * 3 + Math.max(0, col - 1);
    else if (e.key === "ArrowDown") next = Math.min(2, row + 1) * 3 + col;
    else if (e.key === "ArrowUp") next = Math.max(0, row - 1) * 3 + col;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 8;
    if (next === null) return;
    e.preventDefault();
    move(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="grid size-20 shrink-0 grid-cols-3 gap-0.5 rounded-lg bg-muted p-1 dark:bg-neutral-800/70"
    >
      {ANCHORS.map((anchor, i) => {
        const active = anchor === value;
        return (
          <button
            key={anchor}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={labels[anchor]}
            title={labels[anchor]}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(anchor)}
            className="group flex items-center justify-center rounded-md transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-neutral-700/60"
          >
            <span
              className={cn(
                "rounded-full transition-all",
                active
                  ? "size-2.5 bg-brand"
                  : "size-1.5 bg-muted-foreground/40 group-hover:bg-muted-foreground",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
