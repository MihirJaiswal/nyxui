import type { HighlighterCore, LanguageRegistration } from "shiki/core";
import { getNyxuiTheme, getNyxuiLightTheme } from "@/lib/shiki-themes";

/**
 * One shared shiki highlighter for the whole client session.
 *
 * Three things matter here:
 *
 * 1. Only `shiki/core` and the grammars the playground uses are imported.
 *    Importing "shiki" itself — even dynamically — pulls the map of 632
 *    languages and 108 themes. Bundlers include all of it: ~8.5 MB in the
 *    Cloudflare Worker (this module is part of the playground's server
 *    build), which slowed cold starts on every route.
 *
 * 2. Everything is imported dynamically, so the grammars and the regex
 *    engine load only when something is highlighted.
 *
 * 3. The highlighter is created once and reused. Languages load on demand
 *    and stay loaded. Never call dispose() on it — see lib/shiki-themes.ts.
 *
 * To support another language, add its grammar to LANGUAGES.
 */

const LANGUAGES: Record<
  string,
  () => Promise<{ default: LanguageRegistration[] }>
> = {
  tsx: () => import("shiki/langs/tsx.mjs"),
  json: () => import("shiki/langs/json.mjs"),
};

/** Languages getNyxuiHighlighter can load. Others render as plain text. */
export type NyxuiLanguage = keyof typeof LANGUAGES;

export function isSupportedLanguage(lang: string): lang is NyxuiLanguage {
  return lang in LANGUAGES;
}

let highlighterPromise: Promise<HighlighterCore> | null = null;

function createShared(): Promise<HighlighterCore> {
  return (async () => {
    const [
      { createHighlighterCore },
      { createJavaScriptRegexEngine },
      darkTheme,
      lightTheme,
    ] = await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      getNyxuiTheme(),
      getNyxuiLightTheme(),
    ]);

    return createHighlighterCore({
      themes: [darkTheme, lightTheme],
      langs: [],
      engine: createJavaScriptRegexEngine(),
    });
  })();
}

/**
 * Resolves the shared highlighter with `langs` guaranteed to be loaded.
 * Unsupported languages are skipped; highlight them with lang "text".
 */
export async function getNyxuiHighlighter(
  langs: string[] = [],
): Promise<HighlighterCore> {
  highlighterPromise ??= createShared();
  const highlighter = await highlighterPromise;

  const loaded = new Set(highlighter.getLoadedLanguages());
  const missing = langs.filter(
    (lang): lang is NyxuiLanguage =>
      isSupportedLanguage(lang) && !loaded.has(lang),
  );

  if (missing.length > 0) {
    const grammars = await Promise.all(
      missing.map((lang) => LANGUAGES[lang]()),
    );
    await highlighter.loadLanguage(...grammars.map((g) => g.default));
  }

  return highlighter;
}
