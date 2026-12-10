"use client";

import { useT } from "@/components/i18n/I18nProvider";
import type { CodeTab } from "@/components/tools/shared";
import {
  BLUR_PX,
  CVD_MATRICES,
  type Rgb,
  type ScaleStep,
  simulate,
  VISION_IDS,
} from "./color-math";
import { CODE_LABELS } from "./data";

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1, 7), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

interface VisionSectionProps {
  base: Rgb;
  scale: ScaleStep[];
}

/** The base and its palette under each simulated condition. */
export function VisionSection({
  base,
  scale,
}: VisionSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.vision;
  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-3 sm:grid-cols-2">
        {VISION_IDS.map((id) => {
          const blur = id === "blurred";
          return (
            <li
              key={id}
              className="flex flex-col gap-2 rounded-xl bg-muted/60 p-3 dark:bg-neutral-800/40"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-medium text-foreground">{t[id]}</h3>
                <span className="text-[11px] text-muted-foreground">
                  {t[`${id}Hint`]}
                </span>
              </div>
              <div className="flex gap-2 overflow-hidden rounded-lg">
                <div
                  className="flex min-w-0 flex-1 gap-2"
                  style={blur ? { filter: `blur(${BLUR_PX}px)` } : undefined}
                  aria-hidden
                >
                  <span
                    className="size-14 shrink-0 rounded-lg"
                    style={{ backgroundColor: simulate(base, id) }}
                  />
                  <span className="flex h-14 min-w-0 flex-1 overflow-hidden rounded-lg">
                    {scale.map((s) => (
                      <span
                        key={s.step}
                        className="h-full flex-1"
                        style={{
                          backgroundColor: simulate(hexToRgb(s.hex), id),
                        }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-muted-foreground">{t.note}</p>
    </div>
  );
}

function matrixValues(m: readonly (readonly number[])[]): string {
  return [...m.map((row) => `${row.join(" ")} 0 0`), "0 0 0 1 0"].join(
    "\n          ",
  );
}

/** SVG filters that apply the same simulations to any element. */
export function visionCode(): CodeTab[] {
  const filters = (
    ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"] as const
  ).map((id) =>
    [
      `    <filter id="${id}" color-interpolation-filters="linearRGB">`,
      `      <feColorMatrix`,
      `        type="matrix"`,
      `        values="${matrixValues(CVD_MATRICES[id])}"`,
      `      />`,
      `    </filter>`,
    ].join("\n"),
  );
  const svg = [
    `<svg width="0" height="0" style="position: absolute" aria-hidden="true">`,
    `  <defs>`,
    ...filters,
    `  </defs>`,
    `</svg>`,
  ].join("\n");
  const css = [
    "/* Needs the SVG filters on the page. */",
    ".protanopia { filter: url(#protanopia); }",
    ".deuteranopia { filter: url(#deuteranopia); }",
    ".tritanopia { filter: url(#tritanopia); }",
    ".achromatopsia { filter: url(#achromatopsia); }",
    `.blurred { filter: blur(${BLUR_PX}px); }`,
  ].join("\n");
  return [
    { id: "svg", label: CODE_LABELS.svg, code: svg },
    { id: "css", label: CODE_LABELS.css, code: css },
  ];
}
