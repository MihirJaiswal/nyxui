"use client";

import { Star } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { CHECKER, CopyButton } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { contrastRatio, readableOn, type Rgba, toHex } from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import { BLACK, composite, oklchString, rgbToOklch, WHITE } from "./color-math";
import { formatRatio } from "./contrast";

interface BaseSwatchProps {
  base: Rgba;
  css: string;
  favorite: boolean;
  onToggleFavorite: () => void;
}

/** The big swatch: hex, oklch, and how the colour reads on white and black. */
export function BaseSwatch({
  base,
  css,
  favorite,
  onToggleFavorite,
}: BaseSwatchProps): React.ReactElement {
  const t = useT().tools.colorLab.base;
  // Translucent colours are judged as they'd look over the dark stage.
  const shown = composite(base, { r: 10, g: 10, b: 10 });
  const ink = readableOn(shown);
  const opaque = { r: base.r, g: base.g, b: base.b };
  const hex = toHex(base, true);
  return (
    <div className={cn("overflow-hidden rounded-xl", CHECKER)}>
      <div
        className="flex min-h-44 flex-col justify-between gap-6 p-5 transition-colors duration-150 motion-reduce:transition-none sm:min-h-56 sm:p-6"
        style={{ backgroundColor: css, color: ink }}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">
            {t.title}
          </span>
          <div className="flex items-center gap-1">
            <CopyButton
              text={hex}
              label={t.copyHex}
              className="text-current hover:bg-current/10 hover:text-current"
            />
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={favorite}
              aria-label={favorite ? t.unfavorite : t.favorite}
              title={favorite ? t.unfavorite : t.favorite}
              className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Star
                className={cn("size-3.5", favorite && "fill-current")}
                aria-hidden
              />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
            {hex}
          </p>
          <p className="truncate font-mono text-xs opacity-75">
            {oklchString(rgbToOklch(base), base.a)}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] opacity-75">
            <span>
              {format(t.onWhite, {
                ratio: formatRatio(contrastRatio(opaque, WHITE)),
              })}
            </span>
            <span>
              {format(t.onBlack, {
                ratio: formatRatio(contrastRatio(opaque, BLACK)),
              })}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
