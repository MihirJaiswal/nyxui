/**
 * Stroke and animation settings, their defaults and validation, plus the
 * per-stroke timing shared by the live preview and the exported code.
 */

export const LINECAPS = ["butt", "round", "square"] as const;
export type Linecap = (typeof LINECAPS)[number];

export const LINEJOINS = ["miter", "round", "bevel"] as const;
export type Linejoin = (typeof LINEJOINS)[number];

/** Cubic-bézier easings; `linear` is exported as the keyword. */
export const EASINGS = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  spring: [0.34, 1.56, 0.64, 1],
  expo: [0.16, 1, 0.3, 1],
  sharp: [0.65, 0, 0.35, 1],
} as const;
export type EasingId = keyof typeof EASINGS;
export const EASING_IDS = [
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut",
  "spring",
  "expo",
  "sharp",
] as const satisfies readonly EasingId[];

export const REPEATS = ["once", "loop", "yoyo"] as const;
export type Repeat = (typeof REPEATS)[number];

export const ORDERS = ["sequential", "together"] as const;
export type Order = (typeof ORDERS)[number];

export const MODES = ["draw", "edit", "preview"] as const;
export type Mode = (typeof MODES)[number];

export interface StrokeStyle {
  color: string;
  width: number;
  linecap: Linecap;
  linejoin: Linejoin;
  dashed: boolean;
  dash: number;
  gap: number;
}

export interface AnimSettings {
  /** Seconds to draw one stroke. */
  duration: number;
  /** Seconds before the first stroke starts. */
  delay: number;
  easing: EasingId;
  repeat: Repeat;
  /** Seconds to hold between repeats. */
  pause: number;
  order: Order;
  /** Seconds between strokes (added after each one when sequential). */
  stagger: number;
  /** Draw each stroke from its end instead of its start. */
  reverse: boolean;
}

export const DEFAULT_STYLE: StrokeStyle = {
  color: "#8b7cf6",
  width: 6,
  linecap: "round",
  linejoin: "round",
  dashed: false,
  dash: 12,
  gap: 10,
};

export const DEFAULT_ANIM: AnimSettings = {
  duration: 1.6,
  delay: 0,
  easing: "easeInOut",
  repeat: "loop",
  pause: 0.8,
  order: "sequential",
  stagger: 0.1,
  reverse: false,
};

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isNum = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T =>
  typeof v === "string" && (list as readonly string[]).includes(v);

export function isStrokeStyle(v: unknown): v is StrokeStyle {
  return (
    isObject(v) &&
    typeof v.color === "string" &&
    isNum(v.width) &&
    oneOf(LINECAPS, v.linecap) &&
    oneOf(LINEJOINS, v.linejoin) &&
    typeof v.dashed === "boolean" &&
    isNum(v.dash) &&
    isNum(v.gap)
  );
}

export function isAnimSettings(v: unknown): v is AnimSettings {
  return (
    isObject(v) &&
    isNum(v.duration) &&
    isNum(v.delay) &&
    oneOf(EASING_IDS, v.easing) &&
    oneOf(REPEATS, v.repeat) &&
    isNum(v.pause) &&
    oneOf(ORDERS, v.order) &&
    isNum(v.stagger) &&
    typeof v.reverse === "boolean"
  );
}

export { isObject, isNum };

/** Rounds seconds for display in code. */
export const secs = (v: number): number => Math.round(v * 1000) / 1000;

export interface Timing {
  /** Start delay of each stroke, in seconds. */
  delays: number[];
  /** Hold before each repeat so all strokes share one cycle. */
  repeatDelay: number;
}

/**
 * Per-stroke delays. Sequential strokes start when the previous one ends
 * (plus the stagger); together strokes start `stagger` apart. Repeats wait
 * long enough for every stroke to finish, then `pause`, so they stay in step.
 */
export function computeTiming(count: number, anim: AnimSettings): Timing {
  const delays: number[] = [];
  for (let i = 0; i < count; i++) {
    const offset =
      anim.order === "sequential"
        ? i * (anim.duration + anim.stagger)
        : i * anim.stagger;
    delays.push(secs(anim.delay + offset));
  }
  const lastOffset = count > 0 ? delays[count - 1] - secs(anim.delay) : 0;
  return { delays, repeatDelay: secs(lastOffset + anim.pause) };
}

/** Total seconds until the last stroke finishes its first pass. */
export function totalTime(count: number, anim: AnimSettings): number {
  const { delays } = computeTiming(count, anim);
  return (delays[delays.length - 1] ?? 0) + anim.duration;
}
