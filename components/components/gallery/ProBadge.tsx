"use client";

import { Star } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/** Star icon with a "Pro block" tooltip, rendered inside the count pill. */
export function ProBadge({ label = "Pro block" }: { label?: string } = {}) {
  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        aria-label={label}
        onClick={(e) => e.preventDefault()}
        className="inline-flex cursor-pointer items-center"
      >
        <Star aria-hidden="true" className="size-2.5 fill-brand text-brand" />
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>
        {label === "Pro block" ? "Pro Components" : "Nyx UI Pro"}
      </TooltipContent>
    </Tooltip>
  );
}
