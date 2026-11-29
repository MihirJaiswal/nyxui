"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ScrollImageTrailProps {
  /** Image URLs to cycle through along the trail. */
  images: string[];
  /** The content the trail is attached to — the interactive area. */
  children: ReactNode;
  /** Image width in pixels. Image is rendered at its natural aspect ratio. */
  imageWidth?: number;
  /** Pixels the cursor must move before dropping the next image. Default `70`. */
  distance?: number;
  /** Max images alive at once. Older ones are pruned. Default `5`. */
  maxTrail?: number;
  /** How long each image stays before being pruned, in ms. Default `900`. */
  lifetimeMs?: number;
  /** Extra classes on the outer wrapper. */
  className?: string;
  /**
   * Extra classes on every trail image — e.g. `aspect-3/4 object-cover` to
   * crop mixed photos to one shape. Default style is a rounded card.
   */
  imageClassName?: string;
}

interface TrailItem {
  key: number;
  x: number;
  y: number;
  src: string;
  rotation: number;
}

/**
 * Drops a trail of image clones behind the cursor as it moves across the
 * wrapped area. Each image fades out after a short lifetime; a cap keeps
 * the total count bounded. A small random rotation per drop keeps it from
 * looking mechanical. Great for portfolio or gallery intros. Disabled for
 * touch input and for users who prefer reduced motion.
 */
export function ScrollImageTrail({
  images,
  children,
  imageWidth = 160,
  distance = 70,
  maxTrail = 5,
  lifetimeMs = 900,
  className,
  imageClassName,
}: ScrollImageTrailProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const cursor = useRef(0);
  const keyRef = useRef(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const reduceMotion = useReducedMotion();

  // Warm the cache so the first lap of drops isn't blank boxes.
  useEffect(() => {
    for (const src of images) {
      const img = new Image();
      img.src = src;
    }
  }, [images]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const t of pending) clearTimeout(t);
      pending.clear();
    };
  }, []);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (images.length === 0 || reduceMotion) return;
    if (event.pointerType !== "mouse") return;
    const node = rootRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const prev = lastPoint.current;
    if (prev) {
      const dx = x - prev.x;
      const dy = y - prev.y;
      if (dx * dx + dy * dy < distance * distance) return;
    }
    lastPoint.current = { x, y };

    const key = ++keyRef.current;
    const item: TrailItem = {
      key,
      x,
      y,
      src: images[cursor.current % images.length],
      rotation: (Math.random() - 0.5) * 16,
    };
    cursor.current += 1;

    // Cap the count — oldest is the one that has been on screen longest.
    setTrail((current) => [...current, item].slice(-maxTrail));

    // Prune this specific drop after its lifetime expires.
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setTrail((current) => current.filter((t) => t.key !== key));
    }, lifetimeMs);
    timers.current.add(timer);
  };

  const handleLeave = () => {
    lastPoint.current = null;
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      {/* Trail layer — purely decorative, never intercepts events. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {trail.map((item) => (
          <motion.img
            key={item.key}
            alt=""
            src={item.src}
            draggable={false}
            // Pop in slightly oversized, settle, then shrink away as it fades
            // — reads as each photo being dealt onto the table.
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.6, 1.04, 1, 0.88],
            }}
            transition={{
              duration: lifetimeMs / 1000,
              times: [0, 0.18, 0.6, 1],
              ease: "easeOut",
            }}
            className={cn(
              "absolute h-auto max-w-none rounded-xl object-cover shadow-md shadow-black/15",
              imageClassName,
            )}
            style={{
              width: imageWidth,
              left: item.x,
              top: item.y,
              // Centre on the cursor whatever the image's aspect ratio.
              x: "-50%",
              y: "-50%",
              rotate: item.rotation,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default ScrollImageTrail;
