"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const CARDS = [
  { n: "01", title: "Capture", body: "Drop ideas in as they come." },
  { n: "02", title: "Sort", body: "Group what belongs together." },
  { n: "03", title: "Plan", body: "Pick the three that matter." },
  { n: "04", title: "Ship", body: "Small, often, and on time." },
  { n: "05", title: "Review", body: "Keep what worked. Cut the rest." },
] as const;

const CARD_W = 176; // w-44
const STEP = CARD_W + 16; // gap-4
const LAST = CARDS.length - 1;
const MIN_X = -LAST * STEP;
const THRESHOLD = 6;
const FLICK_V = 500;
const IDLE_MS = 3000;
const SPRING = { type: "spring", stiffness: 450, damping: 42 } as const;

const clamp = (v: number, lo: number, hi: number): number =>
  Math.min(hi, Math.max(lo, v));

/** iOS-style resistance: gives less with every pixel, never exceeds `dim`. */
const rubber = (over: number, dim: number): number =>
  (1 - 1 / ((over * 0.55) / dim + 1)) * dim;

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full flex-col items-stretch justify-center gap-5 overflow-hidden bg-neutral-50 pt-4 dark:bg-neutral-950">
      {children}
    </div>
  );
}

function Card({
  card,
  active,
  lifted,
}: {
  card: (typeof CARDS)[number];
  active: boolean;
  lifted: boolean;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex h-52 w-44 shrink-0 flex-col justify-between rounded-2xl bg-white p-4 transition-shadow duration-200 dark:bg-neutral-900",
        lifted
          ? "smooth-shadow-ring-xl smooth-ring-black/10"
          : "smooth-shadow-ring-sm smooth-ring-black/10",
      )}
    >
      <span
        className={cn(
          "font-mono text-xs transition-colors",
          active ? "text-indigo-500" : "text-neutral-400 dark:text-neutral-600",
        )}
      >
        {card.n}
      </span>
      <div>
        <div
          className={cn(
            "mb-3 h-1 rounded-full transition-[width,background-color] duration-300",
            active
              ? "w-10 bg-indigo-500"
              : "w-5 bg-neutral-200 dark:bg-neutral-800",
          )}
        />
        <p className="text-base font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
          {card.title}
        </p>
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
          {card.body}
        </p>
      </div>
    </div>
  );
}

function Track({
  x,
  scale,
  index,
  lifted,
}: {
  x: MotionValue<number>;
  scale?: MotionValue<number>;
  index: number;
  lifted: boolean;
}): React.ReactElement {
  return (
    <motion.div
      style={{ x }}
      className="absolute top-1/2 left-1/2 -mt-26 -ml-22 flex gap-4"
    >
      {CARDS.map((card, i) => (
        <motion.div
          key={card.n}
          role="group"
          aria-label={`${i + 1} of ${CARDS.length}`}
          style={{ scale }}
        >
          <Card card={card} active={i === index} lifted={lifted} />
        </motion.div>
      ))}
    </motion.div>
  );
}

const viewportClass =
  "relative h-60 touch-pan-y overflow-hidden outline-none select-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]";

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const drag = useRef<{ downX: number; startX: number } | null>(null);
  const lastTouch = useRef(0);
  const dir = useRef(1);

  // Autoplay: linear tween to the next card; at the ends it just turns around.
  useEffect(() => {
    if (tick === 0 || drag.current || Date.now() - lastTouch.current < IDLE_MS)
      return;
    const i = indexRef.current;
    if (i + dir.current > LAST || i + dir.current < 0) dir.current *= -1;
    const next = i + dir.current;
    indexRef.current = next;
    setIndex(next);
    animate(x, -next * STEP, { duration: 0.3, ease: "linear" });
  }, [tick, x]);

  return (
    <Shell>
      <div
        className={cn(viewportClass, "cursor-default")}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          x.stop();
          drag.current = { downX: e.clientX, startX: x.get() };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          // Moves on the first pixel, hard-clamped at the ends.
          x.set(clamp(d.startX + e.clientX - d.downX, MIN_X, 0));
        }}
        onPointerUp={() => {
          drag.current = null;
          lastTouch.current = Date.now();
          const next = clamp(Math.round(-x.get() / STEP), 0, LAST);
          indexRef.current = next;
          setIndex(next);
          animate(x, -next * STEP, { duration: 0.3, ease: "linear" });
        }}
      >
        <Track x={x} index={index} lifted={false} />
      </div>
      <div className="h-7" />
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

