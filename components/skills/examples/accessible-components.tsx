"use client";

import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const TABS = [
  {
    id: "overview",
    label: "Overview",
    title: "3 deploys today",
    body: "Production is healthy. Last deploy 12 minutes ago.",
  },
  {
    id: "activity",
    label: "Activity",
    title: "14 new events",
    body: "Maya merged #482. Jonah promoted preview to production.",
  },
  {
    id: "settings",
    label: "Settings",
    title: "Project settings",
    body: "Domains, environment variables and build configuration.",
  },
] as const;

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-6 py-10 dark:bg-neutral-950">
      {children}
    </div>
  );
}

function Panel({
  index,
  className,
  ...rest
}: {
  index: number;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  const tab = TABS[index];
  return (
    <div className={cn("px-4 py-4", className)} {...rest}>
      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
        {tab.title}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        {tab.body}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const active = tick % TABS.length;

  return (
    <Shell>
      <div className="w-full max-w-80 rounded-xl bg-white smooth-shadow-ring-sm dark:bg-neutral-900">
        <div className="flex gap-4 border-b border-neutral-100 px-4 pt-3 pb-2 dark:border-white/5">
          {TABS.map((t, i) => (
            <div
              key={t.id}
              className={cn(
                "cursor-pointer text-sm outline-none",
                i === active
                  ? "text-blue-500"
                  : "text-neutral-500 dark:text-neutral-400",
              )}
            >
              {t.label}
            </div>
          ))}
        </div>
        <Panel index={active} />
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

function Key({
  label,
  pressAt,
}: {
  label: string;
  /** Changes on every simulated press; omit for a key that is never pressed. */
  pressAt?: number;
}): React.ReactElement {
  return (
    <kbd className="relative inline-grid h-6 min-w-6 place-items-center overflow-hidden rounded-md border border-neutral-300 bg-white px-1.5 font-sans text-[11px] text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
      {pressAt !== undefined && pressAt > 0 && (
        <motion.span
          key={pressAt}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-indigo-500"
        />
      )}
      <span className="relative">{label}</span>
    </kbd>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const uid = useId();
  // Clicks and keys shift the loop instead of stopping it, so the tick keeps
  // driving the demo while the user can still take over.
  const [offset, setOffset] = useState(0);
  // Autoplay pauses while focus is inside the demo, so it never moves the
  // selection out from under a keyboard user.
  const [frozen, setFrozen] = useState<number | null>(null);
  const t = frozen ?? tick;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const n = TABS.length;
  const active = (((t + offset) % n) + n) % n;

  const onFocus = (): void => {
    if (frozen === null) setFrozen(tick);
  };
  const onBlur = (e: React.FocusEvent<HTMLDivElement>): void => {
    if (frozen === null || e.currentTarget.contains(e.relatedTarget)) return;
    // Resume from the same tab rather than jumping to where the loop got to.
    setOffset((o) => o + frozen - tick);
    setFrozen(null);
  };

  const select = (next: number, focus: boolean): void => {
    const target = ((next % n) + n) % n;
    setOffset((o) => o + target - active);
    if (focus) tabRefs.current[target]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>): void => {
    const map: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: n - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  const spring = reduce
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 520, damping: 38 } as const);

  return (
    <Shell>
      <div
        onFocus={onFocus}
        onBlur={onBlur}
        className="flex w-full max-w-80 flex-col items-center gap-4"
      >
        <div className="w-full rounded-xl bg-white smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900">
          <div
            role="tablist"
            aria-label="Project sections"
            className="flex gap-1 border-b border-neutral-200 px-2 pt-2 dark:border-white/10"
          >
            {TABS.map((t, i) => {
              const selected = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i, false)}
                  onKeyDown={onKeyDown}
                  className={cn(
                    "group relative h-9 rounded-md px-3 text-sm outline-none transition-colors duration-150",
                    selected
                      ? "font-medium text-neutral-900 dark:text-neutral-50"
                      : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200",
                  )}
                >
                  {selected && (
                    <>
                      {/* Focus ring: travels with the selection, shown only on keyboard focus. */}
                      <motion.span
                        aria-hidden
                        layoutId={`${uid}-focus`}
                        transition={spring}
                        className="pointer-events-none absolute inset-x-0 top-0 bottom-1.5 rounded-md opacity-0 ring-2 group-focus-visible:opacity-100 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-indigo-400 dark:ring-offset-neutral-900"
                      />
                      {/* Active indicator: shape, not just colour. */}
                      <motion.span
                        aria-hidden
                        layoutId={`${uid}-underline`}
                        transition={spring}
                        className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-neutral-900 dark:bg-neutral-100"
                      />
                    </>
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
          <Panel
            index={active}
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${TABS[active].id}`}
            tabIndex={0}
            className="rounded-b-xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          />
        </div>
        <div
          aria-hidden
          className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400"
        >
          <Key label="←" />
          <Key label="→" pressAt={frozen === null ? tick : undefined} />
          <span className="ml-1">move between tabs</span>
        </div>
      </div>
    </Shell>
  );
}

export const accessibleComponentsExample: SkillExample = {
  Before,
  After,
  caption:
    "A tab bar driven from the keyboard. Try Tab, then the arrow keys, in the right pane.",
  rules: [
    "Real buttons with tab roles; one tab stop, arrows move inside",
    "A visible focus-visible ring, 2px with offset, 3:1 contrast",
    "Active tab shows an underline and weight, not colour alone",
    "Labelled tablist and panel, so the state is announced",
  ],
  controls: ["play"],
};
