"use client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useConfig } from "@/hooks/use-config";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useMounted } from "@/hooks/use-mounted";
import { trackEvent } from "@/lib/event";
import { NpmCommands } from "@/types/unist";
import { CheckIcon, CopyIcon } from "lucide-react";
import * as React from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { SURFACE } from "@/components/global/surface";
import { cn } from "@/lib/utils";

const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;

export function CodeBlockCommand({
  __npmCommand__,
  __yarnCommand__,
  __pnpmCommand__,
  __bunCommand__,
}: React.ComponentProps<"pre"> & NpmCommands) {
  const t = useT();
  const [config, setConfig] = useConfig();
  const { copy, hasCopied } = useCopyToClipboard();
  const mounted = useMounted();

  const packageManager = config.packageManager || "pnpm";
  const tabs = React.useMemo(() => {
    return {
      pnpm: __pnpmCommand__,
      npm: __npmCommand__,
      yarn: __yarnCommand__,
      bun: __bunCommand__,
    };
  }, [__npmCommand__, __pnpmCommand__, __yarnCommand__, __bunCommand__]);

  const copyCommand = React.useCallback(() => {
    const command = tabs[packageManager];

    if (!command) {
      return;
    }

    copy(command).then(() => {
      trackEvent({
        name: "copy_npm_command",
        properties: {
          command,
          pm: packageManager,
        },
      });
    });
  }, [copy, packageManager, tabs]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="group relative">
      <Tabs
        className="w-full max-w-full gap-0"
        defaultValue={packageManager}
        onValueChange={(value) => {
          setConfig({
            ...config,
            packageManager: value as "pnpm" | "npm" | "yarn" | "bun",
          });
        }}
      >
        <TabsList className="mb-4">
          {packageManagers.map((manager) => (
            <TabsTrigger key={manager} value={manager}>
              <span className="relative z-10">{manager}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {packageManagers.map((manager) => {
          const value = tabs[manager];

          return (
            <TabsContent
              key={manager}
              value={manager}
              className="relative mt-0 group"
            >
              <pre
                className={cn(
                  "overflow-x-auto whitespace-nowrap p-4 pr-14 font-mono text-13 text-muted-foreground scrollbar-no",
                  SURFACE.block,
                )}
              >
                <code
                  className="relative font-mono text-13 leading-relaxed text-muted-foreground"
                  data-language="bash"
                >
                  {value?.split(" ").map((part, index) =>
                    index === 0 ? (
                      <span
                        key={index}
                        className="font-semibold tracking-wide text-brand"
                      >
                        {part}{" "}
                      </span>
                    ) : (
                      <span key={index} className="text-muted-foreground">
                        {part}{" "}
                      </span>
                    ),
                  )}
                </code>
              </pre>
            </TabsContent>
          );
        })}
      </Tabs>
      <Button
        size="icon"
        variant="ghost"
        className="absolute right-2 bottom-2 z-10 size-7 rounded-md bg-control text-muted-foreground opacity-0 transition-all hover:bg-control-strong hover:text-foreground active:scale-95 group-hover:opacity-100 [&_svg]:h-3.5 [&_svg]:w-3.5"
        onClick={copyCommand}
      >
        <span className="sr-only">
          {hasCopied ? t.docs.code.copied : t.docs.code.copy}
        </span>
        {hasCopied ? <CheckIcon className="text-brand" /> : <CopyIcon />}
      </Button>
    </div>
  );
}
