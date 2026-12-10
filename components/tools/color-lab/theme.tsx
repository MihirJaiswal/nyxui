"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { type CodeTab, Segmented, useCopy } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import {
  oklchString,
  oklchToHex,
  type ThemeTokens,
  TOKEN_NAMES,
  type TokenName,
} from "./color-math";
import { CODE_LABELS, type ThemeMode } from "./data";
import { Caption } from "./swatch";

type CssVars = React.CSSProperties & { [key: `--${string}`]: string };

function toVars(tokens: ThemeTokens): CssVars {
  const vars: CssVars = {};
  for (const name of TOKEN_NAMES) vars[`--${name}`] = oklchString(tokens[name]);
  vars["--popover"] = vars["--card"] ?? "";
  vars["--popover-foreground"] = vars["--card-foreground"] ?? "";
  return vars;
}

interface ThemeSectionProps {
  tokens: { light: ThemeTokens; dark: ThemeTokens };
  mode: ThemeMode;
  onModeChange: (mode: ThemeMode) => void;
}

/** Live preview of the generated tokens on a few real surfaces. */
export function ThemeSection({
  tokens,
  mode,
  onModeChange,
}: ThemeSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.theme;
  const copyLabel = useT().tools.colorLab.formats.copy;
  const shared = useT().tools.shared;
  const [on, setOn] = useState(true);
  const { copy } = useCopy();
  const active = tokens[mode];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Segmented
          label={t.mode}
          value={mode}
          onChange={onModeChange}
          fit
          options={[
            { value: "light", label: shared.stage.light, icon: <Sun /> },
            { value: "dark", label: shared.stage.dark, icon: <Moon /> },
          ]}
        />
      </div>

      {/* Scoped theme: Tailwind's colour utilities read these variables. */}
      <div
        style={toVars(active)}
        className="flex flex-col gap-4 rounded-xl bg-background p-4 text-foreground transition-colors motion-reduce:transition-none sm:p-6"
      >
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
            {t.primaryAction}
          </span>
          <span className="inline-flex h-9 items-center rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground">
            {t.secondaryAction}
          </span>
          <span className="inline-flex h-9 items-center rounded-md bg-destructive px-4 text-sm font-medium text-white">
            {t.destructiveAction}
          </span>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold tracking-tight">
              {t.cardTitle}
            </h3>
            <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
              {t.badge}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{t.cardBody}</p>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">{t.email}</span>
            <input
              type="email"
              placeholder={t.emailPlaceholder}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2">
            <span className="text-sm">{t.toggle}</span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label={t.toggle}
              onClick={() => setOn((v) => !v)}
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                on ? "bg-primary" : "bg-input",
              )}
            >
              <span
                className={cn(
                  "size-4 rounded-full bg-background transition-transform motion-reduce:transition-none",
                  on ? "translate-x-4.5" : "translate-x-0.5",
                )}
              />
            </button>
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-2">
        <Caption>{t.tokens}</Caption>
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {TOKEN_NAMES.map((name) => {
            const value = oklchString(active[name]);
            return (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => copy(value)}
                  aria-label={format(copyLabel, { format: `--${name}` })}
                  title={value}
                  className="flex w-full items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:hover:bg-neutral-800/60"
                >
                  <span
                    className="size-6 shrink-0 rounded-md shadow-[inset_0_0_0_1px_rgba(128,128,128,0.3)]"
                    style={{ backgroundColor: oklchToHex(active[name]) }}
                  />
                  <span className="min-w-0 truncate font-mono text-[11px] text-foreground">
                    {name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** Exported tokens that reuse another token's value (shadcn's popover = card). */
const ALIASES = [
  ["popover", "card"],
  ["popover-foreground", "card-foreground"],
] as const satisfies readonly (readonly [string, TokenName])[];

/** `:root` / `.dark` variables in oklch and the Tailwind v4 mapping. */
export function themeCode(tokens: {
  light: ThemeTokens;
  dark: ThemeTokens;
}): CodeTab[] {
  const block = (selector: string, set: ThemeTokens): string[] => [
    `${selector} {`,
    ...TOKEN_NAMES.map((n) => `  --${n}: ${oklchString(set[n])};`),
    ...ALIASES.map(([n, from]) => `  --${n}: ${oklchString(set[from])};`),
    "}",
  ];
  const css = [
    ...block(":root", tokens.light),
    "",
    ...block(".dark", tokens.dark),
  ].join("\n");
  const theme = [
    "@theme inline {",
    ...[...TOKEN_NAMES, ...ALIASES.map(([n]) => n)].map(
      (n) => `  --color-${n}: var(--${n});`,
    ),
    "}",
  ].join("\n");
  return [
    { id: "css", label: CODE_LABELS.css, code: css },
    { id: "tailwind", label: CODE_LABELS.tailwind, code: theme },
  ];
}
