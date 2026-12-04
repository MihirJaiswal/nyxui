"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Activity, Radio, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const FEATURES = [
  {
    title: "Edge runtime",
    body: "Cold starts under 40ms in 18 regions.",
    Icon: Zap,
  },
  {
    title: "Live metrics",
    body: "p95 latency, per route, every second.",
    Icon: Activity,
  },
  {
    title: "Realtime",
    body: "Presence and broadcast over one socket.",
    Icon: Radio,
  },
] as const;

/** Simulated pointer stops, in grid-relative units (0..1, can overshoot for proximity). */
const WAYPOINTS = [
  [0.03, 0.22],
  [0.2, 1.08],
  [0.36, 0.55],
  [0.5, -0.07],
  [0.64, 0.7],
  [0.16, -0.06],
] as const;

const SPREAD = 30; // wedge = 60deg arc
const PROXIMITY = 64; // px outside the card that still lights it
const INACTIVE = 0.35; // fraction of half the short side that stays dark
const BORDER = 2; // px ring

/** Theme tokens for the glow: stronger in dark, a tinted hairline in light. */
const GLOW_VARS =
  "[--glow:rgb(79_70_229)] [--spot:rgb(99_102_241/0.09)] dark:[--glow:rgb(165_180_252)] dark:[--spot:rgb(129_140_248/0.16)]";

/** A ring cut out of any background: full box minus content box. */
const RING_MASK: React.CSSProperties = {
  padding: BORDER,
  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  maskComposite: "exclude",
  WebkitMask:
    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
};

const WEDGE = `conic-gradient(from calc((var(--start) - ${SPREAD}) * 1deg), transparent 0deg, var(--glow) ${SPREAD}deg, transparent ${SPREAD * 2}deg)`;

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-6 dark:bg-neutral-950",
        GLOW_VARS,
      )}
    >
      {children}
    </div>
  );
}

