/** State, limits, guards and random generation for the Mesh Gradient tool. */
import { clamp, hslToRgb, parseColor, toHex } from "@/lib/tools/color";
import { makeId } from "@/components/tools/shared/use-local-storage";

export const MIN_POINTS = 3;
export const MAX_POINTS = 6;

/** Slider ranges shared by the controls, the guard and the randomizer. */
export const LIMITS = {
  speed: { min: 0, max: 2, step: 0.05 },
  warp: { min: 0, max: 1, step: 0.01 },
  noiseScale: { min: 0.5, max: 4, step: 0.05 },
  grain: { min: 0, max: 0.25, step: 0.01 },
  softness: { min: 0, max: 1, step: 0.01 },
  radius: { min: 0.1, max: 1.2, step: 0.01 },
} as const;

export interface MeshPoint {
  id: string;
  /** 0–1 from the left edge. */
  x: number;
  /** 0–1 from the top edge. */
  y: number;
  /** "#rrggbb". */
  color: string;
  /** Influence radius as a fraction of the preview height. */
  radius: number;
}

/** Everything the shader and the exports need. */
export interface MeshSettings {
  base: string;
  points: MeshPoint[];
  speed: number;
  warp: number;
  noiseScale: number;
  grain: number;
  softness: number;
}

export interface MeshState extends MeshSettings {
  animate: boolean;
}

export const DEFAULT_STATE: MeshState = {
  base: "#0b0a1a",
  points: [
    { id: "a", x: 0.18, y: 0.22, color: "#6d4aff", radius: 0.75 },
    { id: "b", x: 0.82, y: 0.18, color: "#ff5fa2", radius: 0.65 },
    { id: "c", x: 0.7, y: 0.82, color: "#22d3ee", radius: 0.7 },
    { id: "d", x: 0.25, y: 0.85, color: "#1e3a8a", radius: 0.6 },
  ],
  speed: 0.6,
  warp: 0.45,
  noiseScale: 1.6,
  grain: 0.06,
  softness: 0.8,
  animate: true,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNum(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isHex(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function isPoint(value: unknown): value is MeshPoint {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    isNum(value.x) &&
    isNum(value.y) &&
    isNum(value.radius) &&
    isHex(value.color)
  );
}

/** Guard for the persisted state. */
export function isMeshState(value: unknown): value is MeshState {
  if (!isRecord(value)) return false;
  const { points } = value;
  return (
    isHex(value.base) &&
    Array.isArray(points) &&
    points.length >= MIN_POINTS &&
    points.length <= MAX_POINTS &&
    points.every(isPoint) &&
    isNum(value.speed) &&
    isNum(value.warp) &&
    isNum(value.noiseScale) &&
    isNum(value.grain) &&
    isNum(value.softness) &&
    typeof value.animate === "boolean"
  );
}

/** "#rrggbb" → 0–1 channels; falls back to black. */
export function hexToVec3(hex: string): [number, number, number] {
  const c = parseColor(hex);
  if (!c) return [0, 0, 0];
  return [c.r / 255, c.g / 255, c.b / 255];
}

function hsl(h: number, s: number, l: number): string {
  return toHex({ ...hslToRgb({ h: ((h % 360) + 360) % 360, s, l }), a: 1 });
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** A fresh, harmonious palette and layout. Keeps `animate` as is. */
export function randomState(animate: boolean): MeshState {
  const hue = Math.random() * 360;
  const count = MIN_POINTS + Math.floor(Math.random() * 3);
  const spread = rand(40, 140);
  const dark = Math.random() < 0.6;
  const points: MeshPoint[] = Array.from({ length: count }, (_, i) => ({
    id: makeId(),
    x: clamp(rand(0.05, 0.95), 0, 1),
    y: clamp(rand(0.05, 0.95), 0, 1),
    color: hsl(
      hue + (i / count) * spread * (i % 2 ? 1 : -1),
      rand(60, 95),
      dark ? rand(45, 65) : rand(60, 80),
    ),
    radius: rand(0.45, 0.9),
  }));
  return {
    base: dark
      ? hsl(hue + 180, rand(20, 50), rand(4, 10))
      : hsl(hue, rand(40, 80), rand(88, 95)),
    points,
    speed: Math.round(rand(0.3, 1) * 20) / 20,
    warp: Math.round(rand(0.2, 0.7) * 100) / 100,
    noiseScale: Math.round(rand(1, 2.6) * 20) / 20,
    grain: Math.round(rand(0, 0.1) * 100) / 100,
    softness: Math.round(rand(0.55, 1) * 100) / 100,
    animate,
  };
}

/** A new point that avoids the existing ones, coloured from the palette. */
export function newPoint(points: readonly MeshPoint[]): MeshPoint {
  let best = { x: 0.5, y: 0.5 };
  let bestDist = -1;
  for (let i = 0; i < 24; i++) {
    const c = { x: rand(0.1, 0.9), y: rand(0.1, 0.9) };
    const d = Math.min(...points.map((p) => Math.hypot(p.x - c.x, p.y - c.y)));
    if (d > bestDist) {
      bestDist = d;
      best = c;
    }
  }
  const src = points[points.length - 1];
  const c = parseColor(src?.color ?? "#888888") ?? {
    r: 136,
    g: 136,
    b: 136,
    a: 1,
  };
  const shifted = toHex({
    r: clamp(255 - c.r * 0.6, 0, 255),
    g: clamp(c.g * 0.8 + 40, 0, 255),
    b: clamp(c.b * 0.7 + 60, 0, 255),
    a: 1,
  });
  return { id: makeId(), ...best, color: shifted, radius: 0.6 };
}

/** Round to 3 decimals for tidy exports. */
export function r3(value: number): number {
  return Math.round(value * 1000) / 1000;
}
