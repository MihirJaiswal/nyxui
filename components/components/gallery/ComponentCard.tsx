import React from "react";
import Link from "@/components/i18n/link";
import { cn } from "@/lib/utils";
import { ProBadge } from "./ProBadge";
import { PRO_URL } from "@/registry/Data";
import { SURFACE } from "@/components/global/surface";

interface ComponentCardProps {
  slug: string;
  title: string;
  description?: string;
  imageSrc?: string;
  type?: "components" | "blocks" | "templates";
  className?: string;
  imageClassName?: string;
  isPro?: boolean;
  proUrl?: string;
  href?: string;
  /** Item count shown on the right of the title (e.g. how many blocks are in this category). */
  count?: number;
}

export const ComponentCard = ({
  slug,
  title,
  imageSrc,
  type = "components",
  className,
  imageClassName,
  isPro = false,
  proUrl,
  href: hrefOverride,
  count,
}: ComponentCardProps) => {
  const href =
    hrefOverride ?? (isPro ? (proUrl ?? PRO_URL) : `/${type}/${slug}`);

  const cardBody = (
    <>
      {/* Title Area */}
      <div className="flex w-full flex-col items-start justify-between gap-1.5 px-2 pb-2">
        <div className="flex w-full items-center justify-between gap-2">
          <h3 className="text-card-foreground font-medium">{title}</h3>
          {(typeof count === "number" || isPro) && (
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5">
              {isPro && <ProBadge />}
              {typeof count === "number" && (
                <span className="text-10 font-semibold tabular-nums text-muted-foreground">
                  {count}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Preview Area */}
      <div
        className={cn(
          SURFACE.frame,
          "w-full flex-1 min-h-60 sm:min-h-70 xl:min-h-80",
        )}
      >
        {imageSrc ? (
          <div className="relative w-full h-full bg-background isolate overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className={cn(
                "absolute inset-0 h-full w-full object-contain dark:mix-blend-screen",
                imageClassName,
              )}
              loading="lazy"
              draggable="false"
            />
          </div>
        ) : (
          <div className="w-14 h-14 rounded-full shrink-0 bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logos/nyx-logo.webp"
              alt={title}
              className="inline-block rounded-lg w-full h-full object-contain"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </>
  );

  return (
    <Link href={href} className={cn(SURFACE.cardLink, className)}>
      {cardBody}
    </Link>
  );
};

export default ComponentCard;
