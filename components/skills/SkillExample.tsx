"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Check, Pause, Play, ZoomIn, ZoomOut } from "lucide-react";
import { Band } from "@/components/skills/Band";
import { skillExamples } from "@/components/skills/examples";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const TICK_MS = 1600;
/** Matches the frame panes (h-96). */
const PANE_HEIGHT = 384;

/** Steps a counter while `enabled` and the element is on screen. */
function useTicker(enabled: boolean): {
  ref: React.RefObject<HTMLDivElement | null>;
  tick: number;
} {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled || !inView) return;
    const id = window.setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => window.clearInterval(id);
  }, [enabled, inView]);

  return { ref, tick };
}

function ControlButton({
  onClick,
  pressed,
  children,
}: {
  onClick: () => void;
  pressed: boolean;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className="inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none aria-pressed:text-foreground"
    >
      {children}
    </button>
  );
}

/**
 * The live demo on a skill page: "without skill / with skill" side by side,
 * or, for a showcase skill (no Before), the effect alone at full width.
 */
export function SkillExampleFrame({
  slug,
  heading,
  headingId,
}: {
  slug: string;
  heading?: string;
  /** For aria-labelledby on the surrounding section. */
  headingId?: string;
}): React.ReactElement | null {
  const copy = useT().skills.example;
  const example = skillExamples[slug];
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const animated = example?.controls.includes("play") ?? false;
  const { ref, tick } = useTicker(animated && playing && !reduce);

  if (!example) return null;
  const { Before, After } = example;
  const title =
    heading ?? (Before ? copy.headingCompare : copy.headingShowcase);

  return (
    <div ref={ref}>
      <Band
        as="div"
        innerClassName="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-6 pt-12 pb-6 sm:px-10 md:px-12"
      >
        <div className="min-w-0">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-brand uppercase">
            {copy.eyebrow}
          </p>
          <h2
            id={headingId}
            className="text-xl font-medium tracking-tight text-foreground"
          >
            {title}
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted-foreground">
            {example.caption}
          </p>
        </div>
        <div className="flex items-center gap-0.5 rounded-full bg-foreground/[0.04] p-0.5 empty:hidden">
          {animated && !reduce && (
            <ControlButton
              onClick={() => setPlaying((p) => !p)}
              pressed={!playing}
            >
              {playing ? (
                <Pause className="size-3.5" />
              ) : (
                <Play className="size-3.5" />
              )}
              {playing ? copy.pause : copy.play}
            </ControlButton>
          )}
          {example.controls.includes("zoom") && (
            <ControlButton
              onClick={() => setZoomed((z) => !z)}
              pressed={zoomed}
            >
              {zoomed ? (
                <ZoomOut className="size-3.5" />
              ) : (
                <ZoomIn className="size-3.5" />
              )}
              {zoomed ? copy.resetZoom : copy.zoomEdge}
            </ControlButton>
          )}
        </div>
      </Band>

      {!Before ? (
        <Band as="div">
          <figure className="relative h-[28rem] overflow-hidden">
            <After tick={tick} zoomed={zoomed} />
          </figure>
        </Band>
      ) : (
        <Band as="div" innerClassName="grid grid-cols-1 md:grid-cols-2">
          {[
            {
              key: "before",
              label: copy.withoutSkill,
              Pane: Before,
              good: false,
            },
            { key: "after", label: copy.withSkill, Pane: After, good: true },
          ].map(({ key, label, Pane, good }) => (
            <figure
              key={key}
              className={cn(
                "flex flex-col",
                good
                  ? ""
                  : "border-b border-border/60 md:border-r md:border-b-0",
              )}
            >
              <figcaption
                className={cn(
                  "flex h-10 items-center gap-2 border-b border-border/60 px-4 font-mono text-[10px] tracking-widest uppercase sm:px-5",
                  good ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full",
                    good
                      ? "bg-brand ring-3 ring-brand/20"
                      : "bg-neutral-400 dark:bg-neutral-500",
                  )}
                />
                {label}
              </figcaption>
              <div className="relative h-96 overflow-hidden">
                <Pane tick={tick} zoomed={zoomed} />
              </div>
            </figure>
          ))}
        </Band>
      )}

      <Band as="div">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 px-6 py-6 sm:grid-cols-2 sm:px-10 md:px-12">
          {example.rules.map((rule) => (
            <li
              key={rule}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              {rule}
            </li>
          ))}
        </ul>
      </Band>
    </div>
  );
}

/** The "with skill" pane alone, for gallery cards. Decorative. */
export function SkillExamplePreview({
  slug,
  className,
  scale = 0.75,
}: {
  slug: string;
  className?: string;
  /** The pane renders at frame size (384px tall) and is scaled down by this. */
  scale?: number;
}): React.ReactElement | null {
  const example = skillExamples[slug];
  const reduce = useReducedMotion();
  const animated = example?.controls.includes("play") ?? false;
  const { ref, tick } = useTicker(animated && !reduce);

  if (!example) return null;
  const { After } = example;

  return (
    <div
      ref={ref}
      aria-hidden
      inert
      className={cn(
        "pointer-events-none relative overflow-hidden select-none",
        className,
      )}
      style={{ height: PANE_HEIGHT * scale }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: `${100 / scale}%`,
          height: PANE_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <After tick={tick} zoomed={false} />
      </div>
    </div>
  );
}
