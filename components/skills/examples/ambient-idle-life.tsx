"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ------------------------------------------------------------- model */

const LANES = ["Status", "Deploy", "Quote", "Regions"] as const;
type Lane = 0 | 1 | 2 | 3;

/** Beats shown in the timeline (one beat = one tick, 1.6s). */
const WINDOW = 12;

/**
 * The skill's schedule: one lane per beat at most, never the same lane twice
 * in a row, and uneven rests between (-1 = nothing moves).
 */
const SCHEDULE: ReadonlyArray<Lane | -1> = [
  0, -1, 2, -1, -1, 1, 3, -1, 0, -1, 2, -1, 1, -1, -1, 3,
];

const QUOTES = [
  "“Shipped it in an afternoon.”",
  "“Our on-call got quiet.”",
  "“Finally, boring deploys.”",
] as const;

/** Which lanes move on a given beat. */
type Policy = (beat: number) => ReadonlySet<Lane>;

const EVERYTHING: Policy = () => new Set<Lane>([0, 1, 2, 3]);
const ONE_AT_A_TIME: Policy = (beat) => {
  const lane =
    SCHEDULE[((beat % SCHEDULE.length) + SCHEDULE.length) % SCHEDULE.length];
  return new Set<Lane>(lane === -1 ? [] : [lane]);
};

/* ----------------------------------------------------------- widgets */

function Widget({
  title,
  meta,
  live,
  onHover,
  children,
}: {
  title: string;
  meta?: string;
  live: boolean;
  onHover?: (on: boolean) => void;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      onPointerEnter={() => onHover?.(true)}
      onPointerLeave={() => onHover?.(false)}
      className={cn(
        "flex h-[4.5rem] flex-col justify-between rounded-xl bg-white px-3 py-2.5 smooth-shadow-ring-sm smooth-ring-black/[0.06] transition-shadow duration-500 dark:bg-neutral-900 dark:smooth-ring-white/10",
        live && "smooth-ring-indigo-500/40 dark:smooth-ring-indigo-400/40",
      )}
    >
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-neutral-900 dark:text-neutral-100">
          {title}
        </span>
        {meta && (
          <span className="text-neutral-400 dark:text-neutral-500">{meta}</span>
        )}
      </div>
      {children}
    </div>
  );
}

/** A status dot whose ring pings once per beat it is given. */
function StatusBody({
  beat,
  live,
  loop,
}: {
  beat: number;
  live: boolean;
  loop: boolean;
}): React.ReactElement {
  return (
    <span className="flex items-center gap-2 text-[11px] text-neutral-600 dark:text-neutral-300">
      <span className="relative flex size-2">
        {live && (
          <motion.span
            key={beat}
            className="absolute inset-0 rounded-full bg-emerald-500"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: loop ? 2.6 : 2.2, opacity: 0 }}
            transition={{ duration: loop ? 0.8 : 1.4, ease: "easeOut" }}
          />
        )}
        <span className="relative size-2 rounded-full bg-emerald-500" />
      </span>
      Operational
    </span>
  );
}

/** A hairline that sweeps once along the card. */
function DeployBody({
  beat,
  live,
  loop,
}: {
  beat: number;
  live: boolean;
  loop: boolean;
}): React.ReactElement {
  return (
    <div className="grid gap-1.5">
      <span className="text-[11px] text-neutral-600 dark:text-neutral-300">
        Built 2m ago
      </span>
      <span className="relative h-px overflow-hidden bg-neutral-100 dark:bg-white/10">
        {live && (
          <motion.span
            key={beat}
            className="absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-indigo-500 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{
              duration: loop ? 0.7 : 1.4,
              ease: loop ? "linear" : [0.65, 0, 0.35, 1],
            }}
          />
        )}
      </span>
    </div>
  );
}

