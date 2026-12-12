import type { CodeTab } from "@/components/tools/shared";
import { parseColor, toRgbString } from "@/lib/tools/color";

export type GlassMode = "liquid" | "frosted";

export interface GlassSpec {
  mode: GlassMode;
  width: number;
  height: number;
  radius: number;
  /** Backdrop blur in px. */
  blur: number;
  /** Displacement scale in px: how far the edges bend what's behind. */
  refraction: number;
  /** Width of the bending rim in px. */
  depth: number;
  /** Split between the red, green and blue refractions in px. */
  dispersion: number;
  /** Backdrop saturation in percent. */
  saturation: number;
  /** Fill on top of the blurred backdrop. */
  tint: string;
  /** Edge highlight strength, 0 to 100. */
  highlight: number;
  /** Drop shadow strength, 0 to 100. */
  shadow: number;
}

const r2 = (n: number): number => Number(n.toFixed(2));

/**
 * The displacement map, as SVG. Red rises left to right and blue top to
 * bottom, so every pixel would be pushed away from the centre; a blurred
 * neutral-grey panel on top cancels that everywhere except a rim `depth`
 * wide, which is where the glass bends what's behind it.
 */
export function displacementMap(spec: GlassSpec): string {
  const w = Math.round(spec.width);
  const h = Math.round(spec.height);
  const d = Math.max(1, Math.min(spec.depth, Math.min(w, h) / 2 - 1));
  const inner = Math.max(0, spec.radius - d);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
    "<defs>",
    '<linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>',
    '<linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient>',
    `<filter id="b"><feGaussianBlur stdDeviation="${r2(d / 2)}"/></filter>`,
    "</defs>",
    `<rect width="${w}" height="${h}" fill="url(#x)"/>`,
    `<rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>`,
    `<rect x="${r2(d)}" y="${r2(d)}" width="${r2(w - 2 * d)}" height="${r2(h - 2 * d)}" rx="${r2(inner)}" fill="#808080" filter="url(#b)"/>`,
    "</svg>",
  ].join("");
}

export function mapDataUri(spec: GlassSpec): string {
  return `data:image/svg+xml,${encodeURIComponent(displacementMap(spec))}`;
}

/** Keeps one colour channel of `input`, for the dispersion split. */
const CHANNEL = {
  R: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  G: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  B: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
} as const;

/** One SVG filter primitive: its tag and attributes in markup spelling. */
export interface Primitive {
  tag:
    | "feImage"
    | "feDisplacementMap"
    | "feColorMatrix"
    | "feBlend"
    | "feGaussianBlur";
  attrs: Record<string, string>;
}

/** The primitives inside the <filter>, in order. */
export function filterPrimitives(
  spec: GlassSpec,
  mapHref: string,
): Primitive[] {
  const w = Math.round(spec.width);
  const h = Math.round(spec.height);
  const scale = r2(spec.refraction);
  const list: Primitive[] = [
    {
      tag: "feImage",
      attrs: {
        href: mapHref,
        x: "0",
        y: "0",
        width: String(w),
        height: String(h),
        preserveAspectRatio: "none",
        result: "map",
      },
    },
  ];
  const displace = (s: number, result: string): Primitive => ({
    tag: "feDisplacementMap",
    attrs: {
      in: "SourceGraphic",
      in2: "map",
      scale: String(r2(s)),
      xChannelSelector: "R",
      yChannelSelector: "B",
      result,
    },
  });
  const keep = (
    input: string,
    ch: keyof typeof CHANNEL,
    result: string,
  ): Primitive => ({
    tag: "feColorMatrix",
    attrs: { in: input, values: CHANNEL[ch], result },
  });
  const blend = (a: string, b: string, result: string): Primitive => ({
    tag: "feBlend",
    attrs: { in: a, in2: b, mode: "screen", result },
  });

  if (spec.dispersion > 0) {
    const split = spec.dispersion;
    list.push(
      displace(scale + split, "dr"),
      keep("dr", "R", "red"),
      displace(scale, "dg"),
      keep("dg", "G", "green"),
      displace(Math.max(0, scale - split), "db"),
      keep("db", "B", "blue"),
      blend("red", "green", "rg"),
      blend("rg", "blue", "bent"),
    );
  } else {
    list.push(displace(scale, "bent"));
  }
  list.push(
    {
      tag: "feColorMatrix",
      attrs: {
        in: "bent",
        type: "saturate",
        values: String(r2(spec.saturation / 100)),
        result: "vivid",
      },
    },
    {
      tag: "feGaussianBlur",
      attrs: { in: "vivid", stdDeviation: String(r2(spec.blur)) },
    },
  );
  return list;
}

