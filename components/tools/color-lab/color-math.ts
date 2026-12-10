/**
 * Colour maths for Color Lab: OKLab/OKLCH, a forgiving parser, format
 * strings, tint scales, harmonies, colour-vision simulation, contrast fixes,
 * theme tokens and palette extraction. Builds on `@/lib/tools/color`.
 */
import {
  clamp,
  contrastRatio,
  parseColor,
  rgbToCmyk,
  rgbToHsl,
  rgbToHsv,
  type Rgba,
  toHex,
  toRgbString,
} from "@/lib/tools/color";

export type Rgb = Omit<Rgba, "a">;

/** OKLab: `l` 0–1, `a`/`b` roughly ±0.4. */
export interface Oklab {
  l: number;
  a: number;
  b: number;
}

/** OKLCH: `l` 0–1, `c` 0–~0.37 in sRGB, `h` in degrees. */
export interface Oklch {
  l: number;
  c: number;
  h: number;
}

type Vec3 = readonly [number, number, number];
type Mat3 = readonly [Vec3, Vec3, Vec3];

function round(value: number, digits = 0): number {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

function mul(m: Mat3, v: Vec3): [number, number, number] {
  return [
    m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
    m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
    m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
  ];
}

/* ------------------------------------------------------------------ */
/* sRGB <-> linear <-> OKLab <-> OKLCH                                 */
/* ------------------------------------------------------------------ */

function channelToLinear(v: number): number {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function channelFromLinear(v: number): number {
  const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return c * 255;
}

/** 0–255 sRGB to linear-light RGB, 0–1. */
export function toLinear({ r, g, b }: Rgb): [number, number, number] {
  return [channelToLinear(r), channelToLinear(g), channelToLinear(b)];
}

/** Linear-light RGB (clamped) back to rounded 0–255 sRGB. */
export function fromLinear(lin: Vec3): Rgb {
  const ch = (v: number): number =>
    Math.round(clamp(channelFromLinear(clamp(v, 0, 1)), 0, 255));
  return { r: ch(lin[0]), g: ch(lin[1]), b: ch(lin[2]) };
}

const LMS_FROM_LINEAR: Mat3 = [
  [0.4122214708, 0.5363325363, 0.0514459929],
  [0.2119034982, 0.6806995451, 0.1073969566],
  [0.0883024619, 0.2817188376, 0.6299787005],
];
const LAB_FROM_LMS: Mat3 = [
  [0.2104542553, 0.793617785, -0.0040720468],
  [1.9779984951, -2.428592205, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.808675766],
];
const LMS_FROM_LAB: Mat3 = [
  [1, 0.3963377774, 0.2158037573],
  [1, -0.1055613458, -0.0638541728],
  [1, -0.0894841775, -1.291485548],
];
const LINEAR_FROM_LMS: Mat3 = [
  [4.0767416621, -3.3077115913, 0.2309699292],
  [-1.2684380046, 2.6097574011, -0.3413193965],
  [-0.0041960863, -0.7034186147, 1.707614701],
];

export function rgbToOklab(c: Rgb): Oklab {
  const lms = mul(LMS_FROM_LINEAR, toLinear(c)).map(Math.cbrt);
  const [l, a, b] = mul(LAB_FROM_LMS, [lms[0], lms[1], lms[2]]);
  return { l, a, b };
}

/** OKLab to unclamped linear RGB (may fall outside 0–1). */
export function oklabToLinear({ l, a, b }: Oklab): [number, number, number] {
  const lms = mul(LMS_FROM_LAB, [l, a, b]).map((v) => v * v * v);
  return mul(LINEAR_FROM_LMS, [lms[0], lms[1], lms[2]]);
}

export function rgbToOklch(c: Rgb): Oklch {
  const { l, a, b } = rgbToOklab(c);
  const chroma = Math.sqrt(a * a + b * b);
  const h = chroma < 1e-4 ? 0 : (Math.atan2(b, a) * 180) / Math.PI;
  return { l: clamp(l, 0, 1), c: chroma, h: (h + 360) % 360 };
}

function oklchToLinear({ l, c, h }: Oklch): [number, number, number] {
  const rad = (h * Math.PI) / 180;
  return oklabToLinear({ l, a: c * Math.cos(rad), b: c * Math.sin(rad) });
}

function inGamut(lin: Vec3): boolean {
  const e = 1e-5;
  return lin.every((v) => v >= -e && v <= 1 + e);
}

/**
 * OKLCH to sRGB. Out-of-gamut colours keep their lightness and hue and lose
 * chroma (binary search) until they fit.
 */
export function oklchToRgb(o: Oklch): Rgb {
  const l = clamp(o.l, 0, 1);
  const h = ((o.h % 360) + 360) % 360;
  let c = Math.max(0, o.c);
  if (!inGamut(oklchToLinear({ l, c, h }))) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchToLinear({ l, c: mid, h }))) lo = mid;
      else hi = mid;
    }
    c = lo;
  }
  return fromLinear(oklchToLinear({ l, c, h }));
}

