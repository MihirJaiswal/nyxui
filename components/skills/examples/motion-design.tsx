"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Archive, ChevronDown, Copy, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const TABS = ["Week", "Month", "Year"] as const;
const ITEMS = [
  { label: "Rename", icon: Pencil },
  { label: "Duplicate", icon: Copy },
  { label: "Archive", icon: Archive },
  { label: "Delete", icon: Trash2 },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function Scene({
  tick,
  tabs,
  menu,
}: {
  tick: number;
  tabs: (active: number) => React.ReactNode;
  menu: (open: boolean) => React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex size-full flex-col items-center justify-start gap-6 bg-neutral-50 px-6 pt-16 dark:bg-neutral-950">
      {tabs(tick % TABS.length)}
      <div className="relative">
        <div className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs text-neutral-800 smooth-shadow-ring-xs dark:bg-neutral-800 dark:text-neutral-200">
          Options
          <ChevronDown className="size-3.5 text-neutral-500 dark:text-neutral-400" />
        </div>
        {menu(tick % 2 === 1)}
      </div>
    </div>
  );
}

function MenuItems(): React.ReactElement {
  return (
    <>
      {ITEMS.map(({ label, icon: Icon }) => (
        <div
          key={label}
          className={cn(
            "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs",
            label === "Delete"
              ? "text-red-500 dark:text-red-400"
              : "text-neutral-700 dark:text-neutral-300",
          )}
        >
          <Icon className="size-3.5 opacity-70" />
          {label}
        </div>
      ))}
    </>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Scene
      tick={tick}
      tabs={(active) => (
        <div className="flex rounded-full bg-neutral-200/70 p-1 dark:bg-neutral-900">
          {TABS.map((t, i) => (
            <span
              key={t}
              className={cn(
                "rounded-full px-3 py-1 text-xs",
                i === active
                  ? "bg-white text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
                  : "text-neutral-500 dark:text-neutral-400",
              )}
            >
              {t}
            </span>
          ))}
        </div>
      )}
      menu={(open) =>
        open && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "linear" }}
            className="absolute top-full left-0 mt-2 w-40 rounded-lg bg-white p-1 smooth-shadow-ring-lg dark:bg-neutral-900"
          >
            <MenuItems />
          </motion.div>
        )
      }
    />
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const pillId = useId();

  return (
    <Scene
      tick={tick}
      tabs={(active) => (
        <div className="flex rounded-full bg-neutral-200/70 p-1 dark:bg-neutral-900">
          {TABS.map((t, i) => (
            <span
              key={t}
              className={cn(
                "relative rounded-full px-3 py-1 text-xs transition-colors duration-150",
                i === active
                  ? "text-neutral-900 dark:text-neutral-100"
                  : "text-neutral-500 dark:text-neutral-400",
              )}
            >
              {i === active && (
                <motion.span
                  layoutId={pillId}
                  className="absolute inset-0 rounded-full bg-white smooth-shadow-xs dark:bg-neutral-700"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 500, damping: 34 }
                  }
                />
              )}
              <span className="relative">{t}</span>
            </span>
          ))}
        </div>
      )}
      menu={(open) => (
        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              initial={
                reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  duration: reduce ? 0.1 : 0.2,
                  ease: EASE_OUT,
                },
              }}
              exit={{
                opacity: 0,
                scale: reduce ? 1 : 0.98,
                transition: { duration: 0.12 },
              }}
              style={{ transformOrigin: "top left" }}
              className="absolute top-full left-0 mt-2 w-40 rounded-lg bg-white p-1 smooth-shadow-ring-lg dark:bg-neutral-900"
            >
              {ITEMS.map(({ label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    ease: EASE_OUT,
                    delay: i * 0.03,
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs",
                    label === "Delete"
                      ? "text-red-500 dark:text-red-400"
                      : "text-neutral-700 dark:text-neutral-300",
                  )}
                >
                  <Icon className="size-3.5 opacity-70" />
                  {label}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    />
  );
}

export const motionDesignExample: SkillExample = {
  Before,
  After,
  caption:
    "A segmented control and a dropdown, looping. Same markup, different motion.",
  rules: [
    "Menus scale from their trigger in 200ms with ease-out",
    "Exits are faster than entrances, never an instant pop",
    "Shared-layout spring for the active tab pill",
    "Small distances (4px), not 40px slides",
  ],
  controls: ["play"],
};
