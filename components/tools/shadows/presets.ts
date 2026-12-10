import type { LayerSpec } from "./types";

/** A starting point in the presets grid. Names are data, like other site titles. */
export interface ShadowPreset {
  id: string;
  name: string;
  light: LayerSpec[];
  /** Omitted when the light stack also reads well on dark surfaces. */
  dark?: LayerSpec[];
}

/** Outer layer shorthand: x, y, blur, spread, colour. */
function o(
  x: number,
  y: number,
  blur: number,
  spread: number,
  color: string,
): LayerSpec {
  return { x, y, blur, spread, color, inset: false };
}

/** Inset layer shorthand: x, y, blur, spread, colour. */
function i(
  x: number,
  y: number,
  blur: number,
  spread: number,
  color: string,
): LayerSpec {
  return { x, y, blur, spread, color, inset: true };
}

const ink = (a: number): string => `rgba(15, 23, 42, ${a})`;
const black = (a: number): string => `rgba(0, 0, 0, ${a})`;
const white = (a: number): string => `rgba(255, 255, 255, ${a})`;

/** Top-edge highlight that keeps dark cards from melting into the page. */
const rim = i(0, 1, 0, 0, white(0.06));

/** Five or six layers whose offset and blur roughly double each step. */
function eased(
  steps: readonly [number, number][],
  color: (a: number) => string,
  alpha: number,
): LayerSpec[] {
  return steps.map(([y, blur], idx) =>
    o(0, y, blur, 0, color(Math.round(alpha * (1 + idx * 0.15) * 1000) / 1000)),
  );
}

