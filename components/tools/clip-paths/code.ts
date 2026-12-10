import type { CodeTab } from "@/components/tools/shared";
import { pathData, polygonCss, type Shape } from "./geometry";

/** Comments written into the generated code (localised by the caller). */
export interface CodeNotes {
  /** Explains that path() is in px and not responsive. */
  pathNote: string;
  /** Explains how to use the SVG clipPath. */
  svgNote: string;
}

const CLIP_ID = "nyx-clip";

/** CSS, SVG and Tailwind output for a shape on a `width` × `height` element. */
export function buildCode(
  shape: Shape,
  width: number,
  height: number,
  notes: CodeNotes,
): CodeTab[] {
  const w = Math.round(width);
  const h = Math.round(height);
  const isPolygon = shape.kind === "polygon";

  const css = isPolygon
    ? [".clipped {", `  clip-path: ${polygonCss(shape.points)};`, "}"].join(
        "\n",
      )
    : [
        `/* ${notes.pathNote} */`,
        ".clipped {",
        `  width: ${w}px;`,
        `  height: ${h}px;`,
        `  clip-path: path("${pathData(shape, w, h, 2)}");`,
        "}",
      ].join("\n");

  const svg = [
    `<!-- ${notes.svgNote} -->`,
    '<svg width="0" height="0" aria-hidden="true" focusable="false" style="position: absolute">',
    `  <clipPath id="${CLIP_ID}" clipPathUnits="objectBoundingBox">`,
    `    <path d="${pathData(shape, 1, 1, 4)}" />`,
    "  </clipPath>",
    "</svg>",
    "",
    "<style>",
    "  .clipped {",
    `    clip-path: url(#${CLIP_ID});`,
    "  }",
    "</style>",
  ].join("\n");

  const tailwind = isPolygon
    ? `<div class="[clip-path:${polygonCss(shape.points, "_", ",")}]"></div>`
    : [
        `<!-- ${notes.pathNote} -->`,
        `<div class="h-[${h}px] w-[${w}px] [clip-path:path('${pathData(shape, w, h, 2).replace(/ /g, "_")}')]"></div>`,
      ].join("\n");

  return [
    { id: "css", label: "CSS", code: css },
    { id: "svg", label: "SVG", code: svg },
    { id: "tailwind", label: "Tailwind", code: tailwind },
  ];
}
