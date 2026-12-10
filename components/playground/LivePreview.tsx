"use client";

import type React from "react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Check, Code, Copy, FileCode2, RefreshCw } from "lucide-react";
import parse, { type Element } from "html-react-parser";
import { ImageLayer, Divider } from "@/registry/ui/image-comparison";
import {
  expandDottedConfig,
  generatePlaygroundCode,
  type CodeVariant,
} from "@/lib/codegen";
import type {
  ComponentConfig,
  ComponentDefinition,
  ComponentPropValue,
} from "@/types/playground";
import { getNyxuiHighlighter } from "@/lib/highlighter";
import {
  hasPlaygroundLoader,
  loadPlaygroundComponent,
} from "@/components/playground/loaders";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";

interface LivePreviewProps {
  componentKey: string;
  config: ComponentConfig;
  component: ComponentDefinition;
  showCode: boolean;
  onToggleCode: () => void;
  onCopyCode: (variant: CodeVariant) => void;
  onConfigChange: (property: string, value: ComponentPropValue) => void;
}

function getCodeTabs(fullCodeLabel: string): Array<{
  value: CodeVariant;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> {
  return [
    { value: "jsx", label: "JSX", icon: Code },
    { value: "full", label: fullCodeLabel, icon: FileCode2 },
  ];
}

// Keys are lowercase because html-react-parser normalizes tag names
// (`<Divider />` becomes `<divider>`).
const JSX_COMPONENT_MAP: Record<
  string,
  React.ComponentType<Record<string, unknown>>
> = {
  imagelayer: ImageLayer as React.ComponentType<Record<string, unknown>>,
  divider: Divider as React.ComponentType<Record<string, unknown>>,
};

function parseJSXString(jsxString: string): React.ReactNode {
  try {
    // htmlparser2 ignores the self-closing "/" on unknown (custom) tags in
    // HTML mode, so `<ImageLayer /><ImageLayer /><Divider />` nests instead
    // of creating siblings — and later elements would be swallowed as
    // dropped children. Rewrite known self-closing custom tags into explicit
    // open/close pairs so siblings stay siblings.
    const normalized = jsxString.replace(
      /<(ImageLayer|Divider)(\s[^>]*?)?\s*\/>/g,
      (_match, tag: string, attrs: string = "") => `<${tag}${attrs}></${tag}>`,
    );

    return parse(normalized, {
      replace: (domNode) => {
        if (domNode.type !== "tag") return;
        const element = domNode as Element;
        const Component = JSX_COMPONENT_MAP[element.name.toLowerCase()];
        if (!Component) return;

        const props: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(element.attribs)) {
          props[key === "class" ? "className" : key] = value;
        }

        return <Component {...props} />;
      },
    });
  } catch (error) {
    console.error("Error parsing JSX string:", error);
    return jsxString.replace(/<[^>]*>/g, "");
  }
}

function PreviewFallback(): React.ReactElement {
  const t = useT();
  return (
    <div className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
      {t.docs.playground.loadingComponent}
    </div>
  );
}

