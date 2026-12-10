/**
 * Exported code: a cropped viewBox, rounded path data, and the React,
 * CSS and raw SVG versions of the drawing.
 */
import {
  bounds,
  mapPoints,
  num,
  reverseStroke,
  strokeToD,
  type Stroke,
} from "./geometry";
import {
  computeTiming,
  EASINGS,
  secs,
  type AnimSettings,
  type StrokeStyle,
} from "./settings";

export interface ExportShape {
  width: number;
  height: number;
  /** One `d` per stroke, already reversed when the setting asks for it. */
  paths: string[];
}

/**
 * How far the painted stroke can reach past the path. Miter joins extend up
 * to miterlimit (4, SVG default) × half the width; square caps reach
 * √2 × half the width at an angle; round caps and joins stay at half.
 */
function strokeOverhang(style: StrokeStyle): number {
  if (style.linejoin === "miter") return style.width * 2;
  if (style.linecap === "square") return style.width * 0.75;
  return style.width / 2;
}

/**
 * Crops the drawing to its bounds plus room for the stroke, moves it to the
 * origin and serialises it.
 */
export function buildShape(
  strokes: readonly Stroke[],
  style: StrokeStyle,
  reverse: boolean,
  decimals: number,
): ExportShape {
  const box = bounds(strokes);
  if (!box) return { width: 0, height: 0, paths: [] };
  const pad = Math.ceil(strokeOverhang(style) + 2);
  const x0 = Math.floor(box.x) - pad;
  const y0 = Math.floor(box.y) - pad;
  const width = Math.ceil(box.x + box.width) + pad - x0;
  const height = Math.ceil(box.y + box.height) + pad - y0;
  const moved = mapPoints(strokes, (p) => ({ x: p.x - x0, y: p.y - y0 }));
  const paths = moved.map((s) =>
    strokeToD(reverse ? reverseStroke(s) : s, decimals),
  );
  return { width, height, paths };
}

const n2 = (v: number): string => num(v, 2);

function easeArray(anim: AnimSettings): string {
  return `[${EASINGS[anim.easing].join(", ")}]`;
}

function cssEase(id: AnimSettings["easing"], reversed = false): string {
  if (id === "linear") return "linear";
  const [x1, y1, x2, y2] = EASINGS[id];
  const v = reversed ? [1 - x2, 1 - y2, 1 - x1, 1 - y1] : [x1, y1, x2, y2];
  return `cubic-bezier(${v.map(n2).join(", ")})`;
}

/** Round and square caps leave a dot at length 0, so those fade in too. */
const needsFade = (style: StrokeStyle): boolean => style.linecap !== "butt";

const indent = (text: string, spaces: number): string =>
  text
    .split("\n")
    .map((line) => (line ? " ".repeat(spaces) + line : line))
    .join("\n");

// ---------------------------------------------------------------------------
// SVG

function svgStrokeAttrs(style: StrokeStyle): string[] {
  const attrs = [
    `stroke="${style.color}"`,
    `stroke-width="${n2(style.width)}"`,
    `stroke-linecap="${style.linecap}"`,
    `stroke-linejoin="${style.linejoin}"`,
  ];
  if (style.dashed) {
    attrs.push(`stroke-dasharray="${n2(style.dash)} ${n2(style.gap)}"`);
  }
  return attrs;
}

/** The raw, static SVG. */
export function svgCode(shape: ExportShape, style: StrokeStyle): string {
  const lines = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${shape.width} ${shape.height}" width="${shape.width}" height="${shape.height}" fill="none">`,
    `  <g ${svgStrokeAttrs(style).join(" ")}>`,
    ...shape.paths.map((d) => `    <path d="${d}" />`),
    "  </g>",
    "</svg>",
  ];
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// CSS

function pct(v: number): string {
  return `${num(v * 100, 2)}%`;
}

