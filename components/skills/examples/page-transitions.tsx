"use client";

import { useId } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const PROJECTS = [
  {
    slug: "aurora",
    title: "Aurora",
    tag: "Brand",
    thumb: "from-indigo-400 to-sky-300 dark:from-indigo-500 dark:to-sky-400",
  },
  {
    slug: "ember",
    title: "Ember",
    tag: "Product",
    thumb: "from-orange-400 to-rose-300 dark:from-orange-500 dark:to-rose-400",
  },
  {
    slug: "moss",
    title: "Moss",
    tag: "Web",
    thumb:
      "from-emerald-400 to-teal-200 dark:from-emerald-500 dark:to-teal-300",
  },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Odd ticks show the detail page of a rotating project. */
function useRoute(tick: number): { detail: boolean; index: number } {
  return {
    detail: tick % 2 === 1,
    index: Math.floor(tick / 2) % PROJECTS.length,
  };
}

function BrowserFrame({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex size-full items-center justify-center bg-neutral-100 px-5 pt-10 pb-6 dark:bg-neutral-950">
      <div className="flex h-full max-h-72 w-full max-w-md flex-col overflow-hidden rounded-xl bg-white smooth-shadow-ring-lg smooth-ring-black/10 dark:bg-neutral-900">
        <div className="flex items-center gap-2 border-b border-neutral-100 px-3 py-2 dark:border-neutral-800">
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-2 rounded-full bg-neutral-200 dark:bg-neutral-700"
              />
            ))}
          </span>
          <span className="flex-1 truncate rounded-md bg-neutral-100 px-2 py-0.5 text-center font-mono text-[10px] text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
            studio.dev{path}
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function Lines({ widths }: { widths: readonly string[] }): React.ReactElement {
  return (
    <div className="flex flex-col gap-1.5">
      {widths.map((w, i) => (
        <span
          key={i}
          className={cn(
            "h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800",
            w,
          )}
        />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Before */

function ListPage(): React.ReactElement {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
        Selected work
      </p>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {PROJECTS.map((p) => (
          <div key={p.slug} className="flex flex-col gap-1.5">
            <div
              className={cn("aspect-4/3 rounded-md bg-linear-to-br", p.thumb)}
            />
            <p className="text-[11px] font-medium text-neutral-800 dark:text-neutral-200">
              {p.title}
            </p>
            <p className="text-[10px] text-neutral-500">{p.tag}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailPage({ index }: { index: number }): React.ReactElement {
  const p = PROJECTS[index];
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <span className="flex items-center gap-1 text-[10px] text-neutral-500">
        <ArrowLeft className="size-3" /> Work
      </span>
      <div className={cn("h-20 rounded-lg bg-linear-to-br", p.thumb)} />
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          {p.title}
        </p>
        <p className="text-[10px] text-neutral-500">{p.tag}</p>
      </div>
      <Lines widths={["w-full", "w-11/12", "w-2/3"]} />
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const { detail, index } = useRoute(tick);
  return (
    <BrowserFrame path={detail ? `/work/${PROJECTS[index].slug}` : "/work"}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={detail ? `d-${index}` : "list"}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "linear" }}
        >
          {detail ? <DetailPage index={index} /> : <ListPage />}
        </motion.div>
      </AnimatePresence>
    </BrowserFrame>
  );
}

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const { detail, index } = useRoute(tick);
  const reduce = useReducedMotion();
  const group = useId();
  const p = PROJECTS[index];

  const morph = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 36 };
  const enter = (
    i: number,
  ): {
    initial: TargetAndTransition;
    animate: TargetAndTransition;
    transition: Transition;
  } => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0.12 : 0.24,
      ease: EASE_OUT,
      delay: reduce ? 0 : 0.08 + i * 0.04,
    },
  });

  return (
    <BrowserFrame path={detail ? `/work/${p.slug}` : "/work"}>
      <LayoutGroup id={group}>
        {detail ? (
          <div key="detail" className="flex h-full flex-col gap-3 p-4">
            <motion.span
              {...enter(0)}
              className="flex items-center gap-1 text-[10px] text-neutral-500"
            >
              <ArrowLeft className="size-3" /> Work
            </motion.span>
            <motion.div
              layoutId={`thumb-${p.slug}`}
              transition={morph}
              style={{ borderRadius: 8 }}
              className={cn("h-20 bg-linear-to-br", p.thumb)}
            />
            <motion.div
              {...enter(1)}
              className="flex items-baseline justify-between"
            >
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {p.title}
              </p>
              <p className="text-[10px] text-neutral-500">{p.tag}</p>
            </motion.div>
            <motion.div {...enter(2)}>
              <Lines widths={["w-full", "w-11/12", "w-2/3"]} />
            </motion.div>
          </div>
        ) : (
          <div key="list" className="flex h-full flex-col gap-3 p-4">
            <motion.p
              {...enter(0)}
              className="text-sm font-medium text-neutral-900 dark:text-neutral-100"
            >
              Selected work
            </motion.p>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {PROJECTS.map((item, i) => (
                <div key={item.slug} className="flex flex-col gap-1.5">
                  <motion.div
                    layoutId={`thumb-${item.slug}`}
                    transition={morph}
                    style={{ borderRadius: 6 }}
                    className={cn(
                      "relative aspect-4/3 bg-linear-to-br",
                      item.thumb,
                      // The card that just closed sits above its neighbours while it lands.
                      i === index && "z-10",
                    )}
                  />
                  <motion.div {...enter(i === index ? 2 : i + 1)}>
                    <p className="text-[11px] font-medium text-neutral-800 dark:text-neutral-200">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-neutral-500">{item.tag}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        )}
      </LayoutGroup>
    </BrowserFrame>
  );
}

export const pageTransitionsExample: SkillExample = {
  Before,
  After,
  caption:
    "A work index opening a project page and going back, looping inside a mini browser.",
  rules: [
    "The clicked thumbnail morphs into the hero: a shared element, not a fade",
    "Whole transition under 400ms; the old page never blanks the screen",
    "Only content enters, with a 40ms stagger over 6px of travel",
    "Reduced motion falls back to a short opacity fade",
  ],
  controls: ["play"],
};
