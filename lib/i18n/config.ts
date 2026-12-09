/**
 * Site languages. English is the default and has no URL prefix; every other
 * language lives under its own folder (/ja, /zh, …) so each one is indexed
 * as its own page and linked to the others with hreflang.
 */
export const LOCALES = ["en", "ja", "zh", "ko", "es", "pt"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<
  Locale,
  {
    /** hreflang / html lang value. */
    hreflang: string;
    /** Open Graph locale. */
    og: string;
    /** Name in its own language, for the switcher. */
    label: string;
    /** "View this page in …", written in that language (for the suggestion). */
    suggest: string;
  }
> = {
  en: {
    hreflang: "en",
    og: "en_US",
    label: "English",
    suggest: "View in English",
  },
  ja: { hreflang: "ja", og: "ja_JP", label: "日本語", suggest: "日本語で表示" },
  zh: {
    hreflang: "zh-Hans",
    og: "zh_CN",
    label: "简体中文",
    suggest: "切换到简体中文",
  },
  ko: {
    hreflang: "ko",
    og: "ko_KR",
    label: "한국어",
    suggest: "한국어로 보기",
  },
  es: {
    hreflang: "es",
    og: "es_ES",
    label: "Español",
    suggest: "Ver en español",
  },
  pt: {
    hreflang: "pt-BR",
    og: "pt_BR",
    label: "Português (Brasil)",
    suggest: "Ver em português",
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** Paths that are never localized (APIs, files, installers, previews). */
function isUnlocalizedPath(href: string): boolean {
  return (
    href.startsWith("/api/") ||
    href.startsWith("/i/") ||
    href.startsWith("/r/") ||
    href.startsWith("/assets/") ||
    /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0])
  );
}

/** Adds the locale prefix to an internal path. External links pass through. */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (locale === DEFAULT_LOCALE || isUnlocalizedPath(href)) return href;
  const [, first] = href.split("/");
  if (isLocale(first)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

/** Removes a locale prefix: "/ja/skills" -> "/skills". */
export function stripLocale(pathname: string): {
  locale: Locale;
  path: string;
} {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/** Best site language for a browser language tag ("ja-JP" -> "ja"). */
export function matchLocale(tag: string): Locale | null {
  const base = tag.toLowerCase().split("-")[0];
  if (base === "zh")
    return tag.toLowerCase().match(/-(tw|hk|hant)/) ? null : "zh";
  return isLocale(base) ? base : null;
}
