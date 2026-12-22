"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { useRouter } from "next/navigation";
import {
  Blocks,
  Box,
  FileText,
  Gauge,
  Home,
  LayoutTemplate,
  Play,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { componentsData, type Block, type Component } from "@/registry/Data";
import { itemHref, siteLinks } from "@/lib/links";
import { localizeHref } from "@/lib/i18n/config";
import { useLocale, useT } from "@/components/i18n/I18nProvider";
import type { Messages } from "@/lib/i18n/messages";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";

type CommandSection = "Pages" | "Components" | "Blocks" | "Templates";

interface CommandEntry {
  id: string;
  section: CommandSection;
  title: string;
  description?: string;
  href: string;
  keywords: string;
  icon: ComponentType<{ className?: string }>;
}

/** Fixed page shortcuts; titles read from the dictionary at render time. */
function getStaticCommands(t: Messages): CommandEntry[] {
  const pages = t.global.commandPalette.pages;
  return [
    {
      id: "home",
      section: "Pages",
      title: pages.home.title,
      description: pages.home.description,
      href: siteLinks.home,
      keywords: "home landing index",
      icon: Home,
    },
    {
      id: "components",
      section: "Pages",
      title: pages.components.title,
      description: pages.components.description,
      href: siteLinks.components,
      keywords: "ui components library",
      icon: Box,
    },
    {
      id: "blocks",
      section: "Pages",
      title: pages.blocks.title,
      description: pages.blocks.description,
      href: siteLinks.blocks,
      keywords: "blocks sections layout",
      icon: Blocks,
    },
    {
      id: "templates",
      section: "Pages",
      title: pages.templates.title,
      description: pages.templates.description,
      href: siteLinks.templates,
      keywords: "templates starters pages",
      icon: LayoutTemplate,
    },
    {
      id: "skills",
      section: "Pages",
      title: pages.skills.title,
      description: pages.skills.description,
      href: siteLinks.skills,
      keywords: "skills agent claude code cursor ai SKILL.md",
      icon: Sparkles,
    },
    {
      id: "tools",
      section: "Pages",
      title: pages.tools.title,
      description: pages.tools.description,
      href: siteLinks.tools,
      keywords:
        "tools generator box shadow mesh gradient background pattern clip path svg line draw color contrast palette",
      icon: Wrench,
    },
    {
      id: "score",
      section: "Pages",
      title: t.global.score.title,
      description: t.global.score.description,
      href: siteLinks.score,
      keywords: "score my site design checker audit review rate website",
      icon: Gauge,
    },
    {
      id: "playground",
      section: "Pages",
      title: pages.playground.title,
      description: pages.playground.description,
      href: siteLinks.playground,
      keywords: "playground editor preview code customize",
      icon: Play,
    },
    {
      id: "docs",
      section: "Pages",
      title: pages.docs.title,
      description: pages.docs.description,
      href: siteLinks.docs,
      keywords: "documentation guide install usage",
      icon: FileText,
    },
  ];
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function itemKeywords(
  slug: string,
  item: Component | Block,
  section: string,
): string {
  return normalize(
    [slug, item.title, item.description, section, ...item.tags].join(" "),
  );
}

export const CommandPalette = ({
  hideTrigger = false,
}: {
  hideTrigger?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const locale = useLocale();
  const t = useT();

  // Cmd/Ctrl+K toggles the palette (works even while typing in inputs).
  useKeyboardShortcut("k", () => setOpen((currentOpen) => !currentOpen), {
    modKey: true,
    ignoreInputs: false,
  });

  // `/` also toggles, but only when NOT typing in an input.
  useKeyboardShortcut("/", () => setOpen((currentOpen) => !currentOpen), {
    ignoreInputs: true,
  });

  // Direct "open" trigger from anywhere (navbar search button, hero CTA, …)
  // — avoids the synthetic-keyboard-event hack which is fragile across
  // browsers when the palette's own restrictions on modifier keys change.
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("nyxui:open-search", handler);
    return () => window.removeEventListener("nyxui:open-search", handler);
  }, []);

  const commandSections = useMemo(() => {
    const componentCommands: CommandEntry[] = Object.entries(
      componentsData.components,
    ).map(([slug, component]) => ({
      id: `component-${slug}`,
      section: "Components",
      title: component.title,
      description: component.description,
      href: itemHref("components", slug),
      keywords: itemKeywords(slug, component, "components"),
      icon: Box,
    }));

    const blockCommands: CommandEntry[] = Object.entries(
      componentsData.blocks,
    ).map(([slug, block]) => ({
      id: `block-${slug}`,
      section: "Blocks",
      title: block.title,
      description: block.description,
      href: itemHref("blocks", slug),
      keywords: itemKeywords(slug, block, "blocks"),
      icon: Blocks,
    }));

    const templateCommands: CommandEntry[] = Object.entries(
      componentsData.templates,
    ).map(([slug, template]) => ({
      id: `template-${slug}`,
      section: "Templates",
      title: template.title,
      description: template.description,
      href: itemHref("templates", slug),
      keywords: itemKeywords(slug, template, "templates"),
      icon: LayoutTemplate,
    }));

    const sections = t.global.commandPalette.sections;
    return [
      { id: "pages", heading: sections.pages, items: getStaticCommands(t) },
      {
        id: "components",
        heading: sections.components,
        items: componentCommands,
      },
      { id: "blocks", heading: sections.blocks, items: blockCommands },
      { id: "templates", heading: sections.templates, items: templateCommands },
    ];
  }, [t]);

  const runCommand = (href: string) => {
    setOpen(false);
    router.push(localizeHref(href, locale));
  };

  return (
    <>
      {!hideTrigger && (
        <Button
          variant="ghost"
          className="relative justify-start gap-2 px-3 text-sm font-normal text-muted-foreground border-none!"
          onClick={() => setOpen(true)}
        >
          <kbd className="pointer-events-none hidden shrink-0 select-none items-center gap-1 rounded border border-border/60 bg-background px-1.5 font-mono text-10 font-medium text-muted-foreground sm:flex">
            <span className="text-sm">⌘</span>K
          </kbd>
        </Button>
      )}

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={t.global.commandPalette.dialogTitle}
      >
        <CommandInput placeholder={t.global.commandPalette.placeholder} />
        <CommandList className="scrollbar-no">
          <CommandEmpty>
            <div className="py-6 text-center">
              <p className="text-sm font-medium text-foreground">
                {t.global.commandPalette.noResults}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.global.commandPalette.noResultsHint}
              </p>
            </div>
          </CommandEmpty>

          {commandSections.map((section, sectionIndex) => (
            <div key={section.id}>
              {sectionIndex > 0 && <CommandSeparator />}
              <CommandGroup heading={section.heading}>
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <CommandItem
                      key={item.id}
                      value={`${item.title} ${item.href} ${item.keywords}`}
                      onSelect={() => runCommand(item.href)}
                      className="group gap-2.5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-data-[selected=true]:text-brand" />
                      <div className="min-w-0 flex-1 truncate">
                        <span className="text-xs font-medium">
                          {item.title}
                        </span>
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </div>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
};
