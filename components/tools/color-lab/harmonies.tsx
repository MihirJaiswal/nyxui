"use client";

import { useT } from "@/components/i18n/I18nProvider";
import type { CodeTab } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { parseColor, readableOn } from "@/lib/tools/color";
import { harmony, HARMONY_IDS, type Rgb } from "./color-math";
import { CODE_LABELS } from "./data";
import { Caption } from "./swatch";

interface HarmoniesSectionProps {
  base: Rgb;
  baseHex: string;
  onPick: (color: string) => void;
}

/** Six harmony rows; each swatch makes itself the base colour. */
export function HarmoniesSection({
  base,
  baseHex,
  onPick,
}: HarmoniesSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.harmonies;
  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-muted-foreground">{t.hint}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {HARMONY_IDS.map((id) => (
          <section key={id} className="flex flex-col gap-2">
            <Caption>{t[id]}</Caption>
            <ul className="flex h-20 overflow-hidden rounded-xl">
              {harmony(base, id).map((hex, i) => {
                const isBase = hex === baseHex;
                const ink = readableOn(parseColor(hex) ?? base);
                return (
                  <li key={`${hex}-${i}`} className="flex min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onPick(hex)}
                      aria-label={format(t.use, { color: hex })}
                      title={hex}
                      className="flex w-full flex-col items-start justify-end p-2 transition-opacity hover:opacity-90 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand motion-reduce:transition-none"
                      style={{ backgroundColor: hex, color: ink }}
                    >
                      <span className="truncate font-mono text-[10px] opacity-90">
                        {isBase ? "●" : null} {hex.slice(1)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Every harmony as CSS custom properties. */
export function harmoniesCode(base: Rgb): CodeTab[] {
  const lines = HARMONY_IDS.flatMap((id) =>
    harmony(base, id).map((hex, i) => `  --${id}-${i + 1}: ${hex};`),
  );
  return [
    {
      id: "css",
      label: CODE_LABELS.css,
      code: [":root {", ...lines, "}"].join("\n"),
    },
  ];
}
