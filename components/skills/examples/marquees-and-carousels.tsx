"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Circle,
  Diamond,
  Hexagon,
  Square,
  Triangle,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const LOGOS = [
  { name: "Northwind", Icon: Hexagon },
  { name: "Vertex", Icon: Triangle },
  { name: "Orbit", Icon: Circle },
  { name: "Blockwise", Icon: Square },
  { name: "Facet", Icon: Diamond },
  { name: "Voltage", Icon: Zap },
] as const;

const CARDS = [
  {
    title: "Deploys",
    stat: "1,284",
    delta: "+12%",
    up: true,
    stroke: "stroke-indigo-500",
    series: [4, 6, 5, 7, 6, 8, 9, 8, 11],
  },
  {
    title: "Uptime",
    stat: "99.98%",
    delta: "+0.01",
    up: true,
    stroke: "stroke-emerald-500",
    series: [8, 8, 7, 8, 8, 9, 8, 9, 9],
  },
  {
    title: "Latency",
    stat: "42ms",
    delta: "−6ms",
    up: true,
    stroke: "stroke-amber-500",
    series: [9, 8, 9, 7, 7, 6, 6, 5, 5],
  },
  {
    title: "Errors",
    stat: "0.02%",
    delta: "+0.01",
    up: false,
    stroke: "stroke-rose-500",
    series: [3, 2, 3, 2, 2, 4, 3, 5, 4],
  },
  {
    title: "Builds",
    stat: "312",
    delta: "+8%",
    up: true,
    stroke: "stroke-sky-500",
    series: [5, 6, 6, 5, 7, 7, 8, 7, 9],
  },
] as const;

const CARD_W = 176; // w-44
const GAP = 12; // gap-3
const STEP = CARD_W + GAP;
const SPEED_PX_PER_S = 40;

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full flex-col justify-center gap-7 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {children}
    </div>
  );
}

function Logo({ logo }: { logo: (typeof LOGOS)[number] }): React.ReactElement {
  const { Icon, name } = logo;
  return (
    <span className="flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-neutral-400 dark:text-neutral-500">
      <Icon className="size-[18px]" strokeWidth={2.25} />
      {name}
    </span>
  );
}