const LivePreview = ({
  componentKey,
  config,
  component,
  showCode,
  onToggleCode,
  onCopyCode,
  onConfigChange,
}: LivePreviewProps) => {
  const t = useT().docs.playground;
  const codeTabs = getCodeTabs(t.fullCode);
  const [highlightedCode, setHighlightedCode] = useState("");
  const [refreshKey, setRefreshKey] = useState(componentKey);
  const [copiedVariant, setCopiedVariant] = useState<CodeVariant | null>(null);
  const [codeVariant, setCodeVariant] = useState<CodeVariant>("jsx");

  const LazyComponent = useMemo(() => {
    if (!hasPlaygroundLoader(component.slug)) {
      return null;
    }

    return lazy(() => loadPlaygroundComponent(component));
  }, [component]);

  const code = useMemo(
    () => generatePlaygroundCode(component, config, codeVariant),
    [component, config, codeVariant],
  );

  // The preview itself renders straight from config, so trailing the code
  // panel keeps highlighting off the typing path without the component
  // lagging behind the props.
  const debouncedCode = useDebouncedValue(code, 150);

  useEffect(() => {
    if (!showCode) {
      return;
    }

    let cancelled = false;

    async function highlightCode(): Promise<void> {
      try {
        const highlighter = await getNyxuiHighlighter(["tsx"]);
        if (cancelled) return;

        const highlighted = highlighter.codeToHtml(debouncedCode, {
          lang: "tsx",
          // First key becomes the inline-style default (light); other keys
          // become CSS vars keyed by name. Globals.css then picks
          // --shiki-dark under .dark. Order matters — do not swap.
          themes: { light: "nyxui-light", dark: "nyxui-dark" },
        });

        setHighlightedCode(highlighted);
      } catch (error) {
        if (cancelled) return;
        console.error("Failed to highlight code:", error);
        const escaped = debouncedCode
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        setHighlightedCode(
          `<pre class="bg-card text-foreground p-4 rounded-xl overflow-auto border border-border/60"><code>${escaped}</code></pre>`,
        );
      }
    }

    highlightCode();

    // Without this, a slow highlight can resolve after a newer one and repaint
    // the panel with stale code.
    return () => {
      cancelled = true;
    };
  }, [debouncedCode, codeVariant, showCode]);

  const handleCopyCode = async (variant: CodeVariant) => {
    await onCopyCode(variant);
    setCopiedVariant(variant);
    window.setTimeout(() => setCopiedVariant(null), 2000);
  };

  const renderComponent = () => {
    if (!LazyComponent) {
      return (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-[20px] border border-border/60 bg-card p-8 text-center">
          <h3 className="text-lg font-semibold text-foreground">
            {t.importMissingTitle}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {format(t.importMissingBody, { name: component.name })}
          </p>
        </div>
      );
    }

    const { children, ...otherProps } = expandDottedConfig(config);
    const previewProps: Record<string, unknown> = { ...otherProps };
    const previewKey =
      componentKey === "music-player"
        ? `${refreshKey}-${config.currentIndex}-${config.autoPlay}`
        : refreshKey;

    if (componentKey === "music-player") {
      previewProps.onTrackChange = (_track: unknown, index: number) =>
        onConfigChange("currentIndex", index);
      previewProps.onPlayPause = (isPlaying: boolean) =>
        onConfigChange("autoPlay", isPlaying);
    }

    const childrenContent =
      typeof children === "string" ? parseJSXString(children) : children;

    return (
      <Suspense fallback={<PreviewFallback />}>
        <LazyComponent key={previewKey} {...previewProps}>
          {childrenContent}
        </LazyComponent>
      </Suspense>
    );
  };

  return (
    <Tabs
      value={showCode ? "code" : "preview"}
      onValueChange={(value) => {
        const next = value === "code";
        if (next !== showCode) {
          onToggleCode();
        }
      }}
      className="w-full"
    >
      <div className="flex flex-col overflow-hidden rounded-[20px] border border-border/60 bg-card lg:h-(--content-h)">
        <div className="flex items-center justify-between px-4 pt-3">
          <TabsList className="relative z-0 flex h-10 w-fit items-center justify-center rounded-none border-0 bg-transparent p-0 text-muted-foreground">
            <TabsTrigger
              value="preview"
              className="relative h-7 rounded-lg border-0 bg-transparent px-2 py-0 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-transparent data-[state=active]:after:bg-foreground"
            >
              <span>{t.preview}</span>
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="relative h-7 rounded-lg border-0 bg-transparent px-2 py-0 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-transparent data-[state=active]:after:bg-foreground"
            >
              <span>{t.code}</span>
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center justify-center">
            {!showCode && (
              <button
                onClick={() => setRefreshKey(`${componentKey}-${Date.now()}`)}
                className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                title={t.refresh}
              >
                <RefreshCw className="size-4" />
              </button>
            )}

            {showCode && (
              <>
                {/* Desktop — tabs */}
                <Tabs
                  value={codeVariant}
                  onValueChange={(value) =>
                    setCodeVariant(value as CodeVariant)
                  }
                  className="hidden lg:block"
                >
                  <TabsList className="relative z-0 flex h-10 w-fit items-center justify-center rounded-none border-0 bg-transparent p-0 text-muted-foreground">
                    {codeTabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <TabsTrigger
                          key={tab.value}
                          value={tab.value}
                          className="relative h-7 rounded-lg border-0 bg-transparent px-2 py-0 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-transparent data-[state=active]:after:bg-foreground"
                        >
                          <Icon className="size-3.5" />
                          <span>{tab.label}</span>
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                </Tabs>

                {/* Mobile — dropdown */}
                <Select
                  value={codeVariant}
                  onValueChange={(value) =>
                    setCodeVariant(value as CodeVariant)
                  }
                >
                  <SelectTrigger
                    size="sm"
                    className="lg:hidden h-7 w-fit gap-1 px-2 text-xs -mt-3"
                    aria-label={t.codeVariant}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {codeTabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <SelectItem key={tab.value} value={tab.value}>
                          <Icon className="size-3.5" />
                          <span>{tab.label}</span>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </>
            )}

            {showCode && (
              <button
                onClick={() => handleCopyCode(codeVariant)}
                className={cn(
                  "inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground -mt-3 lg:mt-0",
                  copiedVariant === codeVariant && "bg-muted text-foreground",
                )}
                title={copiedVariant === codeVariant ? t.copied : t.copyCode}
              >
                {copiedVariant === codeVariant ? (
                  <Check className="size-4 text-brand" />
                ) : (
                  <Copy className="size-4" />
                )}
              </button>
            )}
          </div>
        </div>

        <TabsContent value="preview" className="m-0 flex-1 min-h-0">
          <div className="relative overflow-auto px-2 pb-2 h-full">
            <div className="rounded-2xl border bg-background p-2 h-full">
              <div className="flex min-h-[60vh] lg:min-h-0 lg:h-full w-full items-center justify-center overflow-hidden p-4 rounded-2xl">
                <div className="mx-auto flex w-full max-w-full items-center justify-center">
                  <div
                    className="component-preview-wrapper relative flex w-full items-center justify-center"
                    style={{
                      minHeight:
                        componentKey === "matrix-code-rain" ? "400px" : "auto",
                    }}
                  >
                    {renderComponent()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" className="m-0 flex-1 min-h-0">
          <div className="relative overflow-auto px-2 pb-2 h-full">
            <div className="rounded-2xl border border-border/60 bg-background p-2 h-full">
              <div
                className="min-h-[60vh] lg:min-h-0 lg:h-full overflow-auto rounded-2xl bg-background [&_pre]:m-0! [&_pre]:min-h-[inherit] [&_pre]:bg-transparent! [&_pre]:py-3! [&_pre]:text-[13px] [&_pre]:leading-6 scrollbar-no"
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            </div>
          </div>
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default LivePreview;
