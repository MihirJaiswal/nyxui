"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const PRICE = { monthly: 24, yearly: 19 } as const;
const COMMAND = "npm i motion";
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Billing flips every tick, the copy button fires every fourth tick.
 * Clicks work too: a flip offsets the loop, a copy shows for 1.5s.
 */
function useDemoState(tick: number): {
  yearly: boolean;
  copied: boolean;
  toggle: (yearly: boolean) => void;
  copy: () => void;
} {
  const [offset, setOffset] = useState(0);
  const [manualCopy, setManualCopy] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const yearly = (tick + offset) % 2 === 1;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return {
    yearly,
    copied: manualCopy || tick % 4 === 2,
    toggle: (next) => {
      if (next !== yearly) setOffset((o) => o + 1);
    },
    copy: () => {
      setManualCopy(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setManualCopy(false), 1500);
    },
  };
}

function Card({
  toggle,
  price,
  copyButton,
}: {
  toggle: React.ReactNode;
  price: React.ReactNode;
  copyButton: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 bg-neutral-50 px-6 pt-6 dark:bg-neutral-950">
      {toggle}
      <div className="w-60 rounded-xl bg-white p-4 smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Pro
        </p>
        <div className="mt-1 flex items-baseline gap-1">{price}</div>
        <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
          Everything in Free, plus Pro blocks.
        </p>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-neutral-100 py-1 pr-1 pl-2.5 dark:bg-neutral-800">
          <code className="font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
            {COMMAND}
          </code>
          {copyButton}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const s = useDemoState(tick);
  return (
    <Card
      toggle={
        <div className="flex rounded-full bg-neutral-200/70 p-1 dark:bg-neutral-800">
          {(["Monthly", "Yearly"] as const).map((label) => {
            const active = (label === "Yearly") === s.yearly;
            return (
              <button
                key={label}
                type="button"
                onClick={() => s.toggle(label === "Yearly")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs",
                  active
                    ? "bg-white text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
                    : "text-neutral-500 dark:text-neutral-400",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      }
      price={
        <>
          <span className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
            ${s.yearly ? PRICE.yearly : PRICE.monthly}
          </span>
          <span className="text-xs text-neutral-500">/mo</span>
        </>
      }
      copyButton={
        <button
          type="button"
          onClick={s.copy}
          className="flex h-7 items-center gap-1 rounded-md bg-white px-2 text-[11px] text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200"
        >
          {s.copied ? (
            <>
              <Check className="size-3.5" /> Copied!
            </>
          ) : (
            <Copy className="size-3.5" />
          )}
        </button>
      }
    />
  );
}

/* ----------------------------------------------------------------- After */

function Digit({
  value,
  index,
  reduce,
}: {
  value: number;
  index: number;
  reduce: boolean;
}): React.ReactElement {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden leading-none">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-value * 10}%` }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.45, ease: EASE_OUT, delay: index * 0.03 }
        }
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="h-[1em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const s = useDemoState(tick);
  const reduce = useReducedMotion() ?? false;
  const pill = useId();
  const value = s.yearly ? PRICE.yearly : PRICE.monthly;
  const radios = useRef<Array<HTMLButtonElement | null>>([]);
  const onRadioKey = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    // Two options: any arrow moves to the other one.
    const next = !s.yearly;
    s.toggle(next);
    radios.current[next ? 1 : 0]?.focus();
  };

  return (
    <Card
      toggle={
        <div
          role="radiogroup"
          aria-label="Billing period"
          onKeyDown={onRadioKey}
          className="flex rounded-full bg-neutral-200/70 p-1 dark:bg-neutral-800"
        >
          {(["Monthly", "Yearly"] as const).map((label, i) => {
            const active = (label === "Yearly") === s.yearly;
            return (
              <motion.button
                key={label}
                ref={(el) => {
                  radios.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => s.toggle(label === "Yearly")}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors duration-150",
                  active
                    ? "text-neutral-900 dark:text-neutral-100"
                    : "text-neutral-500 dark:text-neutral-400",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={pill}
                    className="absolute inset-0 rounded-full bg-white smooth-shadow-xs dark:bg-neutral-700"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 34 }
                    }
                  />
                )}
                <span className="relative">{label}</span>
                {label === "Yearly" && (
                  <span className="relative rounded-full bg-emerald-500/10 px-1.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                    -20%
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      }
      price={
        <>
          <span className="sr-only">{`$${value}`}</span>
          <span
            aria-hidden
            className="flex text-3xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-neutral-50"
          >
            <span aria-hidden className="leading-none">
              $
            </span>
            <span aria-hidden className="flex">
              {String(value)
                .split("")
                .map((c, i) => (
                  <Digit key={i} value={Number(c)} index={i} reduce={reduce} />
                ))}
            </span>
          </span>
          <span className="text-xs text-neutral-500">/mo</span>
        </>
      }
      copyButton={
        <motion.button
          type="button"
          onClick={s.copy}
          aria-label={s.copied ? "Copied" : "Copy command"}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          className="relative grid size-7 place-items-center rounded-md bg-white text-neutral-600 smooth-shadow-ring-xs dark:bg-neutral-700 dark:text-neutral-200"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={s.copied ? "check" : "copy"}
              initial={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.5, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.5, filter: "blur(4px)" }
              }
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {s.copied ? (
                <Check className="size-3.5 text-emerald-500" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      }
    />
  );
}

export const microInteractionsExample: SkillExample = {
  Before,
  After,
  caption:
    "A pricing card switching billing periods and copying an install command. Click either control.",
  rules: [
    "Shared-layout spring slides the active pill, no instant swap",
    "Price digits roll per column with tabular-nums, 30ms apart",
    "Copy morphs into a check in place: no width change, no toast",
    "Press feedback at scale 0.97; reduced motion keeps the state, drops the travel",
  ],
  controls: ["play"],
};
