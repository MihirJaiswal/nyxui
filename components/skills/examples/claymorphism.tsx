"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { Check, Flame, Plane, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ---------------------------------------------------------------- data */

const GOAL = 1000;
const START = 640;
const STEP = 40;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const PAST_BARS = [26, 40, 18, 48, 30, 38] as const;

/** One deposit per autoplay tick (or per press); wraps after the goal. */
function useSavings(tick: number): {
  n: number;
  saved: number;
  streak: number;
  today: number;
  done: boolean;
  reduce: boolean;
  deposit: () => void;
} {
  const reduce = !!useReducedMotion();
  const [extra, setExtra] = useState(0);
  // Reduced motion: a settled, mid-way state with no autoplay.
  const n = (reduce ? 6 : tick) + extra;
  const step = n % 10;
  return {
    n,
    saved: START + step * STEP,
    streak: Math.min(7, 3 + step),
    today: Math.min(56, 12 + step * 5),
    done: step === 9,
    reduce,
    deposit: () => setExtra((e) => e + 1),
  };
}

/* ---------------------------------------------------------------- clay */

const ROUNDED = "ui-rounded, var(--font-sans), system-ui, sans-serif";

/**
 * Each tone sets its own fill, deep accent, ink, inner shade and drop
 * colour; the highlight is shared from the pane. Dark mode deepens the fill
 * and turns the drop into a coloured glow.
 */
const TONE = {
  lilac:
    "[--fill:#cfc1ff] [--deep:#7255f5] [--ink:#241657] [--lo:rgb(98_66_214/0.38)] [--drop:rgb(118_86_240/0.4)] dark:[--fill:#5b44c8] dark:[--deep:#d9cfff] dark:[--ink:#f6f3ff] dark:[--lo:rgb(16_6_60/0.6)] dark:[--drop:rgb(140_110_255/0.42)]",
  mint: "[--fill:#b6f0d1] [--deep:#22b573] [--ink:#0c3a26] [--lo:rgb(24_140_88/0.35)] [--drop:rgb(34_170_105/0.38)] dark:[--fill:#1d7f58] dark:[--deep:#8ff0c0] dark:[--ink:#effff6] dark:[--lo:rgb(0_36_20/0.6)] dark:[--drop:rgb(52_211_153/0.32)]",
  peach:
    "[--fill:#ffd2b8] [--deep:#ff7d45] [--ink:#4f1d08] [--lo:rgb(214_98_46/0.35)] [--drop:rgb(240_120_70/0.4)] dark:[--fill:#b9532c] dark:[--deep:#ffc4a6] dark:[--ink:#fff4ee] dark:[--lo:rgb(60_14_0/0.6)] dark:[--drop:rgb(255_130_80/0.35)]",
  butter:
    "[--fill:#ffd65c] [--deep:#f59e0b] [--ink:#3d2600] [--lo:rgb(196_128_0/0.45)] [--drop:rgb(240_170_20/0.45)] dark:[--fill:#f0b429] dark:[--lo:rgb(110_60_0/0.55)] dark:[--drop:rgb(250_190_40/0.4)]",
  pink: "[--fill:#ffb8d6] [--lo:rgb(220_70_140/0.38)] [--drop:rgb(240_90_150/0.4)] dark:[--fill:#d9488c] dark:[--lo:rgb(70_0_30/0.55)] dark:[--drop:rgb(255_100_170/0.4)]",
} as const;

/** Big surfaces: highlight top-left, shade bottom-right, tinted drop. */
const CLAY_LG =
  "inset 6px 6px 14px var(--hi), inset -8px -10px 18px var(--lo), 0 22px 36px -14px var(--drop), 0 6px 12px -6px var(--drop)";
/** Small parts: the same stack scaled down to about half. */
const CLAY_SM =
  "inset 3px 3px 6px var(--hi), inset -4px -5px 8px var(--lo), 0 8px 14px -6px var(--drop)";
/** A pressed-in well: the two insets swap corners. */
const GROOVE = "inset 4px 4px 8px var(--lo), inset -3px -3px 6px var(--hi)";

const lift = { type: "spring", stiffness: 400, damping: 22 } as const;
const squash = { type: "spring", stiffness: 500, damping: 15 } as const;

function ClayCard({
  tone,
  reduce,
  className,
  children,
}: {
  tone: keyof typeof TONE;
  reduce: boolean;
  className?: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
      transition={lift}
      className={cn(TONE[tone], "text-(--ink)", className)}
      style={{ background: "var(--fill)", boxShadow: CLAY_LG }}
    >
      {children}
    </motion.div>
  );
}

