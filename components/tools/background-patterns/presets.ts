/** Preset combinations and the randomizer. Preset names are data, kept in English. */
import { makeId } from "@/components/tools/shared";
import { withAlpha } from "@/lib/tools/color";
import {
  ANCHORS,
  type Anchor,
  DEFAULT_STATE,
  DIRECTIONS,
  type GradientSettings,
  type MaskSettings,
  type PatternState,
  type PatternType,
} from "./types";

export interface Preset {
  id: string;
  name: string;
  state: PatternState;
}

const NO_GRADIENT: GradientSettings = {
  type: "none",
  stops: [
    { id: "a", color: "rgba(255, 255, 255, 0.2)", position: 0 },
    { id: "b", color: "rgba(255, 255, 255, 0)", position: 100 },
  ],
  angle: 180,
  shape: "ellipse",
  anchor: "center",
  blend: "over",
};

const NO_MASK: MaskSettings = {
  type: "none",
  anchor: "center",
  direction: "bottom",
  size: 80,
  softness: 60,
};

function stops(
  ...list: [color: string, position: number][]
): GradientSettings["stops"] {
  return list.map(([color, position], i) => ({
    id: `p${i}`,
    color,
    position,
  }));
}

function radialMask(anchor: Anchor, size: number, softness = 70): MaskSettings {
  return { ...NO_MASK, type: "radial", anchor, size, softness };
}

function linearMask(
  direction: MaskSettings["direction"],
  size: number,
  softness = 80,
): MaskSettings {
  return { ...NO_MASK, type: "linear", direction, size, softness };
}

function preset(
  name: string,
  state: Partial<PatternState> & Pick<PatternState, "pattern">,
): Preset {
  return {
    id: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    state: {
      ...DEFAULT_STATE,
      gradient: NO_GRADIENT,
      mask: NO_MASK,
      ...state,
    },
  };
}

