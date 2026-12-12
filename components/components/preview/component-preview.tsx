"use client";

import { Index } from "@/__registry__";
import { ComponentWrapper } from "./component-wrapper";
import { MockupWrapper } from "./mockup-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  Eye,
  Loader,
  Lock,
  Maximize,
  MoreVertical,
  RotateCcw,
} from "lucide-react";
import { previewHref } from "@/lib/links";
import { componentsData } from "@/registry/Data";
import Link from "@/components/i18n/link";
import * as React from "react";
import { ReplayButton } from "./replay-button";
import { ProSourceWarmer } from "@/components/components/code-block/pro-code-gate";
import { useT } from "@/components/i18n/I18nProvider";
import { SURFACE } from "@/components/global/surface";

/**
 * Mobile-only 3-dot menu. Replaces the crowded Preview/Code tabs +
 * Replay + Maximize toolbar on small screens. Switching tabs here
 * drives the controlled Radix Tabs above.
 */
function MobileMenu({
  name,
  isPro,
  onTabChange,
}: {
  name: string;
  isPro: boolean;
  onTabChange: (value: string) => void;
}) {
  const t = useT().docs.preview;
  const replay = () =>
    window.dispatchEvent(new CustomEvent("nyxui:replay", { detail: { name } }));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-control hover:text-foreground data-[state=open]:bg-control-strong data-[state=open]:text-foreground"
        aria-label={t.moreOptions}
      >
        <MoreVertical size={16} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={() => onTabChange("preview")}>
          <Eye />
          {t.preview}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onTabChange("code")}>
          {isPro && <Lock aria-label={t.pro} />}
          {t.code}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={replay}>
          <RotateCcw />
          {t.replay}
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link
            href={previewHref(name)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Maximize />
            {t.fullScreen}
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  preview?: boolean;
  type?: "components" | "blocks";
  /** Force the ComponentCard-style wrapper (name header + MockupWrapper
      stage) instead of the edge-to-edge block treatment. Used on the
      category page where blocks stack without page headers. */
  titled?: boolean;
}

