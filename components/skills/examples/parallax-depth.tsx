"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Mountain } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/** Idle drift: a slow Lissajous path in -1..1 so the scene reads without a mouse. */
function driftAt(tick: number): { x: number; y: number } {
  return { x: Math.cos(tick * 1.1) * 0.9, y: Math.sin(tick * 1.7) * 0.8 };
}

interface Pointer {
  px: MotionValue<number>;
  py: MotionValue<number>;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerLeave: () => void;
}

/** Pointer position in -1..1 over the pane; falls back to the tick drift when idle. */
function usePointer(tick: number, enabled: boolean): Pointer {
  const start = driftAt(tick);
  const px = useMotionValue(enabled ? start.x : 0);
  const py = useMotionValue(enabled ? start.y : 0);
  const hovering = useRef(false);

  useEffect(() => {
    if (!enabled || hovering.current) return;
    const d = driftAt(tick);
    const opts = { duration: 1.5, ease: [0.45, 0, 0.55, 1] as const };
    const a = animate(px, d.x, opts);
    const b = animate(py, d.y, opts);
    return () => {
      a.stop();
      b.stop();
    };
  }, [tick, enabled, px, py]);

  return {
    px,
    py,
    onPointerMove: (e) => {
      if (!enabled || e.pointerType !== "mouse") return;
      hovering.current = true;
      const r = e.currentTarget.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width) * 2 - 1);
      py.set(((e.clientY - r.top) / r.height) * 2 - 1);
    },
    onPointerLeave: () => {
      hovering.current = false;
      px.set(0);
      py.set(0);
    },
  };
}

function Layer({
  x,
  y,
  offset,
  overscan,
  fill = true,
  className,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** Max travel in px at pointer = 1 (depth factor already applied). */
  offset: { x: number; y: number };
  overscan: boolean;
  /** Cover the frame (inset 0, or negative inset when overscanned). */
  fill?: boolean;
  className?: string;
  children?: React.ReactNode;
}): React.ReactElement {
  const tx = useTransform(x, (v) => v * offset.x);
  const ty = useTransform(y, (v) => v * offset.y);
  const pad = overscan
    ? Math.ceil(Math.max(Math.abs(offset.x), Math.abs(offset.y))) + 2
    : 0;
  return (
    <motion.div
      aria-hidden
      style={{ x: tx, y: ty, ...(fill ? { inset: -pad } : {}) }}
      className={cn("absolute", className)}
    >
      {children}
    </motion.div>
  );
}

function Ridge({
  d,
  className,
}: {
  d: string;
  className: string;
}): React.ReactElement {
  return (
    <svg
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-full w-full"
    >
      <path d={d} className={className} />
    </svg>
  );
}

interface Depths {
  max: number;
  sky: number;
  far: number;
  near: number;
  front: number;
  text: number;
  badge: number;
}

function Scene({
  x,
  y,
  depths,
  overscan,
  tilt,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depths: Depths;
  overscan: boolean;
  tilt?: { rotateX: MotionValue<number>; rotateY: MotionValue<number> };
}): React.ReactElement {
  /** Vertical travel at 60% of horizontal unless the caller wants it equal. */
  const at = (f: number, vy: number): { x: number; y: number } => ({
    x: f * depths.max,
    y: f * depths.max * vy,
  });
  const vy = overscan ? 0.6 : 1;

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        style={{ ...tilt, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div className="relative h-48 w-72 overflow-hidden rounded-2xl smooth-shadow-ring-lg smooth-ring-black/10">
          <Layer
            x={x}
            y={y}
            offset={at(depths.sky, vy)}
            overscan={overscan}
            className="bg-gradient-to-b from-sky-200 to-indigo-200 dark:from-indigo-950 dark:to-slate-800"
          >
            <span className="absolute top-1/4 left-2/3 size-10 rounded-full bg-amber-100 dark:bg-amber-100/80" />
          </Layer>
          <Layer x={x} y={y} offset={at(depths.far, vy)} overscan={overscan}>
            <Ridge
              d="M0 62 L40 38 L80 54 L130 22 L180 50 L220 32 L260 46 L300 28 V100 H0Z"
              className="fill-indigo-300 dark:fill-indigo-900"
            />
          </Layer>
          <Layer x={x} y={y} offset={at(depths.near, vy)} overscan={overscan}>
            <Ridge
              d="M0 78 Q50 56 100 72 T200 66 T300 60 V100 H0Z"
              className="fill-indigo-500 dark:fill-indigo-800"
            />
          </Layer>
          <Layer x={x} y={y} offset={at(depths.front, vy)} overscan={overscan}>
            <Ridge
              d="M0 86 Q60 74 120 84 T240 80 T300 78 V100 H0Z"
              className="fill-slate-900 dark:fill-neutral-950"
            />
          </Layer>
          <Layer
            x={x}
            y={y}
            offset={at(depths.text, vy)}
            overscan={false}
            className="flex flex-col justify-end p-4"
          >
            <p className="text-sm font-medium text-white">Ridge Trail</p>
            <p className="text-[11px] text-white/70 tabular-nums">
              12.4 km · 860 m gain
            </p>
          </Layer>
        </div>
        <Layer
          x={x}
          y={y}
          offset={at(depths.badge, vy)}
          overscan={false}
          fill={false}
          className="-top-3 -right-4 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-800 smooth-shadow-ring-md smooth-ring-black/10 dark:bg-neutral-800 dark:text-neutral-100"
        >
          <Mountain className="size-3 text-indigo-500" />
          Trail of the week
        </Layer>
      </motion.div>
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const { px, py, onPointerMove, onPointerLeave } = usePointer(tick, true);

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950"
    >
      {/* Every layer, text included, moves the same 24px with the raw pointer. */}
      <Scene
        x={px}
        y={py}
        overscan={false}
        depths={{
          max: 24,
          sky: 1,
          far: 1,
          near: 1,
          front: 1,
          text: 1,
          badge: 1,
        }}
      />
    </div>
  );
}

const SPRING = { stiffness: 150, damping: 20, mass: 0.5 };

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = !!useReducedMotion();
  const { px, py, onPointerMove, onPointerLeave } = usePointer(tick, !reduce);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const rotateX = useTransform(sy, [-1, 1], [4, -4]);
  const rotateY = useTransform(sx, [-1, 1], [-5, 5]);

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 dark:bg-neutral-950"
    >
      <Scene
        x={sx}
        y={sy}
        overscan
        tilt={reduce ? undefined : { rotateX, rotateY }}
        depths={{
          max: 12,
          sky: -0.15,
          far: 0.25,
          near: 0.55,
          front: 1,
          text: 0,
          badge: 0.8,
        }}
      />
    </div>
  );
}

export const parallaxDepthExample: SkillExample = {
  Before,
  After,
  caption:
    "A layered trail card that follows the mouse and drifts on its own. Hover either pane.",
  rules: [
    "Depth factors per layer: backdrop -0.15, mid 0.25–0.55, front 1",
    "12px max travel, vertical at 60% of horizontal, through a spring",
    "Every moving layer overscanned by its max offset",
    "Text stays at depth 0; a 5deg tilt shares one 1000px perspective",
  ],
  controls: ["play"],
};