function keyframes(
  style: StrokeStyle,
  anim: AnimSettings,
  repeatDelay: number,
): {
  css: string;
  period: number;
  iteration: string;
} {
  const fade = needsFade(style);
  const ease = cssEase(anim.easing);
  const d = anim.duration;
  const frames: string[] = [];
  const frame = (at: string, body: string[]): void => {
    frames.push(`  ${at} {\n${body.map((b) => `    ${b};`).join("\n")}\n  }`);
  };
  const hidden = ["stroke-dashoffset: 1", ...(fade ? ["opacity: 0"] : [])];
  const shown = ["stroke-dashoffset: 0", ...(fade ? ["opacity: 1"] : [])];
  if (anim.repeat === "once") {
    frame("from", [...hidden, `animation-timing-function: ${ease}`]);
    if (fade) frame("1%", ["opacity: 1"]);
    frame("to", shown);
    return { css: frames.join("\n"), period: d, iteration: "1" };
  }
  if (anim.repeat === "loop") {
    const period = d + repeatDelay;
    const a = d / period;
    frame("0%", [...hidden, `animation-timing-function: ${ease}`]);
    if (fade) frame(pct(a / 100), ["opacity: 1"]);
    frame(pct(a), shown);
    frame("100%", shown);
    return { css: frames.join("\n"), period, iteration: "infinite" };
  }
  // Draw, hold, erase (mirrored easing), hold.
  const period = 2 * (d + repeatDelay);
  const a = d / period;
  const b = (d + repeatDelay) / period;
  const c = (2 * d + repeatDelay) / period;
  frame("0%", [...hidden, `animation-timing-function: ${ease}`]);
  if (fade) frame(pct(a / 100), ["opacity: 1"]);
  frame(pct(a), shown);
  frame(pct(b), [
    ...shown,
    `animation-timing-function: ${cssEase(anim.easing, true)}`,
  ]);
  if (fade) frame(pct(c - a / 100), ["opacity: 1"]);
  frame(pct(c), hidden);
  frame("100%", hidden);
  return { css: frames.join("\n"), period, iteration: "infinite" };
}

/** Plain SVG + CSS keyframes on stroke-dashoffset with pathLength="1". */
export function cssCode(
  shape: ExportShape,
  style: StrokeStyle,
  anim: AnimSettings,
): string {
  const { delays, repeatDelay } = computeTiming(shape.paths.length, anim);
  const kf = keyframes(style, anim, repeatDelay);
  const delayAttr = (i: number): string =>
    delays[i] ? ` style="animation-delay: ${delays[i]}s"` : "";
  const viewBox = `0 0 ${shape.width} ${shape.height}`;
  const fade = needsFade(style);

  const markup: string[] = [
    `<svg class="line-draw" viewBox="${viewBox}" width="${shape.width}" height="${shape.height}" fill="none" aria-hidden="true">`,
  ];
  if (style.dashed) {
    markup.push(
      "  <defs>",
      `    <mask id="line-draw-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${shape.width}" height="${shape.height}">`,
      ...shape.paths.map(
        (d, i) =>
          `      <path class="line-draw-reveal" pathLength="1"${delayAttr(i)} d="${d}" />`,
      ),
      "    </mask>",
      "  </defs>",
      '  <g class="line-draw-stroke" mask="url(#line-draw-mask)">',
      ...shape.paths.map((d) => `    <path d="${d}" />`),
      "  </g>",
    );
  } else {
    markup.push(
      '  <g class="line-draw-stroke">',
      ...shape.paths.map(
        (d, i) =>
          `    <path class="line-draw-path" pathLength="1"${delayAttr(i)} d="${d}" />`,
      ),
      "  </g>",
    );
  }
  markup.push("</svg>");

  const animated = style.dashed ? ".line-draw-reveal" : ".line-draw-path";
  const strokeRule = [
    ".line-draw-stroke {",
    `  stroke: ${style.color};`,
    `  stroke-width: ${n2(style.width)};`,
    `  stroke-linecap: ${style.linecap};`,
    `  stroke-linejoin: ${style.linejoin};`,
    ...(style.dashed
      ? [`  stroke-dasharray: ${n2(style.dash)} ${n2(style.gap)};`]
      : []),
    "}",
  ];
  const animRule = [
    "  stroke-dasharray: 1 1;",
    "  stroke-dashoffset: 1;",
    `  animation: line-draw ${secs(kf.period)}s linear ${kf.iteration} both;`,
  ];
  const revealRule = style.dashed
    ? [
        "",
        ".line-draw-reveal {",
        "  stroke: #fff;",
        `  stroke-width: ${n2(style.width + 2)};`,
        `  stroke-linecap: ${style.linecap};`,
        `  stroke-linejoin: ${style.linejoin};`,
        ...animRule,
        "}",
      ]
    : ["", ".line-draw-path {", ...animRule, "}"];
  const css = [
    ...strokeRule,
    ...revealRule,
    "",
    "@keyframes line-draw {",
    kf.css,
    "}",
    "",
    "@media (prefers-reduced-motion: reduce) {",
    `  ${animated} {`,
    "    animation: none;",
    "    stroke-dashoffset: 0;",
    ...(fade ? ["    opacity: 1;"] : []),
    "  }",
    "}",
  ];
  return [...markup, "", "<style>", indent(css.join("\n"), 2), "</style>"].join(
    "\n",
  );
}

// ---------------------------------------------------------------------------
// React

