/** Starting points for the Mesh Gradient tool. Names are data, not copy. */
import type { MeshSettings } from "./model";

export interface MeshPreset extends MeshSettings {
  name: string;
}

type P = [x: number, y: number, color: string, radius: number];

function preset(
  name: string,
  base: string,
  pts: P[],
  rest: Pick<
    MeshSettings,
    "speed" | "warp" | "noiseScale" | "grain" | "softness"
  >,
): MeshPreset {
  return {
    name,
    base,
    points: pts.map(([x, y, color, radius], i) => ({
      id: `${name}-${i}`,
      x,
      y,
      color,
      radius,
    })),
    ...rest,
  };
}

export const PRESETS: readonly MeshPreset[] = [
  preset(
    "Night Orchard",
    "#0b0a1a",
    [
      [0.18, 0.22, "#6d4aff", 0.75],
      [0.82, 0.18, "#ff5fa2", 0.65],
      [0.7, 0.82, "#22d3ee", 0.7],
      [0.25, 0.85, "#1e3a8a", 0.6],
    ],
    { speed: 0.6, warp: 0.45, noiseScale: 1.6, grain: 0.06, softness: 0.8 },
  ),
  preset(
    "Citrus Bloom",
    "#fff4e0",
    [
      [0.15, 0.2, "#ffb703", 0.7],
      [0.85, 0.3, "#fb8500", 0.6],
      [0.5, 0.85, "#ffd6a5", 0.75],
      [0.3, 0.55, "#f4a261", 0.5],
    ],
    { speed: 0.5, warp: 0.35, noiseScale: 1.4, grain: 0.04, softness: 0.9 },
  ),
  preset(
    "Tidepool",
    "#032b2f",
    [
      [0.2, 0.3, "#0fa3b1", 0.7],
      [0.75, 0.2, "#b5e2fa", 0.55],
      [0.6, 0.75, "#2a9d8f", 0.7],
      [0.15, 0.85, "#005f73", 0.6],
      [0.9, 0.9, "#94d2bd", 0.45],
    ],
    { speed: 0.45, warp: 0.55, noiseScale: 1.8, grain: 0.05, softness: 0.85 },
  ),
  preset(
    "Ember Glass",
    "#1a0705",
    [
      [0.2, 0.75, "#ff4d00", 0.7],
      [0.7, 0.3, "#ff9e00", 0.55],
      [0.85, 0.85, "#9d0208", 0.65],
      [0.35, 0.2, "#6a040f", 0.6],
    ],
    { speed: 0.8, warp: 0.6, noiseScale: 2, grain: 0.08, softness: 0.7 },
  ),
  preset(
    "Lilac Haze",
    "#f3eefe",
    [
      [0.2, 0.25, "#c8b6ff", 0.75],
      [0.8, 0.2, "#ffd6ff", 0.6],
      [0.65, 0.8, "#b8c0ff", 0.7],
      [0.15, 0.8, "#e7c6ff", 0.55],
    ],
    { speed: 0.35, warp: 0.3, noiseScale: 1.2, grain: 0.03, softness: 1 },
  ),
  preset(
    "Moss & Fog",
    "#e9efe4",
    [
      [0.2, 0.3, "#8fb996", 0.7],
      [0.8, 0.25, "#cad2c5", 0.6],
      [0.55, 0.85, "#52796f", 0.65],
    ],
    { speed: 0.3, warp: 0.4, noiseScale: 1.5, grain: 0.07, softness: 0.95 },
  ),
  preset(
    "Neon Harbor",
    "#05010f",
    [
      [0.15, 0.2, "#00f5d4", 0.55],
      [0.85, 0.25, "#f15bb5", 0.6],
      [0.5, 0.6, "#9b5de5", 0.6],
      [0.2, 0.9, "#00bbf9", 0.5],
      [0.85, 0.9, "#fee440", 0.4],
    ],
    { speed: 1, warp: 0.65, noiseScale: 2.2, grain: 0.05, softness: 0.65 },
  ),
  preset(
    "Peach Static",
    "#ffe5d9",
    [
      [0.25, 0.25, "#ffcad4", 0.7],
      [0.8, 0.35, "#f4acb7", 0.6],
      [0.45, 0.85, "#ff9b85", 0.65],
    ],
    { speed: 0.4, warp: 0.35, noiseScale: 1.3, grain: 0.14, softness: 0.9 },
  ),
  preset(
    "Glacier",
    "#eaf6ff",
    [
      [0.15, 0.2, "#a2d2ff", 0.7],
      [0.85, 0.3, "#cdb4db", 0.55],
      [0.55, 0.8, "#bde0fe", 0.75],
      [0.2, 0.85, "#e0fbfc", 0.5],
    ],
    { speed: 0.25, warp: 0.25, noiseScale: 1, grain: 0.02, softness: 1 },
  ),
  preset(
    "Velvet Plum",
    "#14051a",
    [
      [0.25, 0.3, "#7b2cbf", 0.7],
      [0.8, 0.2, "#c77dff", 0.5],
      [0.7, 0.8, "#3c096c", 0.7],
      [0.2, 0.85, "#e0aaff", 0.4],
    ],
    { speed: 0.5, warp: 0.5, noiseScale: 1.7, grain: 0.07, softness: 0.75 },
  ),
  preset(
    "Desert Noon",
    "#f6e7cb",
    [
      [0.2, 0.2, "#e9c46a", 0.65],
      [0.8, 0.3, "#e76f51", 0.55],
      [0.5, 0.85, "#f4a261", 0.7],
      [0.9, 0.85, "#264653", 0.35],
    ],
    { speed: 0.45, warp: 0.4, noiseScale: 1.4, grain: 0.09, softness: 0.8 },
  ),
  preset(
    "Ink Bloom",
    "#000000",
    [
      [0.5, 0.5, "#3a86ff", 0.55],
      [0.2, 0.25, "#8338ec", 0.45],
      [0.8, 0.75, "#ff006e", 0.45],
    ],
    { speed: 0.7, warp: 0.8, noiseScale: 2.6, grain: 0.04, softness: 0.6 },
  ),
];
