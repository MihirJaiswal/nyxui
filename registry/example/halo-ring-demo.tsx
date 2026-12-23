"use client";

import { cn } from "@/lib/utils";
import { HaloRing } from "@/registry/ui/halo-ring";
import { motion, useReducedMotion } from "motion/react";
import React, { useEffect, useState } from "react";

const QUESTIONS = [
  {
    short: "On time?",
    question: "Is my flight on time?",
    answer:
      "It is. NX 204 leaves at 14:05 from gate 22, and boarding starts at 13:25.",
  },
  {
    short: "Move it",
    question: "Can I take a later one?",
    answer:
      "Yes. The 18:40 has two seats left, and your fare already covers the change.",
  },
  {
    short: "Bags",
    question: "How much can I bring?",
    answer:
      "One cabin bag up to 8 kg and one checked bag up to 23 kg. A second is $35.",
  },
];

export const HaloRingDemo = (): React.JSX.Element => {
  const [active, setActive] = useState(0);
  const [thinking, setThinking] = useState(false);
  const reduceMotion = useReducedMotion();
  const { question, answer } = QUESTIONS[active];

  useEffect(() => {
    if (!thinking) return;
    const timer = setTimeout(() => setThinking(false), 1800);
    return () => clearTimeout(timer);
  }, [thinking, active]);

  const ask = (index: number): void => {
    setActive(index);
    setThinking(true);
  };

  return (
    <div className="flex w-full items-center justify-center px-4 py-16">
      {/* The ring drifts while idle, then speeds up and glows while thinking. */}
      <HaloRing
        speed={thinking ? 1.4 : 6}
        haloOpacity={thinking ? 0.9 : 0.45}
        haloRange={[52, 88]}
        haloBlur={28}
        colors={["#fb923c", "#f472b6", "#818cf8", "#38bdf8"]}
        className="w-full max-w-md rounded-3xl"
        innerClassName="rounded-3xl bg-white dark:bg-neutral-950"
      >
        <div className="flex flex-col p-6 sm:p-7">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {question}
          </p>

          <div
            aria-live="polite"
            aria-busy={thinking}
            className="mt-3 min-h-28 text-xl leading-snug font-medium tracking-tight text-balance text-neutral-900 sm:min-h-24 dark:text-neutral-50"
          >
            {thinking ? (
              <motion.span
                className="text-neutral-400 dark:text-neutral-500"
                animate={reduceMotion ? undefined : { opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                Checking
              </motion.span>
            ) : (
              answer.split(" ").map((word, i) => (
                <motion.span
                  key={`${active}-${i}`}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.035 }}
                >
                  {word}{" "}
                </motion.span>
              ))
            )}
          </div>

          <div className="mt-6 flex gap-2">
            {QUESTIONS.map((item, i) => (
              <button
                key={item.short}
                type="button"
                aria-label={item.question}
                aria-pressed={i === active}
                onClick={() => ask(i)}
                className={cn(
                  "h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:outline-none",
                  i === active
                    ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800",
                )}
              >
                {item.short}
              </button>
            ))}
          </div>
        </div>
      </HaloRing>
    </div>
  );
};