/** A self-contained motion/react component with the settings baked in. */
export function reactCode(
  shape: ExportShape,
  style: StrokeStyle,
  anim: AnimSettings,
): string {
  const { delays, repeatDelay } = computeTiming(shape.paths.length, anim);
  const fade = needsFade(style);
  const w = shape.width;
  const h = shape.height;

  const timing: string[] = [`  duration: ${secs(anim.duration)},`];
  if (anim.repeat !== "once") {
    timing.push(
      "  repeat: Infinity,",
      `  repeatType: "${anim.repeat === "yoyo" ? "reverse" : "loop"}",`,
      `  repeatDelay: ${repeatDelay},`,
    );
  }

  const strokeList = shape.paths
    .map((d, i) => `  { d: "${d}", delay: ${delays[i]} },`)
    .join("\n");

  const drawProps = (strokeLines: string[], pad: number): string =>
    indent(
      [
        "key={i}",
        "d={stroke.d}",
        ...strokeLines,
        "initial={reduce ? false : hidden}",
        "animate={reduce ? undefined : shown}",
        "transition={{",
        "  ...timing,",
        "  ease: EASE,",
        "  delay: stroke.delay,",
        ...(fade
          ? [
              "  opacity: {",
              "    ...timing,",
              '    ease: "linear",',
              "    delay: stroke.delay,",
              "    times: [0, 0.01, 1],",
              "  },",
            ]
          : []),
        "}}",
      ].join("\n"),
      pad,
    );

  const ease =
    anim.easing === "linear" ? '"linear"' : `${easeArray(anim)} as const`;
  const hidden = fade ? "{ pathLength: 0, opacity: 0 }" : "{ pathLength: 0 }";
  const shown = fade
    ? "{ pathLength: [0, 1], opacity: [0, 1, 1] }"
    : "{ pathLength: [0, 1] }";

  const head = [
    '"use client";',
    "",
    ...(style.dashed ? ['import { useId } from "react";'] : []),
    'import { motion, useReducedMotion } from "motion/react";',
    "",
    "const STROKES = [",
    strokeList,
    "];",
    "",
    `const EASE = ${ease};`,
    "",
    "const timing = {",
    ...timing,
    "} as const;",
    "",
    `const hidden = ${hidden};`,
    `const shown = ${shown};`,
    "",
    "/** Draws itself on mount; shows the finished line under reduced motion. */",
    "export function LineDrawing({",
    "  className,",
    "}: {",
    "  className?: string;",
    "}): React.ReactElement {",
    "  const reduce = useReducedMotion();",
  ];

  const attrs = [
    `stroke="${style.color}"`,
    `strokeWidth={${n2(style.width)}}`,
    `strokeLinecap="${style.linecap}"`,
    `strokeLinejoin="${style.linejoin}"`,
  ];

  let body: string[];
  if (style.dashed) {
    body = [
      '  const maskId = `line-draw-${useId().replace(/[^\\w-]/g, "")}`;',
      "",
      "  return (",
      "    <svg",
      `      viewBox="0 0 ${w} ${h}"`,
      `      width={${w}}`,
      `      height={${h}}`,
      '      fill="none"',
      "      className={className}",
      '      aria-hidden="true"',
      "    >",
      "      <defs>",
      "        <mask",
      "          id={maskId}",
      '          maskUnits="userSpaceOnUse"',
      `          x="0"`,
      `          y="0"`,
      `          width="${w}"`,
      `          height="${h}"`,
      "        >",
      "          {STROKES.map((stroke, i) => (",
      "            <motion.path",
      drawProps(
        [
          'stroke="#fff"',
          `strokeWidth={${n2(style.width + 2)}}`,
          `strokeLinecap="${style.linecap}"`,
          `strokeLinejoin="${style.linejoin}"`,
        ],
        14,
      ),
      "            />",
      "          ))}",
      "        </mask>",
      "      </defs>",
      "      <g",
      "        mask={`url(#${maskId})`}",
      ...attrs.map((a) => `        ${a}`),
      `        strokeDasharray="${n2(style.dash)} ${n2(style.gap)}"`,
      "      >",
      "        {STROKES.map((stroke) => (",
      "          <path key={stroke.d} d={stroke.d} />",
      "        ))}",
      "      </g>",
      "    </svg>",
      "  );",
      "}",
    ];
  } else {
    body = [
      "",
      "  return (",
      "    <svg",
      `      viewBox="0 0 ${w} ${h}"`,
      `      width={${w}}`,
      `      height={${h}}`,
      '      fill="none"',
      "      className={className}",
      '      aria-hidden="true"',
      "    >",
      "      {STROKES.map((stroke, i) => (",
      "        <motion.path",
      drawProps(attrs, 10),
      "        />",
      "      ))}",
      "    </svg>",
      "  );",
      "}",
    ];
  }
  return [...head, ...body].join("\n");
}