/** A chunky coin: radial body, inset rim, embossed star. */
function Coin({
  n,
  reduce,
}: {
  n: number;
  reduce: boolean;
}): React.ReactElement {
  return (
    <motion.div
      aria-hidden
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-5 right-3 z-10 [perspective:400px]"
    >
      <motion.div
        animate={{ rotateY: reduce ? 0 : n * 360, rotate: -12 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        className="relative grid size-[60px] place-items-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 28%, #fff4b8, #ffd23f 46%, #f2a30c)",
          boxShadow:
            "inset 4px 4px 8px rgb(255 255 255/0.75), inset -6px -7px 10px rgb(180 100 0/0.45), 0 16px 26px -8px rgb(245 158 11/0.6)",
        }}
      >
        <span
          className="absolute inset-[7px] rounded-full"
          style={{
            boxShadow:
              "inset 3px 3px 5px rgb(190 110 0/0.45), inset -2px -2px 4px rgb(255 255 255/0.6)",
          }}
        />
        <span className="drop-shadow-[1px_2px_0_rgb(190_110_0/0.5)]">
          <span
            className="block size-6 bg-[#fff1a6]"
            style={{
              clipPath:
                "polygon(50% 4%, 62% 35%, 95% 37%, 69% 58%, 78% 92%, 50% 73%, 22% 92%, 31% 58%, 5% 37%, 38% 35%)",
            }}
          />
        </span>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------------------------------------- after */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const { n, saved, streak, today, done, reduce, deposit } = useSavings(tick);
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const prev = useRef(n);

  // Every deposit, pressed or autoplayed, ends in a squash and a spring back.
  useEffect(() => {
    if (prev.current === n) return;
    prev.current = n;
    if (reduce || !scope.current) return;
    const el = scope.current;
    let live = true;
    void animate(el, { scaleX: 1.07, scaleY: 0.86 }, { duration: 0.08 }).then(
      () => {
        if (live) void animate(el, { scaleX: 1, scaleY: 1 }, squash);
      },
    );
    return () => {
      live = false;
    };
  }, [n, reduce, animate, scope]);

  const pct = saved / GOAL;

  return (
    <div
      className="@container relative flex size-full items-center justify-center overflow-hidden bg-[#f4effb] [--hi:rgb(255_255_255/0.8)] dark:bg-[#15111d] dark:[--hi:rgb(255_255_255/0.24)]"
      style={{ fontFamily: ROUNDED }}
    >
      {/* Soft coloured ambience so the tinted shadows have somewhere to land. */}
      <span className="absolute -bottom-24 -left-16 size-72 rounded-full bg-[#d9ccff] opacity-60 blur-3xl dark:bg-[#4b2fb0] dark:opacity-35" />
      <span className="absolute -top-24 -right-10 size-64 rounded-full bg-[#c9f5dc] opacity-60 blur-3xl dark:bg-[#0f6b48] dark:opacity-35" />

      <div className="relative grid w-full max-w-[560px] origin-center grid-cols-[1.08fr_1fr] gap-4 px-8 pt-3 @4xl:scale-[1.18]">
        <Coin n={n} reduce={reduce} />

        {/* Goal card */}
        <ClayCard
          tone="lilac"
          reduce={reduce}
          className="flex flex-col rounded-[32px] p-5"
        >
          <div className="flex items-center gap-3">
            <span
              className={cn(
                TONE.peach,
                "grid size-10 place-items-center rounded-2xl text-(--ink)",
              )}
              style={{ background: "var(--fill)", boxShadow: CLAY_SM }}
            >
              <Plane className="size-5" strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-[19px] leading-tight font-extrabold tracking-tight">
                Trip fund
              </p>
              <p className="text-[13px] font-semibold opacity-70">
                Goal $1,000
              </p>
            </div>
          </div>

          <div
            className="relative mx-auto my-3.5 grid size-[132px] place-items-center rounded-full bg-black/[0.04] dark:bg-black/20"
            style={{ boxShadow: GROOVE }}
          >
            <svg
              viewBox="0 0 132 132"
              className="absolute inset-0 -rotate-90 drop-shadow-[0_3px_4px_var(--drop)]"
            >
              <motion.circle
                cx="66"
                cy="66"
                r="57"
                fill="none"
                stroke="var(--deep)"
                strokeWidth="14"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: pct }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 120, damping: 18 }
                }
              />
            </svg>
            <div
              className="grid size-24 place-items-center rounded-full text-center"
              style={{ background: "var(--fill)", boxShadow: CLAY_SM }}
            >
              <div>
                <p className="text-[26px] leading-none font-black tracking-tight tabular-nums">
                  ${saved}
                </p>
                <p className="mt-1 text-[12px] font-bold opacity-70">
                  {done ? "Goal reached" : `${Math.round(pct * 100)}% saved`}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <motion.button
              ref={scope}
              type="button"
              onClick={deposit}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              transition={squash}
              className={cn(
                TONE.butter,
                "flex h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full text-[17px] font-extrabold text-(--ink) outline-none focus-visible:ring-4 focus-visible:ring-[#7255f5]/50",
              )}
              style={{ background: "var(--fill)", boxShadow: CLAY_LG }}
            >
              <span
                className="grid size-7 place-items-center rounded-full bg-white/70 [--lo:rgb(196_128_0/0.3)] [--drop:transparent]"
                style={{ boxShadow: CLAY_SM }}
              >
                <Plus className="size-4" strokeWidth={3.5} />
              </span>
              Add ${STEP}
            </motion.button>
            {!reduce && n > 0 && (
              <motion.span
                key={n}
                aria-hidden
                initial={{ opacity: 0, y: 4, scale: 0.6 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [4, -30, -36, -44],
                  scale: [0.6, 1.1, 1, 1],
                }}
                transition={{ duration: 1.1, times: [0, 0.3, 0.7, 1] }}
                className={cn(
                  TONE.mint,
                  "pointer-events-none absolute -top-3 left-1/2 -ml-6 w-12 rounded-full py-1 text-center text-[12px] font-black text-(--ink)",
                )}
                style={{ background: "var(--fill)", boxShadow: CLAY_SM }}
              >
                +${STEP}
              </motion.span>
            )}
          </div>
        </ClayCard>

        <div className="flex flex-col gap-4">
          {/* Streak card */}
          <ClayCard
            tone="mint"
            reduce={reduce}
            className="flex-1 rounded-[28px] p-4"
          >
            <p className="flex items-center gap-1.5 text-[13px] font-bold opacity-75">
              <Flame className="size-4" strokeWidth={2.5} /> Saving streak
            </p>
            <p className="mt-0.5 text-[24px] leading-tight font-black tracking-tight">
              {streak === 7 ? "Full week!" : `${streak} days`}
            </p>
            <div
              className="mt-2.5 flex gap-[5px]"
              role="list"
              aria-label={`${streak} of 7 days saved`}
            >
              {DAYS.map((d, i) => {
                const on = i < streak;
                return (
                  <motion.span
                    key={d}
                    role="listitem"
                    aria-label={`${d}: ${on ? "saved" : "not yet"}`}
                    initial={false}
                    animate={{ scale: on ? 1 : 0.88 }}
                    transition={reduce ? { duration: 0 } : squash}
                    className="grid h-8 w-[18px] place-items-center rounded-full"
                    style={
                      on
                        ? { background: "var(--deep)", boxShadow: CLAY_SM }
                        : { background: "rgb(0 0 0/0.05)", boxShadow: GROOVE }
                    }
                  >
                    {on && (
                      <Check
                        className="size-3 text-white dark:text-[#0c3a26]"
                        strokeWidth={4}
                      />
                    )}
                  </motion.span>
                );
              })}
            </div>
          </ClayCard>

          {/* Week card */}
          <ClayCard
            tone="peach"
            reduce={reduce}
            className="flex-1 rounded-[28px] p-4"
          >
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] font-bold opacity-75">This week</p>
              <p className="text-[18px] font-black tabular-nums">
                +${saved - 480}
              </p>
            </div>
            <div className="mt-2.5 flex justify-between" aria-hidden>
              {[...PAST_BARS, today].map((h, i) => (
                <div key={DAYS[i]} className="flex flex-col items-center gap-1">
                  {/* A sunken track with a clay bar rising inside it. */}
                  <span
                    className="relative flex h-12 w-[18px] items-end overflow-hidden rounded-full bg-black/[0.05] p-[3px] dark:bg-black/25"
                    style={{ boxShadow: GROOVE }}
                  >
                    <motion.span
                      initial={false}
                      animate={{ height: Math.max(10, (h / 56) * 42) }}
                      transition={reduce ? { duration: 0 } : squash}
                      className={cn(
                        "w-full rounded-full",
                        i === 6 && TONE.butter,
                      )}
                      style={{
                        background: i === 6 ? "var(--fill)" : "var(--deep)",
                        boxShadow: "inset 1.5px 1.5px 2px var(--hi)",
                      }}
                    />
                  </span>
                  <span className="text-[9px] font-bold opacity-60">
                    {DAYS[i][0]}
                  </span>
                </div>
              ))}
            </div>
          </ClayCard>
        </div>
      </div>
    </div>
  );
}

export const claymorphismExample: SkillExample = {
  After,
  caption:
    "A savings widget set: puffy clay cards, a squishy button and a coin that spins on every deposit.",
  rules: [
    "Two insets: white highlight top-left, tinted shade bottom-right",
    "Outer shadow tinted with the fill colour, never grey",
    "Radii 24–40px, dark ink on pastels, rounded heavy type",
    "Press squashes (0.96) and springs back at 500 / 15",
  ],
  controls: ["play"],
};
