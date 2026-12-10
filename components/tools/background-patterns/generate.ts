/**
 * The single source of truth for what a pattern looks like. `buildModel`
 * turns tool state into layer lists; the preview, the swatches and all three
 * code tabs are serialised from that one model, so they cannot drift apart.
 */
import type { CSSProperties } from "react";
import {
  clamp,
  normalizeColor,
  parseColor,
  withAlpha,
} from "@/lib/tools/color";
import {
  type Anchor,
  type Direction,
  type GradientSettings,
  LIMITS,
  type MaskSettings,
  type PatternState,
} from "./types";

/** One background (or mask) layer: image plus its size and position. */
interface Layer {
  image: string;
  size: string;
  position: string;
}

/** Everything painted on one element. Lists are layers, top layer first. */
export interface Surface {
  color: string | null;
  images: Layer[];
  /** Mask layers. Several layers are unioned (the default `mask-composite: add`). */
  masks: Layer[];
}

export interface PatternModel {
  /** The pattern element. */
  root: Surface;
  /**
   * Tint mode only: a layer filling the root (`::before` in CSS, a child
   * `<div>` in React) painted with the gradient and masked by the pattern.
   */
  tint: Surface | null;
}

// ---------------------------------------------------------------------------
// Small formatting helpers
// ---------------------------------------------------------------------------

/** Rounds to two decimals and drops trailing zeros. */
function num(value: number): string {
  return String(Math.round(value * 100) / 100);
}

function px(value: number): string {
  return value === 0 ? "0" : `${num(value)}px`;
}

function axis(offset: number): string {
  if (Math.abs(offset) < 0.005) return "50%";
  return offset > 0
    ? `calc(50% + ${px(offset)})`
    : `calc(50% - ${px(-offset)})`;
}

/**
 * Background position that puts the tile's centre on the element's centre,
 * then nudges it by (dx, dy). Keeps every pattern symmetric around the middle.
 */
function centred(dx = 0, dy = 0): string {
  const x = axis(dx);
  const y = axis(dy);
  return x === "50%" && y === "50%" ? "center" : `${x} ${y}`;
}

/** Offset that centres a feature [start, start + length] of a tile on the element centre. */
function shift(tile: number, start: number, length: number): number {
  return tile / 2 - (start + length / 2);
}

/**
 * A solid w×h rectangle in the tile's top-left corner: a conic gradient
 * centred on (w, h) whose last quarter (the up-left quadrant) is coloured.
 */
function rect(color: string, w: number, h: number): string {
  return `conic-gradient(at ${px(w)} ${px(h)}, transparent 75%, ${color} 0)`;
}

const ANCHOR_POSITION: Record<Anchor, string> = {
  topLeft: "0% 0%",
  top: "50% 0%",
  topRight: "100% 0%",
  left: "0% 50%",
  center: "50% 50%",
  right: "100% 50%",
  bottomLeft: "0% 100%",
  bottom: "50% 100%",
  bottomRight: "100% 100%",
};

const DIRECTION_KEYWORD: Record<Direction, string> = {
  top: "to top",
  topRight: "to top right",
  right: "to right",
  bottomRight: "to bottom right",
  bottom: "to bottom",
  bottomLeft: "to bottom left",
  left: "to left",
  topLeft: "to top left",
};

// ---------------------------------------------------------------------------
// Pattern layers
// ---------------------------------------------------------------------------

function alphaOf(color: string): number {
  return parseColor(color)?.a ?? 1;
}

function patternLayers(state: PatternState): Layer[] {
  const color = normalizeColor(state.color);
  const s = clamp(Math.round(state.size), LIMITS.size.min, LIMITS.size.max);
  const tile = `${px(s)} ${px(s)}`;
  // Lines and dots never fill a whole cell.
  const t = clamp(state.thickness, LIMITS.thickness.min, Math.max(1, s / 2));

  switch (state.pattern) {
    case "dots": {
      const r = t / 2;
      return [
        {
          image: `radial-gradient(circle, ${color} ${px(r)}, transparent ${px(r + 0.5)})`,
          size: tile,
          position: "center",
        },
      ];
    }
    case "dotGrid": {
      const r = t / 2;
      const faint = withAlpha(color, alphaOf(color) * 0.4);
      const lines = centred(shift(s, 0, 1), shift(s, 0, 1));
      return [
        {
          image: `radial-gradient(circle, ${color} ${px(r)}, transparent ${px(r + 0.5)})`,
          size: tile,
          position: "center",
        },
        {
          image: `linear-gradient(90deg, ${faint} 1px, transparent 0)`,
          size: tile,
          position: lines,
        },
        {
          image: `linear-gradient(${faint} 1px, transparent 0)`,
          size: tile,
          position: lines,
        },
      ];
    }
    case "grid": {
      const position = centred(shift(s, 0, t), shift(s, 0, t));
      return [
        {
          image: `linear-gradient(90deg, ${color} ${px(t)}, transparent 0)`,
          size: tile,
          position,
        },
        {
          image: `linear-gradient(${color} ${px(t)}, transparent 0)`,
          size: tile,
          position,
        },
      ];
    }
    case "dashedGrid": {
      // Dashes repeat a whole number of times per cell so they meet at
      // every intersection.
      const count = Math.max(2, Math.round(s / 8));
      const period = s / count;
      const dash = period / 2;
      return [
        {
          image: rect(color, t, dash),
          size: `${px(s)} ${px(period)}`,
          position: centred(shift(s, 0, t), shift(period, 0, dash)),
        },
        {
          image: rect(color, dash, t),
          size: `${px(period)} ${px(s)}`,
          position: centred(shift(period, 0, dash), shift(s, 0, t)),
        },
      ];
    }
    case "stripes": {
      const line = Math.min(t, s - 1);
      return [
        {
          image: `repeating-linear-gradient(${num(state.angle)}deg, ${color} 0 ${px(line)}, transparent 0 ${px(s)})`,
          size: "auto",
          position: "0 0",
        },
      ];
    }
    case "checker":
      return [
        {
          image: `conic-gradient(${color} 25%, transparent 0 50%, ${color} 0 75%, transparent 0)`,
          size: `${px(s * 2)} ${px(s * 2)}`,
          position: "center",
        },
      ];
    case "plus": {
      const arm = Math.min(s, Math.max(t * 3, Math.round(s * 0.4)));
      return [
        {
          image: rect(color, arm, t),
          size: tile,
          position: centred(shift(s, 0, arm), shift(s, 0, t)),
        },
        {
          image: rect(color, t, arm),
          size: tile,
          position: centred(shift(s, 0, t), shift(s, 0, arm)),
        },
      ];
    }
    case "none":
      return [];
  }
}