export function oklchToHex(o: Oklch): string {
  return toHex({ ...oklchToRgb(o), a: 1 });
}

/* ------------------------------------------------------------------ */
/* Format strings                                                      */
/* ------------------------------------------------------------------ */

function hex2(n: number): string {
  return Math.round(clamp(n, 0, 255))
    .toString(16)
    .padStart(2, "0");
}

/** OKLCH as `oklch(L C H)` with L as a 0–1 number (shadcn style). */
export function oklchString(o: Oklch, alpha = 1): string {
  const c = o.c < 0.0005 ? 0 : round(o.c, 3);
  const h = c === 0 ? 0 : round(o.h, 2);
  const a = alpha < 1 ? ` / ${round(alpha, 2)}` : "";
  return `oklch(${round(o.l, 3)} ${c} ${h}${a})`;
}

export const FORMAT_IDS = [
  "hex",
  "hex8",
  "rgb",
  "rgba",
  "hsl",
  "hsla",
  "hsv",
  "cmyk",
  "oklch",
] as const;
export type FormatId = (typeof FORMAT_IDS)[number];

/** Every supported text format for one colour. */
export function formatAll(c: Rgba): Record<FormatId, string> {
  const hsl = rgbToHsl(c);
  const hsv = rgbToHsv(c);
  const cmyk = rgbToCmyk(c);
  const a = round(c.a, 2);
  const hslBody = `${round(hsl.h)}, ${round(hsl.s)}%, ${round(hsl.l)}%`;
  return {
    hex: toHex(c),
    hex8: toHex(c) + hex2(c.a * 255),
    rgb: `rgb(${c.r}, ${c.g}, ${c.b})`,
    rgba: `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`,
    hsl: `hsl(${hslBody})`,
    hsla: `hsla(${hslBody}, ${a})`,
    hsv: `hsv(${round(hsv.h)}, ${round(hsv.s)}%, ${round(hsv.v)}%)`,
    cmyk: `cmyk(${round(cmyk.c)}%, ${round(cmyk.m)}%, ${round(cmyk.y)}%, ${round(cmyk.k)}%)`,
    oklch: oklchString(rgbToOklch(c), c.a),
  };
}

/** The shortest exact CSS string: "#rrggbb", or "rgba(…)" when translucent. */
export function toCss(c: Rgba): string {
  return c.a < 1 ? toRgbString(c) : toHex(c);
}

/* ------------------------------------------------------------------ */
/* Parsing                                                             */
/* ------------------------------------------------------------------ */

const NUM = "([+-]?\\d*\\.?\\d+%?)";
const OKLCH_RE = new RegExp(
  `^oklch\\(\\s*${NUM}\\s+${NUM}\\s+${NUM}(?:deg)?\\s*(?:\\/\\s*${NUM}\\s*)?\\)$`,
  "i",
);
const CMYK_RE = new RegExp(
  `^(?:device-)?cmyk\\(\\s*${NUM}[\\s,]+${NUM}[\\s,]+${NUM}[\\s,]+${NUM}\\s*\\)$`,
  "i",
);

function pct(value: string, scale: number): number {
  return value.endsWith("%")
    ? (parseFloat(value) / 100) * scale
    : parseFloat(value);
}

function parseOklch(input: string): Rgba | null {
  const m = OKLCH_RE.exec(input);
  if (!m) return null;
  const l = pct(m[1], 1);
  const c = pct(m[2], 0.4);
  const h = parseFloat(m[3]);
  const a = m[4] === undefined ? 1 : clamp(pct(m[4], 1), 0, 1);
  if ([l, c, h, a].some(Number.isNaN)) return null;
  // Accept 0–100 lightness written without a percent sign, too.
  const ln = l > 1 ? l / 100 : l;
  return { ...oklchToRgb({ l: ln, c, h }), a: round(a, 3) };
}

