/** State shape, defaults and validation for the Background Patterns tool. */

export const PATTERN_TYPES = [
  "dots",
  "dotGrid",
  "grid",
  "dashedGrid",
  "stripes",
  "checker",
  "plus",
  "none",
] as const;
export type PatternType = (typeof PATTERN_TYPES)[number];

/** The nine cells of the 3×3 position picker, row by row. */
export const ANCHORS = [
  "topLeft",
  "top",
  "topRight",
  "left",
  "center",
  "right",
  "bottomLeft",
  "bottom",
  "bottomRight",
] as const;
export type Anchor = (typeof ANCHORS)[number];

/** Directions a linear fade can run toward (every anchor but the centre). */
export const DIRECTIONS = [
  "top",
  "topRight",
  "right",
  "bottomRight",
  "bottom",
  "bottomLeft",
  "left",
  "topLeft",
] as const;
export type Direction = (typeof DIRECTIONS)[number];

export const GRADIENT_TYPES = ["none", "linear", "radial"] as const;
export type GradientType = (typeof GRADIENT_TYPES)[number];

export const GRADIENT_SHAPES = ["ellipse", "circle"] as const;
export type GradientShape = (typeof GRADIENT_SHAPES)[number];

/** `over`: the gradient is painted above the pattern. `tint`: it colours the pattern itself. */
export const GRADIENT_BLENDS = ["over", "tint"] as const;
export type GradientBlend = (typeof GRADIENT_BLENDS)[number];

export const MASK_TYPES = ["none", "radial", "linear"] as const;
export type MaskType = (typeof MASK_TYPES)[number];

export interface GradientStop {
  id: string;
  color: string;
  /** 0–100 (%). */
  position: number;
}

export interface GradientSettings {
  type: GradientType;
  /** Two to four stops. */
  stops: GradientStop[];
  /** Linear only, degrees. */
  angle: number;
  /** Radial only. */
  shape: GradientShape;
  /** Radial only: the gradient centre. */
  anchor: Anchor;
  blend: GradientBlend;
}

export interface MaskSettings {
  type: MaskType;
  /** Radial only: where the pattern stays fully visible. */
  anchor: Anchor;
  /** Linear only: the side the pattern fades toward. */
  direction: Direction;
  /** Radial: ellipse radius in % of the box. Linear: where the fade ends, %. */
  size: number;
  /** 0 (hard edge) – 100 (fade over the whole size). */
  softness: number;
}

export interface PatternState {
  pattern: PatternType;
  /** Cell size in px (one square for the checkerboard). */
  size: number;
  /** Line thickness or dot diameter in px. */
  thickness: number;
  /** Stripe angle, degrees. */
  angle: number;
  color: string;
  background: string;
  gradient: GradientSettings;
  mask: MaskSettings;
}

export const LIMITS = {
  size: { min: 6, max: 96 },
  thickness: { min: 1, max: 16 },
  maskSize: { min: 10, max: 150 },
  linearMaskSize: { min: 10, max: 100 },
} as const;

export const MIN_STOPS = 2;
export const MAX_STOPS = 4;

export const DEFAULT_STATE: PatternState = {
  pattern: "grid",
  size: 32,
  thickness: 1,
  angle: 45,
  color: "rgba(255, 255, 255, 0.09)",
  background: "#0a0a0a",
  gradient: {
    type: "radial",
    stops: [
      { id: "s1", color: "rgba(124, 92, 255, 0.28)", position: 0 },
      { id: "s2", color: "rgba(124, 92, 255, 0)", position: 65 },
    ],
    angle: 180,
    shape: "ellipse",
    anchor: "top",
    blend: "over",
  },
  mask: {
    type: "radial",
    anchor: "top",
    direction: "bottom",
    size: 90,
    softness: 70,
  },
};

/** Which per-pattern controls apply to a pattern type. */
export function patternControls(type: PatternType): {
  size: boolean;
  thickness: boolean;
  angle: boolean;
  color: boolean;
} {
  return {
    size: type !== "none",
    thickness: type !== "none" && type !== "checker",
    angle: type === "stripes",
    color: type !== "none",
  };
}

// ---------------------------------------------------------------------------
// Validation for persisted state
// ---------------------------------------------------------------------------

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(
  list: readonly T[],
  value: unknown,
): value is T {
  return typeof value === "string" && list.some((item) => item === value);
}

function isNum(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isStop(value: unknown): value is GradientStop {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.color === "string" &&
    isNum(value.position)
  );
}

function isGradient(value: unknown): value is GradientSettings {
  return (
    isRecord(value) &&
    isOneOf(GRADIENT_TYPES, value.type) &&
    Array.isArray(value.stops) &&
    value.stops.length >= MIN_STOPS &&
    value.stops.length <= MAX_STOPS &&
    value.stops.every(isStop) &&
    isNum(value.angle) &&
    isOneOf(GRADIENT_SHAPES, value.shape) &&
    isOneOf(ANCHORS, value.anchor) &&
    isOneOf(GRADIENT_BLENDS, value.blend)
  );
}

function isMask(value: unknown): value is MaskSettings {
  return (
    isRecord(value) &&
    isOneOf(MASK_TYPES, value.type) &&
    isOneOf(ANCHORS, value.anchor) &&
    isOneOf(DIRECTIONS, value.direction) &&
    isNum(value.size) &&
    isNum(value.softness)
  );
}

/** Type guard for state read back from localStorage. */
export function isPatternState(value: unknown): value is PatternState {
  return (
    isRecord(value) &&
    isOneOf(PATTERN_TYPES, value.pattern) &&
    isNum(value.size) &&
    isNum(value.thickness) &&
    isNum(value.angle) &&
    typeof value.color === "string" &&
    typeof value.background === "string" &&
    isGradient(value.gradient) &&
    isMask(value.mask)
  );
}