/** A primitive as markup; `jsxHref` writes href={name} instead of a string. */
function primitiveMarkup(p: Primitive, jsxHref?: string): string {
  const attrs = Object.entries(p.attrs)
    .map(([k, v]) =>
      k === "href" && jsxHref ? `${k}={${jsxHref}}` : `${k}="${v}"`,
    )
    .join(" ");
  return `<${p.tag} ${attrs} />`;
}

function rgba(alpha: number): string {
  return `rgba(255, 255, 255, ${r2(Math.max(0, Math.min(1, alpha)))})`;
}

/** Inset highlights plus the outer shadow. */
export function boxShadow(spec: GlassSpec): string {
  const hl = spec.highlight / 100;
  const sh = spec.shadow / 100;
  const parts: string[] = [];
  if (hl > 0) {
    parts.push(
      `inset 0 1px 0 0 ${rgba(hl * 0.9)}`,
      `inset 0 0 0 1px ${rgba(hl * 0.3)}`,
      `inset 0 -1px 1px 0 ${rgba(hl * 0.25)}`,
    );
  }
  if (sh > 0) {
    parts.push(
      `0 2px 6px rgba(0, 0, 0, ${r2(sh * 0.18)})`,
      `0 16px 40px -12px rgba(0, 0, 0, ${r2(sh * 0.45)})`,
    );
  }
  return parts.length ? parts.join(", ") : "none";
}

/** backdrop-filter for the frosted look (and the fallback of the liquid one). */
export function frostedFilter(spec: GlassSpec): string {
  const parts: string[] = [];
  if (spec.blur > 0) parts.push(`blur(${r2(spec.blur)}px)`);
  if (spec.saturation !== 100)
    parts.push(`saturate(${Math.round(spec.saturation)}%)`);
  return parts.length ? parts.join(" ") : "none";
}

function tintCss(tint: string): string {
  const c = parseColor(tint);
  return c ? toRgbString(c) : tint;
}

/** Comments written into the generated code (localised by the caller). */
export interface CodeNotes {
  /** Refraction only renders in Chromium; others get the frosted look. */
  chromiumNote: string;
  /** The filter and the map are sized for one element size. */
  sizeNote: string;
  /** What the script does. */
  detectNote: string;
  /** Tailwind only covers the frosted part. */
  tailwindNote: string;
}

const FILTER_ID = "liquid-glass";

function indent(lines: string[], spaces: number): string[] {
  return lines.map((l) => `${" ".repeat(spaces)}${l}`);
}

function htmlCode(spec: GlassSpec, notes: CodeNotes): string {
  const w = Math.round(spec.width);
  const h = Math.round(spec.height);
  const css = [
    ".glass {",
    `  width: ${w}px;`,
    `  height: ${h}px;`,
    `  border-radius: ${Math.round(spec.radius)}px;`,
    `  background: ${tintCss(spec.tint)};`,
    `  box-shadow: ${boxShadow(spec)};`,
    `  -webkit-backdrop-filter: ${frostedFilter(spec)};`,
    `  backdrop-filter: ${frostedFilter(spec)};`,
    "}",
  ];
  if (spec.mode === "frosted") {
    return [
      "<style>",
      ...indent(css, 2),
      "</style>",
      "",
      '<div class="glass"></div>',
    ].join("\n");
  }
  return [
    `<!-- ${notes.sizeNote} -->`,
    '<svg width="0" height="0" aria-hidden="true" style="position: absolute">',
    `  <filter id="${FILTER_ID}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">`,
    ...indent(
      filterPrimitives(spec, mapDataUri(spec)).map((p) => primitiveMarkup(p)),
      4,
    ),
    "  </filter>",
    "</svg>",
    "",
    "<style>",
    ...indent(css, 2),
    "",
    `  /* ${notes.chromiumNote} */`,
    "  .has-liquid-glass .glass {",
    `    backdrop-filter: url(#${FILTER_ID});`,
    "  }",
    "</style>",
    "",
    "<script>",
    `  // ${notes.detectNote}`,
    '  if (navigator.userAgentData?.brands.some((b) => b.brand === "Chromium")) {',
    '    document.documentElement.classList.add("has-liquid-glass");',
    "  }",
    "</script>",
    "",
    '<div class="glass"></div>',
  ].join("\n");
}