function Spark({
  series,
  stroke,
}: {
  series: readonly number[];
  stroke: string;
}): React.ReactElement {
  const max = Math.max(...series);
  const min = Math.min(...series) - 1;
  const d = series
    .map(
      (v, i) =>
        `${i ? "L" : "M"}${(i / (series.length - 1)) * 100} ${28 - ((v - min) / (max - min)) * 24}`,
    )
    .join(" ");
  return (
    <svg
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      className="h-7 w-full overflow-visible"
      aria-hidden
    >
      <path
        d={d}
        fill="none"
        className={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Card({ card }: { card: (typeof CARDS)[number] }): React.ReactElement {
  return (
    <div className="flex h-32 w-44 shrink-0 flex-col justify-between rounded-2xl bg-white p-3.5 smooth-shadow-ring-sm smooth-ring-black/[0.07] dark:bg-neutral-900 dark:smooth-ring-white/10">
      <div className="flex items-center justify-between">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {card.title}
        </p>
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-medium tabular-nums",
            card.up
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              : "bg-rose-500/10 text-rose-700 dark:text-rose-400",
          )}
        >
          {card.delta}
        </span>
      </div>
      <p className="text-[22px] leading-none font-semibold tracking-[-0.03em] text-neutral-900 tabular-nums dark:text-neutral-50">
        {card.stat}
      </p>
      <Spark series={card.series} stroke={card.stroke} />
    </div>
  );
}

/** "Trusted by" label above the logos. */
function Eyebrow(): React.ReactElement {
  return (
    <p className="text-center text-[11px] text-neutral-500 dark:text-neutral-400">
      Trusted by 2,000+ teams shipping every day
    </p>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const railRef = useRef<HTMLDivElement>(null);

  // Auto-advance by setting scrollLeft: an instant jump, no easing, no snap.
  useEffect(() => {
    railRef.current?.scrollTo({ left: (tick % CARDS.length) * STEP });
  }, [tick]);

  return (
    <Shell>
      <div className="grid gap-4">
        <Eyebrow />
        <div className="overflow-hidden">
          <motion.div
            className="flex w-max gap-12"
            animate={{ x: ["0%", "-60%"] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          >
            {LOGOS.map((logo) => (
              <Logo key={logo.name} logo={logo} />
            ))}
          </motion.div>
        </div>
      </div>
      <div ref={railRef} className="flex gap-3 overflow-x-auto px-6 pb-2">
        {CARDS.map((card) => (
          <Card key={card.title} card={card} />
        ))}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

function Marquee(): React.ReactElement {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef);
  const half = useRef(0);
  const x = useMotionValue(0);
  // Hover eases the speed to zero instead of freezing mid-frame.
  const speed = useSpring(1, { stiffness: 120, damping: 24 });

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = (): void => {
      half.current = el.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView || half.current === 0) return;
    let next = x.get() - (SPEED_PX_PER_S * speed.get() * delta) / 1000;
    if (next <= -half.current) next += half.current;
    x.set(next);
  });

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => speed.set(0)}
      onPointerLeave={() => speed.set(1)}
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max">
        {[...LOGOS, ...LOGOS].map((logo, i) => (
          // Trailing padding = gap, so both halves are exactly equal width.
          <div
            key={i}
            aria-hidden={i >= LOGOS.length}
            className="shrink-0 pr-12"
          >
            <Logo logo={logo} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Rail({ tick }: { tick: number }): React.ReactElement {
  const reduce = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [viewportW, setViewportW] = useState(0);
  const [offset, setOffset] = useState(0);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = (): void => setViewportW(el.offsetWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const contentW = CARDS.length * STEP - GAP + 48; // + px-6 on both sides
  const minX = Math.min(0, viewportW - contentW);
  const lastIndex = Math.max(0, Math.ceil(-minX / STEP));
  const positions = lastIndex + 1;
  const index = (((tick + offset) % positions) + positions) % positions;

  const snap = (to: number): void => {
    animate(
      x,
      Math.max(minX, -to * STEP),
      reduce
        ? { duration: 0 }
        : { type: "spring", stiffness: 300, damping: 36 },
    );
  };

  // The tick (and clicks, via offset) move the index; the spring follows.
  useEffect(() => {
    const controls = animate(
      x,
      Math.max(minX, -index * STEP),
      reduce
        ? { duration: 0 }
        : { type: "spring", stiffness: 300, damping: 36 },
    );
    return () => controls.stop();
  }, [index, minX, reduce, x]);

  const goTo = (next: number): void => {
    const clamped = Math.max(0, Math.min(lastIndex, next));
    // Snap explicitly too: a drag that lands on the current index changes no state.
    snap(clamped);
    setOffset((o) => o + clamped - index);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Project metrics"
      className="flex flex-col gap-3"
    >
      <div
        ref={viewportRef}
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]"
      >
        <motion.div
          drag="x"
          style={{ x }}
          dragConstraints={{ left: minX, right: 0 }}
          dragElastic={0.08}
          onDragEnd={(_, info) => {
            const projected = x.get() + info.velocity.x * 0.2;
            goTo(Math.round(-projected / STEP));
          }}
          className="flex w-max cursor-grab gap-3 px-6 py-2 active:cursor-grabbing"
        >
          {CARDS.map((card, i) => (
            <div
              key={card.title}
              role="group"
              aria-label={`${i + 1} of ${CARDS.length}`}
              className="select-none"
            >
              <Card card={card} />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex items-center justify-between px-6">
        <div className="flex">
          {Array.from({ length: positions }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => goTo(i)}
              className="grid size-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-200",
                  i === index
                    ? "w-4 bg-neutral-900 dark:bg-neutral-100"
                    : "w-1.5 bg-neutral-300 dark:bg-neutral-700",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {[
            {
              label: "Previous slide",
              Icon: ChevronLeft,
              to: index - 1,
              off: index === 0,
            },
            {
              label: "Next slide",
              Icon: ChevronRight,
              to: index + 1,
              off: index === lastIndex,
            },
          ].map(({ label, Icon, to, off }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={off}
              onClick={() => goTo(to)}
              className="grid size-7 place-items-center rounded-full bg-white text-neutral-700 smooth-shadow-ring-xs smooth-ring-black/10 outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-40 dark:bg-neutral-900 dark:text-neutral-300"
            >
              <Icon className="size-3.5" aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Shell>
      <div className="grid gap-4">
        <Eyebrow />
        <Marquee />
      </div>
      <Rail tick={tick} />
    </Shell>
  );
}

export const marqueesAndCarouselsExample: SkillExample = {
  Before,
  After,
  caption: "A logo marquee over a card rail. Hover the marquee, drag the rail.",
  rules: [
    "Duplicated track looped at -50%: no seam, no snap-back",
    "Constant speed in px/s, linear, eased to a stop on hover",
    "Edges faded with a mask, not chopped",
    "Rail throws with momentum and snaps; labelled dots and arrows",
  ],
  controls: ["play"],
};
