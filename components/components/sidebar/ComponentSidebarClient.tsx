"use client";

import React from "react";
import { useSitePathname } from "@/components/i18n/use-site-pathname";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useHoverTick } from "@/hooks/use-hover-tick";
import {
  useDismissOverlay,
  useSidebarCollapse,
} from "@/hooks/use-sidebar-collapse";
import {
  PreviewHoverCard,
  SIDEBAR_PREVIEW_OPEN_DELAY_MS,
  SIDEBAR_PREVIEW_SIDE_OFFSET_PX,
  usePreviewHover,
  resolveSidebarPreview,
} from "@/lib/sidebar-preview";
import { SidebarItem } from "./SidebarItem";
import { SidebarSection } from "./SidebarSection";
import type {
  CategoryItem,
  ComponentSidebarClientProps,
} from "@/types/sidebar";
import { useT } from "@/components/i18n/I18nProvider";
import { SURFACE } from "@/components/global/surface";
import { cn } from "@/lib/utils";

function groupItems(
  items: CategoryItem[],
  fallbackCategory: string,
): [string, CategoryItem[]][] {
  const grouped = new Map<string, CategoryItem[]>();

  for (const item of items) {
    const category = item.category ?? fallbackCategory;
    const existing = grouped.get(category) ?? [];
    existing.push(item);
    grouped.set(category, existing);
  }

  return Array.from(grouped.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export function ComponentSidebarClient({
  gettingStartedSection,
  componentItems,
  templateItems = [],
  blockItems = [],
  type = "components",
}: ComponentSidebarClientProps) {
  const t = useT();
  const currentPath = useSitePathname();
  const [isCollapsed, setIsCollapsed, settled, overlay] = useSidebarCollapse();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const close = React.useCallback(() => setIsCollapsed(true), [setIsCollapsed]);
  useDismissOverlay(panelRef, overlay && !isCollapsed, close, currentPath);
  const activeItemRef = React.useRef<HTMLAnchorElement | null>(null);
  const hoverTick = useHoverTick();
  const hover = usePreviewHover(SIDEBAR_PREVIEW_OPEN_DELAY_MS);

  const groupedComponents = React.useMemo(
    () => groupItems(componentItems, t.docs.breadcrumbs.components),
    [componentItems, t],
  );
  const groupedTemplates = React.useMemo(
    () => groupItems(templateItems, t.docs.breadcrumbs.templates),
    [templateItems, t],
  );
  const groupedBlocks = React.useMemo(
    () => groupItems(blockItems, t.docs.breadcrumbs.blocks),
    [blockItems, t],
  );

  const lastVisibleHref = React.useMemo(() => {
    const lastGettingStarted = gettingStartedSection.items.at(-1)?.href;
    const lastTemplate =
      templateItems.length > 0
        ? groupedTemplates.at(-1)?.[1].at(-1)?.href
        : undefined;
    const lastComponent =
      type === "components" && groupedComponents.length > 0
        ? groupedComponents.at(-1)?.[1].at(-1)?.href
        : undefined;
    const lastBlock =
      type === "blocks" && groupedBlocks.length > 0
        ? groupedBlocks.at(-1)?.[1].at(-1)?.href
        : undefined;

    return lastBlock ?? lastComponent ?? lastTemplate ?? lastGettingStarted;
  }, [
    gettingStartedSection,
    groupedTemplates,
    templateItems.length,
    type,
    groupedComponents,
    groupedBlocks,
  ]);

  React.useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: "center" });
  }, []);

  const renderSectionItems = (items: CategoryItem[]) =>
    items.map((item, index) => (
      <SidebarItem
        key={item.href}
        item={item}
        index={index}
        isActive={currentPath === item.href}
        isLast={item.href === lastVisibleHref}
        activeItemRef={activeItemRef}
        onHoverTick={hoverTick}
      />
    ));

  return (
    <motion.div
      ref={panelRef}
      {...hover.listProps}
      initial={false}
      animate={{
        height: isCollapsed ? 40 : "var(--content-h)",
        width: isCollapsed ? 40 : "var(--sidebar-expanded-w, 250px)",
      }}
      transition={
        settled
          ? { type: "spring", stiffness: 380, damping: 30, mass: 0.8 }
          : { duration: 0 }
      }
      className={cn(
        "overflow-hidden xl:[--sidebar-expanded-w:288px]",
        SURFACE.card,
        overlay && "absolute top-0 left-0",
      )}
    >
      <div className="flex h-full flex-col">
        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={
            isCollapsed ? t.docs.sidebar.expand : t.docs.sidebar.collapse
          }
          className="flex h-10 w-10 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-brand"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="size-3.5" />
          ) : (
            <PanelLeftClose className="size-3.5" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {!isCollapsed && (
            <motion.div
              key="sidebar-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, delay: isCollapsed ? 0 : 0.08 }}
              className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 scrollbar-no"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.02 } },
                }}
                className="space-y-1 hide-scrollbar"
              >
                <SidebarSection title={gettingStartedSection.title}>
                  {renderSectionItems(gettingStartedSection.items)}
                </SidebarSection>

                {templateItems.length > 0 &&
                  groupedTemplates.map(([category, items]) => (
                    <SidebarSection key={category} title={category}>
                      {renderSectionItems(items)}
                    </SidebarSection>
                  ))}

                {type === "components" &&
                  groupedComponents.map(([category, items]) => (
                    <SidebarSection key={category} title={category}>
                      {renderSectionItems(items)}
                    </SidebarSection>
                  ))}

                {type === "blocks" &&
                  groupedBlocks.map(([category, items]) => (
                    <SidebarSection key={category} title={category}>
                      {renderSectionItems(items)}
                    </SidebarSection>
                  ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <PreviewHoverCard
        controller={hover}
        resolve={resolveSidebarPreview}
        sideOffset={SIDEBAR_PREVIEW_SIDE_OFFSET_PX}
      />
    </motion.div>
  );
}
