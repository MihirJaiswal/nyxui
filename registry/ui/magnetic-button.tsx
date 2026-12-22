"use client";

import { forwardRef, useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useMotionTheme } from "@/registry/ui/motion-theme";

interface MagneticButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    | "children"
    // motion/react's own pan/drag handlers collide with React's native
    // drag event handlers on the same element; strip the DOM versions.
    | "onDrag"
    | "onDragStart"
    | "onDragEnd"
    | "onAnimationStart"
    | "onAnimationEnd"
    | "onAnimationIteration"
  > {
  children?: React.ReactNode;
  /** How far the button can travel toward the cursor, in pixels. Default `18`. */
  strength?: number;
  /**
   * How much the inner element (icon, label) drifts relative to the outer
   * button. 0 keeps it locked, 1 matches the button, >1 "leads" the button
   * for an exaggerated pull. Default 1.4 — a subtle secondary parallax.
   */
  innerStrength?: number;
  /** Spring stiffness. Lower = looser. Default `200`, or the motion theme. */
  stiffness?: number;
  /** Spring damping. Higher = snappier settle. Default `15`, or the motion theme. */
  damping?: number;
  /** Extra classes for the inner (parallaxed) element. */
  innerClassName?: string;
}

/**
 * A button whose surface is pulled toward the cursor while it's hovering.
 * Travel is bounded by `strength` so the button can't leave the surface
 * it's sitting on, and a secondary motion value drives the inner element
 * (icon / label) with a different ratio so the two layers parallax against
 * each other.
 */
export const MagneticButton = forwardRef<
  HTMLButtonElement,
  MagneticButtonProps
>(function MagneticButton(
  {
    children,
    className,
    innerClassName,
    strength: strengthProp,
    innerStrength = 1.4,
    stiffness,
    damping,
    onPointerMove,
    onPointerLeave,
    ...rest
  },
  forwardedRef,
) {
  const localRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const motionTheme = useMotionTheme();
  const strength = strengthProp ?? 18 * (motionTheme?.travel ?? 1);

  // Merge external ref with our local one.
  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Setting either spring prop opts the button out of the theme's spring.
  const springConfig =
    motionTheme && stiffness === undefined && damping === undefined
      ? { ...motionTheme.physics, mass: 1 }
      : { stiffness: stiffness ?? 200, damping: damping ?? 15, mass: 0.5 };
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);
  // The inner element already rides along with the button, so offset it by
  // only the difference: 1 = moves with the button, 0 = stays put on the
  // page (lags inside the button), >1 = leads ahead of it.
  const ix = useTransform(sx, (v) => v * (innerStrength - 1));
  const iy = useTransform(sy, (v) => v * (innerStrength - 1));

  // Reset on unmount so a disappearing button doesn't leave values in
  // intermediate positions in case it comes back (StrictMode etc.).
  useEffect(() => {
    return () => {
      x.set(0);
      y.set(0);
    };
  }, [x, y]);

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    // Touch has no hover: the pull would snap to the tap point and stick.
    if (reduceMotion || event.pointerType !== "mouse") return;
    const node = localRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    // Normalise to [-0.5, 0.5] around the button's centre, then scale.
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(nx * strength * 2);
    y.set(ny * strength * 2);
  };

  const handleLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={setRefs}
      type={rest.type ?? "button"}
      style={{ x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors",
        className,
      )}
      {...rest}
    >
      <motion.span
        style={{ x: ix, y: iy }}
        className={cn(
          "pointer-events-none flex items-center gap-2",
          innerClassName,
        )}
      >
        {children}
      </motion.span>
    </motion.button>
  );
});

export default MagneticButton;
