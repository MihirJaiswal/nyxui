"use client";

import { Globe, KeyRound, RefreshCw, ScrollText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

interface Tile {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Grid placement; identical in both panes. */
  span: string;
  visual: boolean;
}

const TILES: ReadonlyArray<Tile> = [
  {
    title: "Realtime sync",
    description: "Every edit lands everywhere at once.",
    icon: RefreshCw,
    span: "col-span-2",
    visual: true,
  },
  {
    title: "Edge cache",
    description: "Served from 300 regions.",
    icon: Globe,
    span: "row-span-2",
    visual: true,
  },
  {
    title: "Audit log",
    description: "Who changed what.",
    icon: ScrollText,
    span: "",
    visual: false,
  },
  {
    title: "SSO",
    description: "SAML and OIDC.",
    icon: KeyRound,
    span: "",
    visual: false,
  },
];

/** Per-tile craft decisions: the only thing that differs between panes. */
interface TileStyle {
  /** Padding class and its px value (the px drives the guide overlay). */
  pad: string;
  padPx: number;
  outer: string;
  inner: string;
  extra?: string;
}

const BEFORE_STYLES: ReadonlyArray<TileStyle> = [
  {
    pad: "p-3",
    padPx: 12,
    outer: "rounded-xl",
    inner: "rounded-xl",
    extra: "mb-2",
  },
  { pad: "p-5", padPx: 20, outer: "rounded-2xl", inner: "rounded-2xl" },
  { pad: "p-4", padPx: 16, outer: "rounded-xl", inner: "rounded-xl" },
  { pad: "p-6", padPx: 24, outer: "rounded-lg", inner: "rounded-lg" },
];

/** rounded-3xl (24) minus p-4 (16) = rounded-lg (8) for nested visuals. */
const AFTER_STYLE: TileStyle = {
  pad: "p-4",
  padPx: 16,
  outer: "rounded-3xl",
  inner: "rounded-lg",
};

function Visual({
  tile,
  radius,
}: {
  tile: Tile;
  radius: string;
}): React.ReactElement {
  const Icon = tile.icon;
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 items-center justify-center bg-white dark:bg-neutral-800",
        radius,
      )}
    >
      {tile.span === "col-span-2" ? (
        <div className="flex w-3/5 flex-col gap-1.5">
          {[100, 72, 86].map((w) => (
            <span
              key={w}
              className="h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      ) : (
        <Icon className="size-6 text-neutral-400 dark:text-neutral-500" />
      )}
    </div>
  );
}

function Bento({
  tick,
  styleFor,
  textGap,
}: {
  tick: number;
  styleFor: (i: number) => TileStyle;
  textGap: (i: number) => string;
}): React.ReactElement {
  const guides = tick % 2 === 1;

  return (
    <div className="@container relative flex size-full items-center justify-center overflow-hidden bg-white px-5 pt-10 pb-5 dark:bg-neutral-950">
      <div className="grid h-72 w-full max-w-lg grid-cols-2 grid-rows-3 gap-3 @md:h-64 @md:grid-cols-3 @md:grid-rows-2">
        {TILES.map((tile, i) => {
          const s = styleFor(i);
          const Icon = tile.icon;
          return (
            <article
              key={tile.title}
              className={cn(
                "relative flex min-h-0 flex-col bg-neutral-100 dark:bg-neutral-900",
                tile.span,
                s.pad,
                s.outer,
                s.extra,
              )}
            >
              {tile.visual ? (
                <Visual tile={tile} radius={s.inner} />
              ) : (
                <Icon className="size-4 text-neutral-500 dark:text-neutral-400" />
              )}
              <div
                className={cn(
                  "flex flex-col gap-0.5",
                  textGap(i),
                  !tile.visual && "mt-auto",
                )}
              >
                <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {tile.title}
                </p>
                <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                  {tile.description}
                </p>
              </div>
              {/* Padding guide: shows each tile's inset on alternate ticks. */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 motion-reduce:transition-none",
                  guides ? "opacity-100" : "opacity-0",
                )}
                style={{
                  boxShadow: `inset 0 0 0 ${s.padPx}px rgb(236 72 153 / 0.22)`,
                }}
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}

const BEFORE_TEXT_GAP = ["mt-2", "mt-4", "mt-3", "mt-1"] as const;

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Bento
      tick={tick}
      styleFor={(i) => BEFORE_STYLES[i] ?? AFTER_STYLE}
      textGap={(i) => BEFORE_TEXT_GAP[i] ?? "mt-2"}
    />
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Bento tick={tick} styleFor={() => AFTER_STYLE} textGap={() => "mt-3"} />
  );
}

export const spacingAndLayoutExample: SkillExample = {
  Before,
  After,
  caption:
    "A feature bento. Pink overlays reveal each tile's padding on alternate beats.",
  rules: [
    "One padding (16px) on every tile; vary the span, never the inset",
    "One gap on both axes, no stray child margins",
    "Nested radius: 24px outer minus 16px padding = 8px inner",
    "Fixed row heights so spans and text edges line up",
  ],
  controls: ["play"],
};
