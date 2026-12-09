"use client";

import { Star } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useT } from "@/components/i18n/I18nProvider";

/**
 * Star icon with a "Pro block" tooltip, rendered inside the count pill.
 * Pass `label` to reuse it elsewhere; the tooltip then reads "Nyx UI Pro".
 */
export function ProBadge({ label }: { label?: string } = {}) {
  const t = useT();
  const ariaLabel = label ?? t.docs.proBadge.label;
  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        aria-label={ariaLabel}
        onClick={(e) => e.preventDefault()}
        className="inline-flex cursor-pointer items-center"
      >
        <Star aria-hidden="true" className="size-2.5 fill-brand text-brand" />
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>
        {label === undefined ? t.docs.proBadge.tooltip : "Nyx UI Pro"}
      </TooltipContent>
    </Tooltip>
  );
}
