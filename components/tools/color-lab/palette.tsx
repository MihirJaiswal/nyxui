"use client";

import { useT } from "@/components/i18n/I18nProvider";
import { type CodeTab, TextField, useCopy } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { readableOn } from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import { oklchString, type Rgb, type ScaleStep } from "./color-math";
import { CODE_LABELS } from "./data";

/** Turns a free-text name into a safe CSS identifier, "brand" if empty. */
export function tokenName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "brand";
}

interface PaletteSectionProps {
  scale: ScaleStep[];
  name: string;
  onNameChange: (name: string) => void;
}

/** The 50–950 scale as copyable swatches. */
export function PaletteSection({
  scale,
  name,
  onNameChange,
}: PaletteSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.palette;
  const { copy } = useCopy();
  const slug = tokenName(name);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-muted-foreground">{t.hint}</p>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="shrink-0">{t.name}</span>
          <TextField
            value={name}
            onChange={onNameChange}
            mono
            className="w-32"
            maxLength={32}
          />
        </label>
      </div>
      <ul className="grid grid-cols-4 gap-1.5 sm:grid-cols-11">
        {scale.map((s) => {
          const ink = readableOn(hexToRgb(s.hex));
          return (
            <li key={s.step}>
              <button
                type="button"
                onClick={() => copy(s.hex)}
                aria-label={format(t.copy, {
                  name: `${slug}-${s.step}`,
                  color: s.hex,
                })}
                title={s.hex}
                className={cn(
                  "relative flex h-20 w-full flex-col justify-end gap-0.5 rounded-lg p-1.5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:h-28",
                  s.isBase &&
                    "ring-2 ring-foreground ring-offset-2 ring-offset-card",
                )}
                style={{ backgroundColor: s.hex, color: ink }}
              >
                <span className="font-mono text-[11px] font-medium">
                  {s.step}
                </span>
                <span className="truncate font-mono text-[10px] opacity-80">
                  {s.hex.slice(1)}
                </span>
                {s.isBase ? (
                  <span className="absolute right-1.5 top-1.5 text-[10px] font-medium">
                    {t.base}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1, 7), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** CSS variables (hex) and a Tailwind v4 `@theme` block (oklch). */
export function paletteCode(scale: ScaleStep[], name: string): CodeTab[] {
  const slug = tokenName(name);
  const css = [
    ":root {",
    ...scale.map((s) => `  --${slug}-${s.step}: ${s.hex};`),
    "}",
  ].join("\n");
  const theme = [
    "@theme {",
    ...scale.map(
      (s) => `  --color-${slug}-${s.step}: ${oklchString(s.oklch)};`,
    ),
    "}",
  ].join("\n");
  return [
    { id: "tailwind", label: CODE_LABELS.tailwind, code: theme },
    { id: "css", label: CODE_LABELS.css, code: css },
  ];
}
