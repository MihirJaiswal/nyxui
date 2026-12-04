"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const ROWS = [
  {
    initials: "MK",
    name: "Maya Kim",
    action: "merged #482 into main",
    time: "2m",
    avatar:
      "bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300",
  },
  {
    initials: "JO",
    name: "Jonah Ortiz",
    action: "deployed to production",
    time: "9m",
    avatar:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
  {
    initials: "AL",
    name: "Ada Lin",
    action: "commented on Billing v2",
    time: "24m",
    avatar:
      "bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
  },
  {
    initials: "SR",
    name: "Sam Reyes",
    action: "opened #491",
    time: "1h",
    avatar:
      "bg-rose-500/15 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
  },
] as const;

/** Skeleton widths: varied, like real text. */
const WIDTHS = [
  ["w-1/3", "w-3/4"],
  ["w-2/5", "w-3/5"],
  ["w-1/4", "w-4/5"],
  ["w-1/3", "w-1/2"],
] as const;

/** One loading beat, then two loaded beats. */
function isLoading(tick: number): boolean {
  return tick % 3 === 0;
}

/* --------------------------------------------- shared: identical card */

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-6 dark:bg-neutral-950">
      {children}
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="w-full max-w-80 overflow-hidden rounded-2xl bg-white smooth-shadow-ring-lg smooth-ring-black/[0.06] dark:bg-neutral-900 dark:smooth-ring-white/10">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <p className="text-sm font-semibold tracking-[-0.01em] text-neutral-900 dark:text-neutral-50">
          Activity
        </p>
        <span className="text-xs text-neutral-400 dark:text-neutral-500">
          Today
        </span>
      </div>
      {children}
    </div>
  );
}

function Row({
  row,
  fadeDelay,
}: {
  row: (typeof ROWS)[number];
  /** Seconds; omit to render without an entrance. */
  fadeDelay?: number;
}): React.ReactElement {
  return (
    <motion.li
      initial={fadeDelay === undefined ? false : { opacity: 0, y: 2 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: fadeDelay ?? 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-center gap-3 px-4 py-2.5"
    >
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full text-[10px] font-semibold",
          row.avatar,
        )}
      >
        {row.initials}
      </span>
      <div className="grid min-w-0 flex-1 gap-1">
        <p className="truncate text-[13px] leading-4 font-medium text-neutral-900 dark:text-neutral-100">
          {row.name}
        </p>
        <p className="truncate text-xs leading-4 text-neutral-500 dark:text-neutral-400">
          {row.action}
        </p>
      </div>
      <span className="shrink-0 text-[11px] text-neutral-400 tabular-nums dark:text-neutral-500">
        {row.time}
      </span>
    </motion.li>
  );
}

function Rows({ fade }: { fade: boolean }): React.ReactElement {
  return (
    <>
      {ROWS.map((row, i) => (
        <Row key={row.name} row={row} fadeDelay={fade ? i * 0.03 : undefined} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  // Autoplay is off under reduced motion; show the settled, loaded state.
  const loading = !useReducedMotion() && isLoading(tick);

  return (
    <Shell>
      <Card>
        {/* A spinner in a box of its own height: the card jumps when data lands. */}
        {loading ? (
          <div className="flex justify-center pt-4 pb-6">
            <Loader2 className="size-6 animate-spin text-blue-600" />
          </div>
        ) : (
          <ul className="pb-2">
            <Rows fade={false} />
          </ul>
        )}
      </Card>
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

function SkeletonRow({ index }: { index: number }): React.ReactElement {
  const [title, body] = WIDTHS[index % WIDTHS.length];
  return (
    <li className="flex items-center gap-3 px-4 py-2.5" aria-hidden>
      <span className="size-8 shrink-0 rounded-full bg-neutral-200/70 dark:bg-white/10" />
      <div className="grid flex-1 gap-1">
        <span className="flex h-4 items-center">
          <span
            className={cn(
              "h-2.5 rounded-full bg-neutral-200/80 dark:bg-white/10",
              title,
            )}
          />
        </span>
        <span className="flex h-4 items-center">
          <span
            className={cn(
              "h-2 rounded-full bg-neutral-200/50 dark:bg-white/5",
              body,
            )}
          />
        </span>
      </div>
      <span className="h-2 w-5 shrink-0 rounded-full bg-neutral-200/50 dark:bg-white/5" />
    </li>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const loading = !reduce && isLoading(tick);

  return (
    <Shell>
      <Card>
        {/* Same box for both states: the grid stacks them, so height never changes. */}
        <div className="relative grid pb-2" aria-busy={loading}>
          <AnimatePresence initial={false}>
            {loading ? (
              <motion.ul
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative col-start-1 row-start-1 overflow-hidden"
              >
                {ROWS.map((row, i) => (
                  <SkeletonRow key={row.name} index={i} />
                ))}
                {!reduce && (
                  <motion.span
                    aria-hidden
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{
                      duration: 1.6,
                      ease: [0.65, 0, 0.35, 1],
                      repeat: Infinity,
                    }}
                    className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/70 to-transparent dark:via-white/[0.04]"
                  />
                )}
              </motion.ul>
            ) : (
              <motion.ul
                key="data"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="col-start-1 row-start-1"
              >
                <Rows fade={!reduce} />
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </Shell>
  );
}

export const loadingAndEmptyStatesExample: SkillExample = {
  Before,
  After,
  caption:
    "The same activity feed loading and landing, looping. Only the loading state differs.",
  rules: [
    "Skeleton is a wireframe of the real rows: same size, varied widths",
    "Skeleton and content share one box, so nothing shifts",
    "Opacity cross-fade under 250ms, not a jump",
    "One slow, faint shimmer sweep; off under reduced motion",
  ],
  controls: ["play"],
};
