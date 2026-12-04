"use client";

import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const ROWS = [
  {
    title: "Release notes 4.2",
    meta: "Changelog",
    tone: "bg-indigo-200 dark:bg-indigo-500/40",
  },
  {
    title: "Design tokens",
    meta: "Foundations",
    tone: "bg-amber-200 dark:bg-amber-500/40",
  },
  {
    title: "Motion guidelines",
    meta: "Foundations",
    tone: "bg-emerald-200 dark:bg-emerald-500/40",
  },
  {
    title: "Command palette",
    meta: "Component",
    tone: "bg-sky-200 dark:bg-sky-500/40",
  },
  {
    title: "Data table",
    meta: "Component",
    tone: "bg-rose-200 dark:bg-rose-500/40",
  },
  {
    title: "Onboarding flow",
    meta: "Pattern",
    tone: "bg-violet-200 dark:bg-violet-500/40",
  },
  {
    title: "Empty states",
    meta: "Pattern",
    tone: "bg-teal-200 dark:bg-teal-500/40",
  },
  {
    title: "Pricing page",
    meta: "Template",
    tone: "bg-orange-200 dark:bg-orange-500/40",
  },
  {
    title: "Dark mode audit",
    meta: "Guide",
    tone: "bg-lime-200 dark:bg-lime-500/40",
  },
  {
    title: "Icon set",
    meta: "Assets",
    tone: "bg-cyan-200 dark:bg-cyan-500/40",
  },
  {
    title: "Form validation",
    meta: "Pattern",
    tone: "bg-fuchsia-200 dark:bg-fuchsia-500/40",
  },
  {
    title: "Keyboard shortcuts",
    meta: "Guide",
    tone: "bg-yellow-200 dark:bg-yellow-500/40",
  },
  {
    title: "Toast queue",
    meta: "Component",
    tone: "bg-blue-200 dark:bg-blue-500/40",
  },
  {
    title: "Roadmap",
    meta: "Changelog",
    tone: "bg-pink-200 dark:bg-pink-500/40",
  },
] as const;

/** One "wheel gesture" = 3 notches of 50px. Four gestures down, then back to top. */
const NOTCH = 50;
const GESTURE = NOTCH * 3;
const POSITIONS = 4;
const targetAt = (tick: number): number => -(tick % POSITIONS) * GESTURE;
const MAX_SCROLL = (POSITIONS - 1) * GESTURE;

function Feed({ y }: { y: MotionValue<number> }): React.ReactElement {
  const thumbY = useTransform(y, [0, -MAX_SCROLL], [0, 176]);

  return (
    <div className="relative h-72 w-60 shrink-0 overflow-hidden rounded-2xl bg-white smooth-shadow-ring-md smooth-ring-black/10 dark:bg-neutral-900">
      <motion.ul style={{ y }} className="flex flex-col px-3 py-2">
        {ROWS.map((row) => (
          <li
            key={row.title}
            className="flex h-14 items-center gap-3 border-b border-neutral-100 last:border-0 dark:border-neutral-800"
          >
            <span className={cn("size-9 shrink-0 rounded-lg", row.tone)} />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-xs font-medium text-neutral-800 dark:text-neutral-200">
                {row.title}
              </span>
              <span className="text-[11px] text-neutral-500">{row.meta}</span>
            </span>
          </li>
        ))}
      </motion.ul>
      <div aria-hidden className="absolute top-2 right-1 bottom-2 w-1">
        <motion.div
          style={{ y: thumbY }}
          className="h-24 w-full rounded-full bg-neutral-300 dark:bg-neutral-600"
        />
      </div>
    </div>
  );
}

function Graph({ smooth }: { smooth: boolean }): React.ReactElement {
  return (
    <figure aria-hidden className="hidden flex-col gap-1.5 sm:flex">
      <svg viewBox="0 0 88 56" className="h-14 w-22 overflow-visible">
        <path
          d="M4 4 V52 H84"
          className="fill-none stroke-neutral-300 dark:stroke-neutral-700"
          strokeWidth="1"
        />
        <path
          d={
            smooth
              ? "M4 48 C14 18, 30 10, 84 10"
              : "M4 48 H22 V36 H40 V24 H58 V12 H84"
          }
          className={cn(
            "fill-none",
            smooth
              ? "stroke-indigo-500 dark:stroke-indigo-400"
              : "stroke-neutral-500",
          )}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <figcaption className="text-[10px] leading-tight text-neutral-500">
        position
        <br />
        over time
      </figcaption>
    </figure>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const y = useMotionValue(targetAt(tick));
  useEffect(() => {
    const to = targetAt(tick);
    const from = y.get();
    if (to === from) return;
    if (to > from) {
      y.set(to); // back to top: instant jump
      return;
    }
    // Native notched wheel: three discrete 50px jumps.
    const controls = animate(
      y,
      [
        from,
        from - NOTCH,
        from - NOTCH,
        from - NOTCH * 2,
        from - NOTCH * 2,
        to,
      ],
      {
        duration: 0.45,
        times: [0, 0.01, 0.33, 0.34, 0.66, 0.67],
        ease: "linear",
      },
    );
    return () => controls.stop();
  }, [tick, y]);

  return (
    <div className="relative flex size-full items-center justify-center gap-6 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Feed y={y} />
      <Graph smooth={false} />
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const y = useMotionValue(targetAt(tick));

  useEffect(() => {
    const to = targetAt(tick);
    if (reduce) {
      y.set(to);
      return;
    }
    const back = to > y.get();
    // lerp ≈ 0.1 behaves like an exponential ease-out over about 1.2s.
    const controls = animate(y, to, {
      duration: back ? 1 : 1.2,
      ease: back ? [0.65, 0, 0.35, 1] : [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [tick, reduce, y]);

  return (
    <div className="relative flex size-full items-center justify-center gap-6 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Feed y={y} />
      <Graph smooth />
    </div>
  );
}

export const smoothScrollExample: SkillExample = {
  Before,
  After,
  caption:
    "The same feed scrolled by the same wheel gestures: native notches versus a tuned Lenis glide.",
  rules: [
    "lerp around 0.1: an eased glide that still tracks the wheel",
    "Programmatic scrollTo: about 1s with an in-out ease",
    "One raf loop shared with motion, no stacked smoothing",
    "Off on touch and reduced motion, where native wins",
  ],
  controls: ["play"],
};