type Drag = {
  id: number;
  downX: number;
  downY: number;
  originX: number;
  startX: number;
  state: "pending" | "dragging" | "scrolling";
  samples: { t: number; x: number }[];
};

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const viewportRef = useRef<HTMLDivElement>(null);
  const width = useRef(480);
  const x = useMotionValue(0);
  const lift = useSpring(0, { stiffness: 500, damping: 30 });
  const scale = useTransform(lift, [0, 1], [1, 1.04]);
  const fingerX = useMotionValue(0);
  const fingerO = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [lifted, setLifted] = useState(false);
  const [readout, setReadout] = useState("drag, flick or use arrows");
  const drag = useRef<Drag | null>(null);
  const indexRef = useRef(0);
  const lastTouch = useRef(0);
  const dir = useRef(1);
  const script = useRef<AnimationPlaybackControls[]>([]);
  const scriptId = useRef(0);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      width.current = el.offsetWidth;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Abort any scripted gesture on unmount, so its async tail never runs.
  useEffect(
    () => () => {
      scriptId.current++;
      script.current.forEach((c) => c.stop());
    },
    [],
  );

  const stopScript = (): void => {
    scriptId.current++;
    script.current.forEach((c) => c.stop());
    script.current = [];
    fingerO.set(0);
  };

  const settle = (next: number, velocity: number): void => {
    indexRef.current = next;
    setIndex(next);
    animate(
      x,
      -next * STEP,
      reduce ? { duration: 0 } : { ...SPRING, velocity },
    );
  };

  const go = (next: number): void => {
    stopScript();
    lastTouch.current = Date.now();
    const target = clamp(next, 0, LAST);
    setReadout(
      target === indexRef.current
        ? "edge"
        : target > indexRef.current
          ? "→ next"
          : "← prev",
    );
    settle(target, 0);
  };

  // Autoplay when idle: a scripted flick, and a rubber-band pull at each end.
  useEffect(() => {
    if (
      tick === 0 ||
      reduce ||
      drag.current ||
      Date.now() - lastTouch.current < IDLE_MS
    )
      return;
    stopScript();
    const id = scriptId.current;
    const live = (): boolean => id === scriptId.current;
    const d = dir.current;
    const i = indexRef.current;
    const atEnd = i + d > LAST || i + d < 0;
    const run = async (): Promise<void> => {
      const base = -i * STEP;
      fingerX.set(0);
      fingerO.set(1);
      lift.set(1);
      if (atEnd) {
        const pull = 140 * d;
        const c = animate(x, base - rubber(Math.abs(pull), width.current) * d, {
          duration: 0.45,
          ease: "easeOut",
        });
        script.current = [
          c,
          animate(fingerX, -pull, { duration: 0.45, ease: "easeOut" }),
        ];
        setReadout(
          `pull 140px → shows ${Math.round(rubber(140, width.current))}px`,
        );
        await c;
        if (!live()) return;
        fingerO.set(0);
        lift.set(0);
        setReadout("edge → spring back");
        animate(x, base, { type: "spring", stiffness: 380, damping: 26 });
        dir.current = -d;
        return;
      }
      const c = animate(x, base - 36 * d, { duration: 0.16, ease: "easeIn" });
      script.current = [
        c,
        animate(fingerX, -36 * d, { duration: 0.16, ease: "easeIn" }),
      ];
      await c;
      if (!live()) return;
      fingerO.set(0);
      lift.set(0);
      setReadout(`v 900px/s ${d > 0 ? "→ next" : "← prev"}`);
      settle(i + d, -900 * d);
    };
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (e.button !== 0) return;
    stopScript();
    lift.set(0);
    x.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      id: e.pointerId,
      downX: e.clientX,
      downY: e.clientY,
      originX: e.clientX,
      startX: x.get(),
      state: "pending",
      samples: [{ t: e.timeStamp, x: e.clientX }],
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.state === "pending") {
      const dx = e.clientX - d.downX;
      const dy = e.clientY - d.downY;
      if (Math.hypot(dx, dy) < THRESHOLD) return;
      d.state = Math.abs(dx) > Math.abs(dy) ? "dragging" : "scrolling";
      d.originX = e.clientX; // follow from here, so the card does not jump
      if (d.state === "dragging") {
        setLifted(true);
        if (!reduce) lift.set(1);
      }
    }
    if (d.state !== "dragging") return;
    d.samples.push({ t: e.timeStamp, x: e.clientX });
    while (d.samples.length > 2 && d.samples[0].t < e.timeStamp - 100)
      d.samples.shift();
    const raw = d.startX + e.clientX - d.originX;
    const w = width.current;
    x.set(
      raw > 0
        ? rubber(raw, w)
        : raw < MIN_X
          ? MIN_X - rubber(MIN_X - raw, w)
          : raw,
    );
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>): void => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    lastTouch.current = Date.now();
    setLifted(false);
    lift.set(0);
    if (d.state !== "dragging") return;
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const dt = last.t - first.t;
    const idle = e.timeStamp - last.t > 80;
    const v = dt > 0 && !idle ? ((last.x - first.x) / dt) * 1000 : 0;
    const from = Math.round(-d.startX / STEP);
    const moved = x.get() - d.startX;
    let next = from;
    if (Math.abs(v) > FLICK_V) next = from - Math.sign(v);
    else if (Math.abs(moved) > STEP * 0.3) next = from - Math.sign(moved);
    next = clamp(next, 0, LAST);
    const label =
      next > from
        ? "→ next"
        : next < from
          ? "← prev"
          : x.get() > 0 || x.get() < MIN_X
            ? "→ spring back"
            : "→ stay";
    setReadout(`v ${Math.abs(Math.round(v))}px/s ${label}`);
    settle(next, v);
  };

  return (
    <Shell>
      <div
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Workflow steps"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(indexRef.current + 1);
          else if (e.key === "ArrowLeft") go(indexRef.current - 1);
          else if (e.key === "Home") go(0);
          else if (e.key === "End") go(LAST);
          else return;
          e.preventDefault();
        }}
        className={cn(
          viewportClass,
          "focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset",
          lifted ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <Track x={x} scale={scale} index={index} lifted={lifted} />
        <motion.span
          aria-hidden
          style={{ x: fingerX, opacity: fingerO }}
          className="pointer-events-none absolute top-1/2 left-1/2 -mt-5 -ml-5 size-10 rounded-full bg-indigo-500/25 ring-2 ring-indigo-500/60"
        />
      </div>
      <div className="flex h-7 items-center justify-between px-6">
        <div className="flex items-center gap-1">
          {[
            {
              label: "Previous card",
              Icon: ChevronLeft,
              to: index - 1,
              off: index === 0,
            },
            {
              label: "Next card",
              Icon: ChevronRight,
              to: index + 1,
              off: index === LAST,
            },
          ].map(({ label, Icon, to, off }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={off}
              onClick={() => go(to)}
              className="grid size-7 place-items-center rounded-full bg-white text-neutral-700 outline-none smooth-shadow-ring-xs smooth-ring-black/10 transition-opacity focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-40 dark:bg-neutral-900 dark:text-neutral-300"
            >
              <Icon className="size-3.5" aria-hidden />
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-neutral-500 tabular-nums dark:text-neutral-400">
          {readout}
        </span>
      </div>
    </Shell>
  );
}

export const gesturePhysicsExample: SkillExample = {
  Before,
  After,
  caption:
    "A swipeable card carousel. Drag it, flick it, pull it past the ends.",
  rules: [
    "6px threshold and axis lock before the drag commits",
    "Rubber-band past the bounds instead of a hard clamp",
    "Flick velocity picks the card; the spring inherits it",
    "Lift while held, plus arrow buttons and keys",
  ],
  controls: ["play"],
};