function Content({
  feature,
}: {
  feature: (typeof FEATURES)[number];
}): React.ReactElement {
  const { Icon, title, body } = feature;
  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <span className="grid size-8 place-items-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
        <Icon className="size-4" aria-hidden />
      </span>
      <div>
        <p className="text-sm font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
          {title}
        </p>
        <p className="mt-1 text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">
          {body}
        </p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- After */

interface WedgeState {
  start: number;
  active: number;
  px: number;
  py: number;
}

function WedgeCard({
  feature,
  cardRef,
  still,
}: {
  feature: (typeof FEATURES)[number];
  cardRef: (el: HTMLDivElement | null) => void;
  /** Reduced motion: a fixed lit arc at the top-left, no tracking. */
  still: boolean;
}): React.ReactElement {
  return (
    <div
      ref={cardRef}
      className="relative rounded-xl bg-white smooth-shadow-ring-sm dark:bg-neutral-900"
      style={
        {
          "--start": 315,
          "--active": still ? 0.8 : 0,
          "--x": "50%",
          "--y": "-40%",
        } as React.CSSProperties
      }
    >
      {/* Spotlight: a faint pool under the pointer. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background:
            "radial-gradient(220px circle at var(--x) var(--y), var(--spot), transparent 70%)",
          opacity: "calc(0.35 + var(--active) * 0.65)",
        }}
      />
      {/* Halo: a blurred copy of the wedge that spills past the edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-50 blur-[6px] dark:opacity-70"
      >
        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{ ...RING_MASK, opacity: "var(--active)", background: WEDGE }}
        />
      </div>
      {/* Wedge: a conic arc aimed at the pointer, masked to the ring. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ ...RING_MASK, opacity: "var(--active)", background: WEDGE }}
      />
      <Content feature={feature} />
    </div>
  );
}

function BeamCard({
  feature,
}: {
  feature: (typeof FEATURES)[number];
}): React.ReactElement {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const spin = !reduce && inView;
  const beam =
    "conic-gradient(from 0deg, transparent, var(--glow) 20%, transparent 30%)";

  const layers = [0, 180].map((offset) => (
    <motion.div
      key={offset}
      aria-hidden
      className="absolute -inset-1/2"
      style={{ background: beam, rotate: offset }}
      animate={spin ? { rotate: offset + 360 } : undefined}
      transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}
    />
  ));

  return (
    <div ref={ref} className="relative">
      {/* Blurred copy spills a soft halo past the edge; dark only. */}
      <div
        aria-hidden
        className="absolute inset-0 hidden overflow-hidden rounded-xl opacity-40 blur-xl dark:block"
      >
        {layers}
      </div>
      <div className="relative h-full overflow-hidden rounded-xl bg-neutral-200/80 p-px dark:bg-neutral-800">
        {layers}
        <div className="relative h-full rounded-[11px] bg-white dark:bg-neutral-900">
          <Content feature={feature} />
        </div>
      </div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const states = useRef<WedgeState[]>([
    { start: 315, active: 0, px: 0, py: 0 },
    { start: 315, active: 0, px: 0, py: 0 },
  ]);
  const real = useRef<{ x: number; y: number } | null>(null);
  const sim = useRef<{ x: number; y: number } | null>(null);

  useAnimationFrame((_, delta) => {
    const grid = gridRef.current;
    if (!grid || !inView || reduce) return;
    const dt = Math.min(delta, 64) / 1000;
    const g = grid.getBoundingClientRect();

    // Idle autoplay: glide a fake pointer toward the waypoint for this tick.
    const [wx, wy] = WAYPOINTS[tick % WAYPOINTS.length];
    const tx = g.left + g.width * wx;
    const ty = g.top + g.height * wy;
    const s = sim.current ?? { x: tx, y: ty };
    s.x += (tx - s.x) * Math.min(dt * 2.4, 1);
    s.y += (ty - s.y) * Math.min(dt * 2.4, 1);
    sim.current = s;
    const p = real.current ?? s;

    cards.current.forEach((card, i) => {
      const st = states.current[i];
      if (!card || !st) return;
      const r = card.getBoundingClientRect();
      const k = r.width / card.offsetWidth || 1; // gallery cards are scaled
      const dx = p.x - (r.left + r.width / 2);
      const dy = p.y - (r.top + r.height / 2);
      const near =
        p.x > r.left - PROXIMITY * k &&
        p.x < r.right + PROXIMITY * k &&
        p.y > r.top - PROXIMITY * k &&
        p.y < r.bottom + PROXIMITY * k;
      const dead =
        Math.hypot(dx, dy) < 0.5 * Math.min(r.width, r.height) * INACTIVE;
      const targetActive = near && !dead ? 1 : 0;
      const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      // Shortest arc, eased; then sleep once settled.
      const diff = ((((targetAngle - st.start) % 360) + 540) % 360) - 180;
      const settled =
        Math.abs(diff) < 0.05 &&
        Math.abs(targetActive - st.active) < 0.002 &&
        Math.abs(p.x - st.px) < 0.3 &&
        Math.abs(p.y - st.py) < 0.3;
      if (settled) return;
      st.px = p.x;
      st.py = p.y;
      st.start += diff * Math.min(dt * 3, 1);
      st.active += (targetActive - st.active) * Math.min(dt * 6, 1);

      card.style.setProperty("--start", st.start.toFixed(2));
      card.style.setProperty("--active", st.active.toFixed(3));
      card.style.setProperty("--x", `${((p.x - r.left) / k).toFixed(1)}px`);
      card.style.setProperty("--y", `${((p.y - r.top) / k).toFixed(1)}px`);
    });
  });

  return (
    <Shell>
      <div
        ref={gridRef}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse")
            real.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerLeave={() => {
          // Resume the idle path from where the real pointer left.
          sim.current = real.current;
          real.current = null;
        }}
        className="grid h-48 w-full max-w-lg grid-cols-3 gap-3"
      >
        <WedgeCard
          feature={FEATURES[0]}
          still={!!reduce}
          cardRef={(el) => {
            cards.current[0] = el;
          }}
        />
        <WedgeCard
          feature={FEATURES[1]}
          still={!!reduce}
          cardRef={(el) => {
            cards.current[1] = el;
          }}
        />
        <BeamCard feature={FEATURES[2]} />
      </div>
    </Shell>
  );
}

export const borderGlowCardsExample: SkillExample = {
  After,
  caption:
    "A three-card feature grid. Move the pointer over it; when idle, a simulated pointer roams.",
  rules: [
    "A 60° conic wedge, masked to a 2px ring, eases along the shortest arc to the pointer",
    "Lights within 64px of the card, dark over the centre where you read",
    "One spinning beam behind a 1px gap, never on every card",
    "CSS variables written once per frame; settled cards sleep",
  ],
  controls: ["play"],
};
