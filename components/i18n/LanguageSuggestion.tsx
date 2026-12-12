"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  LOCALE_META,
  type Locale,
  localizeHref,
  matchLocale,
  stripLocale,
} from "@/lib/i18n/config";
import { useLocale, useT } from "./I18nProvider";

const KEY = "nyx-locale-choice";

/**
 * Offers the reader's own language once, if this page exists in it. Never
 * redirects: crawlers and people who chose a language keep their URL.
 */
export function LanguageSuggestion(): React.ReactElement | null {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() || "/";
  const [target, setTarget] = useState<Locale | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    const preferred = (navigator.languages ?? [navigator.language])
      .map(matchLocale)
      .find((l): l is Locale => l !== null);
    if (preferred && preferred !== locale) setTarget(preferred);
  }, [locale]);

  if (!target) return null;
  const close = (choice: string): void => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
    setTarget(null);
  };

  return (
    <div
      role="region"
      aria-label={t.common.language}
      lang={LOCALE_META[target].hreflang}
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-popover py-1 pr-1 pl-1 text-sm text-popover-foreground smooth-shadow-ring-lg"
    >
      <NextLink
        href={localizeHref(stripLocale(pathname).path, target)}
        hrefLang={LOCALE_META[target].hreflang}
        onClick={() => close(target)}
        className="rounded-full px-3.5 py-1.5 font-medium text-foreground transition-colors hover:bg-foreground/5"
      >
        {LOCALE_META[target].suggest} →
      </NextLink>
      <button
        type="button"
        aria-label={t.common.dismiss}
        onClick={() => close(locale)}
        className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
