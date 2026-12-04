"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

interface Row {
  title: string;
  description: string;
  /** Fixed state, or null to follow the autoplay tick. */
  on: boolean | null;
}

const ROWS: ReadonlyArray<Row> = [
  { title: "Mentions", description: "When someone mentions you", on: true },
  { title: "Weekly digest", description: "A summary every Monday", on: null },
  {
    title: "Product updates",
    description: "New features and fixes",
    on: false,
  },
];

/**
 * Semantic tokens, scoped to the pane. In an app these live in globals.css
 * (:root / .dark) and are mapped through `@theme inline`.
 */
const TOKENS = cn(
  "[--bg:oklch(0.975_0.004_265)] [--card:oklch(1_0_0)] [--fg:oklch(0.21_0.012_265)]",
  "[--muted:oklch(0.5_0.014_265)] [--line:oklch(0.92_0.006_265)] [--track:oklch(0.88_0.008_265)]",
  "[--accent:oklch(0.55_0.2_265)] [--accent-fg:oklch(0.985_0.01_265)]",
  "[--accent-subtle:oklch(0.95_0.03_265)] [--accent-text:oklch(0.48_0.18_265)]",
  "dark:[--bg:oklch(0.15_0.008_265)] dark:[--card:oklch(0.2_0.01_265)] dark:[--fg:oklch(0.96_0.004_265)]",
  "dark:[--muted:oklch(0.7_0.012_265)] dark:[--line:oklch(1_0_0/0.08)] dark:[--track:oklch(0.32_0.01_265)]",
  "dark:[--accent:oklch(0.68_0.16_265)] dark:[--accent-fg:oklch(0.15_0.02_265)]",
  "dark:[--accent-subtle:oklch(0.3_0.08_265/0.5)] dark:[--accent-text:oklch(0.8_0.11_265)]",
);

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-gray-100 p-6 dark:bg-gray-900">
      <div className="w-full max-w-80 rounded-lg border border-slate-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-black dark:text-white">
            Notifications
          </p>
          <span className="rounded-full bg-[#ef4444] px-2 py-0.5 text-xs font-bold text-white">
            3 new
          </span>
        </div>
        <ul className="mt-3 flex flex-col divide-y divide-zinc-200 dark:divide-gray-700">
          {ROWS.map((r) => {
            const on = r.on ?? tick % 2 === 0;
            return (
              <li key={r.title} className="flex items-center gap-3 py-2.5">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                    {r.title}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {r.description}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-5 w-9 items-center rounded-full p-0.5",
                    on
                      ? "justify-end bg-[#22c55e]"
                      : "bg-[#d1d5db] dark:bg-gray-600",
                  )}
                >
                  <span className="size-4 rounded-full bg-white" />
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-[#8b5cf6] underline">Manage email</span>
          <button
            type="button"
            tabIndex={-1}
            className="rounded-md bg-[#3b82f6] px-3 py-1.5 text-xs font-medium text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden bg-(--bg) p-6",
        TOKENS,
      )}
    >
      <div className="w-full max-w-80 rounded-xl border border-(--line) bg-(--card) p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-(--fg)">Notifications</p>
          <span className="rounded-full bg-(--accent-subtle) px-2 py-0.5 text-[11px] font-medium text-(--accent-text) tabular-nums">
            3 new
          </span>
        </div>
        <ul className="mt-3 flex flex-col divide-y divide-(--line)">
          {ROWS.map((r) => {
            const on = r.on ?? tick % 2 === 0;
            return (
              <li key={r.title} className="flex items-center gap-3 py-2.5">
                <div className="flex-1">
                  <p className="text-sm text-(--fg)">{r.title}</p>
                  <p className="text-xs text-(--muted)">{r.description}</p>
                </div>
                <span
                  className={cn(
                    "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors duration-150",
                    on
                      ? "justify-end bg-(--accent)"
                      : "justify-start bg-(--track)",
                  )}
                >
                  <motion.span
                    layout
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 32 }
                    }
                    className="size-4 rounded-full bg-white smooth-shadow-xs"
                  />
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-(--accent-text) underline decoration-(--line) underline-offset-4">
            Manage email
          </span>
          <button
            type="button"
            tabIndex={-1}
            className="rounded-md bg-(--accent) px-3 py-1.5 text-xs font-medium text-(--accent-fg)"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export const colorSystemsExample: SkillExample = {
  Before,
  After,
  caption: "A notification settings card, in both themes.",
  rules: [
    "Semantic OKLCH tokens, re-mapped per theme, instead of raw hex",
    "One accent drives the toggle, link and button; no stray green or purple",
    "One tinted neutral family; muted text passes 4.5:1",
    "Subtle tint-plus-text badge instead of a solid red pill",
  ],
  controls: ["play"],
};
