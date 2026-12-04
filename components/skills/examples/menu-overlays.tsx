"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";
import { ArrowUpRight, Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const LINKS = ["Work", "Studio", "Journal", "Careers", "Contact"] as const;
const CURRENT = 0;
const MEDIA = [
  "bg-gradient-to-br from-amber-200 to-rose-300",
  "bg-gradient-to-br from-sky-200 to-indigo-300",
  "bg-gradient-to-br from-emerald-200 to-teal-300",
] as const;

const OUT = [0.22, 1, 0.36, 1] as const;
const IN = [0.55, 0, 1, 0.45] as const;
const BACK = [0.34, 1.3, 0.64, 1] as const;

/** Odd steps are open. Clicking the toggle shifts the phase. */
function useOpen(tick: number): [boolean, () => void] {
  const [offset, setOffset] = useState(0);
  return [(tick + offset) % 2 === 1, () => setOffset((o) => o + 1)];
}

function Backdrop(): React.ReactElement {
  return (
    <div aria-hidden className="flex flex-col gap-4 px-6 pt-20">
      <div className="h-6 w-2/3 rounded-md bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-3 w-1/2 rounded-full bg-neutral-200 dark:bg-neutral-800" />
      <div className="mt-2 grid grid-cols-3 gap-3">
        {MEDIA.map((m) => (
          <div
            key={m}
            className={cn("h-24 rounded-xl opacity-60 dark:opacity-30", m)}
          />
        ))}
      </div>
      <div className="h-3 w-3/4 rounded-full bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-3 w-2/5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}

function Logo({ className }: { className?: string }): React.ReactElement {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm font-semibold tracking-tight",
        className,
      )}
    >
      <Hexagon className="size-4" strokeWidth={2.5} aria-hidden />
      Atelier
    </span>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const [open, toggle] = useOpen(tick);

  return (
    <div className="relative size-full overflow-hidden bg-neutral-100 px-4 pt-12 dark:bg-neutral-900">
      <div className="relative size-full overflow-hidden rounded-t-xl bg-neutral-50 smooth-shadow-ring-sm dark:bg-neutral-950">
        <Backdrop />
        <div className="absolute inset-x-0 top-0 z-20 flex h-14 items-center justify-between px-6 text-neutral-900 dark:text-neutral-100">
          <Logo />
          <button
            type="button"
            onClick={toggle}
            className="text-xs font-medium underline"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {/* Mounts and unmounts in one frame. */}
        {open && (
          <div className="absolute inset-0 z-10 flex flex-col justify-center gap-1 bg-indigo-600 px-6 pt-10 text-white dark:bg-indigo-500">
            {LINKS.map((l) => (
              <a
                key={l}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-3xl font-medium tracking-tight"
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = !!useReducedMotion();
  const [open, toggle] = useOpen(tick);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const userOpened = useRef(false);

  // Focus moves in only for user-initiated opens, after the reveal lands.
  useEffect(() => {
    if (!open || !userOpened.current) return;
    userOpened.current = false;
    const id = window.setTimeout(
      () => firstLinkRef.current?.focus({ preventScroll: true }),
      reduce ? 0 : 450,
    );
    return () => window.clearTimeout(id);
  }, [open, reduce]);

  const onToggle = (): void => {
    const wasOpen = open;
    userOpened.current = !wasOpen;
    toggle();
    if (wasOpen) toggleRef.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === "Escape" && open) onToggle();
  };

  const curtain: Transition = reduce
    ? { duration: 0.18 }
    : open
      ? { duration: 0.8, ease: OUT }
      : { duration: 0.5, ease: IN, delay: 0.15 };

  const media: Variants = {
    open: {
      transition: {
        delayChildren: reduce ? 0 : 0.25,
        staggerChildren: reduce ? 0 : 0.06,
      },
    },
    closed: {
      transition: { staggerChildren: reduce ? 0 : 0.03, staggerDirection: -1 },
    },
  };
  const tile: Variants = reduce
    ? { open: { opacity: 1 }, closed: { opacity: 1 } }
    : {
        open: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.6, ease: OUT },
        },
        closed: {
          opacity: 0,
          scale: 1.08,
          transition: { duration: 0.2, ease: IN },
        },
      };
  const list: Variants = {
    open: {
      transition: {
        delayChildren: reduce ? 0 : 0.35,
        staggerChildren: reduce ? 0 : 0.08,
      },
    },
    closed: {
      transition: { staggerChildren: reduce ? 0 : 0.03, staggerDirection: -1 },
    },
  };
  const item: Variants = reduce
    ? { open: { y: "0%" }, closed: { y: "0%" } }
    : {
        open: { y: "0%", transition: { duration: 0.6, ease: BACK } },
        closed: { y: "-110%", transition: { duration: 0.25, ease: IN } },
      };
  const line: Transition = reduce
    ? { duration: 0 }
    : { duration: 0.2, ease: OUT };

  return (
    <div className="relative size-full overflow-hidden bg-neutral-100 px-4 pt-12 dark:bg-neutral-900">
      <div
        onKeyDown={onKeyDown}
        className="relative size-full overflow-hidden rounded-t-xl bg-neutral-50 smooth-shadow-ring-sm dark:bg-neutral-950"
      >
        <Backdrop />

        <div
          className={cn(
            "absolute inset-x-0 top-0 z-20 flex h-14 items-center justify-between px-6 transition-colors duration-300",
            open ? "text-white" : "text-neutral-900 dark:text-neutral-100",
          )}
        >
          <Logo />
          <button
            ref={toggleRef}
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls="demo-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid size-9 place-items-center rounded-full bg-current/10 outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            <motion.span
              initial={false}
              animate={open ? { y: 0, rotate: 45 } : { y: -3, rotate: 0 }}
              transition={line}
              className="absolute h-px w-4 bg-current"
            />
            <motion.span
              initial={false}
              animate={open ? { y: 0, rotate: -45 } : { y: 3, rotate: 0 }}
              transition={line}
              className="absolute h-px w-4 bg-current"
            />
          </button>
        </div>

        <motion.div
          id="demo-menu"
          inert={!open}
          initial={false}
          animate={
            reduce
              ? {
                  opacity: open ? 1 : 0,
                  clipPath: "ellipse(120% 120% at 50% 20%)",
                }
              : {
                  opacity: 1,
                  clipPath: open
                    ? "ellipse(120% 100% at 50% 20%)"
                    : "ellipse(120% 0% at 50% 0%)",
                }
          }
          transition={curtain}
          className="absolute inset-0 z-10 flex flex-col justify-end gap-6 bg-indigo-600 px-6 pt-16 pb-7 text-white dark:bg-indigo-500"
        >
          <motion.div
            variants={media}
            initial={false}
            animate={open ? "open" : "closed"}
            className="grid grid-cols-3 gap-2.5"
          >
            {MEDIA.map((m) => (
              <motion.div
                key={m}
                variants={tile}
                className={cn("h-14 rounded-lg", m)}
              />
            ))}
          </motion.div>

          <motion.ul
            variants={list}
            initial={false}
            animate={open ? "open" : "closed"}
            className="flex flex-col"
          >
            {LINKS.map((l, i) => (
              <li key={l} className="-mb-1 overflow-hidden pb-1">
                <motion.a
                  ref={i === 0 ? firstLinkRef : undefined}
                  variants={item}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-current={i === CURRENT ? "page" : undefined}
                  className="group relative flex w-fit items-center gap-2 text-3xl font-medium tracking-tight outline-none focus-visible:underline"
                >
                  {l}
                  <ArrowUpRight
                    className="size-5 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  />
                  {i === CURRENT && (
                    <svg
                      aria-hidden
                      viewBox="0 0 100 6"
                      preserveAspectRatio="none"
                      className="absolute -bottom-0.5 left-0 h-1.5 w-full overflow-visible"
                    >
                      <motion.path
                        d="M1 4 C 30 1, 70 1, 99 3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                        initial={false}
                        animate={{ pathLength: open ? 1 : 0 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : {
                                duration: open ? 0.5 : 0.15,
                                delay: open ? 0.9 : 0,
                                ease: OUT,
                              }
                        }
                      />
                    </svg>
                  )}
                </motion.a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </div>
  );
}

export const menuOverlaysExample: SkillExample = {
  Before,
  After,
  caption:
    "A full-screen menu opening and closing. Press the toggle, or Escape to close.",
  rules: [
    "Curtain first, media at +250ms, links rise at +350ms",
    "80ms link stagger, whole wave under 600ms",
    "Close about 1.5x faster on an in-curve, links before curtain",
    "Always mounted and inert when closed; focus moves in and back",
  ],
  controls: ["play"],
};
