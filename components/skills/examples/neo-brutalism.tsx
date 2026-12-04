"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ---------------------------------------------------------------- tokens */

/** One ink colour: black on cream, cream on near-black. */
const INK = "border-black dark:border-[#fffbf0]";
const TEXT = "text-black dark:text-[#fffbf0]";

/** One offset scale: 2 / 4 / 6px, always zero blur. */
const SHADOW_LG = "shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#fffbf0]";

/** Buttons rest at 4px, slide 2px toward the shadow on hover, flatten on press. */
const PRESSABLE =
  "transition-[translate,box-shadow] duration-100 ease-linear motion-reduce:transition-none outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f5bff] dark:focus-visible:outline-[#ffe14d]";
const PRESS_UP =
  "shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fffbf0] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000] dark:hover:shadow-[2px_2px_0_0_#fffbf0] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none dark:active:shadow-none";
const PRESS_DOWN = "translate-x-[4px] translate-y-[4px] shadow-none";

/** Three accents, all carrying black text (passes AA on every one). */
const LEMON = "bg-[#ffe14d]";
const PINK = "bg-[#ff6eb4]";
const MINT = "bg-[#6ee7b7]";

const GRID =
  "[background-image:linear-gradient(to_right,rgb(0_0_0/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.07)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgb(255_251_240/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_251_240/0.07)_1px,transparent_1px)] [background-size:24px_24px] [background-position:center]";

const BARS = [40, 64, 48, 88, 56, 72, 100] as const;

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  // Autoplay: the CTA presses on every fourth beat, the sticker re-stamps after it.
  const autoPressed = !reduce && tick % 4 === 2;
  const stamp = reduce ? 0 : Math.floor((tick + 1) / 4);
  const shipped = 1204 + (reduce ? 0 : tick);

  return (
    <div
      className={`@container relative flex size-full items-center justify-center overflow-hidden bg-[#fffbf0] dark:bg-[#121211] ${GRID} ${TEXT}`}
    >
      <div className="flex shrink-0 items-start gap-4 @max-[500px]:scale-[0.86] @max-[440px]:scale-[0.78]">
        {/* Hero card */}
        <article
          className={`relative w-[288px] border-[3px] bg-white p-5 dark:bg-[#1c1c1a] ${INK} ${SHADOW_LG}`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`border-2 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black ${MINT} ${INK}`}
            >
              v2.0
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-60">
              Out now
            </span>
          </div>

          <h3 className="mt-4 text-[38px] font-black uppercase leading-[0.88] tracking-[-0.03em]">
            Ship the
            <br />
            <span
              className={`-ml-1 inline-block border-[3px] px-1 text-black ${LEMON} ${INK}`}
            >
              weird
            </span>{" "}
            stuff.
          </h3>

          <p className="mt-4 text-[13px] font-semibold leading-snug text-neutral-700 dark:text-neutral-300">
            A tiny issue tracker for small teams. No sprints, no ceremony, just
            a list that moves.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              className={`inline-flex h-10 items-center gap-1.5 border-[3px] px-4 text-[13px] font-black uppercase tracking-wide text-black ${PINK} ${INK} ${PRESSABLE} ${autoPressed ? PRESS_DOWN : PRESS_UP}`}
            >
              Start free
              <ArrowRight className="size-4" strokeWidth={3} />
            </button>
            <button
              type="button"
              className={`inline-flex h-10 items-center border-[3px] bg-white px-4 text-[13px] font-black uppercase tracking-wide text-black ${INK} ${PRESSABLE} ${PRESS_UP}`}
            >
              Docs
            </button>
          </div>

          {/* The one rotated element: a sticker that stamps in */}
          <motion.div
            key={stamp}
            aria-hidden
            initial={reduce ? false : { scale: 1.7, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 10 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.16, ease: [0.5, 0, 0.75, 0] }
            }
            className={`absolute -top-6 -right-7 flex size-[68px] flex-col items-center justify-center rounded-full border-[3px] text-black ${LEMON} ${INK} shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fffbf0]`}
          >
            <Sparkles className="size-3.5" strokeWidth={3} />
            <span className="text-[11px] leading-none font-black uppercase">
              Free
            </span>
            <span className="font-mono text-[8px] leading-tight font-bold uppercase">
              forever
            </span>
          </motion.div>
        </article>

        {/* Side column */}
        <aside className="flex w-[144px] flex-col gap-4">
          <div
            className={`border-[3px] bg-[#2f5bff] p-3 text-white ${INK} ${SHADOW_LG}`}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider">
              Solo plan
            </p>
            <p className="mt-1 text-[34px] leading-none font-black">$0</p>
            <ul className="mt-2 space-y-1 text-[11px] font-bold">
              {["Unlimited issues", "3 boards"].map((f) => (
                <li key={f} className="flex items-center gap-1">
                  <Check className="size-3" strokeWidth={4} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`border-[3px] p-3 text-black ${MINT} ${INK} ${SHADOW_LG}`}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider">
              Shipped today
            </p>
            <p className="mt-1 text-[26px] leading-none font-black tabular-nums">
              {shipped.toLocaleString("en-US")}
            </p>
            <div className="mt-2 flex h-8 items-end gap-1">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 bg-black"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export const neoBrutalismExample: SkillExample = {
  After,
  caption:
    "A product hero with a pricing card and a stat tile: hover a button to push it into its shadow, press to flatten it.",
  rules: [
    "One 3px ink border and one zero-blur offset scale (2/4/6px) everywhere",
    "Flat accents on cream; the light ones carry black text, the blue carries white",
    "Hover moves 2px toward the shadow; press flattens it in 100ms",
    "Exactly one rotated element, everything else on a 4px grid",
  ],
  controls: ["play"],
};