export const PRESETS: readonly Preset[] = [
  preset("Night Ledger", {
    pattern: "grid",
    size: 32,
    thickness: 1,
    color: "rgba(255, 255, 255, 0.09)",
    background: "#0a0a0a",
    gradient: {
      ...NO_GRADIENT,
      type: "radial",
      anchor: "top",
      stops: stops(
        ["rgba(124, 92, 255, 0.28)", 0],
        ["rgba(124, 92, 255, 0)", 65],
      ),
    },
    mask: radialMask("top", 90),
  }),
  preset("Soft Pinpoints", {
    pattern: "dots",
    size: 20,
    thickness: 2,
    color: "rgba(255, 255, 255, 0.22)",
    background: "#09090b",
    mask: radialMask("center", 70),
  }),
  preset("Drafting Table", {
    pattern: "dotGrid",
    size: 40,
    thickness: 4,
    color: "rgba(125, 211, 252, 0.45)",
    background: "#0b1324",
    mask: radialMask("center", 85, 60),
  }),
  preset("Paper Margin", {
    pattern: "grid",
    size: 24,
    thickness: 1,
    color: "rgba(15, 23, 42, 0.08)",
    background: "#fafaf9",
    mask: linearMask("bottom", 100, 70),
  }),
  preset("Ember Lines", {
    pattern: "stripes",
    size: 14,
    thickness: 1,
    angle: 135,
    color: "rgba(251, 146, 60, 0.18)",
    background: "#120a06",
    gradient: {
      ...NO_GRADIENT,
      type: "linear",
      angle: 180,
      stops: stops(["rgba(18, 10, 6, 0)", 0], ["rgba(18, 10, 6, 0.9)", 100]),
    },
  }),
  preset("Rainbow Weave", {
    pattern: "dots",
    size: 18,
    thickness: 3,
    color: "rgba(0, 0, 0, 0.9)",
    background: "#050505",
    gradient: {
      ...NO_GRADIENT,
      type: "linear",
      angle: 120,
      blend: "tint",
      stops: stops(["#f472b6", 0], ["#a78bfa", 50], ["#38bdf8", 100]),
    },
    mask: radialMask("center", 80, 80),
  }),
  preset("Checkpoint", {
    pattern: "checker",
    size: 20,
    color: "rgba(255, 255, 255, 0.04)",
    background: "#111111",
    mask: radialMask("center", 75, 75),
  }),
  preset("Med Bay", {
    pattern: "plus",
    size: 32,
    thickness: 2,
    color: "rgba(52, 211, 153, 0.3)",
    background: "#04140f",
    mask: radialMask("center", 90, 65),
  }),
  preset("Survey Mesh", {
    pattern: "dashedGrid",
    size: 48,
    thickness: 1,
    color: "rgba(255, 255, 255, 0.14)",
    background: "#0c0c0e",
    gradient: {
      ...NO_GRADIENT,
      type: "radial",
      anchor: "bottom",
      stops: stops(
        ["rgba(56, 189, 248, 0.22)", 0],
        ["rgba(56, 189, 248, 0)", 60],
      ),
    },
    mask: linearMask("bottom", 100, 55),
  }),
  preset("Candy Pinstripe", {
    pattern: "stripes",
    size: 24,
    thickness: 8,
    angle: 45,
    color: "rgba(244, 114, 182, 0.14)",
    background: "#fff1f5",
  }),
  preset("Molten Grid", {
    pattern: "grid",
    size: 40,
    thickness: 1,
    color: "rgba(0, 0, 0, 0.9)",
    background: "#0a0a0a",
    gradient: {
      ...NO_GRADIENT,
      type: "radial",
      anchor: "bottom",
      shape: "ellipse",
      blend: "tint",
      stops: stops(
        ["#f97316", 0],
        ["#e11d48", 45],
        ["rgba(124, 58, 237, 0.25)", 100],
      ),
    },
    mask: radialMask("bottom", 110, 70),
  }),
  preset("Fog Lattice", {
    pattern: "dotGrid",
    size: 28,
    thickness: 3,
    color: "rgba(71, 85, 105, 0.35)",
    background: "#f1f5f9",
    mask: radialMask("top", 100, 60),
  }),
  preset("Lagoon", {
    pattern: "dots",
    size: 24,
    thickness: 2,
    color: "rgba(255, 255, 255, 0.16)",
    background: "#062a33",
    gradient: {
      ...NO_GRADIENT,
      type: "linear",
      angle: 160,
      stops: stops(
        ["rgba(45, 212, 191, 0.25)", 0],
        ["rgba(45, 212, 191, 0)", 55],
        ["rgba(14, 165, 233, 0.2)", 100],
      ),
    },
  }),
  preset("Ticket Stub", {
    pattern: "dashedGrid",
    size: 32,
    thickness: 1,
    color: "rgba(120, 53, 15, 0.22)",
    background: "#fef3c7",
    mask: linearMask("right", 100, 70),
  }),
  preset("Crossfire", {
    pattern: "plus",
    size: 24,
    thickness: 2,
    color: "rgba(0, 0, 0, 1)",
    background: "#0b0b10",
    gradient: {
      ...NO_GRADIENT,
      type: "linear",
      angle: 90,
      blend: "tint",
      stops: stops(["#22d3ee", 0], ["#818cf8", 50], ["#e879f9", 100]),
    },
    mask: radialMask("center", 70, 75),
  }),
  preset("Static Hush", {
    pattern: "stripes",
    size: 6,
    thickness: 1,
    angle: 0,
    color: "rgba(255, 255, 255, 0.05)",
    background: "#101012",
    mask: linearMask("top", 100, 90),
  }),
  preset("Golden Hour", {
    pattern: "checker",
    size: 12,
    color: "rgba(255, 255, 255, 0.06)",
    background: "#1a0f05",
    gradient: {
      ...NO_GRADIENT,
      type: "radial",
      anchor: "topRight",
      shape: "circle",
      stops: stops(
        ["rgba(250, 204, 21, 0.35)", 0],
        ["rgba(250, 204, 21, 0)", 60],
      ),
    },
    mask: radialMask("topRight", 120, 70),
  }),
  preset("Plain Spotlight", {
    pattern: "none",
    background: "#09090b",
    gradient: {
      ...NO_GRADIENT,
      type: "radial",
      anchor: "top",
      stops: stops(
        ["rgba(167, 139, 250, 0.35)", 0],
        ["rgba(56, 189, 248, 0.12)", 40],
        ["rgba(56, 189, 248, 0)", 75],
      ),
    },
  }),
];

