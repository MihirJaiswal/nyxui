"use client";

import { useT } from "@/components/i18n/I18nProvider";
import { type CodeTab, CopyButton } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import type { Rgba } from "@/lib/tools/color";
import {
  FORMAT_IDS,
  formatAll,
  rgbToOklch,
  oklchString,
  toCss,
} from "./color-math";
import { CODE_LABELS, FORMAT_LABELS } from "./data";

/** The CSS custom property line for the base colour. */
function customProperty(base: Rgba): string {
  return `--color-base: ${toCss(base)};`;
}

/** Every format of the base colour, each with a copy button. */
export function FormatsSection({ base }: { base: Rgba }): React.ReactElement {
  const t = useT().tools.colorLab.formats;
  const all = formatAll(base);
  const rows = [
    ...FORMAT_IDS.map((id) => ({
      id,
      label: FORMAT_LABELS[id],
      value: all[id],
    })),
    { id: "var", label: t.customProperty, value: customProperty(base) },
  ];
  return (
    <ul className="grid gap-1.5 sm:grid-cols-2">
      {rows.map((row) => (
        <li
          key={row.id}
          className="flex min-w-0 items-center gap-3 rounded-lg bg-muted/60 py-1.5 pl-3 pr-1.5 dark:bg-neutral-800/50"
        >
          <span className="w-12 shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:w-auto sm:max-w-28 sm:truncate">
            {row.label}
          </span>
          <code className="ml-auto min-w-0 truncate font-mono text-xs text-foreground">
            {row.value}
          </code>
          <CopyButton
            text={row.value}
            label={format(t.copy, { format: row.label })}
          />
        </li>
      ))}
    </ul>
  );
}

/** CSS custom properties and a JSON map of every format. */
export function formatsCode(base: Rgba): CodeTab[] {
  const all = formatAll(base);
  const o = rgbToOklch(base);
  const css = [
    ":root {",
    `  ${customProperty(base)}`,
    `  --color-base-rgb: ${base.r} ${base.g} ${base.b};`,
    `  --color-base-oklch: ${oklchString(o, base.a)};`,
    "}",
  ].join("\n");
  const json = JSON.stringify(
    Object.fromEntries(FORMAT_IDS.map((id) => [id, all[id]])),
    null,
    2,
  );
  return [
    { id: "css", label: CODE_LABELS.css, code: css },
    { id: "json", label: CODE_LABELS.json, code: json },
  ];
}
