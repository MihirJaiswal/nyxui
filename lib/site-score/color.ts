/** Parses the CSS colors pages use into sRGB, and compares them. */

export interface Rgba {
  r: number;
  g: number;
  b: number;
  /** 0 to 1. */
  a: number;
}

const NAMED: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  blue: "#0000ff",
  green: "#008000",
  gray: "#808080",
  grey: "#808080",
  silver: "#c0c0c0",
  orange: "#ffa500",
  yellow: "#ffff00",
  purple: "#800080",
  navy: "#000080",
};

const clamp = (n: number): number => Math.min(1, Math.max(0, n));
const toLinear = (c: number): number =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const toGamma = (c: number): number =>
  c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;

function oklabToRgb(L: number, a: number, b: number, alpha: number): Rgba {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const channel = (v: number): number => clamp(toGamma(clamp(v)));
  return {
    r: channel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: channel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: channel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    a: alpha,
  };
}

function toOklab({ r, g, b }: Rgba): [number, number, number] {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(
    0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb,
  );
  const m = Math.cbrt(
    0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb,
  );
  const s = Math.cbrt(
    0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb,
  );
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function parseColor(input: string): Rgba | null {
  const text = input.trim().toLowerCase();
  const value = NAMED[text] ?? text;
  if (value === "transparent") return { r: 0, g: 0, b: 0, a: 0 };

  const hex = value.match(/^#([0-9a-f]{3,8})$/)?.[1];
  if (hex) {
    if (hex.length === 5 || hex.length === 7) return null;
    const full = hex.length <= 4 ? [...hex].map((c) => c + c).join("") : hex;
    const at = (i: number): number => parseInt(full.slice(i, i + 2), 16) / 255;
    return { r: at(0), g: at(2), b: at(4), a: full.length === 8 ? at(6) : 1 };
  }

  const fn = value.match(/^(rgba?|hsla?|oklch|oklab)\(([^()]*)\)$/);
  if (!fn) return null;
  const parts = fn[2].split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3 || parts.length > 4) return null;
  const number = (part: string, percentOf: number): number =>
    part === "none"
      ? 0
      : part.endsWith("%")
        ? (parseFloat(part) / 100) * percentOf
        : parseFloat(part);
  const alpha = parts[3] ? clamp(number(parts[3], 1)) : 1;
  let color: Rgba;
  if (fn[1].startsWith("rgb")) {
    const [r, g, b] = parts.slice(0, 3).map((p) => clamp(number(p, 255) / 255));
    color = { r, g, b, a: alpha };
  } else if (fn[1].startsWith("hsl")) {
    const h = ((parseFloat(parts[0]) % 360) + 360) % 360;
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    const f = (n: number): number => {
      const k = (n + h / 30) % 12;
      return clamp(
        l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)),
      );
    };
    color = { r: f(0), g: f(8), b: f(4), a: alpha };
  } else {
    const L = number(parts[0], 1);
    const [x, y] = [number(parts[1], 0.4), number(parts[2], 0.4)];
    const hue = (y * Math.PI) / 180;
    color =
      fn[1] === "oklch"
        ? oklabToRgb(L, x * Math.cos(hue), x * Math.sin(hue), alpha)
        : oklabToRgb(L, x, y, alpha);
  }
  return Object.values(color).every(Number.isFinite) ? color : null;
}

/** `top` drawn over an opaque `under`. */
export function blend(top: Rgba, under: Rgba): Rgba {
  const mix = (a: number, b: number): number => a * top.a + b * (1 - top.a);
  return {
    r: mix(top.r, under.r),
    g: mix(top.g, under.g),
    b: mix(top.b, under.b),
    a: 1,
  };
}

/** WCAG contrast ratio between two opaque colors. */
export function contrast(a: Rgba, b: Rgba): number {
  const light = ({ r, g, b: blue }: Rgba): number =>
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(blue);
  const [x, y] = [light(a), light(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export const toHex = ({ r, g, b }: Rgba): string =>
  `#${[r, g, b]
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;

/** Merges colors too close to tell apart. */
export function distinctColors(colors: Rgba[]): Rgba[] {
  const kept: { color: Rgba; lab: [number, number, number] }[] = [];
  for (const color of colors) {
    if (color.a < 0.1) continue;
    const lab = toOklab(color);
    if (
      !kept.some((k) => Math.hypot(...k.lab.map((v, i) => v - lab[i])) < 0.05)
    )
      kept.push({ color, lab });
  }
  return kept.map((k) => k.color);
}
