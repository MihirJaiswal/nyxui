"use client";

import { Check, ChevronDown, Link2, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import type {
  ComponentDefinition,
  ComponentConfig,
  ComponentProp,
  ComponentPropValue,
  ComponentRegistry,
} from "@/types/playground";
import { ControlSection, IconButton } from "@/components/tools/shared";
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

  const visibleProps = useMemo(
    () =>
      Object.entries(component.props).filter(
        ([, { conditional }]) =>
          !conditional || config[conditional.property] === conditional.value,
      ),
    [component.props, config],
  );

  // Group by the registry's category, keeping first-seen order; props
  // without one go under a generic "Props" section.
  const groups = useMemo(() => {
    const map = new Map<string, [string, ComponentProp][]>();
    for (const entry of visibleProps) {
      const key = entry[1].category ?? t.props;
      const list = map.get(key);
      if (list) list.push(entry);
      else map.set(key, [entry]);
    }
    return [...map.entries()];
  }, [visibleProps, t.props]);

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

      <div className="flex min-h-0 flex-1 flex-col divide-y divide-border/60 overflow-y-auto scrollbar-no">
        {groups.map(([category, entries]) => {
          const changed = entries.filter(
            ([property, prop]) => !isDefaultValue(property, prop),
          );
          return (
            <ControlSection
              key={category}
              title={category}
              meta={
                <span className="font-mono text-11 text-muted-foreground">
                  {entries.length}
                </span>
              }
              actions={
                // Always in place and only faded, so nothing moves.
                <IconButton
                  label={format(t.resetProp, { label: category })}
                  onClick={() =>
                    changed.forEach(([property]) => onResetProperty(property))
                  }
                  className={cn(
                    "-my-1 size-6 text-brand transition-all duration-200 hover:text-brand motion-reduce:transition-none",
                    changed.length === 0 &&
                      "invisible scale-75 -rotate-90 opacity-0",
                  )}
                >
                  <RotateCcw />
                </IconButton>
              }
            >
              {entries.map(([property, prop]) => (
                <div key={property} title={prop.description}>
                  <PropInput
                    property={property}
                    prop={prop}
                    value={config[property] ?? prop.default}
                    onChange={onChange}
                  />
                </div>
              ))}
            </ControlSection>
          );
        })}
      </div>
    </div>
  );
};

export default PropertyEditor;
