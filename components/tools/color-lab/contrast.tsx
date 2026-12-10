"use client";

import { ArrowLeftRight, RotateCcw, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/components/i18n/I18nProvider";
import {
  type CodeTab,
  ColorField,
  IconButton,
  ToolButton,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { contrastRatio, parseColor, type Rgba, toHex } from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import { composite, type Rgb, suggestPassing, WCAG } from "./color-math";
import { CODE_LABELS, type ContrastState } from "./data";
import { Caption } from "./swatch";

/** Contrast between a (possibly translucent) text colour and a background. */
export function ratioOf(fg: string, bg: string): number {
  const b = parseColor(bg) ?? { r: 255, g: 255, b: 255, a: 1 };
  const f = parseColor(fg) ?? { r: 0, g: 0, b: 0, a: 1 };
  return contrastRatio(composite(f, b), b);
}

/** Two decimals, truncated rather than rounded so 4.499 never shows 4.50. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}

/** Drops alpha: backgrounds are always opaque. */
function opaque(color: string): string {
  const c = parseColor(color);
  return c ? toHex({ ...c, a: 1 }) : color;
}

function Badge({
  label,
  pass,
  passText,
  failText,
}: {
  label: string;
  pass: boolean;
  passText: string;
  failText: string;
}): React.ReactElement {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-medium",
        pass
          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
          : "bg-red-500/15 text-red-700 dark:text-red-400",
      )}
    >
      <span>{label}</span>
      <span className="font-sans font-normal opacity-80">
        {pass ? passText : failText}
      </span>
    </span>
  );
}

interface ContrastSectionProps {
  fg: string;
  bg: string;
  onChange: (next: ContrastState) => void;
}

/** WCAG contrast checker with a live sample and an auto-fix. */
export function ContrastSection({
  fg,
  bg,
  onChange,
}: ContrastSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.contrast;
  const ratio = ratioOf(fg, bg);
  const rows = [
    { id: "normal", label: t.normal, aa: WCAG.normal.aa, aaa: WCAG.normal.aaa },
    { id: "large", label: t.large, aa: WCAG.large.aa, aaa: WCAG.large.aaa },
    { id: "ui", label: t.ui, aa: WCAG.ui.aa, aaa: null },
  ] as const;

  const suggest = (): void => {
    if (ratio >= WCAG.normal.aa) {
      toast.success(t.alreadyPasses);
      return;
    }
    const b: Rgb = parseColor(bg) ?? { r: 255, g: 255, b: 255 };
    const f: Rgba = parseColor(fg) ?? { r: 0, g: 0, b: 0, a: 1 };
    const next = suggestPassing(composite(f, b), b, WCAG.normal.aa);
    if (!next) {
      toast.error(t.noSuggestion);
      return;
    }
    const hex = toHex({ ...next, a: 1 });
    onChange({ fg: hex, bg });
    toast.success(
      format(t.suggested, {
        color: hex,
        ratio: formatRatio(contrastRatio(next, b)),
      }),
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <ColorField
          label={t.foreground}
          value={fg}
          onChange={(v) => onChange({ fg: v, bg })}
          alpha
          className="w-full sm:w-56"
        />
        <IconButton
          label={t.swap}
          onClick={() => onChange({ fg: bg, bg: opaque(fg) })}
        >
          <ArrowLeftRight />
        </IconButton>
        <ColorField
          label={t.background}
          value={bg}
          onChange={(v) => onChange({ fg, bg: v })}
          className="w-full sm:w-56"
        />
        <IconButton
          label={t.reset}
          onClick={() => onChange({ fg: null, bg: null })}
        >
          <RotateCcw />
        </IconButton>
      </div>

      <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
        <div className="flex flex-col gap-1">
          <Caption>{t.ratio}</Caption>
          <p
            className="font-mono text-5xl font-semibold tabular-nums tracking-tight"
            aria-live="polite"
          >
            {formatRatio(ratio)}
            <span className="text-2xl text-muted-foreground">:1</span>
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-2"
            >
              <span className="text-xs text-muted-foreground">{row.label}</span>
              <span className="flex gap-1.5">
                <Badge
                  label="AA"
                  pass={ratio >= row.aa}
                  passText={t.pass}
                  failText={t.fail}
                />
                {row.aaa !== null ? (
                  <Badge
                    label="AAA"
                    pass={ratio >= row.aaa}
                    passText={t.pass}
                    failText={t.fail}
                  />
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="flex flex-col gap-3 rounded-xl p-6 shadow-[inset_0_0_0_1px_rgba(128,128,128,0.25)] transition-colors motion-reduce:transition-none"
        style={{ backgroundColor: bg, color: fg }}
      >
        <p className="text-2xl font-semibold tracking-tight">
          {t.sampleHeading}
        </p>
        <p className="max-w-prose text-sm">{t.sampleBody}</p>
        <span
          className="inline-flex h-9 w-fit items-center rounded-lg border-2 px-4 text-sm font-medium"
          style={{ borderColor: fg }}
        >
          {t.sampleButton}
        </span>
      </div>

      <ToolButton variant="primary" onClick={suggest} className="w-fit">
        <Wand2 aria-hidden />
        {t.suggest}
      </ToolButton>
    </div>
  );
}

/** The pair as CSS with the measured ratio in a comment. */
export function contrastCode(fg: string, bg: string): CodeTab[] {
  const ratio = formatRatio(ratioOf(fg, bg));
  return [
    {
      id: "css",
      label: CODE_LABELS.css,
      code: [
        `/* Contrast ${ratio}:1 (WCAG 2.x) */`,
        ".text {",
        `  color: ${fg};`,
        `  background-color: ${bg};`,
        "}",
      ].join("\n"),
    },
  ];
}
