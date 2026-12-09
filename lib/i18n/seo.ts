import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  type Locale,
  localizeHref,
  stripLocale,
} from "./config";

/** "/skills" or an absolute nyxui URL -> the unprefixed site path. */
function toPath(pathOrUrl: string): string {
  const path = pathOrUrl.replace(/^https?:\/\/[^/]+/, "") || "/";
  return stripLocale(path).path;
}

/**
 * Canonical for this language plus hreflang links to every language and an
 * x-default (English), so each translation is indexed as its own page.
 */
export function languageAlternates(
  pathOrUrl: string,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  const path = toPath(pathOrUrl);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[LOCALE_META[l].hreflang] = absoluteUrl(localizeHref(path, l));
  }
  languages["x-default"] = absoluteUrl(path);
  return {
    canonical: absoluteUrl(localizeHref(path, locale)),
    languages,
  };
}

/** Open Graph locale fields for a page. */
export function ogLocale(locale: Locale): {
  locale: string;
  alternateLocale: string[];
} {
  return {
    locale: LOCALE_META[locale].og,
    alternateLocale: LOCALES.filter((l) => l !== locale).map(
      (l) => LOCALE_META[l].og,
    ),
  };
}

/**
 * Adds canonical and hreflang (plus og:locale when the page sets its own Open
 * Graph). A page without `openGraph` keeps inheriting the layout's, which
 * already carries og:locale; setting a partial one would replace it wholesale
 * and drop og:image, og:type and og:site_name.
 */
export function withLanguages(
  metadata: Metadata,
  path: string,
  locale: Locale = DEFAULT_LOCALE,
): Metadata {
  const alternates = languageAlternates(path, locale);
  return {
    ...metadata,
    alternates: { ...metadata.alternates, ...alternates },
    ...(metadata.openGraph
      ? {
          openGraph: {
            ...metadata.openGraph,
            url: String(alternates.canonical),
            ...ogLocale(locale),
          },
        }
      : {}),
  };
}
