import type { ThemeRegistration } from "shiki";

/**
 * GitHub themes with their red (#ff7b72 / #cf222e) replaced by the NyxUI
 * brand orange (#FF4F11). Every other token color is left untouched.
 *
 * We avoid `bundledThemes` (which does dynamic imports that break esbuild's
 * MDX pipeline at build time) and instead import the single theme module,
 * then clone + modify it.
 *
 * Never import "shiki" itself here, even dynamically: its entry point pulls
 * the 632-language and 108-theme maps, and bundlers include all of them. On
 * the server that put ~8.5 MB into the Cloudflare Worker, slowing cold starts
 * on every route.
 *
 * NOTE: never call dispose() on a shiki highlighter — in shiki v2 it
 * releases the shared regex engine, which poisons any later highlighter in
 * the same session and silently prevents syntax highlighting.
 */

const BRAND_ORANGE = "#FF4F11";
const REPLACE_DARK = "#ff7b72";
const REPLACE_LIGHT = "#cf222e";

interface TokenRule {
  scope?: string | string[];
  settings?: { foreground?: string; background?: string };
}

interface BaseThemeShape {
  name: string;
  type: string;
  fg?: string;
  bg?: string;
  colors?: Record<string, string>;
  /** Normalised themes (from a highlighter) carry `settings`… */
  settings?: TokenRule[];
  /** …raw theme modules carry the VS Code name, `tokenColors`. */
  tokenColors?: TokenRule[];
  [key: string]: unknown;
}

function rebrand(
  base: BaseThemeShape,
  replace: string,
  name: string,
): ThemeRegistration {
  const settings = (base.settings ?? base.tokenColors ?? []).map((t) => {
    const fg = t.settings?.foreground;
    if (fg && fg.toLowerCase() === replace) {
      return { ...t, settings: { ...t.settings, foreground: BRAND_ORANGE } };
    }
    return t;
  });

  return {
    ...base,
    name,
    settings,
    tokenColors: undefined,
  } as unknown as ThemeRegistration;
}

async function buildTheme(
  source: "github-dark-default" | "github-light-default",
  replace: string,
  name: string,
): Promise<ThemeRegistration> {
  // Import the one theme module directly. Literal paths keep bundlers from
  // pulling the full theme map, and no throwaway highlighter is needed.
  const theme =
    source === "github-dark-default"
      ? await import("shiki/themes/github-dark-default.mjs")
      : await import("shiki/themes/github-light-default.mjs");
  return rebrand(theme.default as unknown as BaseThemeShape, replace, name);
}

let darkCache: Promise<ThemeRegistration> | null = null;
let lightCache: Promise<ThemeRegistration> | null = null;

export function getNyxuiTheme(): Promise<ThemeRegistration> {
  darkCache ??= buildTheme("github-dark-default", REPLACE_DARK, "nyxui-dark");
  return darkCache;
}

export function getNyxuiLightTheme(): Promise<ThemeRegistration> {
  lightCache ??= buildTheme(
    "github-light-default",
    REPLACE_LIGHT,
    "nyxui-light",
  );
  return lightCache;
}