function parseCmyk(input: string): Rgba | null {
  const m = CMYK_RE.exec(input);
  if (!m) return null;
  const [c, mg, y, k] = [m[1], m[2], m[3], m[4]].map((v) =>
    // Channels are percentages, with or without the % sign.
    clamp(parseFloat(v) / 100, 0, 1),
  );
  if ([c, mg, y, k].some(Number.isNaN)) return null;
  return {
    r: Math.round(255 * (1 - c) * (1 - k)),
    g: Math.round(255 * (1 - mg) * (1 - k)),
    b: Math.round(255 * (1 - y) * (1 - k)),
    a: 1,
  };
}

let probe: CanvasRenderingContext2D | null | undefined;

/** Lets the browser resolve anything else CSS knows (named colours…). */
function parseWithCanvas(input: string): Rgba | null {
  if (typeof document === "undefined") return null;
  if (probe === undefined) {
    probe = document.createElement("canvas").getContext("2d");
  }
  const ctx = probe;
  if (!ctx) return null;
  const read = (sentinel: string): string => {
    ctx.fillStyle = sentinel;
    ctx.fillStyle = input;
    return String(ctx.fillStyle);
  };
  const first = read("#010203");
  if (first === "#010203" && read("#040506") === "#040506") return null;
  return parseColor(first) ?? parseOklch(first);
}

/**
 * Parses hex (with or without #), rgb(a), hsl(a), hsv, cmyk, oklch and, as a
 * fallback, anything the browser's CSS parser accepts (named colours).
 */
export function parseAny(input: string): Rgba | null {
  const value = input.trim();
  if (!value) return null;
  return (
    parseColor(value) ??
    parseOklch(value) ??
    parseCmyk(value) ??
    parseWithCanvas(value)
  );
}

/* ------------------------------------------------------------------ */
/* Blending and contrast                                               */
/* ------------------------------------------------------------------ */

/** `fg` alpha-composited over an opaque `bg`. */
export function composite(fg: Rgba, bg: Rgb): Rgb {
  const a = fg.a;
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
  };
}

export const WHITE: Rgb = { r: 255, g: 255, b: 255 };
export const BLACK: Rgb = { r: 0, g: 0, b: 0 };

/** WCAG thresholds, keyed by what they apply to. */
export const WCAG = {
  normal: { aa: 4.5, aaa: 7 },
  large: { aa: 3, aaa: 4.5 },
  ui: { aa: 3 },
} as const;

/**
 * Nudges `fg`'s OKLCH lightness (hue and chroma kept) by the smallest step
 * that reaches `target` against `bg`. Returns null when neither direction
 * gets there.
 */
export function suggestPassing(fg: Rgb, bg: Rgb, target = 4.5): Rgb | null {
  const o = rgbToOklch(fg);
  let best: { rgb: Rgb; delta: number } | null = null;
  for (const dir of [1, -1]) {
    for (let d = 0.005; d <= 1; d += 0.005) {
      const l = o.l + dir * d;
      if (l < 0 || l > 1) break;
      const rgb = oklchToRgb({ ...o, l });
      if (contrastRatio(rgb, bg) >= target) {
        if (!best || d < best.delta) best = { rgb, delta: d };
        break;
      }
    }
  }
  return best?.rgb ?? null;
}

/* ------------------------------------------------------------------ */
/* Tint scale                                                          */
/* ------------------------------------------------------------------ */

export const SCALE_STEPS = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;
/** Target OKLCH lightness per step, close to Tailwind v4's palette. */
const SCALE_L = [
  0.971, 0.936, 0.885, 0.808, 0.704, 0.637, 0.577, 0.505, 0.444, 0.396, 0.258,
];
/** Relative chroma per step: low at the ends, peaking around 600. */
const SCALE_C = [0.05, 0.13, 0.25, 0.45, 0.78, 0.97, 1, 0.87, 0.72, 0.58, 0.38];

export interface ScaleStep {
  step: (typeof SCALE_STEPS)[number];
  hex: string;
  oklch: Oklch;
  /** This step is the base colour itself. */
  isBase: boolean;
}

