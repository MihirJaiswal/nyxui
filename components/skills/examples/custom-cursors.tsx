"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, TextCursor } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

type Mode = "idle" | "view" | "magnet" | "text";

/** The scripted tour the demo plays when no real mouse is over it. */
const TOUR: readonly Mode[] = ["idle", "view", "magnet", "text"];
const FOLLOW = { stiffness: 500, damping: 40, mass: 0.4 } as const;

interface Tour {
  sceneRef: React.RefObject<HTMLDivElement | null>;
  cardRef: React.RefObject<HTMLDivElement | null>;
  buttonRef: React.RefObject<HTMLSpanElement | null>;
  inputRef: React.RefObject<HTMLInputElement | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  mode: Mode;
  live: boolean;
  /** Center of the button in scene coordinates. */
  buttonCenter: () => { x: number; y: number };
  handlers: {
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
    onPointerLeave: () => void;
  };
}

/**
 * Pointer position in scene-local pixels. Rects are divided by the scene's
 * own scale so the demo also works inside the 60% gallery preview.
 */
function usePointerTour(tick: number): Tour {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const x = useMotionValue(-40);
  const y = useMotionValue(-40);
  const placed = useRef(false);
  const [live, setLive] = useState(false);
  const [liveMode, setLiveMode] = useState<Mode>("idle");

  const local = useCallback(
    (r: DOMRect): { x: number; y: number; w: number; h: number } => {
      const scene = sceneRef.current;
      if (!scene) return { x: 0, y: 0, w: 0, h: 0 };
      const s = scene.getBoundingClientRect();
      const k = s.width / scene.offsetWidth || 1;
      return {
        x: (r.left - s.left) / k,
        y: (r.top - s.top) / k,
        w: r.width / k,
        h: r.height / k,
      };
    },
    [],
  );

  const buttonCenter = useCallback((): { x: number; y: number } => {
    const el = buttonRef.current;
    if (!el) return { x: 0, y: 0 };
    const b = local(el.getBoundingClientRect());
    return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  }, [local]);

  const tourMode = TOUR[tick % TOUR.length];

  useEffect(() => {
    if (live) return;
    const scene = sceneRef.current;
    if (!scene) return;
    let target = { x: scene.offsetWidth * 0.5, y: scene.offsetHeight * 0.86 };
    if (tourMode === "view" && cardRef.current) {
      const c = local(cardRef.current.getBoundingClientRect());
      target = { x: c.x + c.w * 0.55, y: c.y + c.h * 0.4 };
    } else if (tourMode === "magnet") {
      const c = buttonCenter();
      target = { x: c.x + 16, y: c.y + 7 };
    } else if (tourMode === "text" && inputRef.current) {
      const c = local(inputRef.current.getBoundingClientRect());
      target = { x: c.x + c.w * 0.4, y: c.y + c.h / 2 };
    }
    if (!placed.current) {
      placed.current = true;
      x.set(target.x);
      y.set(target.y);
      return;
    }
    const ease = [0.65, 0, 0.35, 1] as const;
    const ax = animate(x, target.x, { duration: 0.7, ease });
    const ay = animate(y, target.y, { duration: 0.7, ease });
    return () => {
      ax.stop();
      ay.stop();
    };
  }, [tourMode, live, local, buttonCenter, x, y]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (e.pointerType !== "mouse") return;
    const p = local(new DOMRect(e.clientX, e.clientY, 0, 0));
    x.set(p.x);
    y.set(p.y);
    const hit = (e.target as Element).closest<HTMLElement>("[data-cursor]");
    setLiveMode((hit?.dataset.cursor as Mode | undefined) ?? "idle");
    setLive(true);
  };

  return {
    sceneRef,
    cardRef,
    buttonRef,
    inputRef,
    x,
    y,
    mode: live ? liveMode : tourMode,
    live,
    buttonCenter,
    handlers: {
      onPointerMove,
      onPointerLeave: () => {
        setLive(false);
        setLiveMode("idle");
      },
    },
  };
}

