import "server-only";

import { cache } from "react";
import { DEFAULT_LOCALE, type Locale, isLocale } from "./config";
import { getMessages, type Messages } from "./messages";

/**
 * The locale for the current render. Layouts and pages call
 * setRequestLocale(params.lang) first; nested server components then read it
 * with getLocale() without prop drilling. Works with static rendering.
 */
const store = cache((): { locale: Locale } => ({ locale: DEFAULT_LOCALE }));

export function setRequestLocale(locale: string): Locale {
  const value = isLocale(locale) ? locale : DEFAULT_LOCALE;
  store().locale = value;
  return value;
}

export function getLocale(): Locale {
  return store().locale;
}

/** The dictionary for the current render. */
export function getT(): Messages {
  return getMessages(getLocale());
}
