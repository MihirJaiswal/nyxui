"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const COMMAND = "git push origin main";
const CHAR_MS = 50;
const OPEN_EASE = [0.34, 1.3, 0.64, 1] as const;
const OUT_EASE = [0.22, 1, 0.36, 1] as const;

type Tone = "muted" | "text" | "accent" | "ok";

/** Invented project, plausible numbers. Each line is a list of toned segments. */
const LOG: ReadonlyArray<ReadonlyArray<readonly [string, Tone]>> = [
  [
    ["remote: ", "muted"],
    ["Building orbit-web@a41f9c2 ", "text"],
    ["(main)", "muted"],
  ],
  [
    ["  Installing dependencies ", "text"],
    ["1,204 pkgs in 6.2s", "muted"],
  ],
  [
    ["  Compiling ", "text"],
    ["38 routes", "accent"],
    [", 12 functions", "muted"],
  ],
  [
    ["  Generating static pages ", "text"],
    ["(24/24)", "muted"],
  ],
  [
    ["  Uploading to ", "text"],
    ["iad1 fra1 sin1", "accent"],
  ],
  [
    ["✓ ", "ok"],
    ["Ready in 41s", "ok"],
    ["  ·  orbit-web.app", "muted"],
  ],
];

/** Steps per loop: type, three log chunks, success, hold x2, fade out. */
const CYCLE = 8;
const LINES_AT_STEP = [0, 2, 4, 5, 6, 6, 6, 6] as const;

const TONE: Record<Tone, string> = {
  muted: "text-neutral-400 dark:text-neutral-500",
  text: "text-neutral-700 dark:text-neutral-300",
  accent: "text-sky-600 dark:text-sky-400",
  ok: "text-emerald-600 dark:text-emerald-400",
};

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

/** The feature card: real copy lives here, outside the decorative mockup. */
function Card({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="relative h-80 w-full max-w-md overflow-hidden rounded-2xl bg-neutral-100 smooth-shadow-ring-sm dark:bg-[linear-gradient(137deg,var(--color-neutral-900),var(--color-neutral-950))]">
      {/* Dark only: a 1px inset top highlight so the top edge catches light. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden rounded-[inherit] shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] dark:block"
      />
      <div className="relative z-10 p-6">
        <h3 className="text-sm font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
          Deploy on every push
        </h3>
        <p className="mt-1 max-w-60 text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">
          Push to main and a production build is live worldwide in under a
          minute.
        </p>
      </div>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Before */

function Before(): React.ReactElement {
  return (
    <Shell>
      <Card>
        <div className="absolute inset-x-6 top-24 bottom-6 rounded-lg bg-neutral-200 p-4 dark:bg-neutral-800">
          {["w-1/2", "w-3/4", "w-2/3", "w-5/6", "w-1/3"].map((w, i) => (
            <div
              key={i}
              className={cn(
                "mb-3 h-2.5 rounded bg-neutral-300 dark:bg-neutral-700",
                w,
              )}
            />
          ))}
        </div>
      </Card>
    </Shell>
  );
}

/* ----------------------------------------------------------------- After */

function Caret({ blink }: { blink: boolean }): React.ReactElement {
  return (
    <motion.span
      className="ml-px inline-block h-3.5 w-[7px] translate-y-[3px] bg-neutral-800 dark:bg-neutral-200"
      animate={blink ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
      transition={
        blink
          ? {
              duration: 1,
              times: [0, 0.5, 0.5, 1],
              ease: "linear",
              repeat: Infinity,
            }
          : { duration: 0 }
      }
    />
  );
}

/** Types the command at 50ms/char. Remount (key) to restart. */
function Command({
  still,
  caret,
}: {
  still: boolean;
  caret: boolean;
}): React.ReactElement {
  const [n, setN] = useState(still ? COMMAND.length : 0);

  useEffect(() => {
    if (still) return;
    const id = window.setInterval(
      () => setN((v) => Math.min(v + 1, COMMAND.length)),
      CHAR_MS,
    );
    const stop = window.setTimeout(
      () => window.clearInterval(id),
      CHAR_MS * (COMMAND.length + 1),
    );
    return () => {
      window.clearInterval(id);
      window.clearTimeout(stop);
    };
  }, [still]);

  const typing = n < COMMAND.length;
  return (
    <p className="text-neutral-800 dark:text-neutral-100">
      <span className="text-emerald-600 dark:text-emerald-400">
        ~/orbit-web
      </span>
      <span className="text-neutral-400 dark:text-neutral-500"> $ </span>
      {COMMAND.slice(0, n)}
      {/* Motion budget: the caret only shows while the command owns the stage. */}
      {caret && !still && <Caret blink={!typing} />}
    </p>
  );
}

function TitleBar(): React.ReactElement {
  return (
    <div className="flex h-8 items-center gap-2 bg-neutral-100/80 px-3 shadow-[inset_0_-1px_0_rgb(0_0_0/0.06)] dark:bg-white/[0.03] dark:shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]">
      {["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"].map((c) => (
        <span
          key={c}
          className={cn("size-3 rounded-full dark:bg-white/15", c)}
        />
      ))}
      <span className="ml-2 font-mono text-[11px] text-neutral-500">
        zsh — orbit-web
      </span>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const step = reduce ? CYCLE - 2 : tick % CYCLE;
  const run = reduce ? 0 : Math.floor(tick / CYCLE);
  const lines = LINES_AT_STEP[step];
  const closing = step === CYCLE - 1;

  return (
    <Shell>
      <Card>
        <AnimatePresence>
          <motion.div
            key={run}
            aria-hidden
            className="absolute top-24 left-6 w-[125%] overflow-hidden rounded-xl bg-white font-mono text-[11px] leading-[1.7] smooth-shadow-ring-md dark:bg-neutral-950"
            initial={
              reduce
                ? false
                : { opacity: 0, y: 12, scale: 0.97, filter: "blur(4px)" }
            }
            animate={
              closing
                ? { opacity: 0, y: 0, scale: 1, filter: "blur(0px)" }
                : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            }
            exit={{ opacity: 0 }}
            transition={
              closing
                ? { duration: 0.3, ease: OUT_EASE }
                : { duration: 0.3, ease: OPEN_EASE }
            }
            style={{ transformOrigin: "0% 0%" }}
          >
            <TitleBar />
            <div className="min-h-56 px-4 py-3">
              <Command still={reduce} caret={step === 0} />
              {LOG.slice(0, lines).map((segments, i) => (
                <motion.p
                  key={i}
                  className="whitespace-pre"
                  initial={
                    reduce ? false : { opacity: 0, y: 4, filter: "blur(2px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.22,
                    ease: OUT_EASE,
                    // Lines in the same chunk arrive 120ms apart.
                    delay: reduce
                      ? 0
                      : (i - LINES_AT_STEP[Math.max(0, step - 1)]) * 0.12,
                  }}
                >
                  {segments.map(([t, tone], j) => (
                    <span key={j} className={TONE[tone]}>
                      {t}
                    </span>
                  ))}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        {/* Fade into the card colour, not to black. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-100 to-transparent dark:from-neutral-950" />
      </Card>
    </Shell>
  );
}

export const productUiMockupsExample: SkillExample = {
  Before,
  After,
  caption:
    "A feature card for a deploy product: a typed push, streaming build log and a success line.",
  rules: [
    "Real chrome: 32px title bar, 12px dots 8px apart, neutral dots in dark",
    "Specific invented content instead of skeleton bars",
    "Cropped off two edges and faded into the card colour",
    "One thing moves at a time: type, then log chunks, then success, then hold",
  ],
  controls: ["play"],
};
