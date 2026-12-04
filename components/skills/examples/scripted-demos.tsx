"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Check,
  CornerDownLeft,
  FileText,
  GitBranch,
  Rocket,
  Search,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SkillExample } from "./types";

const QUERY = "deploy preview";

const RESULTS = [
  { title: "Deploy preview", hint: "feat/search", Icon: Rocket },
  { title: "Promote preview to production", hint: "Action", Icon: GitBranch },
  { title: "Preview deployment settings", hint: "Settings", Icon: Settings },
  { title: "How preview URLs work", hint: "Docs", Icon: FileText },
] as const;

/* ------------------------------------------------------------ The script */

interface Point {
  x: number;
  y: number;
}

/** Typing: ~90–140ms per key, deterministic jitter, a longer beat at spaces. */
const TYPE_START = 1400;
const TYPE_TIMES: number[] = (() => {
  let t = TYPE_START;
  return [...QUERY].map((ch, i) => {
    t += ch === " " ? 230 : 90 + ((i * 37) % 5) * 12;
    return t;
  });
})();
const TYPE_END = TYPE_TIMES[TYPE_TIMES.length - 1];

const RESULTS_AT = TYPE_END + 250;
const STAGGER = 110;
const PICK_ARRIVE = RESULTS_AT + 1300;
const CLICKS = [1250, PICK_ARRIVE + 180];
const SELECT_AT = CLICKS[1] + 60;
const DONE_AT = SELECT_AT + 450;
const HOLD_MS = 3000;
const FADE_OUT = 400;
const FADE_IN = 300;
const LOOP_MS = SELECT_AT + HOLD_MS + FADE_OUT;

/** Card-relative waypoints. Layout is fixed, so the coordinates are stable. */
const ROW_Y = (i: number): number => 78 + i * 40;
const PATH: Array<Point & { t: number }> = [
  { t: 0, x: 300, y: 250 },
  { t: 300, x: 300, y: 250 },
  { t: 1100, x: 72, y: 32 },
  { t: 1500, x: 72, y: 32 },
  { t: 2100, x: 236, y: 50 },
  { t: RESULTS_AT + 600, x: 236, y: 50 },
  { t: PICK_ARRIVE, x: 132, y: ROW_Y(0) + 4 },
];

const easeInOut = (p: number): number =>
  p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;

function cursorAt(t: number): Point {
  const i = PATH.findIndex((w) => w.t > t);
  if (i === -1) return PATH[PATH.length - 1];
  if (i === 0) return PATH[0];
  const a = PATH[i - 1];
  const b = PATH[i];
  const p = (t - a.t) / (b.t - a.t);
  // x and y on slightly different curves give the path a gentle arc.
  return {
    x: a.x + (b.x - a.x) * easeInOut(p),
    y: a.y + (b.y - a.y) * easeInOut(Math.min(1, p * 1.08)),
  };
}

/* --------------------------------------------------------------- Clock */

function useTabHidden(): boolean {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const sync = (): void => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return hidden;
}

/** One rAF clock. Accumulates dt, so a paused demo resumes where it stopped. */
function useDemoClock(loopMs: number, running: boolean): number {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number): void => {
      const dt = Math.min(now - last, 64);
      last = now;
      setT((prev) => (prev + dt) % loopMs);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [loopMs, running]);
  return t;
}

/* ------------------------------------------------------------- Pieces */

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {children}
    </div>
  );
}

function Row({
  result,
  active,
  done,
  style,
}: {
  result: (typeof RESULTS)[number];
  active: boolean;
  done: boolean;
  style?: React.CSSProperties;
}): React.ReactElement {
  const { Icon } = result;
  return (
    <li
      style={style}
      className={cn(
        "flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-xs transition-colors duration-150",
        active
          ? "bg-indigo-50 text-indigo-950 dark:bg-indigo-500/15 dark:text-indigo-100"
          : "text-neutral-700 dark:text-neutral-300",
      )}
    >
      <Icon
        className={cn(
          "size-3.5 shrink-0",
          active ? "text-indigo-500" : "text-neutral-400 dark:text-neutral-500",
        )}
      />
      <span className="truncate font-medium">{result.title}</span>
      <span className="ml-auto flex shrink-0 items-center gap-1 text-[10px] text-neutral-400 dark:text-neutral-500">
        {done ? (
          <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-300">
            <Check className="size-3" /> Opened
          </span>
        ) : active ? (
          <CornerDownLeft className="size-3" />
        ) : (
          result.hint
        )}
      </span>
    </li>
  );
}

