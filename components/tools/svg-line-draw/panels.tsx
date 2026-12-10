"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Trash2 } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { IconButton, TextField, ToolButton } from "@/components/tools/shared";
import { cn } from "@/lib/utils";
import { buildShape } from "./codegen";
import type { Example } from "./examples";
import type { Stroke } from "./geometry";
import type { StrokeStyle } from "./settings";
import type { SavedDrawing } from "./storage";

interface ThumbProps {
  strokes: readonly Stroke[];
  /** Stroke colour; defaults to currentColor. */
  color?: string;
  /** Bumped to replay the self-drawing animation. */
  playKey?: number;
  className?: string;
}

const THUMB_STYLE: StrokeStyle = {
  color: "currentColor",
  width: 14,
  linecap: "round",
  linejoin: "round",
  dashed: false,
  dash: 0,
  gap: 0,
};

/** A small rendering of a drawing that can draw itself when `playKey` changes. */
function Thumb({
  strokes,
  color = "currentColor",
  playKey = 0,
  className,
}: ThumbProps): React.ReactElement {
  const shape = useMemo(
    () => buildShape(strokes, THUMB_STYLE, false, 1),
    [strokes],
  );
  return (
    <svg
      viewBox={`0 0 ${shape.width} ${shape.height}`}
      fill="none"
      stroke={color}
      strokeWidth={THUMB_STYLE.width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      {shape.paths.map((d, i) =>
        playKey > 0 ? (
          <motion.path
            key={`${playKey}-${i}`}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1], opacity: [0, 1, 1] }}
            transition={{
              duration: 0.9,
              ease: [0.42, 0, 0.58, 1],
              delay: i * 0.35,
              opacity: {
                duration: 0.9,
                delay: i * 0.35,
                times: [0, 0.01, 1],
              },
            }}
          />
        ) : (
          <path key={i} d={d} />
        ),
      )}
    </svg>
  );
}

interface ExampleGridProps {
  examples: readonly Example[];
  onPick: (example: Example) => void;
}

/** Tiles that draw themselves on hover or focus. */
export function ExampleGrid({
  examples,
  onPick,
}: ExampleGridProps): React.ReactElement {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {examples.map((ex) => (
        <ExampleTile key={ex.id} example={ex} onPick={onPick} />
      ))}
    </div>
  );
}

function ExampleTile({
  example,
  onPick,
}: {
  example: Example;
  onPick: (example: Example) => void;
}): React.ReactElement {
  const t = useT().tools.svgLineDraw;
  const reduce = useReducedMotion();
  const [playKey, setPlayKey] = useState(0);
  const play = (): void => {
    if (!reduce) setPlayKey((k) => k + 1);
  };
  return (
    <button
      type="button"
      onClick={() => onPick(example)}
      onPointerEnter={play}
      onFocus={play}
      aria-label={format(t.examples.load, { name: example.name })}
      className="group flex flex-col gap-2 rounded-xl bg-muted/60 p-2 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/50 dark:hover:bg-neutral-800"
    >
      {/* The SVG is absolutely positioned so a tall shape (heart, lightning)
          scales down inside the 8:5 frame instead of stretching the tile. */}
      <span className="relative aspect-8/5 rounded-lg bg-background/60 text-foreground/80 group-hover:text-brand dark:bg-neutral-950/60">
        <Thumb
          strokes={example.strokes}
          playKey={playKey}
          className="absolute inset-0 p-3"
        />
      </span>
      <span className="truncate px-1 text-xs text-muted-foreground group-hover:text-foreground">
        {example.name}
      </span>
    </button>
  );
}

interface SavedPathsProps {
  items: readonly SavedDrawing[];
  onSave: (name: string) => void;
  onLoad: (item: SavedDrawing) => void;
  onDelete: (item: SavedDrawing) => void;
  canSave: boolean;
}

/** Name + save form and the saved list (with an empty state). */
export function SavedPaths({
  items,
  onSave,
  onLoad,
  onDelete,
  canSave,
}: SavedPathsProps): React.ReactElement {
  const t = useT().tools;
  const [name, setName] = useState("");
  const submit = (e: React.FormEvent): void => {
    e.preventDefault();
    onSave(name.trim());
    setName("");
  };
  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={submit} className="flex gap-2">
        <TextField
          value={name}
          onChange={setName}
          placeholder={t.svgLineDraw.saved.placeholder}
          aria-label={t.svgLineDraw.saved.nameLabel}
          maxLength={60}
          className="max-w-xs"
        />
        <ToolButton type="submit" variant="primary" disabled={!canSave}>
          {t.shared.save}
        </ToolButton>
      </form>
      {items.length === 0 ? (
        <p className="rounded-xl bg-muted/40 px-4 py-6 text-center text-xs text-muted-foreground dark:bg-neutral-800/30">
          {t.shared.empty}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-xl bg-muted/60 p-1.5 pr-2 dark:bg-neutral-800/50"
            >
              <button
                type="button"
                onClick={() => onLoad(item)}
                aria-label={format(t.svgLineDraw.saved.load, {
                  name: item.name,
                })}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span className="flex h-10 w-16 shrink-0 items-center justify-center rounded-md bg-background/60 p-1.5 dark:bg-neutral-950/60">
                  <Thumb strokes={item.strokes} color={item.style.color} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-xs font-medium text-foreground">
                    {item.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {format(t.svgLineDraw.saved.count, {
                      count: item.strokes.length,
                    })}
                  </span>
                </span>
              </button>
              <IconButton
                label={format(t.svgLineDraw.saved.delete, { name: item.name })}
                onClick={() => onDelete(item)}
              >
                <Trash2 />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
