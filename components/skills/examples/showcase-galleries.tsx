"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

interface Work {
  title: string;
  kind: string;
  /** Accent gradient for the fake hero band. */
  hero: string;
  /** Accent for small UI chips inside the fake page. */
  chip: string;
}

const WORKS: Work[] = [
  {
    title: "Atlas Freight",
    kind: "Logistics",
    hero: "from-indigo-400 to-violet-500",
    chip: "bg-indigo-400",
  },
  {
    title: "Moss & Co",
    kind: "Commerce",
    hero: "from-emerald-300 to-teal-500",
    chip: "bg-emerald-400",
  },
  {
    title: "Tidewell",
    kind: "Fintech",
    hero: "from-sky-300 to-indigo-500",
    chip: "bg-sky-400",
  },
  {
    title: "Paperlane",
    kind: "Editorial",
    hero: "from-amber-200 to-orange-400",
    chip: "bg-amber-400",
  },
  {
    title: "Quillby",
    kind: "AI tools",
    hero: "from-violet-300 to-fuchsia-500",
    chip: "bg-violet-400",
  },
  {
    title: "Northfold",
    kind: "Agency",
    hero: "from-rose-300 to-pink-500",
    chip: "bg-rose-400",
  },
];

const PAN_IN = { duration: 4, ease: [0.45, 0, 0.55, 1] } as const;
const PAN_OUT = { duration: 0.8, ease: [0.23, 1, 0.32, 1] } as const;
const FOCUS = { duration: 0.42, ease: [0.22, 1, 0.36, 1] } as const;

/** A full-page "screenshot" three frames tall, drawn with gradients and bars. */
function Shot({ work }: { work: Work }): React.ReactElement {
  const bar = "rounded-full bg-neutral-200 dark:bg-neutral-700";
  return (
    <div className="flex h-full flex-col gap-2 bg-white p-2 dark:bg-neutral-900">
      <div className="flex items-center gap-1">
        <span className={cn("size-1.5 rounded-full", work.chip)} />
        <span className={cn("h-1 w-6", bar)} />
        <span className="flex-1" />
        <span className={cn("h-1 w-3", bar)} />
        <span className={cn("h-1 w-3", bar)} />
      </div>
      <div
        className={cn(
          "flex flex-[3] flex-col justify-end gap-1 rounded-md bg-linear-to-br p-2",
          work.hero,
        )}
      >
        <span className="h-1.5 w-3/4 rounded-full bg-white/80" />
        <span className="h-1 w-1/2 rounded-full bg-white/60" />
      </div>
      <div className="grid flex-[2] grid-cols-3 gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="rounded bg-neutral-100 dark:bg-neutral-800"
          />
        ))}
      </div>
      <div className="flex flex-[2] flex-col justify-center gap-1">
        <span className={cn("h-1 w-full", bar)} />
        <span className={cn("h-1 w-5/6", bar)} />
        <span className={cn("h-1 w-2/3", bar)} />
      </div>
      <div className="flex flex-[3] gap-1">
        <span className={cn("flex-1 rounded-md opacity-70", work.chip)} />
        <span className="flex-1 rounded-md bg-neutral-100 dark:bg-neutral-800" />
      </div>
      <div className="grid flex-[2] grid-cols-2 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="rounded bg-neutral-100 dark:bg-neutral-800"
          />
        ))}
      </div>
      <div className="flex flex-1 items-center justify-between rounded bg-neutral-900 px-1.5 dark:bg-neutral-950">
        <span className="h-1 w-6 rounded-full bg-neutral-600" />
        <span className={cn("size-1.5 rounded-full", work.chip)} />
      </div>
    </div>
  );
}

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-5 dark:bg-neutral-950">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ Before */

function Before(): React.ReactElement {
  return (
    <Shell>
      <div className="grid w-full grid-cols-3 gap-3">
        {WORKS.map((w) => (
          <a
            key={w.title}
            href="#"
            onClick={(e) => e.preventDefault()}
            className="transition-opacity hover:opacity-80"
          >
            <div className="h-24 overflow-hidden rounded-md">
              <div className="h-[300%]">
                <Shot work={w} />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-neutral-700 dark:text-neutral-300">
              {w.title}
            </p>
          </a>
        ))}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

function Card({
  work,
  state,
  reduce,
  onHover,
}: {
  work: Work;
  state: "active" | "dimmed" | "idle";
  reduce: boolean;
  onHover: (on: boolean) => void;
}): React.ReactElement {
  const active = state === "active";
  return (
    <motion.article
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      animate={
        state === "dimmed"
          ? {
              opacity: 0.58,
              filter: reduce ? "none" : "blur(1.6px) saturate(0.7)",
            }
          : { opacity: 1, filter: reduce ? "none" : "blur(0px) saturate(1)" }
      }
      transition={FOCUS}
      className="group relative"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-xl smooth-shadow-ring-xs">
        <motion.div
          className="absolute inset-x-0 top-0 h-[300%]"
          animate={{ y: active && !reduce ? "-66.667%" : "0%" }}
          transition={active ? PAN_IN : PAN_OUT}
        >
          <Shot work={work} />
        </motion.div>
        {/* Scrim + meta rise on hover. */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: active ? 1 : 0 }}
          transition={FOCUS}
          className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent to-60%"
        />
        <motion.div
          initial={false}
          animate={{ opacity: active ? 1 : 0, y: active || reduce ? 0 : 8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-2 bottom-2 flex items-center justify-between text-[10px] font-medium text-white"
        >
          <span>{work.kind}</span>
          <span className="inline-flex items-center gap-0.5">
            View <ArrowUpRight className="size-3" aria-hidden />
          </span>
        </motion.div>
      </div>
      <h3 className="mt-2 flex items-baseline justify-between gap-2 text-xs">
        {/* Stretched link: the whole card is one target. */}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="truncate font-medium text-neutral-900 outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-indigo-500 dark:text-neutral-100"
        >
          {work.title}
        </a>
        <span className="shrink-0 text-[11px] font-normal text-neutral-500 dark:text-neutral-400">
          2026
        </span>
      </h3>
    </motion.article>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<number | null>(null);
  // Autoplay "hovers" a card for three ticks, rests for one, then moves on.
  const auto =
    reduce || tick % 4 === 3 ? null : Math.floor(tick / 4) % WORKS.length;
  const active = hovered ?? auto;

  return (
    <Shell>
      <div className="grid w-full grid-cols-3 gap-3">
        {WORKS.map((w, i) => (
          <Card
            key={w.title}
            work={w}
            reduce={reduce}
            state={
              active === null ? "idle" : active === i ? "active" : "dimmed"
            }
            onHover={(on) => setHovered(on ? i : null)}
          />
        ))}
      </div>
    </Shell>
  );
}

export const showcaseGalleriesExample: SkillExample = {
  Before,
  After,
  caption:
    "A work gallery. The focused card's full-page shot pans; the rest rack-focus away.",
  rules: [
    "Media first at one aspect ratio; the whole card is a stretched link",
    "Tall screenshots pan in slowly (4s) and snap back fast (0.8s)",
    "Siblings rack-focus: blur 1.6px, saturate 0.7, opacity 0.58",
    "Meta rises over a scrim only for the focused card",
  ],
  controls: ["play"],
};
