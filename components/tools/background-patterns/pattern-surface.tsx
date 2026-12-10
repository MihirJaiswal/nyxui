"use client";

import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";
import { buildModel, type PatternModel, surfaceStyle } from "./generate";
import {
  DEFAULT_STATE,
  PATTERN_TYPES,
  type PatternState,
  type PatternType,
} from "./types";

interface PatternSurfaceProps {
  model: PatternModel;
  className?: string;
}

/**
 * Paints a pattern model exactly like the exported React component: the
 * pattern layer, plus a child tint layer when the gradient tints the pattern.
 */
export function PatternSurface({
  model,
  className,
}: PatternSurfaceProps): React.ReactElement {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0", className)}
      style={surfaceStyle(model.root)}
    >
      {model.tint ? (
        <div className="absolute inset-0" style={surfaceStyle(model.tint)} />
      ) : null}
    </div>
  );
}

/** A small, high-contrast icon-style rendering of a pattern type. */
function iconState(pattern: PatternType): PatternState {
  return {
    ...DEFAULT_STATE,
    pattern,
    size: pattern === "checker" ? 5 : 8,
    thickness: pattern === "dots" || pattern === "dotGrid" ? 3 : 1,
    angle: 45,
    color: "currentColor",
    background: "transparent",
    gradient: { ...DEFAULT_STATE.gradient, type: "none" },
    mask: { ...DEFAULT_STATE.mask, type: "none" },
  };
}

interface PatternPickerProps {
  label: string;
  value: PatternType;
  onChange: (pattern: PatternType) => void;
  names: Record<PatternType, string>;
}

/** Radiogroup of pattern types, each shown as a live mini swatch. */
export function PatternPicker({
  label,
  value,
  onChange,
  names,
}: PatternPickerProps): React.ReactElement {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const icons = useMemo(
    () => PATTERN_TYPES.map((type) => buildModel(iconState(type))),
    [],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    const i = PATTERN_TYPES.indexOf(value);
    const n = PATTERN_TYPES.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "ArrowDown") next = (i + 4) % n;
    else if (e.key === "ArrowUp") next = (i - 4 + n) % n;
    if (next === null) return;
    e.preventDefault();
    onChange(PATTERN_TYPES[next]);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="grid grid-cols-4 gap-1.5"
    >
      {PATTERN_TYPES.map((type, i) => {
        const active = type === value;
        return (
          <button
            key={type}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(type)}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1.5 rounded-lg p-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              active
                ? "bg-muted text-foreground dark:bg-neutral-800"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground dark:hover:bg-neutral-800/60",
            )}
          >
            <span
              className={cn(
                "relative block h-9 w-full overflow-hidden rounded-md bg-background dark:bg-neutral-950",
                active ? "text-brand" : "text-muted-foreground/70",
              )}
            >
              <PatternSurface model={icons[i]} />
            </span>
            <span className="w-full truncate text-center" title={names[type]}>
              {names[type]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