function reactCode(spec: GlassSpec, notes: CodeNotes): string {
  const w = Math.round(spec.width);
  const h = Math.round(spec.height);
  const style = [
    `        width: ${w},`,
    `        height: ${h},`,
    `        borderRadius: ${Math.round(spec.radius)},`,
    `        background: "${tintCss(spec.tint)}",`,
    `        boxShadow: "${boxShadow(spec)}",`,
  ];
  if (spec.mode === "frosted") {
    return [
      "export function Glass({ children }: { children?: React.ReactNode }) {",
      "  return (",
      "    <div",
      "      style={{",
      ...style,
      `        WebkitBackdropFilter: "${frostedFilter(spec)}",`,
      `        backdropFilter: "${frostedFilter(spec)}",`,
      "      }}",
      "    >",
      "      {children}",
      "    </div>",
      "  );",
      "}",
    ].join("\n");
  }
  const jsx = filterPrimitives(spec, "").map((p) => primitiveMarkup(p, "MAP"));
  return [
    `// ${notes.sizeNote}`,
    '"use client";',
    "",
    'import { useEffect, useId, useState } from "react";',
    "",
    `const MAP = "${mapDataUri(spec)}";`,
    "",
    "export function LiquidGlass({ children }: { children?: React.ReactNode }) {",
    '  const id = `liquid-glass-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;',
    "  const [refract, setRefract] = useState(false);",
    "",
    `  // ${notes.chromiumNote}`,
    "  useEffect(() => {",
    "    const nav = navigator as Navigator & {",
    "      userAgentData?: { brands: { brand: string }[] };",
    "    };",
    '    setRefract(!!nav.userAgentData?.brands.some((b) => b.brand === "Chromium"));',
    "  }, []);",
    "",
    `  const frosted = "${frostedFilter(spec)}";`,
    "",
    "  return (",
    "    <>",
    '      <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>',
    '        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">',
    ...indent(jsx, 10),
    "        </filter>",
    "      </svg>",
    "      <div",
    "        style={{",
    ...indent(style, 2),
    "          WebkitBackdropFilter: frosted,",
    "          backdropFilter: refract ? `url(#${id})` : frosted,",
    "        }}",
    "      >",
    "        {children}",
    "      </div>",
    "    </>",
    "  );",
    "}",
  ].join("\n");
}

function tailwindCode(spec: GlassSpec, notes: CodeNotes): string {
  const u = (v: string): string => v.replace(/, /g, ",").replace(/ /g, "_");
  const classes = [
    `h-[${Math.round(spec.height)}px]`,
    `w-[${Math.round(spec.width)}px]`,
    `rounded-[${Math.round(spec.radius)}px]`,
    `bg-[${u(tintCss(spec.tint))}]`,
    spec.blur > 0 ? `backdrop-blur-[${r2(spec.blur)}px]` : "",
    spec.saturation !== 100
      ? `backdrop-saturate-[${Math.round(spec.saturation)}%]`
      : "",
    boxShadow(spec) !== "none" ? `shadow-[${u(boxShadow(spec))}]` : "",
  ].filter(Boolean);
  const div = `<div class="${classes.join(" ")}"></div>`;
  return spec.mode === "liquid"
    ? [`<!-- ${notes.tailwindNote} -->`, div].join("\n")
    : div;
}

export interface CodeLabels {
  html: string;
  react: string;
  tailwind: string;
}

export function buildCode(
  spec: GlassSpec,
  notes: CodeNotes,
  labels: CodeLabels,
): CodeTab[] {
  return [
    { id: "html", label: labels.html, code: htmlCode(spec, notes) },
    { id: "react", label: labels.react, code: reactCode(spec, notes) },
    { id: "tailwind", label: labels.tailwind, code: tailwindCode(spec, notes) },
  ];
}
