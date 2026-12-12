"use client";

import { Check, ChevronDown, Link2, RotateCcw, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type {
  ComponentDefinition,
  ComponentConfig,
  ComponentProp,
  ComponentPropValue,
  ComponentRegistry,
} from "@/types/playground";
import {
  ControlSection,
  IconButton,
  TextField,
} from "@/components/tools/shared";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import { PropInput } from "./PropInput";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";

interface PropertyEditorProps {
  component: ComponentDefinition;
  components: ComponentRegistry;
  selectedComponent: string;
  config: ComponentConfig;
  onChange: (property: string, value: ComponentPropValue) => void;
  onResetAll: () => void;
  onResetProperty: (property: string) => void;
  onCopyLink: () => void;
  linkCopied?: boolean;
  onSelectComponent: (key: string) => void;
}

const PropertyEditor = ({
  component,
  components,
  selectedComponent,
  config,
  onChange,
  onResetAll,
  onResetProperty,
  onCopyLink,
  linkCopied = false,
  onSelectComponent,
}: PropertyEditorProps) => {
  const t = useT().docs.playground;
  const [searchQuery, setSearchQuery] = useState("");
  const [componentSearch, setComponentSearch] = useState("");
  const [isComponentDropdownOpen, setIsComponentDropdownOpen] = useState(false);

  const filteredComponents = useMemo(() => {
    const query = componentSearch.trim().toLowerCase();
    return Object.entries(components)
      .filter(
        ([key, comp]) =>
          comp.name.toLowerCase().includes(query) ||
          key.toLowerCase().includes(query),
      )
      .sort(([, a], [, b]) => a.name.localeCompare(b.name));
  }, [components, componentSearch]);

  const isDefaultValue = (property: string, prop: ComponentProp): boolean =>
    JSON.stringify(config[property] ?? prop.default) ===
    JSON.stringify(prop.default);

  const filteredProps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return Object.entries(component.props).filter(([key, prop]) => {
      if (
        prop.conditional &&
        config[prop.conditional.property] !== prop.conditional.value
      ) {
        return false;
      }

      const searchableText = [key, prop.label, prop.description, prop.category]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return !query || searchableText.includes(query);
    });
  }, [component.props, config, searchQuery]);

  // Group by the registry's category, keeping first-seen order; props
  // without one go under a generic "Props" section.
  const groups = useMemo(() => {
    const map = new Map<string, [string, ComponentProp][]>();
    for (const entry of filteredProps) {
      const key = entry[1].category ?? t.props;
      const list = map.get(key);
      if (list) list.push(entry);
      else map.set(key, [entry]);
    }
    return [...map.entries()];
  }, [filteredProps, t.props]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border/60 px-4">
        <Popover
          open={isComponentDropdownOpen}
          onOpenChange={(open) => {
            setIsComponentDropdownOpen(open);
            if (!open) setComponentSearch("");
          }}
        >
          <PopoverTrigger asChild>
            <button
              type="button"
              className="-ml-1.5 flex min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <h2 className="min-w-0 truncate text-xs font-medium text-foreground">
                {component.name}
              </h2>
              <ChevronDown
                className={cn(
                  "size-3.5 shrink-0 text-muted-foreground transition-transform",
                  isComponentDropdownOpen && "rotate-180",
                )}
              />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-70 p-0">
            <Command shouldFilter={false}>
              <CommandInput
                placeholder={t.searchComponents}
                value={componentSearch}
                onValueChange={setComponentSearch}
              />
              <CommandList className="max-h-64">
                <CommandEmpty>{t.noComponents}</CommandEmpty>
                <CommandGroup>
                  {filteredComponents.map(([key, comp]) => (
                    <CommandItem
                      key={key}
                      value={key}
                      onSelect={() => {
                        onSelectComponent(key);
                        requestAnimationFrame(() =>
                          setIsComponentDropdownOpen(false),
                        );
                      }}
                      className={cn(
                        key === selectedComponent &&
                          "bg-primary/5 font-medium text-foreground",
                      )}
                    >
                      {comp.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        <div className="-mr-1.5 flex shrink-0 items-center gap-0.5">
          <IconButton
            label={t.copyLink}
            onClick={onCopyLink}
            className={cn(linkCopied && "text-brand hover:text-brand")}
          >
            {linkCopied ? <Check /> : <Link2 />}
          </IconButton>
          <IconButton label={t.resetAll} onClick={onResetAll}>
            <RotateCcw />
          </IconButton>
        </div>
      </div>

      <div className="border-b border-border/60 p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <TextField
            type="search"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={t.searchProps}
            aria-label={t.searchProps}
            className="pl-8 pr-8 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label={t.clearSearch}
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col divide-y divide-border/60 overflow-y-auto scrollbar-no">
        {groups.map(([category, entries]) => (
          <ControlSection
            key={category}
            title={category}
            meta={
              <span className="font-mono text-11 text-muted-foreground">
                {entries.length}
              </span>
            }
          >
            {entries.map(([property, prop]) => {
              const changed = !isDefaultValue(property, prop);
              const resetLabel = format(t.resetProp, { label: prop.label });
              return (
                <div
                  key={property}
                  className="flex items-start gap-1"
                  title={prop.description}
                >
                  <div className="min-w-0 flex-1">
                    <PropInput
                      property={property}
                      prop={prop}
                      value={config[property] ?? prop.default}
                      onChange={onChange}
                    />
                  </div>
                  {changed ? (
                    <IconButton
                      label={resetLabel}
                      onClick={() => onResetProperty(property)}
                      className="mt-0.5 -mr-1 text-brand hover:text-brand"
                    >
                      <RotateCcw />
                    </IconButton>
                  ) : null}
                </div>
              );
            })}
          </ControlSection>
        ))}

        {filteredProps.length === 0 ? (
          <div className="p-4">
            <EmptyState message={t.noPropsMatch} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PropertyEditor;
