"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { Band } from "@/components/skills/Band";
import { useT } from "@/components/i18n/I18nProvider";
import {
  TOOL_COPY_KEY,
  TOOL_OUTPUTS,
  toolHref,
  type ToolSlug,
} from "@/lib/tools";
import { TOOL_ICONS } from "./tool-icons";
import { cn } from "@/lib/utils";

interface ToolsGalleryProps {
  slugs: readonly ToolSlug[];
}

/** Grid of tool cards, each with a small live illustration of the tool. */
export function ToolsGallery({ slugs }: ToolsGalleryProps): React.ReactElement {
  return (
    <Band innerClassName="px-6 py-10 sm:px-10 md:px-12">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.map((slug, i) => (
          <li key={slug}>
            <ToolTile slug={slug} index={i} />
          </li>
        ))}
      </ul>
    </Band>
  );
}

interface ToolTileProps {
  slug: ToolSlug;
  /** Position in the grid, for the staggered entrance. */
  index: number;
  /** Smaller type and no output chips (the "more tools" row). */
  compact?: boolean;
}

/** A tool card: illustration, name, summary and what it exports. */
export function ToolTile({
  slug,
  index,
  compact,
}: ToolTileProps): React.ReactElement {
  const t = useT().tools;
  const Icon = TOOL_ICONS[slug];
  const meta = t[TOOL_COPY_KEY[slug]].meta;
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <Link
        href={toolHref(slug)}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-muted bg-card p-3 shadow-glass transition-colors duration-200 hover:bg-card/80 hover:shadow-glass-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-border/30"
      >
        <div className="inset-ring-shadow relative aspect-16/10 overflow-hidden rounded-2xl border border-background bg-background after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:shadow-[inset_0_0_0.1px_var(--preview-inset),inset_0_1px_1px_var(--preview-inset)]">
          <ToolArt slug={slug} active={hovered && !reduce} />
        </div>
        <div
          className={cn(
            "flex flex-1 flex-col gap-1.5 px-2 pb-2",
            compact ? "pt-3" : "pt-3.5",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              className={cn(
                "flex items-center gap-2 font-medium tracking-tight text-foreground",
                compact ? "text-sm" : "text-base",
              )}
            >
              <span className="flex size-6 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:text-brand dark:bg-neutral-800">
                <Icon aria-hidden className="size-3.5" />
              </span>
              {meta.title}
            </h2>
            <ArrowUpRight
              aria-hidden
              className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
            />
          </div>
          <p
            className={cn(
              "text-muted-foreground",
              compact ? "text-xs leading-5" : "text-sm leading-6",
            )}
          >
            {meta.summary}
          </p>
          {compact ? null : (
            <ul className="mt-auto flex flex-wrap gap-1 pt-2">
              {TOOL_OUTPUTS[slug].map((out) => (
                <li
                  key={out}
                  className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground dark:bg-neutral-800/80"
                >
                  {out}
                </li>
              ))}
            </ul>
          )}
          <span className="sr-only">{t.index.open}</span>
        </div>
      </Link>
    </motion.div>
  );
}

const SPRING = { type: "spring", bounce: 0.2, duration: 0.7 } as const;

/** A tiny, decorative take on each tool. Animates while the card is hovered. */
export function ToolArt({
  slug,
  active,
}: {
  slug: ToolSlug;
  active: boolean;
}): React.ReactElement {
  switch (slug) {
    case "box-shadow-generator":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-neutral-200"
        >
          <motion.div
            animate={{
              y: active ? -6 : 0,
              boxShadow: active
                ? "0 1px 2px rgba(0,0,0,0.06), 0 6px 12px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.14)"
                : "0 1px 2px rgba(0,0,0,0.06), 0 3px 6px rgba(0,0,0,0.06), 0 10px 20px rgba(0,0,0,0.08)",
            }}
            transition={SPRING}
            className="flex h-1/2 w-1/2 flex-col gap-2 rounded-2xl bg-white p-4"
          >
            <span className="h-2 w-1/2 rounded-full bg-neutral-200" />
            <span className="h-2 w-3/4 rounded-full bg-neutral-100" />
            <span className="h-2 w-2/3 rounded-full bg-neutral-100" />
          </motion.div>
        </div>
      );
    case "mesh-gradient-generator":
      return (
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden bg-[#1b1033]"
        >
          {[
            { c: "#ff6b3d", x: "15%", y: "20%", dx: 30, dy: 20 },
            { c: "#7b5cff", x: "75%", y: "25%", dx: -25, dy: 30 },
            { c: "#00c2ff", x: "45%", y: "85%", dx: 20, dy: -25 },
            { c: "#ff3d9a", x: "85%", y: "80%", dx: -30, dy: -15 },
          ].map((b) => (
            <motion.span
              key={b.c}
              animate={{ x: active ? b.dx : 0, y: active ? b.dy : 0 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
              className="absolute size-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-2xl"
              style={{ left: b.x, top: b.y, backgroundColor: b.c }}
            />
          ))}
        </div>
      );
    case "css-pattern-generator":
      return (
        <div aria-hidden className="absolute inset-0 bg-neutral-950">
          <motion.div
            animate={{ backgroundSize: active ? "14px 14px" : "20px 20px" }}
            transition={SPRING}
            className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] mask-[radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,120,60,0.35),transparent)]" />
        </div>
      );
    case "clip-path-generator":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-neutral-950"
        >
          <motion.div
            animate={{
              clipPath: active
                ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                : "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 50% 100%, 0% 75%, 0% 75%, 0% 25%, 0% 25%, 50% 0%)",
              rotate: active ? 18 : 0,
            }}
            transition={SPRING}
            className="size-3/5 bg-[linear-gradient(135deg,#ff8a3d,#ff3d77_50%,#7b5cff)]"
          />
        </div>
      );
    case "svg-line-drawing-animation":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-neutral-950"
        >
          <svg viewBox="0 0 200 120" className="h-3/4 w-3/4">
            <motion.path
              d="M10 80 C 30 20, 55 20, 65 60 S 95 110, 110 60 S 140 5, 160 40 S 185 90, 192 50"
              fill="none"
              stroke="url(#tools-line)"
              strokeWidth={4}
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: active ? [0, 1] : 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="tools-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ff8a3d" />
                <stop offset="1" stopColor="#ffd2b0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    case "color-converter":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center gap-1.5 bg-neutral-950 px-6"
        >
          {[
            "#3b0f05",
            "#7a2410",
            "#c2421b",
            "#ff6b3d",
            "#ff9a72",
            "#ffc8b0",
            "#fff0e9",
          ].map((c, i) => (
            <motion.span
              key={c}
              animate={{ y: active ? (i % 2 ? -10 : 10) : 0 }}
              transition={{ ...SPRING, delay: i * 0.03 }}
              className={cn("h-1/2 flex-1 rounded-lg")}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      );
    case "glassmorphism-generator":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[repeating-linear-gradient(135deg,#ff6b3d_0_12px,#fff1e8_12px_24px,#171717_24px_36px)]"
        >
          <motion.div
            animate={{ x: active ? 18 : -18, rotate: active ? 4 : -4 }}
            transition={SPRING}
            className="h-1/2 w-3/5 rounded-[28px] bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_0_0_1px_rgba(255,255,255,0.35),0_20px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md backdrop-saturate-150"
          />
        </div>
      );
  }
}
