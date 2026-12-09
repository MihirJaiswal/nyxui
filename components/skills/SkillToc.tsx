"use client";

import { useEffect, useState } from "react";
import type { SkillHeading } from "@/lib/skills";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** "On this page" rail that highlights the section in view. */
export function SkillToc({
  headings,
}: {
  headings: SkillHeading[];
}): React.ReactElement {
  const t = useT();
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    let io: IntersectionObserver | null = null;

    // The body arrives after mount (it's fetched for Pro customers), so wait
    // for the headings to exist before observing them.
    const attach = (): boolean => {
      const elements = headings
        .map((h) => document.getElementById(h.id))
        .filter((el): el is HTMLElement => el !== null);
      if (elements.length === 0) return false;
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
            );
          if (visible[0]) setActiveId(visible[0].target.id);
        },
        { rootMargin: "-80px 0px -65% 0px" },
      );
      elements.forEach((el) => io?.observe(el));
      return true;
    };

    if (attach()) return () => io?.disconnect();

    const mo = new MutationObserver(() => {
      if (attach()) mo.disconnect();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, [headings]);

  return (
    <nav aria-label={t.skills.toc.heading}>
      <p className="mb-4 text-xs font-medium text-foreground">
        {t.skills.toc.heading}
      </p>
      <ul className="flex flex-col border-l border-border/60">
        {headings.map((h) => {
          const active = h.id === activeId;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1.5 pl-4 text-[13px] transition-colors",
                  active
                    ? "border-brand text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
