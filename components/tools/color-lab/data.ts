/** Static data and shared types for Color Lab. */
import { isValidColor } from "@/lib/tools/color";
import type { FormatId } from "./color-math";

export const DEFAULT_BASE = "#6366f1";
export const HISTORY_LIMIT = 12;
export const FAVORITES_LIMIT = 24;

export const SECTION_IDS = [
  "formats",
  "palette",
  "harmonies",
  "gradient",
  "contrast",
  "vision",
  "theme",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/** Format names are code, so they stay untranslated. */
export const FORMAT_LABELS: Record<FormatId, string> = {
  hex: "HEX",
  hex8: "HEX8",
  rgb: "RGB",
  rgba: "RGBA",
  hsl: "HSL",
  hsla: "HSLA",
  hsv: "HSV",
  cmyk: "CMYK",
  oklch: "OKLCH",
};

/** Code panel tab labels (language / product names). */
export const CODE_LABELS = {
  css: "CSS",
  tailwind: "Tailwind v4",
  svg: "SVG",
  json: "JSON",
} as const;

export const GRADIENT_TYPES = ["linear", "radial", "conic"] as const;
export type GradientType = (typeof GRADIENT_TYPES)[number];

/** `srgb` means "no interpolation hint" (the CSS default). */
export const INTERPOLATIONS = ["srgb", "oklch", "oklab", "hsl"] as const;
export type Interpolation = (typeof INTERPOLATIONS)[number];

export const MIN_STOPS = 2;
export const MAX_STOPS = 5;

export interface GradientStop {
  id: string;
  color: string;
  /** 0–100. */
  position: number;
}

export interface GradientState {
  type: GradientType;
  angle: number;
  interpolation: Interpolation;
  stops: GradientStop[];
}

export interface ContrastState {
  /** null follows the base colour. */
  fg: string | null;
  /** null picks white or black, whichever reads better with the base. */
  bg: string | null;
}

export type ThemeMode = "light" | "dark";

/** Guard for stored colour lists (history, favourites). */
export function isColorList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((v) => typeof v === "string" && isValidColor(v))
  );
}

/** Guard for the stored base colour. */
export function isColorString(value: unknown): value is string {
  return typeof value === "string" && isValidColor(value);
}