/**
 * An 11-step 50–950 scale with constant hue. The base colour lands exactly on
 * the step nearest its lightness; neighbouring steps bend to meet it.
 */
export function tintScale(base: Rgb): ScaleStep[] {
  const o = rgbToOklch(base);
  let anchor = 0;
  SCALE_L.forEach((l, i) => {
    if (Math.abs(l - o.l) < Math.abs(SCALE_L[anchor] - o.l)) anchor = i;
  });
  const last = SCALE_L.length - 1;
  const delta = o.l - SCALE_L[anchor];
  return SCALE_STEPS.map((step, i) => {
    if (i === anchor) {
      return { step, hex: toHex({ ...base, a: 1 }), oklch: o, isBase: true };
    }
    const w = i < anchor ? i / anchor : (last - i) / (last - anchor);
    const l = clamp(SCALE_L[i] + delta * w, 0, 1);
    const c = Math.min(0.37, (o.c * SCALE_C[i]) / SCALE_C[anchor]);
    const rgb = oklchToRgb({ l, c, h: o.h });
    return {
      step,
      hex: toHex({ ...rgb, a: 1 }),
      oklch: rgbToOklch(rgb),
      isBase: false,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Harmonies                                                           */
/* ------------------------------------------------------------------ */

export const HARMONY_IDS = [
  "complementary",
  "analogous",
  "triadic",
  "split",
  "tetradic",
  "monochromatic",
] as const;
export type HarmonyId = (typeof HARMONY_IDS)[number];

const HUE_OFFSETS: Record<Exclude<HarmonyId, "monochromatic">, number[]> = {
  complementary: [0, 180],
  analogous: [-30, 0, 30],
  triadic: [0, 120, 240],
  split: [0, 150, 210],
  tetradic: [0, 90, 180, 270],
};

/** Harmony swatches as hex, rotated in OKLCH so lightness stays even. */
export function harmony(base: Rgb, id: HarmonyId): string[] {
  const o = rgbToOklch(base);
  const baseHex = toHex({ ...base, a: 1 });
  if (id === "monochromatic") {
    return [-0.3, -0.15, 0, 0.15, 0.3].map((d) =>
      d === 0 ? baseHex : oklchToHex({ ...o, l: clamp(o.l + d, 0.12, 0.97) }),
    );
  }
  return HUE_OFFSETS[id].map((d) =>
    d === 0 ? baseHex : oklchToHex({ ...o, h: o.h + d }),
  );
}

/* ------------------------------------------------------------------ */
/* Colour-vision simulation                                            */
/* ------------------------------------------------------------------ */

export const VISION_IDS = [
  "normal",
  "protanopia",
  "deuteranopia",
  "tritanopia",
  "achromatopsia",
  "blurred",
] as const;
export type VisionId = (typeof VISION_IDS)[number];

/** Machado, Oliveira & Fernandes (2009), severity 1.0, on linear RGB. */
export const CVD_MATRICES = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
  achromatopsia: [
    [0.2126, 0.7152, 0.0722],
    [0.2126, 0.7152, 0.0722],
    [0.2126, 0.7152, 0.0722],
  ],
} as const satisfies Record<string, Mat3>;

/** Pixel blur radius used for the blurred-vision preview. */
export const BLUR_PX = 3;

/** How `c` looks under `id` (blur is a filter, so it returns `c` as is). */
export function simulate(c: Rgb, id: VisionId): string {
  if (id === "normal" || id === "blurred") return toHex({ ...c, a: 1 });
  return toHex({ ...fromLinear(mul(CVD_MATRICES[id], toLinear(c))), a: 1 });
}

/* ------------------------------------------------------------------ */
/* Theme tokens                                                        */
/* ------------------------------------------------------------------ */

export const TOKEN_NAMES = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "border",
  "input",
  "ring",
  "destructive",
] as const;
export type TokenName = (typeof TOKEN_NAMES)[number];
export type ThemeTokens = Record<TokenName, Oklch>;

/** shadcn-style light and dark tokens tinted by the base hue. */
export function themeTokens(base: Rgb): {
  light: ThemeTokens;
  dark: ThemeTokens;
} {
  const o = rgbToOklch(base);
  const h = o.h;
  // Greys stay grey: neutrals never get more chroma than the base has.
  const tint = (c: number): number => Math.min(c, o.c);
  const n = (l: number, c: number): Oklch => ({ l, c: tint(c), h });
  const readable = (bg: Oklch): Oklch => {
    const rgb = oklchToRgb(bg);
    const light = n(0.985, 0.01);
    const dark = n(0.21, 0.03);
    return contrastRatio(rgb, oklchToRgb(light)) >=
      contrastRatio(rgb, oklchToRgb(dark))
      ? light
      : dark;
  };

  const lightPrimary = { ...o, l: clamp(o.l, 0.35, 0.75) };
  const darkPrimary = { ...o, l: clamp(o.l, 0.55, 0.85) };

  const light: ThemeTokens = {
    background: n(0.99, 0.003),
    foreground: n(0.145, 0.015),
    card: n(1, 0),
    "card-foreground": n(0.145, 0.015),
    primary: lightPrimary,
    "primary-foreground": readable(lightPrimary),
    secondary: n(0.96, 0.012),
    "secondary-foreground": n(0.25, 0.03),
    muted: n(0.96, 0.008),
    "muted-foreground": n(0.52, 0.02),
    accent: n(0.93, 0.04),
    "accent-foreground": n(0.3, 0.06),
    border: n(0.91, 0.01),
    input: n(0.91, 0.01),
    ring: { l: 0.7, c: o.c * 0.8, h },
    destructive: { l: 0.577, c: 0.245, h: 27.325 },
  };
  const dark: ThemeTokens = {
    background: n(0.145, 0.012),
    foreground: n(0.985, 0.004),
    card: n(0.2, 0.014),
    "card-foreground": n(0.985, 0.004),
    primary: darkPrimary,
    "primary-foreground": readable(darkPrimary),
    secondary: n(0.27, 0.015),
    "secondary-foreground": n(0.985, 0.004),
    muted: n(0.27, 0.012),
    "muted-foreground": n(0.71, 0.015),
    accent: n(0.3, 0.04),
    "accent-foreground": n(0.95, 0.02),
    border: n(0.3, 0.012),
    input: n(0.32, 0.012),
    ring: { l: 0.55, c: o.c * 0.8, h },
    destructive: { l: 0.704, c: 0.191, h: 22.216 },
  };
  // Snap every token into sRGB so the exported values render as previewed.
  const fit = (t: ThemeTokens): ThemeTokens => {
    const out = { ...t };
    for (const name of TOKEN_NAMES) out[name] = rgbToOklch(oklchToRgb(t[name]));
    return out;
  };
  return { light: fit(light), dark: fit(dark) };
}

/* ------------------------------------------------------------------ */
/* Palette extraction                                                  */
/* ------------------------------------------------------------------ */

/**
 * Median cut over RGBA pixel data: split the box with the widest channel
 * range at its median until there are `count` boxes, then average each.
 * Fully or mostly transparent pixels are skipped. Sorted by box size.
 */
export function medianCut(data: Uint8ClampedArray, count = 6): Rgb[] {
  const pixels: Vec3[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] >= 128) pixels.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (pixels.length === 0) return [];
  const range = (box: Vec3[]): { ch: 0 | 1 | 2; size: number } => {
    let best: { ch: 0 | 1 | 2; size: number } = { ch: 0, size: -1 };
    for (const ch of [0, 1, 2] as const) {
      let min = 255;
      let max = 0;
      for (const p of box) {
        if (p[ch] < min) min = p[ch];
        if (p[ch] > max) max = p[ch];
      }
      if (max - min > best.size) best = { ch, size: max - min };
    }
    return best;
  };
  const boxes: Vec3[][] = [pixels];
  while (boxes.length < count) {
    let pick = -1;
    let widest = 0;
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      const { size } = range(box);
      if (size > widest) {
        widest = size;
        pick = i;
      }
    });
    if (pick < 0) break;
    const box = boxes[pick];
    const { ch } = range(box);
    box.sort((a, b) => a[ch] - b[ch]);
    const mid = Math.floor(box.length / 2);
    boxes.splice(pick, 1, box.slice(0, mid), box.slice(mid));
  }
  return boxes
    .sort((a, b) => b.length - a.length)
    .map((box) => {
      const sum = box.reduce<[number, number, number]>(
        (s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]],
        [0, 0, 0],
      );
      return {
        r: Math.round(sum[0] / box.length),
        g: Math.round(sum[1] / box.length),
        b: Math.round(sum[2] / box.length),
      };
    });
}
