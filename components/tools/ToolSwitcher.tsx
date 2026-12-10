"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "@/components/i18n/link";
import { useT } from "@/components/i18n/I18nProvider";
import {
  TOOL_COPY_KEY,
  TOOL_SLUGS,
  toolHref,
  type ToolSlug,
} from "@/lib/tools";
import { cn } from "@/lib/utils";
import { TOOL_ICONS } from "./tool-icons";

/**
 * Jump between tools without going back to the index. Icons only until xl,
 * where the active tool also shows its name.
 */
export function ToolSwitcher({
  active,
  className,
}: {
  active: ToolSlug;
  className?: string;
}): React.ReactElement {
  const t = useT().tools;
  const reduce = useReducedMotion();
  return (
    <nav
      aria-label={t.detail.switchTool}
      className={cn(
        "flex max-w-full items-center gap-0.5 overflow-x-auto rounded-xl bg-muted p-1 scrollbar-no dark:bg-neutral-900/80",
        className,
      )}
    >
      {TOOL_SLUGS.map((slug) => {
        const Icon = TOOL_ICONS[slug];
        const title = t[TOOL_COPY_KEY[slug]].meta.title;
        const isActive = slug === active;
        return (
          <Link
            key={slug}
            href={toolHref(slug)}
            aria-current={isActive ? "page" : undefined}
            title={title}
            className={cn(
              "relative flex h-8 shrink-0 items-center gap-2 rounded-lg px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="tool-switcher-active"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0.15, duration: 0.4 }
                }
                className="absolute inset-0 rounded-lg bg-background smooth-shadow-ring-xs dark:bg-neutral-800"
              />
            ) : null}
            <Icon aria-hidden className="relative size-3.5" />
            <span
              className={cn(
                "relative",
                isActive ? "hidden sm:inline" : "sr-only",
              )}
            >
              {title}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
