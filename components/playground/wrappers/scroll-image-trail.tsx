"use client";

/**
 * Playground wrapper for `ScrollImageTrail`.
 *
 * The real component needs an `images` array and children to wrap. The
 * props panel edits the trail's tuning, so this supplies a default photo
 * set and a sized area to move the cursor across.
 */

import { ScrollImageTrail } from "@/registry/ui/scroll-image-trail";

const IMAGES = [
  "https://images.unsplash.com/photo-1554147090-e1221a04a025?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&auto=format&fit=crop",
];

type Props = Omit<
  React.ComponentProps<typeof ScrollImageTrail>,
  "images" | "children"
> & { label?: string };

export default function ScrollImageTrailPlayground({
  label = "Move your cursor here",
  ...props
}: Props) {
  return (
    <ScrollImageTrail
      images={IMAGES}
      {...props}
      className={`flex h-80 w-[min(40rem,90vw)] cursor-crosshair items-center justify-center rounded-2xl bg-background ${props.className ?? ""}`}
    >
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
    </ScrollImageTrail>
  );
}
