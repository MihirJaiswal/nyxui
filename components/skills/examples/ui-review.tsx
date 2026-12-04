"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CheckCircle2, ScanSearch, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const FEATURES = [
  "Unlimited projects",
  "Priority support",
  "Custom domains",
] as const;

type Fix = "cta" | "contrast" | "hierarchy" | "icons";

/** The review, in the order it is reported and applied. */
const FINDINGS: ReadonlyArray<{ id: Fix; note: string }> = [
  { id: "cta", note: "Two equal orange buttons. Keep one primary." },
  { id: "contrast", note: "Body text is 1.5:1. Needs 4.5:1, left-aligned." },
  { id: "hierarchy", note: "Bold everywhere, so nothing leads." },
  { id: "icons", note: "20px icons on 12px text, top-aligned." },
];

/** Ticks per loop: one per finding, then two holding the clean result. */
const LOOP = FINDINGS.length + 2;

/* ------------------------------------------------------------- pieces */

function Region({
  n,
  state,
  className,
  children,
}: {
  n: number;
  /** open: flagged, active: being fixed now, fixed: done. */
  state: "idle" | "open" | "active" | "fixed";
  className?: string;
  children: React.ReactNode;
}): React.ReactElement {
  const reduce = useReducedMotion();
  const flagged = state === "open" || state === "active";

  return (
    <div
      className={cn(
        "relative rounded-md outline-offset-4 transition-[outline-color] duration-300",
        state === "active"
          ? "outline-2 outline-brand outline-dashed"
          : "outline-2 outline-transparent outline-dashed",
        className,
      )}
    >
      {children}
      <AnimatePresence>
        {flagged && (
          <motion.span
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            exit={reduce ? { opacity: 0 } : { scale: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={cn(
              "absolute top-1/2 -left-[18px] flex size-4 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[9px] font-medium",
              state === "active"
                ? "bg-brand text-white"
                : "bg-neutral-200 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300",
            )}
          >
            {n}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function PricingCard({
  fixed,
  states,
}: {
  fixed: ReadonlySet<Fix>;
  states?: Partial<Record<Fix, "open" | "active" | "fixed">>;
}): React.ReactElement {
  const s = (f: Fix): "idle" | "open" | "active" | "fixed" =>
    states?.[f] ?? "idle";
  const hierarchy = fixed.has("hierarchy");
  const contrast = fixed.has("contrast");
  const icons = fixed.has("icons");
  const cta = fixed.has("cta");

  return (
    <div className="w-64 rounded-xl bg-white p-5 smooth-shadow-ring-sm dark:bg-neutral-900">
      <Region n={3} state={s("hierarchy")}>
        <div className={cn(!hierarchy && "text-center")}>
          <p
            className={cn(
              hierarchy
                ? "text-sm font-medium text-neutral-500 dark:text-neutral-400"
                : "text-xl font-bold text-black dark:text-white",
            )}
          >
            {hierarchy ? "Pro" : "Pro Plan"}
          </p>
          <p
            className={cn(
              "mt-1 flex items-baseline gap-1",
              !hierarchy && "justify-center",
            )}
          >
            <span
              className={cn(
                "text-4xl tracking-tight text-neutral-900 tabular-nums dark:text-neutral-100",
                hierarchy ? "font-medium" : "font-bold",
              )}
            >
              $29
            </span>
            <span
              className={cn(
                hierarchy
                  ? "text-sm text-neutral-500"
                  : "text-lg font-bold text-black dark:text-white",
              )}
            >
              {hierarchy ? "/ month" : "/month"}
            </span>
          </p>
        </div>
      </Region>

      <Region n={2} state={s("contrast")} className="mt-3">
        <p
          className={cn(
            "text-xs leading-5",
            contrast
              ? "text-neutral-600 dark:text-neutral-400"
              : "text-center text-neutral-300 dark:text-neutral-600",
          )}
        >
          Everything you need to grow your team with confidence.
        </p>
      </Region>

      <Region n={4} state={s("icons")} className="mt-4">
        <ul className={cn("flex flex-col", icons ? "gap-2.5" : "gap-1")}>
          {FEATURES.map((f) => (
            <li
              key={f}
              className={cn(
                "flex text-xs text-neutral-700 dark:text-neutral-300",
                icons ? "items-center gap-2" : "items-start gap-1",
              )}
            >
              {icons ? (
                <Check className="size-3.5 text-neutral-500" />
              ) : (
                <CheckCircle2 className="size-5 text-orange-500" />
              )}
              {f}
            </li>
          ))}
        </ul>
      </Region>

      <Region n={1} state={s("cta")} className="mt-5">
        {cta ? (
          <div>
            <span className="block rounded-lg bg-neutral-900 py-2 text-center text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
              Start free trial
            </span>
            <span className="mt-1.5 block text-center text-xs text-neutral-500">
              or contact sales
            </span>
          </div>
        ) : (
          <div className="flex gap-2">
            {["Start trial", "Contact sales"].map((l) => (
              <span
                key={l}
                className="flex-1 rounded bg-orange-500 py-2 text-center text-xs font-bold text-white"
              >
                {l}
              </span>
            ))}
          </div>
        )}
      </Region>
    </div>
  );
}

/** The reviewer's line under the card. */
function Verdict({
  icon,
  children,
  tone = "muted",
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  tone?: "muted" | "brand" | "done";
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex h-8 max-w-full items-center gap-2 rounded-full bg-white px-3 text-[11px] smooth-shadow-ring-xs dark:bg-neutral-900",
        tone === "muted" && "text-neutral-500 dark:text-neutral-400",
        tone === "brand" && "text-neutral-700 dark:text-neutral-200",
        tone === "done" && "text-emerald-700 dark:text-emerald-400",
      )}
    >
      {icon}
      <span className="truncate">{children}</span>
    </div>
  );
}

const EMPTY = new Set<Fix>();

/* ----------------------------------------------------------- Before */

function Before(): React.ReactElement {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 bg-neutral-50 p-6 dark:bg-neutral-950">
      <PricingCard fixed={EMPTY} />
      <Verdict icon={<Sparkles className="size-3.5 shrink-0" />}>
        Looks great! Maybe add a gradient?
      </Verdict>
    </div>
  );
}

/* ------------------------------------------------------------ After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  // Reduced motion: skip the walk-through and show the reviewed card.
  const step = reduce ? FINDINGS.length : tick % LOOP;

  const fixed = new Set<Fix>(FINDINGS.slice(0, step).map((f) => f.id));
  const states: Partial<Record<Fix, "open" | "active" | "fixed">> = {};
  FINDINGS.forEach((f, i) => {
    states[f.id] = i < step ? "fixed" : i === step ? "active" : "open";
  });
  const current = FINDINGS[step];

  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 bg-neutral-50 p-6 dark:bg-neutral-950">
      <PricingCard fixed={fixed} states={states} />
      {current ? (
        <Verdict
          tone="brand"
          icon={
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-brand font-mono text-[9px] text-white">
              {step + 1}
            </span>
          }
        >
          {current.note}
        </Verdict>
      ) : (
        <Verdict
          tone="done"
          icon={<ScanSearch className="size-3.5 shrink-0" />}
        >
          {FINDINGS.length} issues found and fixed
        </Verdict>
      )}
    </div>
  );
}

export const uiReviewExample: SkillExample = {
  Before,
  After,
  caption:
    "The same pricing card reviewed. One pass finds and fixes four specific issues.",
  rules: [
    "Findings are specific and numbered, pinned to where they are",
    "One primary action; the second demoted to a text link",
    "Contrast is measured, not eyeballed: 4.5:1 for body text",
    "Hierarchy from size or weight, not both everywhere",
  ],
  controls: ["play"],
};
