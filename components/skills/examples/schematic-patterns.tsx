"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/** Replay the assembly every few ticks so a static glance still shows it. */
const CYCLE = 6;

const HEX_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 32'%3E%3Cpath d='M14 1L27 8.5V23.5L14 31L1 23.5V8.5Z' fill='none' stroke='white' stroke-width='1.4'/%3E%3C/svg%3E")`;

const PLOT = [0.8, 0, 0.2, 1] as const;
const OUT = [0.22, 1, 0.36, 1] as const;

function Hatch({ className }: { className?: string }): React.ReactElement {
  const id = `hatch-${useId().replace(/:/g, "")}`;
  return (
    <svg aria-hidden className={className} width="100%" height="100%">
      <defs>
        <clipPath id={`${id}-tile`}>
          <rect width="4" height="4" />
        </clipPath>
        <pattern id={id} patternUnits="userSpaceOnUse" width="4" height="4">
          <g
            clipPath={`url(#${id}-tile)`}
            stroke="currentColor"
            strokeWidth="0.5"
          >
            <path d="M1 -1L5 3" />
            <path d="M-1 1L3 5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const cycle = Math.floor(tick / CYCLE);
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-white bg-[linear-gradient(#0003_1px,transparent_1px),linear-gradient(90deg,#0003_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-neutral-950 dark:bg-[linear-gradient(#fff3_1px,transparent_1px),linear-gradient(90deg,#fff3_1px,transparent_1px)]">
      <div className="absolute size-56 rounded-full bg-violet-500/40 blur-3xl" />
      <motion.div
        key={cycle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative size-56"
      >
        <div className="absolute inset-0 rounded-full border-2 border-neutral-800 dark:border-neutral-200" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-violet-500 [animation-duration:2s]" />
        <div className="absolute inset-10 rounded-full border-2 border-neutral-800 bg-white dark:border-neutral-200 dark:bg-neutral-900" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="text-xs font-bold text-neutral-900 dark:text-white">
            CORE-01
          </span>
          <div className="flex h-6 items-end gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="h-full w-1.5 origin-bottom animate-pulse bg-violet-500"
              />
            ))}
          </div>
          <span className="text-xs font-bold text-neutral-900 dark:text-white">
            ONLINE
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const BARS = [
  { d: 5, delay: 0 },
  { d: 7, delay: 0.2 },
  { d: 5, delay: 1 },
  { d: 7, delay: 0.3 },
  { d: 6, delay: 0.7 },
  { d: 5, delay: 0.5 },
  { d: 6, delay: 0.6 },
  { d: 7, delay: 0.2 },
] as const;

function Label({
  children,
  className,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  reduce: boolean;
}): React.ReactElement {
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        "absolute font-mono text-[8px] tracking-[0.14em] text-neutral-500 uppercase dark:text-neutral-500",
        className,
      )}
    >
      {children}
    </motion.span>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const cycle = Math.floor(tick / CYCLE);
  const digit = tick % 4;
  const loop = (duration: number, delay = 0) =>
    reduce
      ? undefined
      : { duration, delay, ease: "linear" as const, repeat: Infinity };

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {/* faint dot field, vignetted */}
      <div
        aria-hidden
        className="absolute inset-0 text-neutral-400/35 [background-image:radial-gradient(currentColor_0.6px,transparent_0.6px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] dark:text-neutral-600/40"
      />

      <motion.div key={cycle} aria-hidden className="relative h-64 w-80">
        {/* hatch panels wipe in */}
        <motion.div
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.2, ease: PLOT, delay: 0.3 }}
          className="absolute top-6 left-2 h-20 w-24"
        >
          <Hatch className="text-neutral-400/50 dark:text-neutral-600/60" />
        </motion.div>
        <motion.div
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.2, ease: PLOT, delay: 0.5 }}
          className="absolute right-4 bottom-4 h-16 w-28 -scale-x-100"
        >
          <Hatch className="text-neutral-400/50 dark:text-neutral-600/60" />
        </motion.div>

        {/* big disc + slow dashed ring */}
        <motion.div
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: OUT }}
          className="absolute top-1/2 left-1/2 size-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-200/60 dark:bg-white/[0.04]"
        />
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute top-1/2 left-1/2 size-60 -translate-x-1/2 -translate-y-1/2 text-neutral-300 dark:text-neutral-700"
          initial={reduce ? false : { opacity: 0, rotate: 0 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
          transition={{
            opacity: { duration: 0.6, delay: 0.4 },
            rotate: loop(120, 1.5),
          }}
        >
          <circle
            cx="100"
            cy="100"
            r="98"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="2 4 8 4"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* inner disc */}
        <motion.div
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: OUT, delay: 0.15 }}
          className="absolute top-1/2 left-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white smooth-shadow-ring-xs smooth-ring-black/5 dark:bg-neutral-900"
        />

        {/* hex with a light sweeping its outline */}
        <div className="absolute top-1/2 left-1/2 size-9 -translate-x-1/2 -translate-y-[60%]">
          <div
            className="absolute inset-0 bg-neutral-300 dark:bg-neutral-700"
            style={{
              maskImage: HEX_MASK,
              WebkitMaskImage: HEX_MASK,
              maskSize: "100% 100%",
            }}
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              maskImage: HEX_MASK,
              WebkitMaskImage: HEX_MASK,
              maskSize: "100% 100%",
            }}
          >
            <motion.div
              className="absolute -inset-1/2 bg-[conic-gradient(transparent_0_68%,var(--color-brand)_92%,transparent)]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={loop(4, 1.5)}
            />
          </div>
        </div>

        {/* rolling counter under the hex */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute top-[58%] left-1/2 flex -translate-x-1/2 font-mono text-[9px] tracking-[0.14em] text-neutral-500"
        >
          FX2
          <span className="relative inline-block h-[1.2em] overflow-hidden text-transparent tabular-nums">
            8
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col text-neutral-500"
              animate={{ y: `-${digit * 25}%` }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 30 }
              }
            >
              {["4", "5", "6", "7"].map((d) => (
                <span key={d} className="h-[1.2em] leading-[1.2em]">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        </motion.div>

        {/* desynced bars */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="absolute top-10 right-8 flex h-5 items-end gap-[2px]"
        >
          {BARS.map((b, i) => (
            <span
              key={i}
              className="relative h-full w-px bg-neutral-200 dark:bg-neutral-800"
            >
              <motion.span
                className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-neutral-400 dark:bg-neutral-500"
                initial={{ scaleY: 0.4 }}
                animate={
                  reduce
                    ? { scaleY: 0.5 }
                    : { scaleY: [0.35, 0.7, 0.25, 0.75, 0.15, 0.5, 0.35] }
                }
                transition={loop(b.d, b.delay)}
              />
            </span>
          ))}
        </motion.div>

        {/* ruler */}
        <motion.div
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: PLOT, delay: 0.2 }}
          className="absolute top-4 bottom-4 left-0 w-1.5 origin-top border-l border-neutral-300 [background-image:linear-gradient(currentColor_0.5px,transparent_0.5px)] [background-size:100%_8px] text-neutral-300 dark:border-neutral-700 dark:text-neutral-700"
        />

        <Label className="top-3 left-3" delay={0.8} reduce={reduce}>
          H1
        </Label>
        <Label className="top-9 right-8" delay={0.9} reduce={reduce}>
          CL20
        </Label>
        <Label className="right-6 bottom-1" delay={1} reduce={reduce}>
          DB15
        </Label>
        <Label
          className="top-1/2 left-3 -translate-y-1/2 -rotate-90"
          delay={0.8}
          reduce={reduce}
        >
          GRP
        </Label>
      </motion.div>
    </div>
  );
}

export const schematicPatternsExample: SkillExample = {
  Before,
  After,
  caption: "A hero schematic. Watch how the right side assembles, then idles.",
  rules: [
    "Hairline hatch and dots, fainter than any text",
    "Hold-then-reveal wipes on a hard in-out curve",
    "A 2 4 8 4 ring at 120s, a light sweeping a masked outline",
    "Idle loops with different durations so nothing pulses in sync",
  ],
  controls: ["play"],
};