export function ComponentPreview({
  name,
  children,
  className,
  preview = false,
  type = "components",
  titled = false,
  ...props
}: ComponentPreviewProps) {
  const t = useT().docs.preview;
  const Codes = React.Children.toArray(children) as React.ReactElement[];
  const Code = Codes[0];

  const Preview = React.useMemo(() => {
    const Component = Index[name]?.component;

    if (!Component) {
      console.error(`Component with name "${name}" not found in registry.`);
      return (
        <p className="text-sm text-muted-foreground">
          {t.notFoundBefore}{" "}
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
            {name}
          </code>{" "}
          {t.notFoundAfter}
        </p>
      );
    }

    return <Component />;
  }, [name, t]);
  const isTallPreview = name === "3d-layered-card-demo";
  const isBlobPreview = name === "morphing-blob-demo";
  // Pro items get a lock icon in the Code tab so it's obvious the
  // source is gated before the user clicks in.
  const isPro = Index[name]?.meta?.pro === true;

  // Mockup blocks (title starts with "Mockup:") get the small named
  // wrapper — ComponentCard-style header bar instead of the tabbed
  // edge-to-edge block treatment.
  const blockMeta =
    componentsData.blocks[name] ??
    componentsData.blocks[name.replace(/-demo$/, "")];
  const isMockup =
    (type === "blocks" && blockMeta?.title.startsWith("Mockup:")) || titled;
  const mockupTitle = blockMeta?.title.replace(/^Mockup:\s*/, "") ?? name;
  const [tab, setTab] = React.useState("preview");

  if (isMockup) {
    return (
      <div
        className={cn(
          "not-prose relative mx-2 mb-2 flex h-full flex-1 flex-col overflow-hidden text-foreground",
          SURFACE.card,
          className,
        )}
        {...props}
      >
        <Tabs
          value={tab}
          onValueChange={setTab}
          className="relative flex h-full w-full flex-col gap-0"
        >
          <div className="z-10 flex items-center justify-between px-4">
            {/* ComponentCard-style title row: name + tab switch */}
            <div className="flex items-center gap-3 pt-3">
              <h3 className="text-sm font-medium text-card-foreground">
                {mockupTitle}
              </h3>
            </div>
            <div className="flex items-center gap-1 pt-2">
              <TabsList className="relative z-0 hidden sm:flex">
                <TabsTrigger value="preview">
                  <span>{t.preview}</span>
                </TabsTrigger>
                <TabsTrigger value="code">
                  <span className="inline-flex items-center gap-1.5">
                    {isPro && <Lock aria-label={t.pro} className="size-3" />}
                    {t.code}
                  </span>
                </TabsTrigger>
              </TabsList>
              <div className="hidden items-center gap-1 sm:flex">
                <ReplayButton name={name} />
                <Link
                  href={previewHref(name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-control hover:text-foreground"
                  aria-label={t.openFullScreen}
                >
                  <Maximize size={16} />
                </Link>
              </div>
              <div className="sm:hidden">
                <MobileMenu name={name} isPro={isPro} onTabChange={setTab} />
              </div>
            </div>
          </div>
          <TabsContent
            value="preview"
            className="flex min-h-0 flex-1 flex-col px-3 pb-3 pt-1"
          >
            <MockupWrapper name={name} className="flex-1">
              <React.Suspense
                fallback={
                  <div className="flex min-h-72 w-full flex-1 items-center justify-center text-sm text-muted-foreground">
                    <Loader className="mr-2 size-4 animate-spin" />
                    {t.loading}
                  </div>
                }
              >
                {Preview}
              </React.Suspense>
            </MockupWrapper>
            {isPro && <ProSourceWarmer name={name} />}
          </TabsContent>
          <TabsContent value="code" className="px-3 pb-3 pt-1">
            <div className="relative w-full max-h-180 overflow-y-auto **:data-rehype-pretty-code-figure:my-0 [&_[data-rehype-pretty-code-figure]>div]:rounded-2xl [&_pre]:my-0 [&_pre]:overflow-auto">
              {Code}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "not-prose relative my-5 overflow-hidden text-foreground",
        SURFACE.card,
        className,
      )}
      {...props}
    >
      <Tabs
        value={tab}
        onValueChange={setTab}
        className="relative w-full gap-0"
      >
        {!preview && (
          <div className="z-10 flex items-center justify-between px-4">
            <TabsList
              variant="underline"
              className="relative z-0 hidden sm:flex"
            >
              <TabsTrigger value="preview">
                <span>{t.preview}</span>
              </TabsTrigger>
              <TabsTrigger value="code">
                <span className="inline-flex items-center gap-1.5">
                  {isPro && <Lock aria-label={t.pro} className="size-3.5" />}
                  {t.code}
                </span>
              </TabsTrigger>
            </TabsList>
            <Link
              href={previewHref(name)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-control hover:text-foreground sm:inline-flex"
              aria-label={t.openFullScreen}
            >
              <Maximize size={16} />
            </Link>
            <div className="sm:hidden">
              <MobileMenu name={name} isPro={isPro} onTabChange={setTab} />
            </div>
          </div>
        )}
        <TabsContent value="preview" className="px-1 pb-1">
          <ComponentWrapper
            name={name}
            type={type}
            className="rounded-2xl"
            stageClassName={
              isBlobPreview
                ? "min-h-[460px] sm:min-h-[480px] md:min-h-[500px]"
                : isTallPreview
                  ? "min-h-[420px] sm:min-h-[460px] md:min-h-[500px] lg:min-h-[540px]"
                  : undefined
            }
          >
            <React.Suspense
              fallback={
                <div className="flex min-h-72 w-full flex-1 items-center justify-center text-sm text-muted-foreground">
                  <Loader className="mr-2 size-4 animate-spin" />
                  {t.loading}
                </div>
              }
            >
              {Preview}
            </React.Suspense>
          </ComponentWrapper>
          {isPro && <ProSourceWarmer name={name} />}
        </TabsContent>
        <TabsContent value="code" className="px-1 pb-1">
          <div className="relative w-full overflow-hidden **:data-rehype-pretty-code-figure:my-0 [&_[data-rehype-pretty-code-figure]>div]:rounded-2xl [&_pre]:my-0 [&_pre]:overflow-auto">
            {Code}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