// ---------------------------------------------------------------------------
// Gradient overlay and fade mask
// ---------------------------------------------------------------------------

function gradientImage(gradient: GradientSettings): string | null {
  if (gradient.type === "none") return null;
  const stops = [...gradient.stops]
    .sort((a, b) => a.position - b.position)
    .map(
      (stop) =>
        `${normalizeColor(stop.color)} ${num(clamp(stop.position, 0, 100))}%`,
    )
    .join(", ");
  return gradient.type === "linear"
    ? `linear-gradient(${num(gradient.angle)}deg, ${stops})`
    : `radial-gradient(${gradient.shape} at ${ANCHOR_POSITION[gradient.anchor]}, ${stops})`;
}

function maskImage(mask: MaskSettings): string | null {
  const softness = clamp(mask.softness, 0, 100);
  if (mask.type === "radial") {
    const size = num(
      clamp(mask.size, LIMITS.maskSize.min, LIMITS.maskSize.max),
    );
    return `radial-gradient(ellipse ${size}% ${size}% at ${ANCHOR_POSITION[mask.anchor]}, #000 ${num(100 - softness)}%, transparent 100%)`;
  }
  if (mask.type === "linear") {
    const end = clamp(
      mask.size,
      LIMITS.linearMaskSize.min,
      LIMITS.linearMaskSize.max,
    );
    const solid = end * (1 - softness / 100);
    return `linear-gradient(${DIRECTION_KEYWORD[mask.direction]}, #000 ${num(solid)}%, transparent ${num(end)}%)`;
  }
  return null;
}

/** Whether the gradient will be used to tint the pattern (needs both). */
export function usesTint(state: PatternState): boolean {
  return (
    state.gradient.type !== "none" &&
    state.gradient.blend === "tint" &&
    state.pattern !== "none"
  );
}

/** Turns tool state into the layer model every output is built from. */
export function buildModel(state: PatternState): PatternModel {
  const layers = patternLayers(state);
  const gradient = gradientImage(state.gradient);
  const fade = maskImage(state.mask);
  const masks: Layer[] = fade
    ? [{ image: fade, size: "auto", position: "0 0" }]
    : [];
  const color = normalizeColor(state.background);

  if (gradient && usesTint(state)) {
    return {
      root: { color, images: [], masks },
      tint: {
        color: null,
        images: [{ image: gradient, size: "auto", position: "0 0" }],
        masks: layers,
      },
    };
  }

  const images = gradient
    ? [{ image: gradient, size: "auto", position: "0 0" }, ...layers]
    : layers;
  return { root: { color, images, masks }, tint: null };
}

// ---------------------------------------------------------------------------
// Declarations: the ordered property list all serialisers share
// ---------------------------------------------------------------------------

/** Properties a surface can emit, in output order. */
const PROPS = {
  backgroundColor: { css: "background-color", tw: "bg" },
  backgroundImage: { css: "background-image", tw: "bg" },
  backgroundSize: { css: "background-size", tw: "bg-size" },
  backgroundPosition: { css: "background-position", tw: "bg-position" },
  WebkitMaskImage: { css: "-webkit-mask-image", tw: null },
  maskImage: { css: "mask-image", tw: "mask" },
  WebkitMaskSize: { css: "-webkit-mask-size", tw: null },
  maskSize: { css: "mask-size", tw: "mask-size" },
  WebkitMaskPosition: { css: "-webkit-mask-position", tw: null },
  maskPosition: { css: "mask-position", tw: "mask-position" },
} as const;
type Prop = keyof typeof PROPS;

