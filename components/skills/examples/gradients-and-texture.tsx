"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/** Seamless fractal-noise tile, desaturated. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

interface Blob {
  /** Placement of the blob box inside the pane. */
  className: string;
  /** OKLCH channels "L C H" plus peak alpha, per theme. */
  light: [string, number];
  dark: [string, number];
  /** Drift offsets (px) for even and odd ticks. */
  drift: [{ x: number; y: number }, { x: number; y: number }];
}

const BLOBS: ReadonlyArray<Blob> = [
  {
    // Indigo key light, top left.
    className: "-top-1/3 -left-1/4 h-full w-[85%]",
    light: ["0.78 0.16 280", 0.9],
    dark: ["0.58 0.22 280", 1],
    drift: [
      { x: 0, y: 0 },
      { x: 28, y: 18 },
    ],
  },
  {
    // Cyan fill, top right.
    className: "-top-1/3 -right-1/4 h-[85%] w-[70%]",
    light: ["0.86 0.12 200", 0.9],
    dark: ["0.72 0.14 200", 0.7],
    drift: [
      { x: 0, y: 0 },
      { x: -24, y: 22 },
    ],
  },
  {
    // Magenta, bottom right.
    className: "-right-[15%] -bottom-1/2 h-full w-[85%]",
    light: ["0.8 0.17 345", 0.85],
    dark: ["0.62 0.23 345", 0.85],
    drift: [
      { x: 0, y: 0 },
      { x: -30, y: -14 },
    ],
  },
  {
    // A small warm accent so the palette isn't all cool.
    className: "-bottom-1/3 left-[5%] h-[60%] w-[45%]",
    light: ["0.88 0.12 70", 0.8],
    dark: ["0.75 0.15 60", 0.5],
    drift: [
      { x: 0, y: 0 },
      { x: 18, y: -16 },
    ],
  },
];

function radial([lch, alpha]: [string, number]): string {
  return `radial-gradient(closest-side in oklch, oklch(${lch} / ${alpha}), oklch(${lch} / 0))`;
}

function CardBody({ glass }: { glass: boolean }): React.ReactElement {
  return (
    <>
      <p
        className={cn(
          "text-xs",
          glass
            ? "font-mono tracking-[0.1em] text-neutral-600 uppercase dark:text-neutral-400"
            : "text-white/70",
        )}
      >
        Q3 launch
      </p>
      <p
        className={cn(
          "mt-2 text-xl font-semibold",
          glass
            ? "font-medium tracking-[-0.02em] text-neutral-950 dark:text-neutral-50"
            : "text-white",
        )}
      >
        Ship the new{" "}
        {glass ? (
          // Gradient text, interpolated in OKLCH so the middle stays vivid.
          <span className="bg-[linear-gradient(in_oklch_90deg,oklch(0.55_0.22_280),oklch(0.6_0.24_345))] bg-clip-text text-transparent dark:bg-[linear-gradient(in_oklch_90deg,oklch(0.8_0.13_270),oklch(0.8_0.14_345))]">
            canvas
          </span>
        ) : (
          "canvas"
        )}
      </p>
      <p
        className={cn(
          "mt-1 text-sm",
          glass ? "text-neutral-600 dark:text-neutral-400" : "text-white/80",
        )}
      >
        Multiplayer editing, now four times faster.
      </p>
      <span
        className={cn(
          "mt-5 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium",
          glass
            ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
            : "bg-white/30 text-white",
        )}
      >
        Read the changelog
        <ArrowRight className="size-3.5" />
      </span>
    </>
  );
}

function Before(): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-br from-purple-600 to-pink-500 p-6">
      <div className="w-full max-w-72 rounded-xl border border-white/30 bg-white/20 p-6 backdrop-blur-sm">
        <CardBody glass={false} />
      </div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate flex size-full items-center justify-center overflow-hidden bg-[oklch(0.975_0.005_280)] p-6 dark:bg-[oklch(0.14_0.012_280)]">
      {/* Mesh: soft radial light sources, moved with transform only. */}
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          aria-hidden
          className={cn("pointer-events-none absolute -z-10", b.className)}
          animate={reduce ? b.drift[0] : b.drift[tick % 2]}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 1.6, ease: [0.65, 0, 0.35, 1] }
          }
        >
          <div
            className="size-full dark:hidden"
            style={{ backgroundImage: radial(b.light) }}
          />
          <div
            className="hidden size-full dark:block"
            style={{ backgroundImage: radial(b.dark) }}
          />
        </motion.div>
      ))}

      {/* Vignette pulls the eye to the centre and hides the blob edges. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_55%,oklch(0.975_0.005_280/0.35))] dark:bg-[radial-gradient(ellipse_at_center,transparent_55%,oklch(0.14_0.012_280/0.55))]"
      />

      {/* Grain dithers banding and adds tooth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-35 mix-blend-overlay dark:opacity-25"
        style={{ backgroundImage: GRAIN, backgroundSize: "160px 160px" }}
      />

      {/* Gradient border: a 1px wrapper whose gradient is brightest where light hits. */}
      <div className="w-full max-w-72 rounded-2xl bg-gradient-to-b from-white via-white/40 to-white/20 p-px dark:from-white/30 dark:via-white/10 dark:to-white/[0.03]">
        <div className="relative overflow-hidden rounded-[15px] bg-white/45 p-6 backdrop-blur-xl backdrop-saturate-150 dark:bg-neutral-950/40">
          {/* Soft light pooling at the top edge of the glass. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-white/60 blur-2xl dark:bg-white/10"
          />
          <div className="relative">
            <CardBody glass />
          </div>
        </div>
      </div>
    </div>
  );
}

export const gradientsAndTextureExample: SkillExample = {
  Before,
  After,
  caption: "A launch card floating over a hero background.",
  rules: [
    "Low-chroma radial mesh interpolated in OKLCH, not a 2-stop slab",
    "Grain overlay at 30% to dither banding",
    "Glass: tint, 24px blur, saturate, and a gradient 1px border lit from above",
    "Gradient text in OKLCH so the midpoint stays vivid",
    "Blobs drift with transform only; still under reduced motion",
  ],
  controls: ["play"],
};
