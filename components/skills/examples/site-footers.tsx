"use client";

import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Monitor, Moon, Sun } from "lucide-react";
import { NyxLogo } from "@/components/global/nyx-logo";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const GROUPS = [
  { title: "Product", links: ["Pricing", "Changelog", "Integrations"] },
  { title: "Resources", links: ["Docs", "Guides", "API status"] },
  { title: "Company", links: ["About", "Careers", "Press kit"] },
] as const;

const THEMES = [
  { label: "System", Icon: Monitor },
  { label: "Light", Icon: Sun },
  { label: "Dark", Icon: Moon },
] as const;

/** The wordmark replays its rise every fourth tick (about 6.4s). */
const replayKey = (tick: number): number => Math.floor(tick / 4);

/* ------------------------------------------------------------------- After */

function Newsletter(): React.ReactElement {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="relative flex w-full max-w-60 items-center"
    >
      <input
        type="email"
        aria-label="Email address"
        autoComplete="email"
        placeholder="you@company.com"
        className="h-8 w-full rounded-lg bg-neutral-50 pr-9 pl-3 text-xs text-neutral-900 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] outline-none placeholder:text-neutral-400 focus-visible:shadow-[inset_0_0_0_1px_rgb(23_23_23)] dark:bg-white/[0.04] dark:text-neutral-100 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] dark:placeholder:text-neutral-500 dark:focus-visible:shadow-[inset_0_0_0_1px_rgb(229_229_229)]"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="absolute right-1 grid size-6 place-items-center rounded-md bg-neutral-900 text-white transition-transform active:scale-[0.97] dark:bg-white dark:text-neutral-900"
      >
        <ArrowRight className="size-3" aria-hidden />
      </button>
    </form>
  );
}

function ThemeSwitch({ tick }: { tick: number }): React.ReactElement {
  const id = useId();
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (reduce ? 0 : Math.floor(tick / 2) % THEMES.length);
  const radios = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + THEMES.length) % THEMES.length;
    setPicked(next);
    radios.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      onKeyDown={onKeyDown}
      className="flex rounded-full bg-neutral-100 p-0.5 dark:bg-neutral-900"
    >
      {THEMES.map(({ label, Icon }, i) => (
        <button
          key={label}
          ref={(el) => {
            radios.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={i === active}
          tabIndex={i === active ? 0 : -1}
          aria-label={label}
          onClick={() => setPicked(i)}
          className={cn(
            "relative grid size-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
            i === active
              ? "text-neutral-900 dark:text-neutral-100"
              : "text-neutral-500 dark:text-neutral-400",
          )}
        >
          {i === active && (
            <motion.span
              layoutId={`${id}-pill`}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 400, damping: 32 }
              }
              className="absolute inset-0 rounded-full bg-white smooth-shadow-ring-xs dark:bg-neutral-800"
            />
          )}
          <Icon className="relative size-3" aria-hidden />
        </button>
      ))}
    </div>
  );
}

function Wordmark({ tick }: { tick: number }): React.ReactElement {
  const reduce = useReducedMotion();
  return (
    // Only the top of the letters shows: the bottom edge crops it.
    <div
      aria-hidden
      className="pointer-events-none h-24 overflow-hidden select-none"
    >
      <motion.p
        key={reduce ? 0 : replayKey(tick)}
        initial={reduce ? false : { y: "30%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="bg-linear-to-b from-neutral-200 to-transparent bg-clip-text px-4 text-center text-[8.5rem] leading-[0.9] font-semibold tracking-[-0.06em] text-transparent dark:from-neutral-800"
      >
        nyx ui
      </motion.p>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <div className="@container relative flex size-full flex-col justify-end overflow-hidden bg-neutral-100 dark:bg-black">
      <footer className="bg-white shadow-[0_-1px_0_rgb(0_0_0/0.06)] dark:bg-neutral-950 dark:shadow-[0_-1px_0_rgb(255_255_255/0.06)]">
        <div className="grid gap-6 px-6 pt-6 pb-5 @lg:grid-cols-[1fr_1.6fr] @lg:gap-10">
          {/* Brand and the one action. */}
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              <NyxLogo className="size-5" />
              Nyx UI
            </p>
            <p className="mt-2 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
              Animated components for React. New ones in your inbox monthly.
            </p>
            <div className="mt-3.5">
              <Newsletter />
            </div>
          </div>

          {/* Links grouped by intent. */}
          <nav aria-label="Footer" className="grid grid-cols-3 gap-4">
            {GROUPS.map((g) => (
              <div key={g.title}>
                <h2 className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                  {g.title}
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  {g.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* One quiet utility row: legal, status, theme. */}
        <div className="mx-6 flex items-center justify-between gap-3 border-t border-neutral-100 py-3 text-xs text-neutral-500 dark:border-white/[0.06] dark:text-neutral-400">
          <span className="truncate">
            © 2026 Nyx UI
            <span className="hidden @md:inline"> · Privacy · Terms</span>
          </span>
          <span className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 @md:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              All systems normal
            </span>
            <ThemeSwitch tick={tick} />
          </span>
        </div>

        <Wordmark tick={tick} />
      </footer>
    </div>
  );
}

export const siteFootersExample: SkillExample = {
  After,
  caption:
    "A footer as a closing moment: brand and one action, grouped links, a quiet utility row and a clipped wordmark.",
  rules: [
    "Links grouped by intent under real headings in a nav landmark",
    "Brand and one action on the left, links on the right",
    "Legal, status and theme in one quiet utility row, 12px+",
    "A giant low-contrast wordmark, cropped by the bottom edge",
  ],
  controls: ["play"],
};
