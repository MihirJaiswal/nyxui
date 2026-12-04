"use client";

import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/** One italic serif accent against the sans: the editorial pairing. */
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

type Word = { text: string; accent?: boolean };

/** Hand-set line breaks; the last line steps back in tone. */
const LINES: ReadonlyArray<{ words: Word[]; muted?: boolean }> = [
  { words: [{ text: "Design" }, { text: "that" }, { text: "moves" }] },
  { words: [{ text: "with" }, { text: "intent,", accent: true }] },
  {
    words: [
      { text: "not" },
      { text: "just" },
      { text: "for" },
      { text: "show." },
    ],
    muted: true,
  },
];
const HEADLINE = "Design that moves with intent, not just for show.";
const SUB =
  "Springs, timing and choreography for product teams, in one system.";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Replays every third tick (about 4.8s) by remounting. */
const replayKey = (tick: number): number => Math.floor(tick / 3);

const HEADLINE_CLASS =
  "text-4xl leading-[0.98] font-medium tracking-[-0.035em] text-neutral-900 lg:text-[44px] dark:text-neutral-50";
const SUB_CLASS =
  "max-w-[30ch] text-[15px] leading-6 text-pretty text-neutral-500 dark:text-neutral-400";

function WordText({ word }: { word: Word }): React.ReactElement {
  return word.accent ? (
    // The serif runs optically small: nudge it up and loosen it back.
    <span className={cn(serif.className, "text-[1.12em] tracking-[-0.01em]")}>
      {word.text}
    </span>
  ) : (
    <>{word.text}</>
  );
}

const lineTone = (muted?: boolean): string =>
  muted ? "text-neutral-400 dark:text-neutral-500" : "";

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-8 dark:bg-neutral-950">
      <motion.div
        key={replayKey(tick)}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-start gap-5"
      >
        <h2 className={HEADLINE_CLASS}>
          {LINES.map((line, li) => (
            <span
              key={li}
              className={cn("block whitespace-nowrap", lineTone(line.muted))}
            >
              {line.words.map((w, wi) => (
                <span key={wi}>
                  {wi > 0 && " "}
                  <WordText word={w} />
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className={SUB_CLASS}>{SUB}</p>
      </motion.div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const fade = { duration: 0.3, ease: EASE_OUT };

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-8 dark:bg-neutral-950">
      <div key={replayKey(tick)} className="flex flex-col items-start gap-5">
        <h2 aria-label={HEADLINE} className={HEADLINE_CLASS}>
          {LINES.map((line, li) => (
            <span
              key={li}
              aria-hidden
              className={cn(
                "-mb-[0.14em] block overflow-hidden pr-[0.15em] pb-[0.14em] whitespace-nowrap",
                lineTone(line.muted),
              )}
            >
              {line.words.map((word, wi) => (
                <motion.span
                  key={wi}
                  className="inline-block whitespace-pre"
                  initial={reduce ? { opacity: 0 } : { y: "110%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={
                    reduce
                      ? fade
                      : {
                          duration: 0.8,
                          ease: EASE_OUT,
                          delay: 0.1 + li * 0.1 + wi * 0.03,
                        }
                  }
                >
                  {wi > 0 && " "}
                  <WordText word={word} />
                </motion.span>
              ))}
            </span>
          ))}
        </h2>
        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce ? fade : { duration: 0.6, ease: EASE_OUT, delay: 0.55 }
          }
          className={SUB_CLASS}
        >
          {SUB}
        </motion.p>
      </div>
    </div>
  );
}

export const textRevealsExample: SkillExample = {
  Before,
  After,
  caption: "A hero headline replaying its entrance. Same copy, same layout.",
  rules: [
    "Masked lines: words rise from 110% behind an overflow-hidden line",
    "100ms between lines, 30ms between words, one ease-out curve",
    "Descender padding inside the mask, no layout shift",
    "aria-label on the heading, split spans aria-hidden",
  ],
  controls: ["play"],
};
