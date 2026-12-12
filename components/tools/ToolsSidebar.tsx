"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowUpRight, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "@/components/i18n/link";
import { useT } from "@/components/i18n/I18nProvider";
import { SURFACE } from "@/components/global/surface";
import { siteLinks } from "@/lib/links";
import {
  useDismissOverlay,
  useSidebarCollapse,
} from "@/hooks/use-sidebar-collapse";
import { useSitePathname } from "@/components/i18n/use-site-pathname";
import {
  TOOL_COPY_KEY,
  TOOL_SLUGS,
  toolHref,
  type ToolSlug,
} from "@/lib/tools";
import { cn } from "@/lib/utils";
import { ToolArt } from "./ToolsGallery";
import { TOOL_ICONS } from "./tool-icons";

interface ToolsSidebarProps {
  /** The tool on screen; its card is marked as the current page. */
  current?: ToolSlug;
}

/**
 * The tool pages' left rail: a sticky panel, the same size and surface as
 * the playground's, holding a scrolling list of small tool cards.
 */
export function ToolsSidebar({
  current,
}: ToolsSidebarProps): React.ReactElement {
  const all = useT();
  const t = all.tools;
  const activeRef = useRef<HTMLAnchorElement>(null);
  const [isCollapsed, setIsCollapsed, settled, overlay] = useSidebarCollapse();
  const reduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setIsCollapsed(true), [setIsCollapsed]);
  useDismissOverlay(navRef, overlay && !isCollapsed, close, useSitePathname());

  // Bring the current tool into view when the page opens deep in the list.
  useEffect(() => {
    if (!isCollapsed) activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [isCollapsed]);

  return (
    <aside className="hidden shrink-0 lg:block">
      {/* On narrow screens only the 40px toggle takes up room; the open
          panel floats over the tool instead of squeezing it. */}
      <div className={cn("sticky top-16 py-4", overlay && "z-30 w-10")}>
        <motion.nav
          ref={navRef}
          aria-label={t.detail.breadcrumb}
          initial={false}
          animate={{
            height: isCollapsed ? 40 : "var(--content-h)",
            width: isCollapsed ? 40 : "var(--tools-sidebar-w, 320px)",
          }}
          transition={
            reduce || !settled
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 30, mass: 0.8 }
          }
          className={cn(
            SURFACE.card,
            "flex flex-col overflow-hidden xl:[--tools-sidebar-w:368px]",
            overlay && "absolute top-4 left-0",
          )}
        >
          <div
            className={cn(
              "flex h-10 shrink-0 items-center gap-1 pr-4",
              !isCollapsed && "border-b border-border/60",
            )}
          >
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label={
                isCollapsed
                  ? all.docs.sidebar.expand
                  : all.docs.sidebar.collapse
              }
              aria-expanded={!isCollapsed}
              className="flex size-10 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="size-3.5" />
              ) : (
                <PanelLeftClose className="size-3.5" />
              )}
            </button>
            {!isCollapsed && (
              <>
                <span className="flex-1 truncate font-mono text-11 tracking-widest text-muted-foreground uppercase">
                  {t.detail.breadcrumb}
                </span>
                <Link
                  href={siteLinks.tools}
                  className="group inline-flex shrink-0 items-center gap-1 rounded-md text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {t.detail.allTools}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              </>
            )}
          </div>
          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.ul
                key="tools-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.12,
                  delay: reduce ? 0 : 0.08,
                }}
                className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2 scrollbar-no"
              >
                {TOOL_SLUGS.map((slug) => (
                  <li key={slug}>
                    <SidebarToolCard
                      slug={slug}
                      active={slug === current}
                      ref={slug === current ? activeRef : undefined}
                    />
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>
    </aside>
  );
}

interface SidebarToolCardProps {
  slug: ToolSlug;
  active: boolean;
  ref?: React.Ref<HTMLAnchorElement>;
}

/** Thumbnail, icon and name: a small version of the gallery's ToolTile. */
function SidebarToolCard({
  slug,
  active,
  ref,
}: SidebarToolCardProps): React.ReactElement {
  const t = useT().tools;
  const Icon = TOOL_ICONS[slug];
  const meta = t[TOOL_COPY_KEY[slug]].meta;

  return (
    <Link
      ref={ref}
      href={toolHref(slug)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex flex-col gap-2 rounded-xl p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        active ? "bg-control-strong" : "hover:bg-control",
      )}
    >
      <div
        className={cn(SURFACE.frame, "aspect-2/1 rounded-lg after:rounded-lg")}
      >
        <ToolArt slug={slug} active={false} />
      </div>
      <span
        className={cn(
          "flex items-center gap-2 px-1 pb-0.5 text-sm font-medium tracking-tight transition-colors",
          active
            ? "text-foreground"
            : "text-muted-foreground group-hover:text-foreground",
        )}
      >
        <Icon
          aria-hidden
          className={cn(
            "size-3.5",
            active ? "text-brand" : "text-muted-foreground",
          )}
        />
        {meta.title}
      </span>
    </Link>
  );
}
