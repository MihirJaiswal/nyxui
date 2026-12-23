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
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { IconButton, Segmented, ToolCard } from "@/components/tools/shared";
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
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl bg-well p-8 text-center">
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
        : component.restartOn
          ? `${refreshKey}-${JSON.stringify(component.restartOn.map((name) => config[name]))}`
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

  const view = showCode ? "code" : "preview";
  const copied = copiedVariant === codeVariant;

  return (
    <Tabs value={view} className="w-full">
      <ToolCard className="flex flex-col overflow-hidden lg:h-(--content-h)">
        <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border/60 px-2">
          <Segmented
            label={t.preview}
            value={view}
            fit
            onChange={(next) => {
              if ((next === "code") !== showCode) onToggleCode();
            }}
            options={[
              { value: "preview", label: t.preview },
              { value: "code", label: t.code },
            ]}
          />

          <div className="flex items-center gap-1">
            {showCode ? (
              <>
                <Segmented
                  label={t.codeVariant}
                  value={codeVariant}
                  fit
                  onChange={setCodeVariant}
                  options={codeTabs.map((tab) => {
                    const Icon = tab.icon;
                    return {
                      value: tab.value,
                      label: tab.label,
                      icon: <Icon className="size-3.5" />,
                    };
                  })}
                />
                <IconButton
                  label={copied ? t.copied : t.copyCode}
                  active={copied}
                  onClick={() => handleCopyCode(codeVariant)}
                >
                  {copied ? <Check className="text-brand" /> : <Copy />}
                </IconButton>
              </>
            ) : (
              <IconButton
                label={t.refresh}
                onClick={() => setRefreshKey(`${componentKey}-${Date.now()}`)}
              >
                <RefreshCw />
              </IconButton>
            )}
          </div>
        </div>

        <TabsContent value="preview" className="m-0 min-h-0 flex-1">
          <div className="relative h-full overflow-auto p-2">
            <div className="flex h-full min-h-[60vh] w-full items-center justify-center overflow-hidden rounded-xl bg-background p-6 lg:min-h-0">
              <div
                className="component-preview-wrapper relative mx-auto flex w-full max-w-full items-center justify-center"
                style={{
                  minHeight:
                    componentKey === "matrix-code-rain" ? "400px" : "auto",
                }}
              >
                {renderComponent()}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" className="m-0 min-h-0 flex-1">
          <div className="relative h-full overflow-auto p-2">
            <div
              className="h-full min-h-[60vh] overflow-auto rounded-xl bg-background px-2 lg:min-h-0 [&_pre]:m-0! [&_pre]:min-h-[inherit] [&_pre]:bg-transparent! [&_pre]:py-3! [&_pre]:text-13 [&_pre]:leading-6 scrollbar-no"
              dangerouslySetInnerHTML={{ __html: highlightedCode }}
            />
          </div>
        </TabsContent>
      </ToolCard>
    </Tabs>
  );
};

export default LivePreview;
