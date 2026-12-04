"use client";

import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Globe, WifiOff, Zap } from "lucide-react";
import type { ExamplePaneProps, SkillExample } from "./types";

/** Simulated scroll progress per tick: scrub forward, hold, scrub back. */
const STOPS = [0.6, 1, 1, 0, 0.3] as const;
const progressAt = (tick: number): number => STOPS[tick % STOPS.length];

const FEATURES = [
  { label: "Realtime", icon: Zap },
  { label: "Offline", icon: WifiOff },
  { label: "Edge cached", icon: Globe },
] as const;

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

function Dots({
  style,
}: {
  style?: React.ComponentProps<typeof motion.div>["style"];
}): React.ReactElement {
  return (
    <motion.div
      aria-hidden
      style={{
        backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        ...style,
      }}
      className="absolute inset-x-0 -top-40 -bottom-40 text-neutral-300 dark:text-neutral-800"
    />
  );
}

function Artwork(): React.ReactElement {
  return (
    <div className="relative size-full bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400">
      <div className="absolute -top-6 -left-6 size-28 rounded-full bg-white/25 blur-xl" />
      <div className="absolute right-6 bottom-5 size-16 rounded-full border border-white/40" />
      <div className="absolute right-12 bottom-11 size-8 rounded-full bg-white/30" />
      <p className="absolute bottom-4 left-4 text-sm font-medium text-white">
        Launch week
      </p>
    </div>
  );
}

function Chip({
  label,
  icon: Icon,
}: (typeof FEATURES)[number]): React.ReactElement {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] text-neutral-700 smooth-shadow-ring-xs smooth-ring-black/10 dark:bg-neutral-900 dark:text-neutral-300">
      <Icon className="size-3 text-neutral-400" />
      {label}
    </span>
  );
}

function Scrollbar({
  y,
}: {
  y: MotionValue<string> | string;
}): React.ReactElement {
  return (
    <div
      aria-hidden
      className="absolute top-12 right-3 bottom-6 w-1 rounded-full bg-neutral-200 dark:bg-neutral-800"
    >
      <motion.div
        style={{ y }}
        className="h-1/5 w-full rounded-full bg-neutral-400 dark:bg-neutral-500"
      />
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const p = progressAt(tick);
  const visible = p >= 0.3;
  const shift = (0.5 - p) * 120;

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Dots style={{ y: shift }} />
      <div
        className="relative flex flex-col items-center gap-5"
        style={{ transform: `translateY(${shift}px)` }}
      >
        <motion.div
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
          transition={{ duration: 0.8, ease: "linear" }}
          className="h-40 w-64 overflow-hidden rounded-2xl sm:w-72"
        >
          <Artwork />
        </motion.div>
        <motion.div
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
          transition={{ duration: 0.8, ease: "linear" }}
          className="flex flex-wrap justify-center gap-2"
        >
          {FEATURES.map((f) => (
            <Chip key={f.label} {...f} />
          ))}
        </motion.div>
      </div>
      <Scrollbar y={`${p * 400}%`} />
    </div>
  );
}

function RevealChip({
  progress,
  index,
  feature,
}: {
  progress: MotionValue<number>;
  index: number;
  feature: (typeof FEATURES)[number];
}): React.ReactElement {
  const start = 0.4 + index * 0.1;
  const opacity = useTransform(progress, [start, start + 0.2], [0, 1]);
  const y = useTransform(progress, [start, start + 0.2], [12, 0]);
  return (
    <motion.span style={{ opacity, y }}>
      <Chip {...feature} />
    </motion.span>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const progress = useMotionValue(reduce ? 1 : progressAt(tick));

  useEffect(() => {
    if (reduce) {
      progress.set(1);
      return;
    }
    const target = progressAt(tick);
    const controls = animate(progress, target, {
      duration: target === 0 ? 1.1 : 1.3,
      ease: EASE_IN_OUT,
    });
    return () => controls.stop();
  }, [tick, reduce, progress]);

  // Beat 1 (0 → 0.6): frame opens. Beat 2 (0.4 → 0.8): chips stagger in. Last 20% holds.
  const scale = useTransform(progress, [0, 0.6], [0.82, 1]);
  const clipPath = useTransform(
    progress,
    [0, 0.6],
    ["inset(14% 12% round 28px)", "inset(0% 0% round 16px)"],
  );
  const imageScale = useTransform(progress, [0, 0.6], [1.25, 1]);
  const dotsY = useTransform(progress, [0, 1], [60, -60]);
  const thumbY = useTransform(progress, [0, 1], ["0%", "400%"]);

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {/* The page keeps scrolling behind the pinned stage. */}
      <Dots style={{ y: dotsY }} />
      <div className="relative flex flex-col items-center gap-5">
        <motion.div
          style={{ scale, clipPath }}
          className="h-40 w-64 overflow-hidden sm:w-72"
        >
          <motion.div style={{ scale: imageScale }} className="size-full">
            <Artwork />
          </motion.div>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-2">
          {FEATURES.map((f, i) => (
            <RevealChip
              key={f.label}
              progress={progress}
              index={i}
              feature={f}
            />
          ))}
        </div>
      </div>
      <Scrollbar y={thumbY} />
    </div>
  );
}

export const scrollAnimationsExample: SkillExample = {
  Before,
  After,
  caption:
    "A feature section on simulated scroll, scrubbing forward and back. The scrollbar is the input.",
  rules: [
    "Pinned stage: the section holds while progress drives it",
    "One progress value mapped to scale, clip-path and counter-scaled media",
    "Overlapping progress windows stagger the chips, reversibly",
    "Last 20% holds the final frame; no trigger-all-at-once fade",
  ],
  controls: ["play"],
};
