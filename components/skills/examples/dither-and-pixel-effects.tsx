"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { ExamplePaneProps, SkillExample } from "./types";

const CELL_CSS = 3; // CSS px per dither cell
const OUT_MS = 450; // dissolve out
const IN_MS = 1100; // reveal in
const BAND = 0.06; // accent edge behind the reveal front
const LOOP_TICKS = 4; // restart every 4 ticks (6.4s)
const FRAME_MS = 33; // ~30 fps is plenty for 1-bit cells

/* ----------------------------------------------------------------- helpers */

/** Recursive Bayer map, thresholds centred in their bins: (b + 0.5) / n². */
function bayer(n: number): Float32Array {
  let m: number[][] = [[0]];
  while (m.length < n) {
    const s = m.length;
    const next = Array.from({ length: s * 2 }, () =>
      new Array<number>(s * 2).fill(0),
    );
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const v = 4 * m[y][x];
        next[y][x] = v;
        next[y][x + s] = v + 2;
        next[y + s][x] = v + 3;
        next[y + s][x + s] = v + 1;
      }
    }
    m = next;
  }
  return Float32Array.from(m.flat(), (b) => (b + 0.5) / (n * n));
}

const B8 = bayer(8);

/** Small seeded PRNG so the dissolve order is identical every run. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Any CSS colour (oklch included) → packed little-endian RGBA. */
function probe(css: string): number {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return 0xff000000;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

// 3×5 bitmap glyphs for the dot-matrix counter.
const GLYPHS: Record<string, string> = {
  "0": "111101101101111",
  "1": "010110010010111",
  "2": "111001111100111",
  "3": "111001111001111",
  "4": "101101111001001",
  "5": "111100111001111",
  "6": "111100111101111",
  "7": "111001001001001",
  "8": "111101111101111",
  "9": "111101111001111",
  "%": "101001010100101",
  " ": "000000000000000",
};

/** Slow blobs on Lissajous paths plus a faint ripple. u, v in 0..1. */
function field(u: number, v: number, aspect: number, t: number): number {
  const px = u * aspect;
  const blob = (cx: number, cy: number, r: number, w: number): number => {
    const dx = px - cx * aspect;
    const dy = v - cy;
    return w * Math.exp(-(dx * dx + dy * dy) / (r * r));
  };
  let val =
    blob(
      0.68 + 0.12 * Math.sin(t * 0.37),
      0.46 + 0.16 * Math.cos(t * 0.29),
      0.34,
      1,
    ) +
    blob(
      0.38 + 0.16 * Math.cos(t * 0.23),
      0.7 + 0.12 * Math.sin(t * 0.41),
      0.26,
      0.7,
    ) +
    blob(
      0.9 + 0.08 * Math.sin(t * 0.5),
      0.14 + 0.1 * Math.cos(t * 0.33),
      0.2,
      0.55,
    );
  val += 0.05 * Math.sin(px * 9 + v * 4 + t * 0.8);
  // Cap density at ~70% so the core stays a texture, never a solid slab.
  return 0.7 * Math.pow(Math.min(1, Math.max(0, val)), 1.2);
}

interface Grid {
  cols: number;
  rows: number;
  cellD: number;
  low: HTMLCanvasElement;
  lowCtx: CanvasRenderingContext2D;
  img: ImageData;
  px: Uint32Array;
  order: Float32Array;
}

interface Reveal {
  /** "out": cells with order < p are hidden; "in": cells with order <= p shown. */
  phase: "out" | "in";
  p: number;
}

function render(
  ctx: CanvasRenderingContext2D,
  g: Grid,
  t: number,
  rv: Reveal,
  ink: number,
  accent: number,
): void {
  const { cols, rows, px, order } = g;
  const aspect = cols / rows;
  for (let y = 0, i = 0; y < rows; y++) {
    const v = y / rows;
    for (let x = 0; x < cols; x++, i++) {
      const o = order[i];
      const visible = rv.phase === "in" ? o <= rv.p : o >= rv.p;
      const edge =
        rv.phase === "in"
          ? visible && o > rv.p - BAND
          : visible && o < rv.p + BAND;
      if (!visible) {
        px[i] = 0;
        continue;
      }
      const val = field(x / cols, v, aspect, t);
      const th = B8[(y & 7) * 8 + (x & 7)];
      if (edge) px[i] = val * 1.6 + 0.15 > th ? accent : 0;
      else px[i] = val > th ? ink : 0;
    }
  }

  // Dot-matrix readout: glyph bits at 2×, on a cleared paper box.
  const pct = Math.round(
    Math.min(1, rv.phase === "in" ? rv.p : 1 - rv.p) * 100,
  );
  const text = `${pct}%`.padStart(4, " ");
  const S = 2;
  const gw = 3 * S + S; // glyph + 1-bit gap
  const boxW = text.length * gw + 4;
  const boxH = 5 * S + 6;
  const bx = cols - boxW - 4;
  const by = rows - boxH - 4;
  for (let y = by; y < by + boxH; y++)
    px.fill(0, y * cols + bx, y * cols + bx + boxW);
  for (let c = 0; c < text.length; c++) {
    const bits = GLYPHS[text[c]];
    const color = text[c] === "%" ? accent : ink;
    for (let b = 0; b < 15; b++) {
      if (bits[b] !== "1") continue;
      const gx = bx + 2 + c * gw + (b % 3) * S;
      const gy = by + 3 + Math.floor(b / 3) * S;
      for (let sy = 0; sy < S; sy++)
        px.fill(color, (gy + sy) * cols + gx, (gy + sy) * cols + gx + S);
    }
  }

  g.lowCtx.putImageData(g.img, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(g.low, 0, 0, cols * g.cellD, rows * g.cellD);
}

/** Tracks the site's `.dark` class so ink and accent are re-read on theme flips. */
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

function Label({ sub }: { sub: string }): React.ReactElement {
  return (
    <div className="absolute bottom-4 left-4 z-10 rounded-md bg-neutral-50/90 px-2.5 py-1.5 dark:bg-neutral-950/90">
      <p className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Signal field
      </p>
      <p className="font-mono text-[10px] tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
        {sub}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const loop = Math.floor(tick / LOOP_TICKS);
  return (
    <div className="relative size-full overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <motion.div
        key={loop}
        aria-hidden
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-1/4 left-1/2 size-64 rounded-full bg-neutral-400/70 blur-3xl dark:bg-neutral-500/50" />
        <div className="absolute top-1/2 left-1/5 size-44 rounded-full bg-neutral-300 blur-3xl dark:bg-neutral-700" />
        <div className="absolute -top-8 right-0 size-32 rounded-full bg-indigo-400/50 blur-3xl" />
      </motion.div>
      <Label sub="CSS blur · opacity fade" />
    </div>
  );
}

/* ------------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const dark = useIsDark();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { amount: 0.25 });
  const cycleStart = useRef(0);
  const loop = Math.floor(tick / LOOP_TICKS);

  // Each loop (and each time it scrolls into view) dissolves out, then reveals.
  useEffect(() => {
    cycleStart.current = performance.now() - (loop === 0 ? OUT_MS : 0);
  }, [loop]);
  useEffect(() => {
    if (inView) cycleStart.current = performance.now() - OUT_MS;
  }, [inView]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const accentEl = accentRef.current;
    if (!root || !canvas || !accentEl) return;
    const ctx = canvas.getContext("2d");
    const low = document.createElement("canvas");
    const lowCtx = low.getContext("2d");
    if (!ctx || !lowCtx) return;

    // Ink and accent come from the theme (dark ink on light paper, and back).
    const ink = probe(getComputedStyle(root).color);
    const accent = probe(getComputedStyle(accentEl).color);
    let grid: Grid | null = null;

    const drawStill = (): void => {
      if (grid) render(ctx, grid, 9, { phase: "in", p: 1 + BAND }, ink, accent);
    };

    const resize = (): void => {
      const { width, height } = root.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cellD = Math.max(1, Math.round(CELL_CSS * dpr));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const cols = Math.ceil(canvas.width / cellD);
      const rows = Math.ceil(canvas.height / cellD);
      low.width = cols;
      low.height = rows;
      const img = lowCtx.createImageData(cols, rows);

      // 0.7 radial (from the main blob) + 0.3 seeded noise, normalised to 0..1.
      const rand = mulberry32(1337);
      const order = new Float32Array(cols * rows);
      let max = 0;
      for (let y = 0, i = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++, i++) {
          const d =
            Math.hypot(x - cols * 0.66, y - rows * 0.48) /
            Math.hypot(cols, rows);
          order[i] = 0.7 * d + 0.3 * rand();
          if (order[i] > max) max = order[i];
        }
      }
      for (let i = 0; i < order.length; i++) order[i] /= max;

      grid = {
        cols,
        rows,
        cellD,
        low,
        lowCtx,
        img,
        px: new Uint32Array(img.data.buffer),
        order,
      };
      if (reduce) drawStill();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    let raf = 0;
    let last = 0;
    const frame = (now: number): void => {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS || !grid || document.hidden) return;
      last = now;
      const e = now - cycleStart.current;
      const rv: Reveal =
        e < OUT_MS
          ? { phase: "out", p: e / OUT_MS }
          : { phase: "in", p: (e - OUT_MS) / IN_MS };
      render(ctx, grid, now / 1000, rv, ink, accent);
    };
    if (reduce) drawStill();
    else if (inView) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduce, inView, dark]);

  return (
    <div
      ref={rootRef}
      className="relative size-full overflow-hidden bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <span
        ref={accentRef}
        aria-hidden
        className="hidden text-indigo-600 dark:text-indigo-400"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      />
      <Label sub="8×8 Bayer · 3px cells" />
    </div>
  );
}

export const ditherAndPixelEffectsExample: SkillExample = {
  Before,
  After,
  caption:
    "A hero gradient: a blurred blob fading in vs. the same field as an animated 1-bit dither with a pixel reveal.",
  rules: [
    "Threshold a moving field through an 8×8 Bayer map at 3px cells",
    "Draw one pixel per cell, scale up once with smoothing off",
    "Seeded radial-plus-noise order drives the dissolve and reveal",
    "Ink read from the theme, paper transparent, still frame if reduced",
  ],
  controls: ["play"],
};
