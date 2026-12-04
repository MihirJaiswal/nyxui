"use client";

import { useId, useMemo } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ------------------------------------------------------------------ */
/* Isometric kernel                                                    */
/* ------------------------------------------------------------------ */

type Vec3 = readonly [number, number, number];
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

function project([x, y, z]: Vec3): [number, number] {
  return [(x - y) * COS, (x + y) * SIN - z];
}

function plane(origin: Vec3, u: Vec3, v: Vec3): string {
  const [ox, oy] = project(origin);
  const [ux, uy] = project(u);
  const [vx, vy] = project(v);
  return `matrix(${ux} ${uy} ${vx} ${vy} ${ox} ${oy})`;
}

const top = (x: number, y: number, z: number): string =>
  plane([x, y, z], [1, 0, 0], [0, 1, 0]);
const front = (x: number, y: number, z: number): string =>
  plane([x, y, z], [1, 0, 0], [0, 0, -1]);
const side = (x: number, y: number, z: number): string =>
  plane([x, y, z], [0, -1, 0], [0, 0, -1]);

function frame(corners: Vec3[], margin = 0.03, aspect = 4 / 3): string {
  const pts = corners.map(project);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  let x0 = Math.min(...xs);
  let x1 = Math.max(...xs);
  let y0 = Math.min(...ys);
  let y1 = Math.max(...ys);
  const m = margin * Math.max(x1 - x0, y1 - y0);
  x0 -= m;
  x1 += m;
  y0 -= m;
  y1 += m;
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h < aspect) {
    const nw = h * aspect;
    x0 -= (nw - w) / 2;
    w = nw;
  } else {
    const nh = w / aspect;
    y0 -= (nh - h) / 2;
    h = nh;
  }
  return `${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
}

function seeded(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

/* ------------------------------------------------------------------ */
/* Scene description (shared by both panes)                            */
/* ------------------------------------------------------------------ */

type BoxSpec = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
};
type WindowGrid = {
  face: "front" | "side";
  box: BoxSpec;
  cols: number;
  rows: number;
  x0: number;
  y0: number;
  dx: number;
  dy: number;
  ww: number;
  wh: number;
};

const PLATE: BoxSpec = { x: 0, y: 0, z: 0, w: 220, d: 180, h: 6 };
const MAIN: BoxSpec = { x: 40, y: 34, z: 6, w: 70, d: 60, h: 96 };
const ROOF: BoxSpec = { x: 54, y: 48, z: 102, w: 26, d: 22, h: 10 };
const ANNEX: BoxSpec = { x: 124, y: 70, z: 6, w: 52, d: 50, h: 42 };
const BOXES: BoxSpec[] = [PLATE, MAIN, ROOF, ANNEX];

const GRIDS: WindowGrid[] = [
  {
    face: "front",
    box: MAIN,
    cols: 5,
    rows: 6,
    x0: 8,
    y0: 10,
    dx: 12,
    dy: 13.5,
    ww: 6,
    wh: 8,
  },
  {
    face: "side",
    box: MAIN,
    cols: 4,
    rows: 6,
    x0: 9,
    y0: 10,
    dx: 12,
    dy: 13.5,
    ww: 6,
    wh: 8,
  },
  {
    face: "front",
    box: ANNEX,
    cols: 3,
    rows: 2,
    x0: 8,
    y0: 10,
    dx: 14,
    dy: 14,
    ww: 8,
    wh: 8,
  },
  {
    face: "side",
    box: ANNEX,
    cols: 3,
    rows: 2,
    x0: 8,
    y0: 10,
    dx: 14,
    dy: 14,
    ww: 8,
    wh: 8,
  },
];

const VIEWBOX = frame([
  [PLATE.x, PLATE.y + PLATE.d, 0],
  [PLATE.x + PLATE.w, PLATE.y, PLATE.h],
  [PLATE.x + PLATE.w, PLATE.y + PLATE.d, 0],
  [PLATE.x, PLATE.y, PLATE.h],
  [MAIN.x, MAIN.y, ROOF.z + ROOF.h + 26],
]);

const faceTransform = (g: WindowGrid): string =>
  g.face === "front"
    ? front(g.box.x, g.box.y + g.box.d, g.box.z + g.box.h)
    : side(g.box.x + g.box.w, g.box.y + g.box.d, g.box.z + g.box.h);

type Win = { key: string; grid: number; x: number; y: number; rank: number };

function useWindows(): Win[] {
  return useMemo(() => {
    const out: Omit<Win, "rank">[] = [];
    GRIDS.forEach((g, gi) => {
      for (let r = 0; r < g.rows; r++)
        for (let c = 0; c < g.cols; c++)
          out.push({
            key: `${gi}-${r}-${c}`,
            grid: gi,
            x: g.x0 + c * g.dx,
            y: g.y0 + r * g.dy,
          });
    });
    const rnd = seeded(11);
    const order = out.map((w) => ({ w, k: rnd() })).sort((a, b) => a.k - b.k);
    return order.map(({ w }, rank) => ({ ...w, rank }));
  }, []);
}

/** 8-tick cycle: 0 = all off (slow fade), 1..7 = progressively lit. */
function litFraction(tick: number): number {
  const phase = tick % 8;
  return phase === 0 ? 0 : Math.min(1, phase / 6);
}

/* ------------------------------------------------------------------ */
/* Before: shaded nothing, scaled strokes, screen-space windows        */
/* ------------------------------------------------------------------ */

function NaiveBox({ b }: { b: BoxSpec }): React.ReactElement {
  const cls =
    "fill-indigo-300 stroke-neutral-900 dark:fill-indigo-500 dark:stroke-white";
  return (
    <g strokeWidth={2}>
      <g transform={side(b.x + b.w, b.y + b.d, b.z + b.h)}>
        <rect className={cls} width={b.d} height={b.h} />
      </g>
      <g transform={front(b.x, b.y + b.d, b.z + b.h)}>
        <rect className={cls} width={b.w} height={b.h} />
      </g>
      <g transform={top(b.x, b.y, b.z + b.h)}>
        <rect className={cls} width={b.w} height={b.d} />
      </g>
    </g>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const windows = useWindows();
  const lit = litFraction(tick) * windows.length;
  const centers = windows.map((w) => {
    const g = GRIDS[w.grid];
    const b = g.box;
    const p: Vec3 =
      g.face === "front"
        ? [b.x + w.x + g.ww / 2, b.y + b.d, b.z + b.h - w.y - g.wh / 2]
        : [b.x + b.w, b.y + b.d - w.x - g.ww / 2, b.z + b.h - w.y - g.wh / 2];
    return { ...w, c: project(p) };
  });

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
      <svg
        viewBox="-150 -140 360 280"
        className={cn(
          "h-full w-full transition-[filter] duration-700",
          lit > 0 && "drop-shadow-[0_0_10px_rgba(251,146,60,0.9)]",
        )}
      >
        {BOXES.map((b, i) => (
          <NaiveBox key={i} b={b} />
        ))}
        {centers.map((w) => (
          <rect
            key={w.key}
            x={w.c[0] - 3}
            y={w.c[1] - 4}
            width={6}
            height={8}
            className={cn(
              "transition-[fill] duration-700",
              w.rank < lit
                ? "fill-amber-300"
                : "fill-neutral-700 dark:fill-neutral-300",
            )}
          />
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* After: tokens per plane, hairlines, windows on their walls, glow    */
/* ------------------------------------------------------------------ */

function Box({ b }: { b: BoxSpec }): React.ReactElement {
  return (
    <g>
      <g transform={side(b.x + b.w, b.y + b.d, b.z + b.h)}>
        <rect className="iso-face fill-(--side)" width={b.d} height={b.h} />
      </g>
      <g transform={front(b.x, b.y + b.d, b.z + b.h)}>
        <rect className="iso-face fill-(--front)" width={b.w} height={b.h} />
      </g>
      <g transform={top(b.x, b.y, b.z + b.h)}>
        <rect className="iso-face fill-(--top)" width={b.w} height={b.d} />
      </g>
    </g>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const windows = useWindows();
  // Reduced motion: no cycle, the building simply has its lights on.
  const lit = (reduce ? 1 : litFraction(tick)) * windows.length;
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const scope = `iso-${raw}`;
  const glowId = `glow-${raw}`;
  const [ax, ay] = project([MAIN.x + 12, MAIN.y + 12, ROOF.z + ROOF.h]);
  const [bx, by] = project([MAIN.x + 12, MAIN.y + 12, ROOF.z + ROOF.h + 24]);

  /** Window grids that sit on one box's faces. Glow is per lit window only. */
  const windowsOn = (box: BoxSpec): React.ReactElement[] =>
    GRIDS.flatMap((g, gi) =>
      g.box === box
        ? [
            <g key={gi} transform={faceTransform(g)}>
              {windows
                .filter((w) => w.grid === gi)
                .map((w) => (
                  <rect
                    key={w.key}
                    x={w.x}
                    y={w.y}
                    width={g.ww}
                    height={g.wh}
                    rx={1}
                    className={cn(
                      "iso-win",
                      w.rank < lit && "on",
                      w.rank % 5 === 0 && "hi",
                    )}
                  />
                ))}
            </g>,
          ]
        : [],
    );

  return (
    <div
      id={scope}
      className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-100 [--accent-hi:#fdba74] [--accent:#f97316] [--detail:#d4d4d4] [--front:#f4f4f5] [--line:#a1a1aa] [--recess:#e4e4e7] [--side:#e4e4e7] [--top:#ffffff] dark:bg-neutral-950 dark:[--accent-hi:#ffd29a] dark:[--accent:#ff9a3c] dark:[--detail:#3f3f46] dark:[--front:#1c1c1f] dark:[--line:#52525b] dark:[--recess:#111113] dark:[--side:#131315] dark:[--top:#27272a]"
    >
      <style>{`
        #${scope} .iso-face { stroke: var(--line); stroke-width: 1; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
        #${scope} .iso-win { stroke: var(--detail); stroke-width: .6; vector-effect: non-scaling-stroke; fill: var(--recess); transition: ${reduce ? "none" : "fill .6s ease-out"}; }
        #${scope} .iso-win.on { fill: var(--accent); stroke: none; transition: none; }
        #${scope} .iso-win.on.hi { fill: var(--accent-hi); }
        .dark #${scope} .iso-win.on, .dark #${scope} .iso-beacon.on { filter: url(#${glowId}); }
      `}</style>
      <svg
        role="img"
        aria-label="Isometric office building with an annex on a plate; windows light up one by one, then switch off together."
        viewBox={VIEWBOX}
        className="h-[92%] w-[94%]"
      >
        <defs>
          <filter
            id={glowId}
            filterUnits="userSpaceOnUse"
            x="-1000"
            y="-1000"
            width="3000"
            height="3000"
          >
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <Box b={PLATE} />
        {/* plate seams drawn in the top plane */}
        <g transform={top(0, 0, PLATE.h)}>
          <rect
            x={8}
            y={8}
            width={PLATE.w - 16}
            height={PLATE.d - 16}
            rx={6}
            fill="none"
            className="stroke-(--detail)"
            style={{ vectorEffect: "non-scaling-stroke" }}
          />
        </g>
        {/* Painter's order: each building's windows right after its own
            faces, before anything nearer the viewer is drawn. */}
        <Box b={MAIN} />
        {windowsOn(MAIN)}
        <Box b={ROOF} />
        <line
          x1={ax}
          y1={ay}
          x2={bx}
          y2={by}
          className="stroke-(--line)"
          style={{ vectorEffect: "non-scaling-stroke" }}
        />
        <circle
          cx={bx}
          cy={by}
          r={1.6}
          className={cn(
            "iso-beacon",
            tick % 2 === 0 ? "on fill-(--accent)" : "fill-(--line)",
          )}
        />
        <Box b={ANNEX} />
        {windowsOn(ANNEX)}

        <g transform={front(PLATE.x, PLATE.y + PLATE.d, PLATE.h)}>
          <text
            x={12}
            y={4.4}
            className="fill-(--line) font-mono"
            fontSize={4}
            letterSpacing={0.8}
          >
            BLDG 04 · 2.5D
          </text>
        </g>
      </svg>
    </div>
  );
}

export const isometricFiguresExample: SkillExample = {
  Before,
  After,
  caption:
    "A tiny office scene. Lights come on window by window, then switch off together.",
  rules: [
    "Faces are flat rects on plane matrices; windows sit on their walls",
    "Per-plane shading tokens and non-scaling hairline edges",
    "viewBox framed from the scene corners, so it stays centered",
    "Glow only on lit groups in dark mode; on instantly, off slowly",
  ],
  controls: ["play"],
};
