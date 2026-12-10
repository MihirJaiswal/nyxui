"use client";

import { Moon, Sun } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { CHECKER } from "./color-picker";
import { Segmented } from "./controls";
import { ToolCard } from "./layout";

export type StageTone = "light" | "dark";
export type StageBackdrop = "dots" | "grid" | "checker" | "plain";

interface PreviewStageProps {
  children: React.ReactNode;
  /** Pattern drawn behind the content. */
  backdrop?: StageBackdrop;
  /** Stage colour. When `onToneChange` is set, a light/dark toggle shows. */
  tone?: StageTone;
  onToneChange?: (tone: StageTone) => void;
  /** Extra toolbar content, top-left. */
  toolbar?: React.ReactNode;
  /** Classes for the inner stage (height, padding, alignment). */
  className?: string;
  /** Remove the inner padding and centring (for full-bleed canvases). */
  bleed?: boolean;
}

const BACKDROP: Record<StageBackdrop, string> = {
  dots: "bg-[radial-gradient(var(--stage-dot)_1px,transparent_1px)] bg-size-[16px_16px]",
  grid: "bg-[linear-gradient(var(--stage-dot)_1px,transparent_1px),linear-gradient(90deg,var(--stage-dot)_1px,transparent_1px)] bg-size-[24px_24px]",
  checker: CHECKER,
  plain: "",
};

/**
 * The preview surface. Its tone is independent of the site theme so a
 * shadow or colour can be judged on both light and dark backgrounds.
 */
export function PreviewStage({
  children,
  backdrop = "dots",
  tone = "dark",
  onToneChange,
  toolbar,
  className,
  bleed,
}: PreviewStageProps): React.ReactElement {
  const t = useT().tools.shared;
  return (
    <ToolCard className="relative overflow-hidden p-1.5">
      <div
        data-tone={tone}
        className={cn(
          "relative min-h-80 overflow-hidden rounded-xl transition-colors duration-300 sm:min-h-112 lg:min-h-128",
          tone === "dark"
            ? "bg-neutral-950 text-neutral-100 [--stage-dot:rgba(255,255,255,0.07)]"
            : "bg-neutral-100 text-neutral-900 [--stage-dot:rgba(0,0,0,0.08)]",
          BACKDROP[backdrop],
          !bleed && "flex items-center justify-center p-8 sm:p-12",
          className,
        )}
      >
        {children}
      </div>
      {toolbar || onToneChange ? (
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1">
            {toolbar}
          </div>
          {onToneChange ? (
            <Segmented
              label={t.stage.label}
              value={tone}
              onChange={onToneChange}
              iconOnly
              fit
              className="pointer-events-auto bg-background/80 backdrop-blur dark:bg-neutral-900/80"
              options={[
                {
                  value: "light",
                  label: t.stage.light,
                  icon: <Sun />,
                },
                { value: "dark", label: t.stage.dark, icon: <Moon /> },
              ]}
            />
          ) : null}
        </div>
      ) : null}
    </ToolCard>
  );
}
