"use client";

import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Database,
  FileText,
  Mail,
  Sparkles,
  Inbox,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SkillExample } from "./types";

const SOURCES = [
  { id: "db", label: "Database", Icon: Database },
  { id: "mail", label: "Email", Icon: Mail },
  { id: "docs", label: "Docs", Icon: FileText },
] as const;

type NodeId = (typeof SOURCES)[number]["id"] | "hub" | "out";

/** Edges in draw order; the hub → output leg runs last. */
const EDGES: ReadonlyArray<{ from: NodeId; to: NodeId }> = [
  { from: "db", to: "hub" },
  { from: "mail", to: "hub" },
  { from: "docs", to: "hub" },
  { from: "hub", to: "out" },
];

/* Uneven timing so pulses drift in and out of phase. */
const TIMING = [
  { duration: 1.9, delay: 0.2, repeatDelay: 1.6 },
  { duration: 1.6, delay: 0.85, repeatDelay: 1.9 },
  { duration: 2.1, delay: 0.5, repeatDelay: 1.3 },
  { duration: 1.4, delay: 1.6, repeatDelay: 1.8 },
] as const;

const PACKET = 90; // px
const GAP = 6; // px between node edge and path end

interface Beam {
  d: string;
  x1: number;
  x2: number;
  end: { x: number; y: number };
  start: { x: number; y: number };
}

function anchor(
  el: HTMLElement,
  root: HTMLElement,
  side: "left" | "right",
): { x: number; y: number } {
  const r = el.getBoundingClientRect();
  const c = root.getBoundingClientRect();
  // Undo any ancestor scale (gallery cards render at 0.6).
  const s = c.width / root.offsetWidth || 1;
  const edge = side === "right" ? r.right + GAP * s : r.left - GAP * s;
  return { x: (edge - c.left) / s, y: (r.top + r.height / 2 - c.top) / s };
}

function curve(
  from: { x: number; y: number },
  to: { x: number; y: number },
): string {
  const dx = (to.x - from.x) * 0.5;
  return `M ${from.x} ${from.y} C ${from.x + dx} ${from.y}, ${to.x - dx} ${to.y}, ${to.x} ${to.y}`;
}

function Node({
  Icon,
  label,
  size = "sm",
  nodeRef,
}: {
  Icon: LucideIcon;
  label: string;
  size?: "sm" | "lg";
  nodeRef: (el: HTMLDivElement | null) => void;
}): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        ref={nodeRef}
        className={cn(
          "relative z-10 grid place-items-center rounded-2xl bg-white text-neutral-700 smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900 dark:text-neutral-300",
          size === "lg" ? "size-16" : "size-11",
        )}
      >
        <Icon
          className={cn(
            size === "lg"
              ? "size-6 text-indigo-500 dark:text-indigo-400"
              : "size-4",
          )}
          aria-hidden
        />
      </div>
      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
        {label}
      </span>
    </div>
  );
}

function Pulse({
  beam,
  index,
}: {
  beam: Beam;
  index: number;
}): React.ReactElement {
  const gid = `beam-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const t = TIMING[index % TIMING.length];
  // Head (x1) leads the tail (x2); start one packet before, finish one past.
  const from = beam.x1;
  const to = beam.x2 + PACKET;

  return (
    <>
      <defs>
        <motion.linearGradient
          id={gid}
          gradientUnits="userSpaceOnUse"
          y1={0}
          y2={0}
          className="text-indigo-500 dark:text-indigo-400"
          initial={{ x1: from, x2: from - PACKET }}
          animate={{ x1: [from, to], x2: [from - PACKET, to - PACKET] }}
          transition={{
            duration: t.duration,
            delay: t.delay,
            repeatDelay: t.repeatDelay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.05" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
      {/* Soft glow, dark mode only. */}
      <path
        d={beam.d}
        stroke={`url(#${gid})`}
        strokeWidth={4}
        fill="none"
        className="hidden opacity-50 blur-xs dark:block"
      />
      <path
        d={beam.d}
        stroke={`url(#${gid})`}
        strokeWidth={1.75}
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Diagram(): React.ReactElement {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<NodeId, HTMLDivElement>());
  const inView = useInView(rootRef);
  const [beams, setBeams] = useState<Beam[]>([]);

  const setNode = useCallback(
    (id: NodeId) => (el: HTMLDivElement | null) => {
      if (el) nodes.current.set(id, el);
      else nodes.current.delete(id);
    },
    [],
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = (): void => {
      const next: Beam[] = [];
      for (const edge of EDGES) {
        const a = nodes.current.get(edge.from);
        const b = nodes.current.get(edge.to);
        if (!a || !b) continue;
        const start = anchor(a, root, "right");
        const end = anchor(b, root, "left");
        next.push({ d: curve(start, end), x1: start.x, x2: end.x, start, end });
      }
      setBeams(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const animated = !reduce;

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Database, email and docs flow into an AI step, which writes to an inbox."
      className="relative flex size-full items-center justify-between overflow-hidden px-8 sm:px-12"
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      >
        {beams.map((beam, i) => (
          <g key={i}>
            <motion.path
              d={beam.d}
              fill="none"
              strokeWidth={1.5}
              className="stroke-neutral-200 dark:stroke-neutral-800"
              initial={animated ? { pathLength: 0 } : false}
              animate={inView || !animated ? { pathLength: 1 } : undefined}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.12,
              }}
            />
            {[beam.start, beam.end].map((p, k) => (
              <motion.circle
                key={k}
                cx={p.x}
                cy={p.y}
                r={2.5}
                className="fill-neutral-300 dark:fill-neutral-700"
                initial={animated ? { opacity: 0 } : false}
                animate={inView || !animated ? { opacity: 1 } : undefined}
                transition={{ duration: 0.3, delay: 1 + i * 0.12 }}
              />
            ))}
            {animated && inView && <Pulse beam={beam} index={i} />}
          </g>
        ))}
      </svg>

      <div className="flex flex-col gap-5">
        {SOURCES.map((s) => (
          <Node
            key={s.id}
            Icon={s.Icon}
            label={s.label}
            nodeRef={setNode(s.id)}
          />
        ))}
      </div>
      <Node
        Icon={Sparkles}
        label="Assistant"
        size="lg"
        nodeRef={setNode("hub")}
      />
      <Node Icon={Inbox} label="Inbox" nodeRef={setNode("out")} />
    </div>
  );
}

function After(): React.ReactElement {
  // Full-width pane: keep the diagram at a readable span, centred.
  return (
    <div className="flex size-full justify-center bg-neutral-50 dark:bg-neutral-950">
      <div className="size-full max-w-2xl">
        <Diagram />
      </div>
    </div>
  );
}

export const animatedBeamsExample: SkillExample = {
  After,
  caption: "Three sources feed an assistant that writes to an inbox.",
  rules: [
    "Paths measured from the real nodes, redrawn on resize",
    "Dim base line plus a travelling gradient packet",
    "Linear pulses, uneven stagger, rests between",
    "Static lines for reduced motion; pulses stop offscreen",
  ],
  controls: [],
};