interface Declaration {
  prop: Prop;
  /** One entry per layer. */
  values: string[];
}

/** Sizes/positions that are all the initial value are left out. */
function meaningful(values: string[], initial: string): boolean {
  return values.some((v) => v !== initial);
}

function declarations(surface: Surface): Declaration[] {
  const out: Declaration[] = [];
  if (surface.color)
    out.push({ prop: "backgroundColor", values: [surface.color] });
  const { images, masks } = surface;
  if (images.length > 0) {
    out.push({ prop: "backgroundImage", values: images.map((l) => l.image) });
    const sizes = images.map((l) => l.size);
    if (meaningful(sizes, "auto"))
      out.push({ prop: "backgroundSize", values: sizes });
    const positions = images.map((l) => l.position);
    if (meaningful(positions, "0 0"))
      out.push({ prop: "backgroundPosition", values: positions });
  }
  if (masks.length > 0) {
    const imgs = masks.map((l) => l.image);
    out.push({ prop: "WebkitMaskImage", values: imgs });
    out.push({ prop: "maskImage", values: imgs });
    const sizes = masks.map((l) => l.size);
    if (meaningful(sizes, "auto")) {
      out.push({ prop: "WebkitMaskSize", values: sizes });
      out.push({ prop: "maskSize", values: sizes });
    }
    const positions = masks.map((l) => l.position);
    if (meaningful(positions, "0 0")) {
      out.push({ prop: "WebkitMaskPosition", values: positions });
      out.push({ prop: "maskPosition", values: positions });
    }
  }
  return out;
}

/** React style for a surface. Used by the preview, the swatches and the JSX tab. */
export function surfaceStyle(surface: Surface): CSSProperties {
  const style: CSSProperties = {};
  for (const d of declarations(surface)) {
    style[d.prop] = d.values.join(", ");
  }
  return style;
}

// ---------------------------------------------------------------------------
// Code output
// ---------------------------------------------------------------------------

function cssDeclaration(d: Declaration): string {
  const name = PROPS[d.prop].css;
  if (d.values.length === 1) return `  ${name}: ${d.values[0]};`;
  return `  ${name}:\n${d.values.map((v) => `    ${v}`).join(",\n")};`;
}

/** Plain CSS: a `.bg-pattern` rule, plus `::before` in tint mode. */
export function toCss(model: PatternModel): string {
  const root = declarations(model.root).map(cssDeclaration);
  if (!model.tint) return `.bg-pattern {\n${root.join("\n")}\n}`;
  const tint = declarations(model.tint).map(cssDeclaration);
  return [
    `.bg-pattern {\n  position: relative;\n  isolation: isolate;\n${root.join("\n")}\n}`,
    `.bg-pattern::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n${tint.join("\n")}\n}`,
  ].join("\n\n");
}

/**
 * Escapes a CSS value for a Tailwind arbitrary value: commas need no
 * escaping, so the space after them is dropped; every other space becomes `_`.
 */
function twValue(value: string): string {
  return value
    .trim()
    .replace(/\s*,\s*/g, ",")
    .replace(/\s+/g, "_");
}

function twClasses(surface: Surface, variant: string): string[] {
  return declarations(surface).map((d) => {
    const value = twValue(d.values.join(","));
    const { css, tw } = PROPS[d.prop];
    return tw ? `${variant}${tw}-[${value}]` : `${variant}[${css}:${value}]`;
  });
}

/** Tailwind v4 classes with arbitrary values. */
export function toTailwind(model: PatternModel): string {
  if (!model.tint) return twClasses(model.root, "").join(" ");
  return [
    "relative",
    "isolate",
    ...twClasses(model.root, ""),
    "before:absolute",
    "before:inset-0",
    "before:-z-1",
    "before:pointer-events-none",
    ...twClasses(model.tint, "before:"),
  ].join(" ");
}

function jsxObject(name: string, surface: Surface): string {
  const entries = [
    `  position: "absolute",`,
    `  inset: 0,`,
    ...declarations(surface).map(
      (d) => `  ${d.prop}: ${JSON.stringify(d.values.join(", "))},`,
    ),
  ];
  return `const ${name}: CSSProperties = {\n${entries.join("\n")}\n};`;
}

/** A self-contained React component that renders the pattern behind its children. */
export function toJsx(model: PatternModel): string {
  const blocks = [
    `import type { CSSProperties, ReactNode } from "react";`,
    jsxObject("patternStyle", model.root),
  ];
  if (model.tint) blocks.push(jsxObject("tintStyle", model.tint));
  const layer = model.tint
    ? `      <div aria-hidden style={patternStyle}>\n        <div style={tintStyle} />\n      </div>`
    : `      <div aria-hidden style={patternStyle} />`;
  blocks.push(
    `export function PatternBackground({ children }: { children?: ReactNode }) {\n  return (\n    <div style={{ position: "relative" }}>\n${layer}\n      <div style={{ position: "relative" }}>{children}</div>\n    </div>\n  );\n}`,
  );
  return blocks.join("\n\n");
}