/** A quote that advances only on its own beats. */
function QuoteBody({
  index,
  still,
}: {
  index: number;
  still: boolean;
}): React.ReactElement {
  return (
    <span className="relative block h-4 overflow-hidden text-[11px] text-neutral-700 dark:text-neutral-200">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          className="absolute inset-0 truncate"
          initial={still ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={still ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {QUOTES[index % QUOTES.length]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Region dots; on a beat a few of them re-roll. */
function RegionsBody({
  beat,
  live,
  loop,
}: {
  beat: number;
  live: boolean;
  loop: boolean;
}): React.ReactElement {
  return (
    <span className="grid w-fit grid-cols-12 gap-1">
      {Array.from({ length: 24 }, (_, i) => {
        // Deterministic per beat and cell: SSR-safe, no Math.random in render.
        const lit = live
          ? (i * 7 + beat * 13) % (loop ? 3 : 5) === 0
          : i % 5 === 0;
        return (
          <span
            key={i}
            className={cn(
              "size-1.5 rounded-full transition-colors",
              loop ? "duration-200" : "duration-700",
              lit
                ? "bg-indigo-500 dark:bg-indigo-400"
                : "bg-neutral-200 dark:bg-white/10",
            )}
          />
        );
      })}
    </span>
  );
}

/* ---------------------------------------------------------- timeline */

/** Lanes of the last WINDOW beats: a filled cell means that widget moved. */
function Timeline({
  beat,
  policy,
  hovered,
}: {
  beat: number;
  policy: Policy;
  hovered: Lane | null;
}): React.ReactElement {
  const beats = Array.from({ length: WINDOW }, (_, i) => beat - WINDOW + 1 + i);
  return (
    <div className="rounded-xl bg-white px-3 py-2.5 smooth-shadow-ring-sm smooth-ring-black/[0.06] dark:bg-neutral-900 dark:smooth-ring-white/10">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-neutral-400 uppercase dark:text-neutral-500">
        <span>What moved, per beat</span>
        <span>now →</span>
      </div>
      <div className="grid gap-1">
        {LANES.map((name, lane) => (
          <div
            key={name}
            className="grid grid-cols-[3.5rem_1fr] items-center gap-2"
          >
            <span className="text-[10px] text-neutral-500 dark:text-neutral-400">
              {name}
            </span>
            <div
              className="grid gap-0.5"
              style={{
                gridTemplateColumns: `repeat(${WINDOW}, minmax(0, 1fr))`,
              }}
            >
              {beats.map((b, i) => {
                const now = i === WINDOW - 1;
                const on =
                  (now && hovered === lane) ||
                  (b >= 0 && policy(b).has(lane as Lane));
                return (
                  <span
                    key={b}
                    className={cn(
                      "h-2 rounded-[2px]",
                      on
                        ? now
                          ? "bg-indigo-500 dark:bg-indigo-400"
                          : "bg-indigo-500/50 dark:bg-indigo-400/50"
                        : "bg-neutral-100 dark:bg-white/[0.05]",
                    )}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- scene */

function Scene({
  tick,
  policy,
  loop,
}: {
  tick: number;
  policy: Policy;
  loop: boolean;
}): React.ReactElement {
  const reduce = !!useReducedMotion();
  const [hovered, setHovered] = useState<Lane | null>(null);
  const beat = tick;
  // Hover hands the slot to that widget; reduced motion keeps everything still.
  const active: ReadonlySet<Lane> = reduce
    ? new Set()
    : hovered !== null && !loop
      ? new Set([hovered])
      : policy(beat);

  // The quote advances once per beat it is given. Both policies repeat every
  // SCHEDULE.length beats, so count one period instead of every past beat.
  const period = SCHEDULE.length;
  const rem = (beat + 1) % period;
  let perPeriod = 0;
  let partial = 0;
  for (let b = 0; b < period; b++) {
    if (!policy(b).has(2)) continue;
    perPeriod++;
    if (b < rem) partial++;
  }
  const quote = Math.floor((beat + 1) / period) * perPeriod + partial;

  const hover = (lane: Lane) => (on: boolean) => setHovered(on ? lane : null);

  return (
    <div className="flex size-full flex-col justify-center gap-3 bg-neutral-50 px-5 dark:bg-neutral-950">
      <div className="grid grid-cols-2 gap-2.5">
        <Widget title="API" meta="30d" live={active.has(0)} onHover={hover(0)}>
          <StatusBody beat={beat} live={active.has(0)} loop={loop} />
        </Widget>
        <Widget
          title="Deploy"
          meta="main"
          live={active.has(1)}
          onHover={hover(1)}
        >
          <DeployBody beat={beat} live={active.has(1)} loop={loop} />
        </Widget>
        <Widget title="Customers" live={active.has(2)} onHover={hover(2)}>
          <QuoteBody index={quote} still={reduce} />
        </Widget>
        <Widget
          title="Regions"
          meta="24 nodes"
          live={active.has(3)}
          onHover={hover(3)}
        >
          <RegionsBody beat={beat} live={active.has(3)} loop={loop} />
        </Widget>
      </div>
      <Timeline
        beat={beat}
        policy={reduce ? () => new Set() : policy}
        hovered={loop ? null : hovered}
      />
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return <Scene tick={tick} policy={EVERYTHING} loop />;
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return <Scene tick={tick} policy={ONE_AT_A_TIME} loop={false} />;
}

export const ambientIdleLifeExample: SkillExample = {
  Before,
  After,
  caption:
    "Four live widgets and a timeline of what moved on each beat. Hover a widget to hand it the slot.",
  rules: [
    "One ambient element at a time, never the same one twice in a row",
    "Uneven rests between beats, so nothing pulses in sync",
    "Each motion is slow and plays once, then the widget rests",
    "Hover takes over the slot; reduced motion is fully still",
  ],
  controls: ["play"],
};
