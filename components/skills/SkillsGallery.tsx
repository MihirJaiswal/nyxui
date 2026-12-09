"use client";

import { useId, useState } from "react";
import Link from "@/components/i18n/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ProBadge } from "@/components/components/gallery/ProBadge";
import { Band } from "@/components/skills/Band";
import { SkillExamplePreview } from "@/components/skills/SkillExample";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

export interface GallerySkill {
  slug: string;
  href: string;
  title: string;
  summary: string;
  tags: string[];
  category: string;
  number: number;
  free: boolean;
}

interface SkillsGalleryProps {
  skills: GallerySkill[];
  categories: readonly string[];
}

const ALL = "All";
const FREE = "Free";

/**
 * Card surface, identical to ComponentCard on the components gallery.
 * --glass-shadow carries no hairline, so the muted border is the only edge.
 */
const CARD =
  // eslint-disable-next-line no-restricted-syntax -- deliberate parity with ComponentCard
  "group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-muted bg-card p-3 shadow-glass transition-colors duration-200 hover:bg-card/80 hover:shadow-glass-lg has-focus-visible:ring-2 has-focus-visible:ring-brand dark:bg-border/30";

/** Filterable grid of skill cards with live "with skill" previews. */
export function SkillsGallery({
  skills,
  categories,
}: SkillsGalleryProps): React.ReactElement {
  const t = useT();
  const copy = t.skills.gallery;
  const [active, setActive] = useState<string>(ALL);
  const reduce = useReducedMotion();
  const pillId = useId();

  const matches = (s: GallerySkill, name: string): boolean =>
    name === ALL || (name === FREE ? s.free : s.category === name);
  const filters = [ALL, FREE, ...categories].map((name) => ({
    name,
    count: skills.filter((s) => matches(s, name)).length,
  }));
  const visible = skills.filter((s) => matches(s, active));
  // Filter values stay English (they match skill data); only labels change.
  const labels: Record<string, string> = {
    [ALL]: copy.filters.all,
    [FREE]: copy.filters.free,
    Motion: copy.filters.motion,
    Visual: copy.filters.visual,
    "Product UI": copy.filters.productUi,
  };

  return (
    <section aria-label={copy.ariaLabel}>
      <Band
        as="div"
        className="sticky top-13 z-20 bg-background/85 backdrop-blur-lg"
        innerClassName="px-6 py-3 sm:px-10 md:px-12"
      >
        <div
          role="tablist"
          aria-label={copy.filterAriaLabel}
          className="flex gap-1 overflow-x-auto [scrollbar-width:none]"
        >
          {filters.map(({ name }) => {
            const selected = name === active;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(name)}
                className={cn(
                  "relative shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={pillId}
                    className="absolute inset-0 rounded-full bg-foreground/[0.07]"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 36 }
                    }
                  />
                )}
                <span className="relative">{labels[name] ?? name}</span>
              </button>
            );
          })}
        </div>
      </Band>

      <Band as="div" innerClassName="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Same card language as the components gallery (ComponentCard):
            a glass panel with a lifted shadow, the preview in an inset well. */}
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {visible.map((skill) => (
            <li key={skill.slug}>
              {/* A div, not a Link: demos contain their own <a>s, and anchors
                  can't nest. The title's link stretches over the whole card. */}
              <div className={CARD}>
                <div className="flex items-center justify-between gap-2 px-2 pb-2">
                  <h2 className="font-medium text-card-foreground">
                    <Link
                      href={skill.href}
                      className="outline-none after:absolute after:inset-0 after:z-20 after:rounded-[20px]"
                    >
                      {skill.title}
                    </Link>
                  </h2>
                  {/* Same marker as Pro blocks; sits above the card link. */}
                  {skill.free ? (
                    <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {copy.freeBadge}
                    </span>
                  ) : (
                    <span className="relative z-30 flex shrink-0 items-center p-1">
                      <ProBadge label={copy.proBadge} />
                    </span>
                  )}
                </div>

                <div className="inset-ring-shadow relative overflow-hidden rounded-2xl border border-background bg-background after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:shadow-[inset_0_0_0.1px_var(--preview-inset),inset_0_1px_1px_var(--preview-inset)]">
                  <SkillExamplePreview slug={skill.slug} scale={0.6} />
                </div>

                <div className="flex items-start justify-between gap-3 px-2 pt-3 pb-1">
                  <p className="text-sm leading-6 text-muted-foreground">
                    {skill.summary}
                  </p>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </section>
  );
}
