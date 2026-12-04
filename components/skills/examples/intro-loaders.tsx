"use client";

import { useEffect, useId } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowRight, Loader2 } from "lucide-react";
import type { ExamplePaneProps, SkillExample } from "./types";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const NAV = ["Work", "About", "Contact"] as const;
const HEADLINE = ["Quiet software", "for loud ideas."] as const;

/** Every third tick replays the first load. */
function isLoading(tick: number): boolean {
  return tick % 3 === 0;
}

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
      {children}
    </div>
  );
}

function NavRow(): React.ReactElement {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-900 dark:text-neutral-100">
        <span className="size-2 rounded-full bg-neutral-900 dark:bg-neutral-100" />
        Field Studio
      </span>
      <span className="flex gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
        {NAV.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </div>
  );
}

const PAGE = "absolute inset-0 flex flex-col px-8 pt-14 pb-8 sm:px-10";
const HEADLINE_CLASS =
  "text-3xl leading-[1.1] font-medium tracking-tight text-neutral-900 dark:text-neutral-50";
const BODY_CLASS =
  "mt-4 max-w-xs text-xs leading-relaxed text-neutral-500 dark:text-neutral-400";
const CTA_CLASS =
  "mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs text-white dark:bg-neutral-100 dark:text-neutral-900";
const BODY =
  "An independent studio designing interfaces for teams who would rather ship than shout.";

/* ---------------------------------------------------------------- Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Shell>
      {isLoading(tick) ? (
        <Loader2 className="size-6 animate-spin text-neutral-400" />
      ) : (
        <div className={PAGE}>
          <NavRow />
          <div className="mt-3 h-px w-full bg-neutral-200 dark:bg-neutral-800" />
          <p className="mt-8 text-[11px] text-neutral-500 dark:text-neutral-400">
            Independent design studio
          </p>
          <h3 className={`mt-2 ${HEADLINE_CLASS}`}>
            {HEADLINE[0]}
            <br />
            {HEADLINE[1]}
          </h3>
          <p className={BODY_CLASS}>{BODY}</p>
          <span className={CTA_CLASS}>
            See our work <ArrowRight className="size-3" />
          </span>
        </div>
      )}
    </Shell>
  );
}

/* ----------------------------------------------------------------- After */

function Loader({ lineId }: { lineId: string }): React.ReactElement {
  const progress = useMotionValue(0);
  const label = useTransform(progress, (v) =>
    String(Math.round(v)).padStart(3, "0"),
  );
  const fill = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    // Uneven steps, like real assets resolving: fonts, hero image, the rest.
    const controls = animate(progress, [0, 34, 41, 86, 100], {
      duration: 1.25,
      times: [0, 0.22, 0.42, 0.78, 1],
      ease: EASE_OUT,
    });
    return () => controls.stop();
  }, [progress]);

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 z-10 flex items-center justify-center bg-white dark:bg-neutral-950"
      exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
    >
      <div className="w-40">
        <div className="flex items-end justify-between overflow-hidden text-[11px] text-neutral-500 dark:text-neutral-400">
          <motion.span
            exit={{
              y: "-110%",
              transition: { duration: 0.25, ease: EASE_OUT },
            }}
          >
            Loading
          </motion.span>
          <motion.span
            className="font-mono tabular-nums"
            exit={{
              y: "-110%",
              transition: { duration: 0.25, ease: EASE_OUT },
            }}
          >
            {label}
          </motion.span>
        </div>
        <motion.div
          layoutId={lineId}
          className="mt-2 h-px w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800"
        >
          <motion.div
            className="h-full origin-left bg-neutral-900 dark:bg-neutral-100"
            style={{ scaleX: fill }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function Page({
  lineId,
  reduce,
}: {
  lineId: string;
  reduce: boolean;
}): React.ReactElement {
  const rise = (
    i: number,
  ): {
    initial: { opacity: number; y?: string | number };
    animate: { opacity: number; y: number };
    transition: { duration: number; ease: typeof EASE_OUT; delay: number };
  } => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0.2 : 0.5,
      ease: EASE_OUT,
      delay: reduce ? 0 : 0.2 + i * 0.06,
    },
  });

  return (
    <div className={PAGE}>
      <motion.div {...rise(0)}>
        <NavRow />
      </motion.div>
      <motion.div
        layoutId={reduce ? undefined : lineId}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        className="mt-3 h-px w-full bg-neutral-200 dark:bg-neutral-800"
      />
      <motion.p
        {...rise(1)}
        className="mt-8 text-[11px] text-neutral-500 dark:text-neutral-400"
      >
        Independent design studio
      </motion.p>
      <h3 className={`mt-2 ${HEADLINE_CLASS}`}>
        {HEADLINE.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-0.5">
            <motion.span
              className="block"
              initial={reduce ? { opacity: 0 } : { y: "105%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              transition={{
                duration: reduce ? 0.2 : 0.6,
                ease: EASE_OUT,
                delay: reduce ? 0 : 0.2 + (2 + i) * 0.06,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h3>
      <motion.p {...rise(4)} className={BODY_CLASS}>
        {BODY}
      </motion.p>
      <motion.span {...rise(5)} className={CTA_CLASS}>
        See our work <ArrowRight className="size-3" />
      </motion.span>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const lineId = useId();
  // Reduced motion: no intro sequence at all, the page is simply there.
  const loading = !reduce && isLoading(tick);
  const cycle = Math.floor(tick / 3);

  return (
    <Shell>
      <LayoutGroup id={lineId}>
        <AnimatePresence>
          {loading && <Loader key={`loader-${cycle}`} lineId={lineId} />}
        </AnimatePresence>
        {!loading && (
          <Page key={`page-${cycle}`} lineId={lineId} reduce={reduce} />
        )}
      </LayoutGroup>
    </Shell>
  );
}

export const introLoadersExample: SkillExample = {
  Before,
  After,
  caption:
    "A studio homepage on first load: the intro, then the page, replaying every few seconds.",
  rules: [
    "Progress moves in uneven steps from real signals, never a fake linear timer",
    "The loader's line hands off into the page divider instead of vanishing",
    "Reveal overlaps the loader exit and staggers 6 elements at 60ms",
    "Reduced motion skips the sequence and shows the page",
  ],
  controls: ["play"],
};
