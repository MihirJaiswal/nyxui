import { normalizeColor } from "@/lib/tools/color";
import type { LayerSpec, ShadowLayer, ShadowSets } from "./types";

function px(n: number): string {
  return n === 0 ? "0" : `${Math.round(n * 100) / 100}px`;
}

/** One layer as a CSS box-shadow value, e.g. "inset 0 2px 4px rgba(0, 0, 0, 0.1)". */
export function layerToCss(layer: LayerSpec): string {
  const parts = [
    layer.inset ? "inset" : null,
    px(layer.x),
    px(layer.y),
    px(Math.max(0, layer.blur)),
    layer.spread !== 0 ? px(layer.spread) : null,
    normalizeColor(layer.color),
  ];
  return parts.filter((p): p is string => p !== null).join(" ");
}

function visibleLayers(layers: readonly ShadowLayer[]): ShadowLayer[] {
  return layers.filter((l) => l.visible);
}

/** The full box-shadow value for a stack (hidden layers skipped), or "none". */
export function shadowValue(
  layers: readonly (ShadowLayer | LayerSpec)[],
): string {
  const shown = layers.filter((l) => !("visible" in l) || l.visible);
  return shown.length ? shown.map(layerToCss).join(", ") : "none";
}

/** `prop: value;` with one layer per line when there are several. */
function declaration(
  prop: string,
  layers: readonly ShadowLayer[],
  indent: string,
): string {
  const shown = visibleLayers(layers);
  if (shown.length <= 1) {
    return `${indent}${prop}: ${shadowValue(shown)};`;
  }
  const inner = `${indent}  `;
  return `${indent}${prop}:\n${shown.map((l) => inner + layerToCss(l)).join(",\n")};`;
}

/** True when light and dark would print the same shadow. */
export function setsMatch(sets: ShadowSets): boolean {
  return shadowValue(sets.light) === shadowValue(sets.dark);
}

/**
 * A `.shadow-custom` rule with dark overrides for both OS and class-based
 * dark mode. The OS query is skipped under `:root.light`, so a page that
 * explicitly opts into light mode keeps the light stack.
 */
export function toCss(sets: ShadowSets): string {
  const light = declaration("box-shadow", sets.light, "  ");
  if (setsMatch(sets)) return `.shadow-custom {\n${light}\n}\n`;
  const dark = declaration("box-shadow", sets.dark, "    ");
  return [
    ".shadow-custom {",
    light,
    "",
    "  @media (prefers-color-scheme: dark) {",
    "    :root:not(.light) & {",
    declaration("box-shadow", sets.dark, "      "),
    "    }",
    "  }",
    "",
    "  .dark & {",
    dark,
    "  }",
    "}",
    "",
  ].join("\n");
}

function tailwindValue(layers: readonly ShadowLayer[]): string | null {
  const shown = visibleLayers(layers);
  if (!shown.length) return null;
  return shown
    .map((l) => layerToCss(l).replace(/,\s+/g, ",").replace(/ /g, "_"))
    .join(",");
}

/** `shadow-[…] dark:shadow-[…]` classes. */
export function toTailwind(sets: ShadowSets): string {
  const light = tailwindValue(sets.light);
  const base = light ? `shadow-[${light}]` : "shadow-none";
  if (setsMatch(sets)) return base;
  const dark = tailwindValue(sets.dark);
  return `${base} ${dark ? `dark:shadow-[${dark}]` : "dark:shadow-none"}`;
}

/** `--shadow-custom` tokens that switch with the colour scheme. */
export function toCssVariables(sets: ShadowSets): string {
  if (setsMatch(sets)) {
    return [
      ":root {",
      declaration("--shadow-custom", sets.light, "  "),
      "}",
      "",
      ".card {",
      "  box-shadow: var(--shadow-custom);",
      "}",
      "",
    ].join("\n");
  }
  return [
    ":root {",
    declaration("--shadow-custom-light", sets.light, "  "),
    declaration("--shadow-custom-dark", sets.dark, "  "),
    "  --shadow-custom: var(--shadow-custom-light);",
    "}",
    "",
    "@media (prefers-color-scheme: dark) {",
    "  :root:not(.light) {",
    "    --shadow-custom: var(--shadow-custom-dark);",
    "  }",
    "}",
    "",
    ".dark {",
    "  --shadow-custom: var(--shadow-custom-dark);",
    "}",
    "",
    ".card {",
    "  box-shadow: var(--shadow-custom);",
    "}",
    "",
  ].join("\n");
}
