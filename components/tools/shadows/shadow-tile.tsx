"use client";

import type { StageTone } from "@/components/tools/shared";
import { cn } from "@/lib/utils";
import { shadowValue } from "./generate";
import type { LayerSpec, ShadowLayer } from "./types";

interface ShadowTileProps {
  layers: readonly (ShadowLayer | LayerSpec)[];
  tone: StageTone;
  /** Fill of the little element, normally the target fill for this tone. */
  fill: string;
  className?: string;
}

/**
 * A miniature stage with a scaled-down element wearing the shadow, so large
 * blurs still fit in a small card. Purely decorative.
 */
export function ShadowTile({
  layers,
  tone,
  fill,
  className,
}: ShadowTileProps): React.ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-24 w-full items-center justify-center overflow-hidden rounded-lg",
        tone === "dark" ? "bg-neutral-950" : "bg-neutral-100",
        className,
      )}
    >
      <span
        className="block size-20 shrink-0"
        style={{
          background: fill,
          borderRadius: 18,
          boxShadow: shadowValue(layers),
          transform: "scale(0.55)",
        }}
      />
    </span>
  );
}
