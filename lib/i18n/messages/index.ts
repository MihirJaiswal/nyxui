import type { Locale } from "../config";
import { en } from "./en";

/** The shape every dictionary must have: English's keys, any string values. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;

/** Languages not translated yet fall back to English. */
const dictionaries: Partial<Record<Locale, Messages>> = { en };

export function registerMessages(locale: Locale, messages: Messages): void {
  dictionaries[locale] = messages;
}

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? en;
}

/** "{language}" style interpolation. */
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    k in values ? String(values[k]) : `{${k}}`,
  );
}