// ---------------------------------------------------------------------------
// Randomize
// ---------------------------------------------------------------------------

interface Palette {
  background: string;
  ink: string;
  accents: string[];
}

const PALETTES: readonly Palette[] = [
  {
    background: "#0a0a0a",
    ink: "#ffffff",
    accents: ["#8b5cf6", "#38bdf8", "#f472b6"],
  },
  {
    background: "#0b1324",
    ink: "#bae6fd",
    accents: ["#38bdf8", "#6366f1", "#22d3ee"],
  },
  {
    background: "#04140f",
    ink: "#a7f3d0",
    accents: ["#34d399", "#2dd4bf", "#a3e635"],
  },
  {
    background: "#120a06",
    ink: "#fed7aa",
    accents: ["#f97316", "#f43f5e", "#facc15"],
  },
  {
    background: "#fafaf9",
    ink: "#0f172a",
    accents: ["#6366f1", "#ec4899", "#0ea5e9"],
  },
  {
    background: "#fff7ed",
    ink: "#7c2d12",
    accents: ["#fb923c", "#f43f5e", "#eab308"],
  },
  {
    background: "#0f0a1a",
    ink: "#e9d5ff",
    accents: ["#c084fc", "#f472b6", "#818cf8"],
  },
];

const RANDOM_PATTERNS: readonly PatternType[] = [
  "dots",
  "dotGrid",
  "grid",
  "dashedGrid",
  "stripes",
  "checker",
  "plus",
];

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function between(min: number, max: number, step = 1): number {
  return min + Math.round((Math.random() * (max - min)) / step) * step;
}

/** A random but tasteful combination. */
export function randomState(): PatternState {
  const palette = pick(PALETTES);
  const pattern = pick(RANDOM_PATTERNS);
  const accentA = pick(palette.accents);
  const accentB = pick(palette.accents.filter((c) => c !== accentA));
  const gradientType = pick(["none", "linear", "radial"] as const);
  const tint = gradientType !== "none" && Math.random() < 0.35;
  const gradient: GradientSettings = {
    type: gradientType,
    angle: between(0, 345, 15),
    shape: pick(["ellipse", "circle"] as const),
    anchor: pick(ANCHORS),
    blend: tint ? "tint" : "over",
    stops: tint
      ? [
          { id: makeId(), color: accentA, position: 0 },
          { id: makeId(), color: accentB, position: 100 },
        ]
      : [
          { id: makeId(), color: withAlpha(accentA, 0.3), position: 0 },
          {
            id: makeId(),
            color: withAlpha(accentB, 0),
            position: between(50, 90, 5),
          },
        ],
  };
  const maskType = pick(["none", "radial", "radial", "linear"] as const);
  return {
    pattern,
    size: between(12, 48, 2),
    thickness:
      pattern === "dots" || pattern === "dotGrid"
        ? between(2, 5)
        : between(1, 2),
    angle: between(0, 165, 15),
    color: withAlpha(
      tint ? "#000000" : palette.ink,
      tint ? 1 : between(8, 30) / 100,
    ),
    background: palette.background,
    gradient,
    mask: {
      type: maskType,
      anchor: pick(ANCHORS),
      direction: pick(DIRECTIONS),
      size: between(60, 110, 5),
      softness: between(50, 90, 5),
    },
  };
}
