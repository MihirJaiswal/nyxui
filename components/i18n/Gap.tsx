"use client";

import { useLocale } from "./I18nProvider";

/** A word space, except in Japanese and Chinese, which don't put spaces between words. */
export function Gap(): string {
  const locale = useLocale();
  return locale === "ja" || locale === "zh" ? "" : " ";
}
