"use client";

import { useReducedMotion } from "motion/react";
import { BarChart3, Bell, Code2, Lock, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const CARD =
  "relative flex flex-col overflow-hidden rounded-2xl bg-white smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900";

/* ---------------------------------------------------------------- Before */

const FLAT = [
  { Icon: BarChart3, title: "Analytics", body: "Track every metric." },
  { Icon: Zap, title: "Fast", body: "Loads in milliseconds." },
  { Icon: Users, title: "Teams", body: "Invite your whole team." },
  { Icon: Bell, title: "Alerts", body: "Get notified instantly." },
  { Icon: Code2, title: "API", body: "Build anything on top." },
  { Icon: Lock, title: "Secure", body: "Encrypted end to end." },
] as const;

function Before(): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 p-4 dark:bg-neutral-950">
      <div className="grid w-full max-w-lg grid-cols-3 gap-2">
        {FLAT.map(({ Icon, title, body }) => (
          <div key={title} className={cn(CARD, "gap-1.5 p-3")}>
            <Icon className="size-4 text-indigo-500" />
            <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </h3>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
              {body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Visuals */

const BARS = [28, 44, 36, 58, 50, 72, 64, 86, 78, 96] as const;

function ChartVisual(): React.ReactElement {
  return (
    <div className="absolute inset-x-0 top-3 bottom-0 -mr-4 pl-4 [mask-image:linear-gradient(to_bottom,black_55%,transparent),linear-gradient(to_right,black_75%,transparent)] [mask-composite:intersect]">
      <div className="flex h-full w-[115%] items-end gap-1.5">
        {BARS.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={cn(
              "flex-1 rounded-t-md",
              i === BARS.length - 1
                ? "bg-indigo-500"
                : "bg-neutral-200 dark:bg-neutral-800",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function StatVisual(): React.ReactElement {
  return (
    <div className="flex h-full items-end px-3">
      <span className="text-2xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-neutral-50">
        42ms
      </span>
      <span className="mb-1 ml-1.5 text-[10px] text-emerald-600 dark:text-emerald-400">
        p95
      </span>
    </div>
  );
}

function AvatarVisual(): React.ReactElement {
  return (
    <div className="flex h-full items-end px-3">
      {["bg-indigo-400", "bg-sky-400", "bg-amber-400", "bg-rose-400"].map(
        (c, i) => (
          <span
            key={c}
            className={cn(
              "-ml-1.5 size-6 rounded-full ring-2 ring-white first:ml-0 dark:ring-neutral-900",
              c,
            )}
            style={{ zIndex: 4 - i }}
          />
        ),
      )}
      <span className="ml-1.5 text-[10px] text-neutral-500 dark:text-neutral-400">
        +12
      </span>
    </div>
  );
}

function ToggleVisual(): React.ReactElement {
  return (
    <div className="flex h-full items-end gap-2 px-3">
      <span className="flex h-4 w-7 items-center justify-end rounded-full bg-indigo-500 p-0.5">
        <span className="size-3 rounded-full bg-white" />
      </span>
      <span className="text-[10px] text-neutral-600 dark:text-neutral-300">
        Alert on spike
      </span>
    </div>
  );
}

function CodeVisual(): React.ReactElement {
  const lines = [
    ["text-indigo-500", "await", "client.events.track({"],
    ["text-neutral-400", "  name:", '"checkout",'],
    ["text-neutral-400", "  value:", "129"],
    ["text-neutral-400", "})", ""],
  ] as const;
  return (
    <div className="absolute inset-0 top-3 -mr-6 [mask-image:linear-gradient(to_right,black_60%,transparent)]">
      <pre className="w-[140%] rounded-tl-lg bg-neutral-100 px-3 py-2 font-mono text-[9px] leading-relaxed text-neutral-700 ml-3 dark:bg-neutral-800/70 dark:text-neutral-300">
        {lines.map(([cls, a, b], i) => (
          <div key={i}>
            <span className={cls}>{a}</span> {b}
          </div>
        ))}
      </pre>
    </div>
  );
}

const CELLS = [
  {
    id: "hero",
    title: "Analytics that explain themselves",
    body: "Every chart links back to the events behind it.",
    span: "col-span-3 row-span-2",
    Visual: ChartVisual,
  },
  {
    id: "speed",
    title: "Fast queries",
    body: null,
    span: "col-span-2",
    Visual: StatVisual,
  },
  {
    id: "alerts",
    title: "Alerts",
    body: null,
    span: "col-span-2",
    Visual: ToggleVisual,
  },
  {
    id: "team",
    title: "Shared views",
    body: null,
    span: "col-span-2",
    Visual: AvatarVisual,
  },
  {
    id: "api",
    title: "Typed API",
    body: null,
    span: "col-span-3",
    Visual: CodeVisual,
  },
] as const;

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const active = reduce ? 0 : tick % CELLS.length;

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-4 pt-12 pb-4 dark:bg-neutral-950">
      <div className="grid h-full max-h-80 w-full max-w-lg grid-cols-5 grid-rows-3 gap-2">
        {CELLS.map(({ id, title, body, span, Visual }, i) => {
          const on = i === active;
          return (
            <div key={id} className={cn("relative", span)}>
              <div
                className={cn(
                  CARD,
                  "size-full transition-[opacity,filter] duration-300",
                  on ? "opacity-100" : "opacity-60 grayscale",
                )}
              >
                <div aria-hidden className="relative min-h-0 flex-1">
                  <Visual />
                </div>
                <div
                  className={cn(
                    "relative px-3 pt-2",
                    id === "hero" ? "pb-3" : "pb-2.5",
                  )}
                >
                  <h3
                    className={cn(
                      "font-medium text-neutral-900 dark:text-neutral-50",
                      id === "hero" ? "text-sm" : "text-[11px]",
                    )}
                  >
                    {title}
                  </h3>
                  {body && (
                    <p className="mt-0.5 text-[10px] text-neutral-500 dark:text-neutral-400">
                      {body}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const bentoGridsExample: SkillExample = {
  Before,
  After,
  caption: "A feature bento whose focus moves to a different card each step.",
  rules: [
    "One hero cell spans 3 columns and 2 rows",
    "Rows alternate 3/2 then 2/3 on a 5-column grid",
    "Visuals bleed off the card edge and fade under a mask",
    "The focused card stays in colour; the rest dim and desaturate",
  ],
  controls: ["play"],
};
