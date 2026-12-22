"use client";

import { motion, useReducedMotion } from "motion/react";

/** The score as a dial that fills to its value. */
export function ScoreRing({ score }: { score: number }): React.ReactElement {
  const reduce = useReducedMotion();
  return (
    <div
      role="img"
      aria-label={`Score: ${score} out of 100`}
      className="relative size-44 shrink-0"
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          strokeWidth="5"
          className="stroke-control-strong"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-brand"
          initial={{ pathLength: reduce ? score / 100 : 0 }}
          animate={{ pathLength: score / 100 }}
          transition={{
            duration: reduce ? 0 : 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </svg>
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center text-6xl font-medium tracking-tight text-foreground tabular-nums"
      >
        {score}
      </span>
    </div>
  );
}