function Scene({
  tour,
  className,
  buttonStyle,
  children,
}: {
  tour: Tour;
  className?: string;
  buttonStyle?: { x: MotionValue<number>; y: MotionValue<number> };
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      ref={tour.sceneRef}
      {...tour.handlers}
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-6 pt-8 dark:bg-neutral-950",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <div
          ref={tour.cardRef}
          data-cursor="view"
          className="w-36 rounded-xl bg-white p-2 smooth-shadow-ring-sm smooth-ring-black/10 sm:w-44 dark:bg-neutral-900"
        >
          <div className="aspect-4/3 rounded-lg bg-linear-to-br from-violet-400 to-fuchsia-300 dark:from-violet-500 dark:to-fuchsia-400" />
          <p className="mt-2 px-1 text-xs font-medium text-neutral-900 dark:text-neutral-100">
            Halo redesign
          </p>
          <p className="px-1 pb-1 text-[10px] text-neutral-500">Case study</p>
        </div>
        <div className="flex w-36 flex-col gap-2 sm:w-40">
          <p className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
            Start a project
          </p>
          <input
            ref={tour.inputRef}
            data-cursor="text"
            tabIndex={-1}
            readOnly
            placeholder="you@company.com"
            className="h-8 w-full rounded-lg border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none placeholder:text-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
          />
          <motion.span
            ref={tour.buttonRef}
            data-cursor="magnet"
            style={buttonStyle}
            className="inline-flex h-8 items-center justify-center gap-1 rounded-full bg-neutral-900 text-xs text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            Get in touch <ArrowUpRight className="size-3" />
          </motion.span>
        </div>
      </div>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const tour = usePointerTour(tick);
  return (
    // cursor: none on everything, the text field included.
    <Scene tour={tour} className="cursor-none [&_*]:cursor-none">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 size-8 -translate-1/2 rounded-full border border-neutral-900 dark:border-neutral-100"
        style={{ x: tour.x, y: tour.y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 size-2 -translate-1/2 rounded-full bg-neutral-900 dark:bg-neutral-100"
        style={{ x: tour.x, y: tour.y }}
      />
    </Scene>
  );
}

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const tour = usePointerTour(tick);
  const reduce = useReducedMotion() ?? false;
  const fx = useSpring(tour.x, FOLLOW);
  const fy = useSpring(tour.y, FOLLOW);
  const mx = useSpring(0, { stiffness: 300, damping: 20 });
  const my = useSpring(0, { stiffness: 300, damping: 20 });
  const { mode, buttonCenter } = tour;

  // Magnetic pull: 30% of the pointer's offset from the button center.
  const pull = useCallback((): void => {
    if (mode !== "magnet" || reduce) {
      mx.set(0);
      my.set(0);
      return;
    }
    const c = buttonCenter();
    mx.set((tour.x.get() - c.x) * 0.3);
    my.set((tour.y.get() - c.y) * 0.3);
  }, [mode, reduce, buttonCenter, mx, my, tour.x, tour.y]);

  useEffect(pull, [pull]);
  useMotionValueEvent(tour.x, "change", pull);
  useMotionValueEvent(tour.y, "change", pull);

  const followX = reduce ? tour.x : fx;
  const followY = reduce ? tour.y : fy;

  return (
    <Scene
      tour={tour}
      // Fine pointers only, and the text field keeps its I-beam.
      className="[@media(pointer:fine)]:cursor-none [@media(pointer:fine)]:[&_*]:cursor-none [@media(pointer:fine)]:[&_input]:cursor-text"
      buttonStyle={{ x: mx, y: my }}
    >
      {/* Follower: springy, carries the contextual label. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0"
        style={{ x: followX, y: followY }}
      >
        <motion.div
          className="-translate-1/2 grid size-16 place-items-center rounded-full bg-neutral-900 text-[11px] font-medium text-white dark:bg-white dark:text-neutral-900"
          initial={false}
          animate={{
            // Idle: a faint halo trailing the dot. View: a solid label.
            scale: mode === "view" ? 1 : mode === "idle" ? 0.45 : 0.15,
            opacity: mode === "view" ? 1 : mode === "idle" ? 0.12 : 0,
          }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 400, damping: 30 }
          }
        >
          <motion.span
            initial={false}
            animate={{ opacity: mode === "view" ? 1 : 0 }}
            transition={{ duration: 0.15 }}
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Hotspot: zero lag, so clicks land where the user aims. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0"
        style={{ x: tour.x, y: tour.y }}
      >
        <motion.div
          className="size-1.5 -translate-1/2 rounded-full bg-neutral-900 dark:bg-white"
          initial={false}
          animate={{ opacity: mode === "view" || mode === "text" ? 0 : 1 }}
          transition={{ duration: 0.12 }}
        />
        {/* Stand-in for the native I-beam during the scripted tour. */}
        {!tour.live && (
          <motion.div
            className="-translate-1/2"
            initial={false}
            animate={{ opacity: mode === "text" ? 1 : 0 }}
            transition={{ duration: 0.12 }}
          >
            <TextCursor className="size-4 text-neutral-900 dark:text-neutral-100" />
          </motion.div>
        )}
      </motion.div>
    </Scene>
  );
}

export const customCursorsExample: SkillExample = {
  Before,
  After,
  caption:
    "A card, a text field and a button. Move your mouse over it, or watch the cursor tour the targets.",
  rules: [
    "Zero-lag hotspot; only the follower springs, about 60ms behind",
    "The follower grows into a View label over the card, it never just chases",
    "Magnetic pull at 30% on the one primary action",
    "Native I-beam stays on the text field; fine pointers only",
  ],
  controls: ["play"],
};
