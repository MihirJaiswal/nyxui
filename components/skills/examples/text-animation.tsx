"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ------------------------------------------------------------- shared */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ----------------------------------------------------------- scramble */

const LABELS = [
  "STATUS: DEPLOYING",
  "STATUS: BUILDING",
  "STATUS: LIVE 200",
] as const;
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";

function glyphFor(c: string): string {
  if (c >= "0" && c <= "9") return DIGITS[(Math.random() * 10) | 0];
  if (c >= "A" && c <= "Z") return UPPER[(Math.random() * 26) | 0];
  return c;
}

/** Monospace scramble: 40ms cadence, shuffled settle order, eased count. */
function Scramble({
  text,
  still,
}: {
  text: string;
  still: boolean;
}): React.ReactElement {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (still) return;
    const order = Array.from(text, (_, i) => i).filter((i) =>
      /[A-Z0-9]/.test(text[i]),
    );
    for (let i = order.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [order[i], order[j]] = [order[j], order[i]];
    }
    const start = performance.now();
    const step = (): void => {
      const t = Math.min(1, (performance.now() - start) / 800);
      const settled = new Set(
        order.slice(0, Math.floor(t * t * order.length * 1.15)),
      );
      setOut(
        Array.from(text, (c, i) => (settled.has(i) ? c : glyphFor(c))).join(""),
      );
      if (t >= 1) window.clearInterval(id);
    };
    const id = window.setInterval(step, 40);
    step();
    return () => window.clearInterval(id);
  }, [text, still]);

  return (
    <span className="font-mono text-xl tracking-wide whitespace-pre text-neutral-800 dark:text-neutral-200">
      <span className="sr-only">{text}</span>
      <span aria-hidden>{still ? text : out}</span>
    </span>
  );
}

/* -------------------------------------------------------------- morph */

const MORPH_WORDS = ["Design", "Deploy", "Debug", "Delight"] as const;

interface MorphState {
  text: string;
  keys: string[];
  nextId: number;
}

/** Letters shared with the previous word (by LCS) keep their keys. */
function morph(prev: MorphState, text: string): MorphState {
  const a = Array.from(prev.text);
  const b = Array.from(text);
  const dp = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] =
        a[i] === b[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const keys = new Array<string>(b.length).fill("");
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) keys[j++] = prev.keys[i++];
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  let nextId = prev.nextId;
  return { text, keys: keys.map((k) => k || `g${nextId++}`), nextId };
}

