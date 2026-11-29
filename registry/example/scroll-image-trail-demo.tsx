"use client";

import { ScrollImageTrail } from "@/registry/ui/scroll-image-trail";

// Remote placeholder photos so the demo works without project assets.
// Swap for your own gallery images in production.
const IMAGES = [
  "https://images.unsplash.com/photo-1554147090-e1221a04a025?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&auto=format&fit=crop",
];

export const ScrollImageTrailDemo = () => {
  return (
    <ScrollImageTrail
      images={IMAGES}
      imageWidth={180}
      distance={90}
      maxTrail={6}
      imageClassName="aspect-3/4"
      className="flex h-112 w-full cursor-crosshair items-center justify-center rounded-lg bg-background"
    >
      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-4 text-center mix-blend-difference">
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/60 uppercase">
          Selected work · 2019 — 2026
        </span>
        <h3 className="text-5xl font-semibold tracking-tighter text-white sm:text-7xl">
          Field Notes
        </h3>
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/60 uppercase">
          Move your cursor
        </span>
      </div>
    </ScrollImageTrail>
  );
};

export default ScrollImageTrailDemo;