export const PRESETS: readonly ShadowPreset[] = [
  {
    id: "breath",
    name: "Breath",
    light: [o(0, 1, 2, 0, ink(0.06))],
    dark: [o(0, 1, 2, 0, black(0.5)), rim],
  },
  {
    id: "sheet",
    name: "Sheet",
    light: [o(0, 1, 3, 0, ink(0.1)), o(0, 1, 2, -1, ink(0.08))],
    dark: [o(0, 1, 3, 0, black(0.6)), o(0, 1, 2, -1, black(0.5)), rim],
  },
  {
    id: "step",
    name: "Step",
    light: [o(0, 4, 8, -2, ink(0.1)), o(0, 2, 4, -2, ink(0.06))],
    dark: [o(0, 4, 8, -2, black(0.55)), o(0, 2, 4, -2, black(0.4)), rim],
  },
  {
    id: "shelf",
    name: "Shelf",
    light: [o(0, 12, 16, -4, ink(0.1)), o(0, 4, 6, -2, ink(0.05))],
    dark: [o(0, 12, 16, -4, black(0.6)), o(0, 4, 6, -2, black(0.45)), rim],
  },
  {
    id: "tower",
    name: "Tower",
    light: [o(0, 24, 32, -8, ink(0.14)), o(0, 8, 12, -6, ink(0.08))],
    dark: [o(0, 24, 32, -8, black(0.7)), o(0, 8, 12, -6, black(0.5)), rim],
  },
  {
    id: "balloon",
    name: "Balloon",
    light: [o(0, 28, 56, -16, ink(0.24))],
    dark: [o(0, 28, 56, -16, black(0.85)), rim],
  },
  {
    id: "zeppelin",
    name: "Zeppelin",
    light: [o(0, 40, 80, -20, ink(0.25)), o(0, 12, 24, -10, ink(0.12))],
    dark: [o(0, 40, 80, -20, black(0.9)), o(0, 12, 24, -10, black(0.6)), rim],
  },
  {
    id: "blade",
    name: "Blade",
    light: [o(0, 0, 0, 1, black(0.08)), o(0, 1, 1, 0, black(0.06))],
    dark: [o(0, 0, 0, 1, white(0.1)), o(0, 1, 1, 0, black(0.6))],
  },
  {
    id: "outline-lift",
    name: "Outline Lift",
    light: [
      o(0, 0, 0, 1, black(0.06)),
      o(0, 2, 4, 0, black(0.04)),
      o(0, 8, 16, -4, black(0.08)),
    ],
    dark: [
      o(0, 0, 0, 1, white(0.08)),
      o(0, 2, 4, 0, black(0.5)),
      o(0, 8, 16, -4, black(0.6)),
    ],
  },
  {
    id: "satin",
    name: "Satin",
    light: eased(
      [
        [1, 1],
        [2, 2],
        [4, 4],
        [8, 8],
        [16, 16],
      ],
      ink,
      0.03,
    ),
    dark: [
      ...eased(
        [
          [1, 1],
          [2, 2],
          [4, 4],
          [8, 8],
          [16, 16],
        ],
        black,
        0.18,
      ),
      rim,
    ],
  },
  {
    id: "cashmere",
    name: "Cashmere",
    light: eased(
      [
        [1, 1],
        [2, 3],
        [5, 8],
        [10, 18],
        [20, 36],
        [40, 72],
      ],
      ink,
      0.025,
    ),
    dark: [
      ...eased(
        [
          [1, 1],
          [2, 3],
          [5, 8],
          [10, 18],
          [20, 36],
          [40, 72],
        ],
        black,
        0.16,
      ),
      rim,
    ],
  },
  {
    id: "fog-bank",
    name: "Fog Bank",
    light: eased(
      [
        [2, 4],
        [6, 12],
        [12, 24],
        [24, 48],
        [48, 96],
      ],
      ink,
      0.02,
    ),
    dark: eased(
      [
        [2, 4],
        [6, 12],
        [12, 24],
        [24, 48],
        [48, 96],
      ],
      black,
      0.14,
    ),
  },
  {
    id: "tight-stack",
    name: "Tight Stack",
    light: [
      o(0, 0, 0, 1, ink(0.04)),
      o(0, 1, 1, -1, ink(0.06)),
      o(0, 2, 2, -1, ink(0.05)),
      o(0, 3, 3, -2, ink(0.05)),
      o(0, 5, 5, -3, ink(0.04)),
      o(0, 8, 8, -4, ink(0.04)),
    ],
    dark: [
      o(0, 0, 0, 1, white(0.07)),
      o(0, 1, 1, -1, black(0.35)),
      o(0, 2, 2, -1, black(0.3)),
      o(0, 3, 3, -2, black(0.3)),
      o(0, 5, 5, -3, black(0.25)),
      o(0, 8, 8, -4, black(0.25)),
    ],
  },
  {
    id: "dent",
    name: "Dent",
    light: [i(0, 2, 4, 0, ink(0.08))],
    dark: [i(0, 2, 4, 0, black(0.5))],
  },
  {
    id: "button-down",
    name: "Button Down",
    light: [i(0, 2, 4, 0, black(0.14)), i(0, 1, 1, 0, black(0.08))],
    dark: [
      i(0, 2, 4, 0, black(0.6)),
      i(0, 1, 1, 0, black(0.5)),
      o(0, 1, 0, 0, white(0.05)),
    ],
  },
  {
    id: "cistern",
    name: "Cistern",
    light: [i(0, 6, 14, -2, ink(0.18)), i(0, 0, 0, 1, ink(0.06))],
    dark: [i(0, 6, 14, -2, black(0.75)), i(0, 0, 0, 1, white(0.06))],
  },
  {
    id: "aura",
    name: "Aura",
    light: [
      o(0, 0, 0, 1, "rgba(124, 58, 237, 0.2)"),
      o(0, 0, 24, 0, "rgba(124, 58, 237, 0.35)"),
    ],
    dark: [
      o(0, 0, 0, 1, "rgba(167, 139, 250, 0.35)"),
      o(0, 0, 32, 0, "rgba(139, 92, 246, 0.45)"),
    ],
  },
  {
    id: "tube-light",
    name: "Tube Light",
    light: [
      o(0, 0, 6, 0, "rgba(6, 182, 212, 0.5)"),
      o(0, 0, 28, 0, "rgba(6, 182, 212, 0.3)"),
    ],
    dark: [
      o(0, 0, 4, 0, "rgba(34, 211, 238, 0.8)"),
      o(0, 0, 16, 0, "rgba(34, 211, 238, 0.5)"),
      o(0, 0, 48, 0, "rgba(34, 211, 238, 0.3)"),
    ],
  },
  {
    id: "campfire",
    name: "Campfire",
    light: [
      o(0, 12, 32, -8, "rgba(249, 115, 22, 0.45)"),
      o(0, 4, 10, -4, "rgba(234, 88, 12, 0.25)"),
    ],
    dark: [
      o(0, 12, 36, -6, "rgba(249, 115, 22, 0.55)"),
      o(0, 4, 12, -4, "rgba(234, 88, 12, 0.4)"),
    ],
  },
  {
    id: "deep-water",
    name: "Deep Water",
    light: [
      o(0, 14, 34, -10, "rgba(37, 99, 235, 0.45)"),
      o(0, 4, 10, -4, "rgba(37, 99, 235, 0.25)"),
    ],
    dark: [
      o(0, 14, 40, -8, "rgba(59, 130, 246, 0.5)"),
      o(0, 4, 12, -4, "rgba(37, 99, 235, 0.45)"),
    ],
  },
  {
    id: "petal",
    name: "Petal",
    light: [o(0, 16, 40, -12, "rgba(219, 39, 119, 0.4)")],
  },
  {
    id: "putty",
    name: "Putty",
    light: [o(10, 10, 20, 0, ink(0.12)), o(-10, -10, 20, 0, white(0.95))],
    dark: [o(10, 10, 20, 0, black(0.6)), o(-10, -10, 20, 0, white(0.05))],
  },
  {
    id: "putty-press",
    name: "Putty Press",
    light: [i(6, 6, 12, 0, ink(0.14)), i(-6, -6, 12, 0, white(0.9))],
    dark: [i(6, 6, 12, 0, black(0.6)), i(-6, -6, 12, 0, white(0.05))],
  },
  {
    id: "late-afternoon",
    name: "Late Afternoon",
    light: [o(28, 28, 56, -12, ink(0.2)), o(8, 8, 16, -6, ink(0.08))],
    dark: [o(28, 28, 56, -12, black(0.8)), o(8, 8, 16, -6, black(0.5))],
  },
  {
    id: "staircase",
    name: "Staircase",
    light: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => o(n, n, 0, 0, ink(0.1))),
    dark: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => o(n, n, 0, 0, black(0.45))),
  },
  {
    id: "rubber-stamp",
    name: "Rubber Stamp",
    light: [o(5, 5, 0, 0, "#0a0a0a")],
    dark: [o(5, 5, 0, 0, "#fafafa")],
  },
  {
    id: "riso",
    name: "Riso",
    light: [o(6, 6, 0, 0, "#7c3aed"), o(12, 12, 0, 0, "#f472b6")],
  },
  {
    id: "ledge",
    name: "Ledge",
    light: [o(0, 6, 0, -2, ink(0.12))],
    dark: [o(0, 6, 0, -2, black(0.6)), rim],
  },
];
