/**
 * Colour maths shared by the /tools pages. Channels are 0–255, alpha 0–1,
 * hue 0–360 and the other HSL/HSV/CMYK channels 0–100.
 */

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface Hsl {
  h: number;
  s: number;
  l: number;
}

export interface Hsv {
  h: number;
  s: number;
  v: number;
}

export interface Cmyk {
  c: number;
  m: number;
  y: number;
  k: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number, digits = 0): number {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

const HEX_RE = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const FN_RE = /^(rgba?|hsla?|hsva?)\(\s*([^)]+)\)$/i;

/** Parses #rgb, #rgba, #rrggbb, #rrggbbaa, rgb(), rgba(), hsl(), hsla(), hsv(). */
export function parseColor(input: string): Rgba | null {
  const value = input.trim().toLowerCase();
  const hex = HEX_RE.exec(value);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) {
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const n = parseInt(h.slice(0, 6), 16);
    return {
      r: (n >> 16) & 255,
      g: (n >> 8) & 255,
      b: n & 255,
      a: h.length === 8 ? round(parseInt(h.slice(6, 8), 16) / 255, 3) : 1,
    };
  }
  const fn = FN_RE.exec(value);
  if (!fn) return null;
  const parts = fn[2]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map((p) => p.trim());
  if (parts.length < 3) return null;
  const num = (p: string, scale = 1): number =>
    p.endsWith("%") ? (parseFloat(p) / 100) * scale : parseFloat(p);
  const rawAlpha = parts[3] === undefined ? 1 : num(parts[3], 1);
  if (Number.isNaN(rawAlpha)) return null;
  const alpha = clamp(rawAlpha, 0, 1);
  const kind = fn[1].slice(0, 3);
  if (kind === "rgb") {
    const [r, g, b] = parts.slice(0, 3).map((p) => clamp(num(p, 255), 0, 255));
    if ([r, g, b].some(Number.isNaN)) return null;
    return { r: round(r), g: round(g), b: round(b), a: alpha };
  }
  const h = parseHue(parts[0]);
  const s = parseFloat(parts[1]);
  const third = parseFloat(parts[2]);
  if ([h, s, third].some(Number.isNaN)) return null;
  const rgb =
    kind === "hsl"
      ? hslToRgb({ h, s: clamp(s, 0, 100), l: clamp(third, 0, 100) })
      : hsvToRgb({ h, s: clamp(s, 0, 100), v: clamp(third, 0, 100) });
  return { ...rgb, a: alpha };
}

/**
 * A CSS <hue> in degrees, normalised to [0, 360): bare numbers and `deg`,
 * plus `turn`, `rad` and `grad`. NaN when unparseable.
 */
function parseHue(token: string): number {
  const m = /^(-?[\d.]+(?:e-?\d+)?)(deg|turn|rad|grad)?$/i.exec(token);
  if (!m) return Number.NaN;
  const n = parseFloat(m[1]);
  const unit = (m[2] ?? "deg").toLowerCase();
  const deg =
    unit === "turn"
      ? n * 360
      : unit === "rad"
        ? (n * 180) / Math.PI
        : unit === "grad"
          ? n * 0.9
          : n;
  return ((deg % 360) + 360) % 360;
}

export function isValidColor(input: string): boolean {
  return parseColor(input) !== null;
}

function hex2(n: number): string {
  return round(clamp(n, 0, 255))
    .toString(16)
    .padStart(2, "0");
}

/** "#rrggbb", or "#rrggbbaa" when `alpha` is set and the colour is translucent. */
export function toHex(c: Rgba, alpha = false): string {
  const base = `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}`;
  return alpha && c.a < 1 ? base + hex2(c.a * 255) : base;
}

export function toRgbString(c: Rgba): string {
  return c.a < 1
    ? `rgba(${c.r}, ${c.g}, ${c.b}, ${round(c.a, 2)})`
    : `rgb(${c.r}, ${c.g}, ${c.b})`;
}

export function toHslString(c: Rgba): string {
  const { h, s, l } = rgbToHsl(c);
  return c.a < 1
    ? `hsla(${round(h)}, ${round(s)}%, ${round(l)}%, ${round(c.a, 2)})`
    : `hsl(${round(h)}, ${round(s)}%, ${round(l)}%)`;
}

export function rgbToHsl({ r, g, b }: Omit<Rgba, "a">): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
  }
  h = (h * 60 + 360) % 360;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { h, s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }: Hsl): Omit<Rgba, "a"> {
  const sn = s / 100;
  const ln = l / 100;
  const k = (n: number): number => (n + h / 30) % 12;
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n: number): number =>
    ln - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return {
    r: round(f(0) * 255),
    g: round(f(8) * 255),
    b: round(f(4) * 255),
  };
}

export function rgbToHsv({ r, g, b }: Omit<Rgba, "a">): Hsv {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const { h } = rgbToHsl({ r, g, b });
  return { h, s: max === 0 ? 0 : (d / max) * 100, v: max * 100 };
}

export function hsvToRgb({ h, s, v }: Hsv): Omit<Rgba, "a"> {
  const sn = s / 100;
  const vn = v / 100;
  const f = (n: number): number => {
    const k = (n + h / 60) % 6;
    return vn - vn * sn * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: round(f(5) * 255), g: round(f(3) * 255), b: round(f(1) * 255) };
}

export function rgbToCmyk({ r, g, b }: Omit<Rgba, "a">): Cmyk {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const k = 1 - Math.max(rn, gn, bn);
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  return {
    c: ((1 - rn - k) / (1 - k)) * 100,
    m: ((1 - gn - k) / (1 - k)) * 100,
    y: ((1 - bn - k) / (1 - k)) * 100,
    k: k * 100,
  };
}

/** WCAG relative luminance, 0–1. */
export function luminance({ r, g, b }: Omit<Rgba, "a">): number {
  const ch = (v: number): number => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

/** WCAG contrast ratio, 1–21. */
export function contrastRatio(a: Omit<Rgba, "a">, b: Omit<Rgba, "a">): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Black or white, whichever reads better on `bg`. */
export function readableOn(bg: Omit<Rgba, "a">): "#000000" | "#ffffff" {
  return contrastRatio(bg, { r: 0, g: 0, b: 0 }) >=
    contrastRatio(bg, { r: 255, g: 255, b: 255 })
    ? "#000000"
    : "#ffffff";
}

/** Linear mix of two colours, `t` from 0 (a) to 1 (b). */
export function mix(a: Rgba, b: Rgba, t: number): Rgba {
  return {
    r: round(a.r + (b.r - a.r) * t),
    g: round(a.g + (b.g - a.g) * t),
    b: round(a.b + (b.b - a.b) * t),
    a: round(a.a + (b.a - a.a) * t, 3),
  };
}

/** Any parseable colour with its alpha replaced, as a CSS string. */
export function withAlpha(color: string, alpha: number): string {
  const c = parseColor(color);
  if (!c) return color;
  return toRgbString({ ...c, a: clamp(alpha, 0, 1) });
}

/** Normalises any parseable colour to the shortest exact CSS string. */
export function normalizeColor(color: string): string {
  const c = parseColor(color);
  if (!c) return color;
  return c.a < 1 ? toRgbString(c) : toHex(c);
}

export function randomHex(): string {
  return toHex({
    ...hslToRgb({
      h: Math.random() * 360,
      s: 55 + Math.random() * 35,
      l: 45 + Math.random() * 20,
    }),
    a: 1,
  });
}