function Morph({
  text,
  still,
}: {
  text: string;
  still: boolean;
}): React.ReactElement {
  const [state, setState] = useState<MorphState>(() => ({
    text,
    keys: Array.from(text, (_, i) => `g${i}`),
    nextId: text.length,
  }));
  if (state.text !== text) setState(morph(state, text));
  const t = still
    ? { duration: 0 }
    : { duration: 0.38, ease: [0.19, 1, 0.22, 1] as const };

  return (
    <span className="inline-flex text-5xl font-semibold tracking-[-0.04em] text-neutral-900 dark:text-neutral-50">
      <span className="sr-only">{text}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        {Array.from(state.text, (c, i) => {
          const hidden = still
            ? { opacity: 0 }
            : { opacity: 0, filter: "blur(4px)", scale: 0.85 };
          return (
            <motion.span
              key={state.keys[i]}
              aria-hidden
              layout={still ? false : "position"}
              className="inline-block whitespace-pre"
              initial={hidden}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={hidden}
              transition={still ? t : { ...t, delay: i * 0.02 }}
            >
              {c}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </span>
  );
}

/* ------------------------------------------------------- rotating word */

const ROTATE_WORDS = ["designers", "founders", "engineers"] as const;

function Rotator({
  index,
  still,
}: {
  index: number;
  still: boolean;
}): React.ReactElement {
  const word = ROTATE_WORDS[index];
  return (
    <p className="text-3xl leading-[1.4] font-semibold tracking-[-0.03em] text-neutral-900 dark:text-neutral-50">
      <span className="sr-only">Built for {word}</span>
      <span aria-hidden>Built for </span>
      <span
        aria-hidden
        className="relative inline-flex h-[1.4em] overflow-hidden align-top"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={word}
            className="inline-block text-indigo-600 dark:text-indigo-400"
            initial={still ? { opacity: 0 } : { y: "100%" }}
            animate={still ? { opacity: 1 } : { y: "0%" }}
            exit={still ? { opacity: 0 } : { y: "-100%" }}
            transition={
              still ? { duration: 0 } : { duration: 0.45, ease: EASE }
            }
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

/* ---------------------------------------------------------- typewriter */

const PROMPT = "Make the header sticky, then blur it.";

/** Varied rhythm: quick letters, a breath at commas, a pause at the end. */
function delayFor(c: string, i: number): number {
  if (c === ",") return 220;
  if (c === " ") return 26;
  return 34 + ((i * 37) % 30); // deterministic jitter, SSR-safe
}

function Typewriter({
  run,
  still,
}: {
  run: number;
  still: boolean;
}): React.ReactElement {
  const [count, setCount] = useState(still ? PROMPT.length : 0);

  useEffect(() => {
    if (still) {
      setCount(PROMPT.length);
      return;
    }
    setCount(0);
    let i = 0;
    let id = 0;
    const next = (): void => {
      i += 1;
      setCount(i);
      if (i < PROMPT.length)
        id = window.setTimeout(next, delayFor(PROMPT[i], i));
    };
    id = window.setTimeout(next, 250);
    return () => window.clearTimeout(id);
  }, [run, still]);

  const done = count >= PROMPT.length;

  return (
    <p className="relative max-w-[24ch] text-xl leading-8 text-neutral-700 dark:text-neutral-300">
      <span className="sr-only">{PROMPT}</span>
      {/* Reserve the final box; type over it. */}
      <span aria-hidden className="invisible">
        {PROMPT}
      </span>
      <span aria-hidden className="absolute inset-0">
        {PROMPT.slice(0, count)}
        <span
          className={cn(
            "ml-px inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-indigo-500 dark:bg-indigo-400",
            done && "motion-safe:animate-[caret_1s_steps(1)_infinite]",
          )}
        />
      </span>
    </p>
  );
}

/* ------------------------------------------------------------ shimmer */

function Shimmer({ still }: { still: boolean }): React.ReactElement {
  return (
    <span
      className={cn(
        "text-xl font-medium",
        still
          ? "text-neutral-500 dark:text-neutral-400"
          : "animate-[shimmer_2s_linear_infinite] bg-[linear-gradient(90deg,var(--sh-base)_0%,var(--sh-base)_40%,var(--sh-peak)_50%,var(--sh-base)_60%,var(--sh-base)_100%)] bg-[length:250%_100%] bg-clip-text text-transparent [--sh-base:rgb(163_163_163)] [--sh-peak:rgb(23_23_23)] dark:[--sh-base:rgb(115_115_115)] dark:[--sh-peak:rgb(245_245_245)]",
      )}
    >
      Thinking through 14 files…
    </span>
  );
}

/* ------------------------------------------------------------ marker */

function Marker({
  run,
  still,
}: {
  run: number;
  still: boolean;
}): React.ReactElement {
  return (
    <p className="max-w-[22ch] text-2xl leading-snug font-medium tracking-[-0.02em] text-neutral-800 dark:text-neutral-200">
      Ship it, then{" "}
      {/* A background sweep, not a positioned bar: it follows the phrase across line breaks. */}
      <motion.mark
        key={run}
        className="bg-transparent bg-[linear-gradient(var(--mk),var(--mk))] bg-no-repeat px-0.5 text-inherit [--mk:rgb(252_211_77/0.6)] [box-decoration-break:clone] dark:[--mk:rgb(251_191_36/0.3)]"
        style={{ backgroundPosition: "0 88%" }}
        initial={still ? false : { backgroundSize: "0% 55%" }}
        animate={{ backgroundSize: "100% 55%" }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
      >
        measure what changed
      </motion.mark>
      .
    </p>
  );
}

/* -------------------------------------------------------------- After */

const EFFECTS = [
  "Scramble",
  "Morph",
  "Rotating word",
  "Typewriter",
  "Shimmer",
  "Marker",
] as const;

/** Ticks each effect holds the stage (about 4.8s). */
const HOLD = 3;

function Stage({
  index,
  local,
  cycle,
  still,
}: {
  index: number;
  /** Ticks since this effect took the stage. */
  local: number;
  cycle: number;
  still: boolean;
}): React.ReactElement {
  switch (index) {
    case 0:
      return <Scramble text={LABELS[local % LABELS.length]} still={still} />;
    case 1:
      return (
        <Morph text={MORPH_WORDS[local % MORPH_WORDS.length]} still={still} />
      );
    case 2:
      return <Rotator index={local % ROTATE_WORDS.length} still={still} />;
    case 3:
      return <Typewriter run={cycle} still={still} />;
    case 4:
      return <Shimmer still={still} />;
    default:
      return <Marker run={cycle} still={still} />;
  }
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const still = !!useReducedMotion();
  // Clicking an effect jumps to it; autoplay continues from there.
  const [jump, setJump] = useState<{ index: number; at: number } | null>(null);
  const base = jump ? jump.index * HOLD - jump.at : 0;
  const t = Math.max(0, tick + base);
  const cycle = Math.floor(t / HOLD);
  const index = cycle % EFFECTS.length;
  const local = t % HOLD;

  return (
    <div className="@container relative size-full overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <style>{`@keyframes shimmer{from{background-position:100% 0}to{background-position:0 0}}@keyframes caret{50%{opacity:0}}`}</style>
      <div className="grid size-full @lg:grid-cols-[12rem_1fr]">
        {/* Index of effects: the active one carries a progress line. */}
        <ol className="hidden flex-col justify-center gap-0.5 border-r border-neutral-200/70 px-4 @lg:flex dark:border-white/[0.06]">
          {EFFECTS.map((name, i) => {
            const active = i === index;
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => setJump({ index: i, at: tick })}
                  className={cn(
                    "relative flex w-full items-baseline gap-3 overflow-hidden rounded-md px-2.5 py-2 text-left text-[13px] transition-colors",
                    active
                      ? "text-neutral-900 dark:text-neutral-50"
                      : "text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300",
                  )}
                >
                  <span className="font-mono text-[10px] tabular-nums opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {name}
                  {active && (
                    <motion.span
                      key={cycle}
                      aria-hidden
                      className="absolute bottom-0 left-2.5 h-px origin-left bg-neutral-900 dark:bg-neutral-100"
                      style={{ right: "0.625rem" }}
                      initial={{ scaleX: still ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: still ? 0 : HOLD * 1.6,
                        ease: "linear",
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative flex min-w-0 items-center justify-center px-8">
          <span className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase @lg:hidden dark:text-neutral-500">
            {EFFECTS[index]}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={
                still
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={
                still
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, filter: "blur(4px)" }
              }
              transition={{ duration: 0.3, ease: EASE }}
            >
              <Stage index={index} local={local} cycle={cycle} still={still} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export const textAnimationExample: SkillExample = {
  After,
  caption:
    "Six text effects, one at a time. Pick one from the list to jump to it.",
  rules: [
    "Scramble at a 40ms cadence in monospace, case preserved",
    "Morphs keep shared letters mounted with LCS keys",
    "Typewriter reserves its box; caret blinks only when idle",
    "Shimmer runs only while pending; the marker draws once",
  ],
  controls: ["play"],
};
