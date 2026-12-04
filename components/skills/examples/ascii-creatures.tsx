"use client";

import { useEffect, useRef, useState } from "react";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const TAU = Math.PI * 2;
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;
const angleDiff = (a: number, b: number): number =>
  Math.atan2(Math.sin(b - a), Math.cos(b - a));

function seeded(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

/** Tracks the site's `.dark` class so the canvas palette follows the theme. */
function useIsDark(): boolean {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const update = (): void => setDark(el.classList.contains("dark"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

/** Deterministic tap points so every replay looks intentional. */
function tapPoint(
  tick: number,
  w: number,
  h: number,
): { x: number; y: number } {
  const r = seeded(tick * 7 + 3);
  return { x: w * (0.22 + r() * 0.56), y: h * (0.25 + r() * 0.5) };
}

/* ------------------------------------------------------------------ */
/* After: spine koi, sampled into a glyph grid                         */
/* ------------------------------------------------------------------ */

const NODES = 14;
const MAX_BEND = 0.22;
/** More ink, denser character. */
const RAMP = " .,:;-=+*x#%@";
/** Centre first: it decides what the cell is; the count decides coverage. */
const SAMPLES = [0.5, 0.5, 0.25, 0.25, 0.75, 0.25, 0.25, 0.75, 0.75, 0.75];

type RGB = readonly [number, number, number];
type Spot = { s: number; v: number; rs: number; rv: number; black: boolean };
type Koi = {
  nodes: Float32Array;
  spine: Float32Array; // nodes + body wave
  heading: number;
  speed: number;
  wander: number;
  phase: number;
  length: number;
  spots: Spot[];
};
type Ripple = { x: number; y: number; born: number };
type World = {
  width: number;
  height: number;
  koi: Koi[];
  ripples: Ripple[];
  target: { x: number; y: number; until: number } | null;
  pointer: { x: number; y: number } | null;
  time: number;
};

/** What a point of the koi is: 0 body, 1 fin (see-through), 2 eye. */
type Part = { kind: 0 | 1 | 2; color: RGB; shade: number };

type Palette = {
  body: RGB;
  fin: RGB;
  spot: RGB;
  black: RGB;
  eye: RGB;
  water: RGB;
};
const DARK: Palette = {
  body: [246, 238, 226],
  fin: [214, 206, 198],
  spot: [255, 112, 64],
  black: [58, 54, 50],
  eye: [20, 18, 16],
  water: [255, 247, 240],
};
const LIGHT: Palette = {
  body: [128, 118, 106],
  fin: [150, 142, 132],
  spot: [224, 84, 36],
  black: [34, 32, 30],
  eye: [20, 18, 16],
  water: [38, 37, 35],
};

function makeKoi(rand: () => number, w: number, h: number, i: number): Koi {
  const length = clamp(Math.min(w, h) * (0.36 + rand() * 0.08), 100, 160);
  const heading = rand() * TAU;
  const nodes = new Float32Array(NODES * 2);
  const x = w * (0.2 + 0.6 * rand());
  const y = h * (0.2 + 0.6 * rand());
  for (let n = 0; n < NODES; n++) {
    nodes[n * 2] = x - Math.cos(heading) * (length / (NODES - 1)) * n;
    nodes[n * 2 + 1] = y - Math.sin(heading) * (length / (NODES - 1)) * n;
  }
  const spots: Spot[] = Array.from(
    { length: 2 + Math.floor(rand() * 3) },
    () => ({
      s: 0.05 + rand() * 0.6,
      v: (rand() - 0.5) * 1.2,
      rs: 0.07 + rand() * 0.08,
      rv: 0.5 + rand() * 0.5,
      black: i === 2 && rand() > 0.4,
    }),
  );
  return {
    nodes,
    spine: new Float32Array(NODES * 2),
    heading,
    speed: length * 0.22,
    wander: 0,
    phase: rand() * TAU,
    length,
    spots,
  };
}

/* ---------------------------- movement ---------------------------- */

function step(world: World, dt: number): void {
  const { width: w, height: h } = world;
  world.time += dt;
  if (world.target && world.time > world.target.until) world.target = null;
  const goal = world.target ?? world.pointer;

  for (const k of world.koi) {
    const hx = k.nodes[0];
    const hy = k.nodes[1];

    // wander: a slow random walk on an angle offset
    k.wander = clamp(k.wander + (Math.random() - 0.5) * dt * 2.4, -0.9, 0.9);
    let dx = Math.cos(k.heading) + 0.6 * Math.cos(k.heading + k.wander);
    let dy = Math.sin(k.heading) + 0.6 * Math.sin(k.heading + k.wander);

    // separation from the other koi's bodies
    for (const o of world.koi) {
      if (o === k) continue;
      for (let n = 0; n < NODES; n += 3) {
        const ox = hx - o.nodes[n * 2];
        const oy = hy - o.nodes[n * 2 + 1];
        const d = Math.hypot(ox, oy);
        const min = (k.length + o.length) * (goal ? 0.2 : 0.28);
        if (d > 0.001 && d < min) {
          const push = (1 - d / min) * 2.4;
          dx += (ox / d) * push;
          dy += (oy / d) * push;
        }
      }
    }

    // soft bounds
    const margin = k.length * 0.3;
    const outside = Math.max(-hx, hx - w, -hy, hy - h) + margin;
    if (outside > 0) {
      const tx = w / 2 - hx;
      const ty = h / 2 - hy;
      const d = Math.hypot(tx, ty) || 1;
      const s = 3.5 * clamp(outside / margin, 0, 1);
      dx += (tx / d) * s;
      dy += (ty / d) * s;
    }

    // food, a click, the cursor
    if (goal) {
      const tx = goal.x - hx;
      const ty = goal.y - hy;
      const d = Math.hypot(tx, ty) || 1;
      const pull = world.target ? 1.6 : 0.6;
      dx += (tx / d) * pull;
      dy += (ty / d) * pull;
    }

    k.heading += clamp(
      angleDiff(k.heading, Math.atan2(dy, dx)),
      -2 * dt,
      2 * dt,
    );
    const target = world.target ? k.length * 0.85 : k.length * 0.2;
    k.speed +=
      (target - k.speed) * Math.min(1, dt * (world.target ? 1.4 : 0.5));
    k.phase += dt * (2 + k.speed / 20);
    k.nodes[0] += Math.cos(k.heading) * k.speed * dt;
    k.nodes[1] += Math.sin(k.heading) * k.speed * dt;

    // follow-the-leader spine with a bend limit
    const seg = k.length / (NODES - 1);
    let prev = k.heading + Math.PI;
    for (let n = 1; n < NODES; n++) {
      const px = k.nodes[(n - 1) * 2];
      const py = k.nodes[(n - 1) * 2 + 1];
      let a = Math.atan2(k.nodes[n * 2 + 1] - py, k.nodes[n * 2] - px);
      a = prev + clamp(angleDiff(prev, a), -MAX_BEND, MAX_BEND);
      k.nodes[n * 2] = px + Math.cos(a) * seg;
      k.nodes[n * 2 + 1] = py + Math.sin(a) * seg;
      prev = a;
    }

    // travelling body wave, growing toward the tail
    for (let i = 0; i < NODES; i++) {
      const a = Math.max(0, i - 1);
      const b = Math.min(NODES - 1, i + 1);
      const tx = k.nodes[a * 2] - k.nodes[b * 2];
      const ty = k.nodes[a * 2 + 1] - k.nodes[b * 2 + 1];
      const d = Math.hypot(tx, ty) || 1;
      const s = i / (NODES - 1);
      const wv = Math.sin(k.phase - s * 5) * Math.pow(s, 1.5) * k.length * 0.07;
      k.spine[i * 2] = k.nodes[i * 2] + (-ty / d) * wv;
      k.spine[i * 2 + 1] = k.nodes[i * 2 + 1] + (tx / d) * wv;
    }

    if (
      world.target &&
      Math.hypot(world.target.x - hx, world.target.y - hy) < k.length * 0.1
    ) {
      world.ripples.push({ x: hx, y: hy, born: world.time - 0.3 });
      world.target = null;
    }
  }
  world.ripples = world.ripples.filter((r) => world.time - r.born < RIPPLE_S);
}

/* ------------------------------ shape ------------------------------ */

/** Body half-width at s (0 head, 1 tail), in lengths. */
function bodyWidth(s: number): number {
  if (s < 0.12)
    return 0.135 * Math.pow(Math.sin((s / 0.12) * (Math.PI / 2)), 0.55);
  if (s < 0.3) return 0.135 + 0.03 * ((s - 0.12) / 0.18);
  return 0.035 + 0.13 * (1 - Math.min(1, (s - 0.3) / 0.48));
}

/**
 * The koi at a screen point: project onto the spine to get body coordinates
 * (s along, v across, in lengths), then ask what is there.
 */
function koiAt(k: Koi, px: number, py: number, pal: Palette): Part | null {
  const L = k.length;
  let best = Infinity;
  let bs = 0;
  let bv = 0;
  let over = 0;
  for (let i = 0; i < NODES - 1; i++) {
    const ax = k.spine[i * 2];
    const ay = k.spine[i * 2 + 1];
    const ex = k.spine[(i + 1) * 2] - ax;
    const ey = k.spine[(i + 1) * 2 + 1] - ay;
    const len2 = ex * ex + ey * ey || 1;
    const raw = ((px - ax) * ex + (py - ay) * ey) / len2;
    const t = clamp(raw, 0, 1);
    const cx = ax + ex * t;
    const cy = ay + ey * t;
    const d2 = (px - cx) ** 2 + (py - cy) ** 2;
    if (d2 < best) {
      best = d2;
      bs = (i + t) / (NODES - 1);
      bv = (ex * (py - ay) - ey * (px - ax)) / Math.sqrt(len2) / L;
      over = i === NODES - 2 && raw > 1 ? ((raw - 1) * Math.sqrt(len2)) / L : 0;
    }
  }
  const av = Math.abs(bv);

  // tail fin: a fan past the last node, flicking with the stroke
  if (over > 0) {
    if (over > 0.17) return null;
    const flick = 0.03 * Math.sin(k.phase * 1.4);
    if (Math.abs(bv - flick * over * 4) < 0.015 + over * 0.75)
      return { kind: 1, color: pal.fin, shade: 0.6 - over };
    return null;
  }

  const w = bodyWidth(bs);
  if (av <= w) {
    // eyes
    if (bs < 0.1 && Math.hypot(bs - 0.06, av - w * 0.62) < 0.022)
      return { kind: 2, color: pal.eye, shade: 1 };
    // domed shading, lit from one side
    const n = av / w;
    const shade = 0.35 + 0.65 * Math.sqrt(1 - n * n) - 0.15 * (bv / w);
    for (const sp of k.spots) {
      if (((bs - sp.s) / sp.rs) ** 2 + ((bv / w - sp.v) / sp.rv) ** 2 < 1)
        return { kind: 0, color: sp.black ? pal.black : pal.spot, shade };
    }
    return { kind: 0, color: pal.body, shade };
  }

  // pectoral fins: swept back from the shoulders, flaring with the stroke
  if (bs > 0.18 && bs < 0.38) {
    const f = (bs - 0.18) / 0.2;
    const reach =
      (0.11 + 0.02 * Math.sin(k.phase + (bv > 0 ? 0 : 1))) * (1 - f);
    if (av < w + reach) return { kind: 1, color: pal.fin, shade: 0.5 };
  }
  return null;
}

/* ----------------------------- render ----------------------------- */

const RIPPLE_S = 2.8;

/** A character leaning along (dx, dy), for drawing rings. */
function slopeGlyph(dx: number, dy: number): string {
  const d = Math.hypot(dx, dy) || 1;
  if (Math.abs(dy) < 0.38 * d) return "-";
  if (Math.abs(dx) < 0.38 * d) return "|";
  return dx * dy > 0 ? "\\" : "/";
}

const rgb = (c: RGB, k = 1): string =>
  `rgb(${Math.round(clamp(c[0] * k, 0, 255))},${Math.round(clamp(c[1] * k, 0, 255))},${Math.round(clamp(c[2] * k, 0, 255))})`;

type Grid = {
  cw: number;
  ch: number;
  cols: number;
  rows: number;
  wake: Float32Array;
  tmp: Float32Array;
};

function render(
  ctx: CanvasRenderingContext2D,
  world: World,
  grid: Grid,
  dark: boolean,
  dt: number,
): void {
  const pal = dark ? DARK : LIGHT;
  const { cw, ch, cols, rows, wake, tmp } = grid;
  const { width: w, height: h, time } = world;
  ctx.clearRect(0, 0, w, h);
  ctx.font = `600 ${Math.round(ch * 0.82)}px ${MONO}`;
  ctx.textBaseline = "top";

  // wake: energy deposited along each koi, diffused and decayed per second
  for (const k of world.koi) {
    for (let n = 0; n < NODES; n += 2) {
      const col = Math.floor(k.spine[n * 2] / cw);
      const row = Math.floor(k.spine[n * 2 + 1] / ch);
      if (col >= 0 && row >= 0 && col < cols && row < rows)
        wake[row * cols + col] = Math.min(
          1.2,
          wake[row * cols + col] + k.speed * 0.0009,
        );
    }
  }
  const decay = Math.pow(0.35, dt);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const l = c > 0 ? wake[i - 1] : wake[i];
      const rr = c < cols - 1 ? wake[i + 1] : wake[i];
      const u = r > 0 ? wake[i - cols] : wake[i];
      const d = r < rows - 1 ? wake[i + cols] : wake[i];
      tmp[i] = (4 * wake[i] + l + rr + u + d) * 0.125 * decay;
    }
  }
  wake.set(tmp);
  ctx.fillStyle = rgb(pal.water);
  for (let i = 0; i < wake.length; i++) {
    const e = wake[i];
    if (e < 0.05) continue;
    ctx.globalAlpha = Math.min(0.45, e * (dark ? 0.6 : 0.8));
    ctx.fillText(
      e > 0.3 ? "~" : e > 0.14 ? "-" : ".",
      (i % cols) * cw,
      Math.floor(i / cols) * ch,
    );
  }

  // koi: sample each cell near a koi at five points
  for (const k of world.koi) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let n = 0; n < NODES; n++) {
      minX = Math.min(minX, k.spine[n * 2]);
      maxX = Math.max(maxX, k.spine[n * 2]);
      minY = Math.min(minY, k.spine[n * 2 + 1]);
      maxY = Math.max(maxY, k.spine[n * 2 + 1]);
    }
    const pad = k.length * 0.3;
    const c0 = Math.max(0, Math.floor((minX - pad) / cw));
    const c1 = Math.min(cols - 1, Math.floor((maxX + pad) / cw));
    const r0 = Math.max(0, Math.floor((minY - pad) / ch));
    const r1 = Math.min(rows - 1, Math.floor((maxY + pad) / ch));
    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const x = col * cw;
        const y = row * ch;
        let part: Part | null = null;
        let hits = 0;
        for (let i = 0; i < SAMPLES.length; i += 2) {
          const p = koiAt(k, x + SAMPLES[i] * cw, y + SAMPLES[i + 1] * ch, pal);
          if (!p) continue;
          hits++;
          if (!part) part = p;
          if (part.kind === 2) break;
        }
        if (!part) continue;
        const coverage = hits / 5;
        let ink: number;
        let glyph: string | undefined;
        if (part.kind === 2) {
          glyph = "o";
          ink = 1;
        } else if (part.kind === 1) {
          ink = 0.32 * coverage; // see-through fins: faint
        } else {
          // Dark page: lit parts and light colours carry more ink.
          // Light page: darker colours do, like pencil.
          const c = part.color;
          const tone = (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255;
          ink = dark
            ? coverage *
              (0.15 + 0.85 * clamp(part.shade, 0, 1)) *
              (0.55 + 0.6 * tone)
            : coverage *
              (0.35 + 0.65 * clamp(part.shade, 0, 1)) *
              (0.75 + 0.6 * (1 - tone));
        }
        ink = clamp(ink, 0, 1);
        glyph ??=
          RAMP[Math.min(RAMP.length - 1, Math.floor(ink * RAMP.length))];
        if (glyph === " ") continue;
        ctx.globalAlpha = dark ? 0.5 + 0.5 * ink : 0.8 + 0.2 * ink;
        ctx.fillStyle = dark ? rgb(part.color) : rgb(part.color, 0.85);
        ctx.fillText(glyph, x, y);
      }
    }
  }

  // ripples: two rings of slope glyphs, snapped to cells
  ctx.fillStyle = rgb(pal.water);
  for (const r of world.ripples) {
    const age = time - r.born;
    const fade = Math.pow(1 - age / RIPPLE_S, 1.5) * (dark ? 0.55 : 0.6);
    for (let ring = 0; ring < 2; ring++) {
      const radius = 46 * Math.max(0, age - 0.45 * ring);
      if (radius < 3) continue;
      const steps = Math.max(8, Math.floor((TAU * radius) / cw));
      const seen = new Set<number>();
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * TAU;
        const px = r.x + Math.cos(a) * radius;
        const py = r.y + Math.sin(a) * radius * 0.9;
        const col = Math.floor(px / cw);
        const row = Math.floor(py / ch);
        if (col < 0 || row < 0 || col >= cols || row >= rows) continue;
        const key = row * cols + col;
        if (seen.has(key)) continue;
        seen.add(key);
        ctx.globalAlpha = fade * (ring ? 0.6 : 1);
        ctx.fillText(slopeGlyph(-Math.sin(a), Math.cos(a)), col * cw, row * ch);
      }
    }
  }
  ctx.globalAlpha = 1;
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<World | null>(null);
  const dark = useIsDark();
  const darkRef = useRef(dark);
  darkRef.current = dark;
  // Repaints the held frame; the loop may be stopped (reduced motion, offscreen).
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let grid: Grid | null = null;

    const resize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cw = clamp(Math.round(w / 80), 6, 9);
      const ch = Math.round(cw * 1.45);
      const cols = Math.ceil(w / cw);
      const rows = Math.ceil(h / ch);
      grid = {
        cw,
        ch,
        cols,
        rows,
        wake: new Float32Array(cols * rows),
        tmp: new Float32Array(cols * rows),
      };
      if (!worldRef.current) {
        const rand = seeded(42);
        worldRef.current = {
          width: w,
          height: h,
          koi: Array.from({ length: 3 }, (_, i) => makeKoi(rand, w, h, i)),
          ripples: [],
          target: null,
          pointer: null,
          time: 0,
        };
        // settle the spines before the first frame
        for (let i = 0; i < 30; i++) step(worldRef.current, 1 / 30);
      } else {
        worldRef.current.width = w;
        worldRef.current.height = h;
      }
      render(ctx, worldRef.current, grid, darkRef.current, 0);
    };

    redrawRef.current = (): void => {
      if (worldRef.current && grid)
        render(ctx, worldRef.current, grid, darkRef.current, 0);
    };

    const frame = (now: number): void => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const world = worldRef.current;
      if (world && grid) {
        step(world, dt);
        render(ctx, world, grid, darkRef.current, dt);
      }
      if (visible && !document.hidden && !reduce.matches)
        raf = requestAnimationFrame(frame);
    };
    const wake = (): void => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) wake();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", wake);
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      redrawRef.current = () => {};
    };
  }, []);

  // Theme flips repaint with the new palette even while the loop is asleep.
  useEffect(() => {
    redrawRef.current();
  }, [dark]);

  // Simulated taps: a ripple and a target the koi swim to.
  useEffect(() => {
    const world = worldRef.current;
    if (!world || tick === 0 || tick % 2 !== 0) return;
    const p = tapPoint(tick, world.width, world.height);
    world.ripples.push({ ...p, born: world.time });
    world.target = { ...p, until: world.time + 3.5 };
  }, [tick]);

  const local = (
    e: React.PointerEvent<HTMLDivElement>,
  ): { x: number; y: number } | null => {
    const el = wrapRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const sx = r.width / (el.offsetWidth || r.width);
    const sy = r.height / (el.offsetHeight || r.height);
    return { x: (e.clientX - r.left) / sx, y: (e.clientY - r.top) / sy };
  };

  return (
    <div
      ref={wrapRef}
      className="relative size-full overflow-hidden bg-[#f6f4ef] dark:bg-[#0c0c0e]"
      onPointerMove={(e) => {
        const w = worldRef.current;
        if (w) w.pointer = local(e);
      }}
      onPointerLeave={() => {
        const w = worldRef.current;
        if (w) w.pointer = null;
      }}
      onPointerDown={(e) => {
        const w = worldRef.current;
        const p = local(e);
        if (!w || !p) return;
        w.ripples.push({ ...p, born: w.time });
        w.target = { ...p, until: w.time + 3.5 };
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      />
      <p className="pointer-events-none absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.14em] text-[#262523]/40 uppercase dark:text-white/30">
        Click the water
      </p>
    </div>
  );
}

export const asciiCreaturesExample: SkillExample = {
  After,
  caption:
    "An ASCII koi pond. Click the water; the koi turn and come to the ripple.",
  rules: [
    "Sample the grid: each cell asks the creature's shape what is there",
    "Ink from coverage, shade and tone picks the glyph from one ramp",
    "Spine, body wave and steering underneath, so the glyphs swim",
    "Ripples in slope glyphs, a diffusing wake, palettes per theme",
  ],
  controls: ["play"],
};