function Field({
  text,
  focused,
  caret,
}: {
  text: string;
  focused: boolean;
  caret: boolean;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex h-10 items-center gap-2 rounded-lg bg-neutral-100 px-3 text-sm transition-shadow duration-200 dark:bg-neutral-800/70",
        focused && "ring-2 ring-indigo-500/40",
      )}
    >
      <Search className="size-3.5 shrink-0 text-neutral-400" />
      {text ? (
        <span className="text-neutral-900 dark:text-neutral-100">{text}</span>
      ) : (
        <span className="text-neutral-400 dark:text-neutral-500">
          Search or run a command
        </span>
      )}
      {focused && (
        <span
          className={cn(
            "-ml-1.5 h-4 w-px bg-indigo-500",
            caret ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------- Before */

function Before(): React.ReactElement {
  const [step, setStep] = useState(0);

  // Uniform 100ms metronome; results pop all at once, then a hard snap back.
  useEffect(() => {
    const id = window.setInterval(
      () => setStep((s) => (s > QUERY.length + 20 ? 0 : s + 1)),
      100,
    );
    return () => window.clearInterval(id);
  }, []);

  const text = QUERY.slice(0, step);
  const showResults = step > QUERY.length + 3;
  const selected = step > QUERY.length + 8;

  return (
    <Shell>
      <div className="w-80 rounded-xl bg-white p-3 smooth-shadow-ring-lg dark:bg-neutral-900">
        <Field text={text} focused caret />
        {showResults && (
          <ul className="mt-2 flex flex-col gap-1">
            {RESULTS.map((r, i) => (
              <Row
                key={r.title}
                result={r}
                active={selected && i === 0}
                done={selected && i === 0}
              />
            ))}
          </ul>
        )}
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------- After */

function After(): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  const hidden = useTabHidden();
  const t = useDemoClock(LOOP_MS, inView && !hidden && !reduce);

  // Reduced motion: freeze on the finished frame.
  const now = reduce ? DONE_AT + 200 : t;
  const chars = TYPE_TIMES.filter((at) => at <= now).length;
  const shown = RESULTS.filter(
    (_, i) => now >= RESULTS_AT + i * STAGGER,
  ).length;
  const focused = now >= CLICKS[0];
  const typing = now >= TYPE_START && now < TYPE_END + 300;
  const caret = typing || Math.floor(now / 530) % 2 === 0;
  const hovering = now >= PICK_ARRIVE;
  const selected = now >= SELECT_AT;
  const done = now >= DONE_AT;
  const pressed = CLICKS.some((c) => now >= c && now < c + 150);

  // Loop seam: content fades out over 400ms and back in over 300ms.
  const fade = reduce
    ? 1
    : now > LOOP_MS - FADE_OUT
      ? (LOOP_MS - now) / FADE_OUT
      : Math.min(1, now / FADE_IN);
  const cursor = cursorAt(now);

  return (
    <Shell>
      <div ref={rootRef} className="relative">
        <p className="sr-only">
          Typing “deploy preview” in the command bar lists matching actions;
          choosing the first one opens the preview deployment.
        </p>
        <div
          aria-hidden
          inert
          className="relative h-64 w-80 rounded-xl bg-white p-3 smooth-shadow-ring-lg dark:bg-neutral-900"
        >
          <div style={{ opacity: fade }}>
            <Field
              text={QUERY.slice(0, chars)}
              focused={focused}
              caret={caret}
            />
            {/* Every row is mounted from the start: only opacity/translate change. */}
            <ul className="mt-2 flex flex-col gap-1">
              {RESULTS.map((r, i) => (
                <Row
                  key={r.title}
                  result={r}
                  active={i === 0 && (hovering || selected)}
                  done={i === 0 && done}
                  style={{
                    opacity: i < shown ? 1 : 0,
                    transform: `translateY(${i < shown ? 0 : 6}px)`,
                    transition:
                      "opacity 220ms ease-out, transform 280ms cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              ))}
            </ul>
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[10px] text-neutral-400 dark:text-neutral-500">
              <span>{shown > 0 ? `${shown} results` : "Type to search"}</span>
              <span className="flex items-center gap-1">
                <kbd className="rounded bg-neutral-100 px-1 font-sans dark:bg-neutral-800">
                  ↑↓
                </kbd>
                navigate
              </span>
            </div>
          </div>
          {!reduce && (
            <motion.div
              className="pointer-events-none absolute top-0 left-0"
              style={{
                x: cursor.x,
                y: cursor.y,
                opacity: fade,
                scale: pressed ? 0.9 : 1,
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                className="-translate-x-0.5 -translate-y-0.5 fill-neutral-900 stroke-white drop-shadow-sm dark:fill-white dark:stroke-neutral-900"
              >
                <path
                  d="M2 1.5 15.5 8l-6 1.6L7 15.5z"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          )}
        </div>
      </div>
    </Shell>
  );
}

export const scriptedDemosExample: SkillExample = {
  Before,
  After,
  caption:
    "A command bar that uses itself: cursor in, click, type, results stream, pick, hold, loop.",
  rules: [
    "One clock reads a timeline of steps with absolute times",
    "Human cadence: jittered keys, longer beats at spaces",
    "Eased cursor travel, a pause, then a pressed click",
    "Layout reserved; result frame held longest; fade at the seam",
  ],
  controls: [],
};
