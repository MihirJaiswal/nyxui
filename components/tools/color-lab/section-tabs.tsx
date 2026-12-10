"use client";

import { useId, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Blend,
  Contrast,
  Eye,
  Hash,
  Palette,
  Shapes,
  SwatchBook,
} from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { SECTION_IDS, type SectionId } from "./data";

const ICONS: Record<SectionId, React.ComponentType<{ className?: string }>> = {
  formats: Hash,
  palette: Palette,
  harmonies: Shapes,
  gradient: Blend,
  contrast: Contrast,
  vision: Eye,
  theme: SwatchBook,
};

/** DOM ids shared by the tabs and the panel they control. */
export function tabId(id: SectionId): string {
  return `color-lab-tab-${id}`;
}
export const PANEL_ID = "color-lab-panel";

interface SectionTabsProps {
  value: SectionId;
  onChange: (id: SectionId) => void;
}

/** Scrollable tab strip (WAI-ARIA tabs, automatic activation). */
export function SectionTabs({
  value,
  onChange,
}: SectionTabsProps): React.ReactElement {
  const t = useT().tools.colorLab.sections;
  const reduce = useReducedMotion();
  const layoutId = useId();
  const refs = useRef<Partial<Record<SectionId, HTMLButtonElement | null>>>({});

  const go = (id: SectionId): void => {
    onChange(id);
    refs.current[id]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    const i = SECTION_IDS.indexOf(value);
    const n = SECTION_IDS.length;
    const target =
      e.key === "ArrowRight"
        ? SECTION_IDS[(i + 1) % n]
        : e.key === "ArrowLeft"
          ? SECTION_IDS[(i - 1 + n) % n]
          : e.key === "Home"
            ? SECTION_IDS[0]
            : e.key === "End"
              ? SECTION_IDS[n - 1]
              : null;
    if (target) {
      e.preventDefault();
      go(target);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={t.label}
      onKeyDown={onKeyDown}
      className="-mx-1 scrollbar-no flex gap-0.5 overflow-x-auto px-1 pb-1"
    >
      {SECTION_IDS.map((id) => {
        const Icon = ICONS[id];
        const active = id === value;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[id] = el;
            }}
            id={tabId(id)}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={PANEL_ID}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            className={cn(
              "relative flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0.15, duration: 0.35 }
                }
                className="absolute inset-0 rounded-lg bg-muted dark:bg-neutral-800"
              />
            ) : null}
            <Icon className="relative size-3.5" />
            <span className="relative">{t[id]}</span>
          </button>
        );
      })}
    </div>
  );
}
