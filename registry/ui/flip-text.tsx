"use client";

import { cn } from "@/lib/utils";
import { motion, type Transition } from "motion/react";
import React, { useState } from "react";
import { useMotionTheme } from "@/registry/ui/motion-theme";

export type FlipTextProps = {
  /** String whose characters flip up and away on hover. */
  text: string;
  /** Per-character animation duration, seconds. Default `0.25`, or the motion theme. */
  duration?: number;
  /** Stagger between characters, seconds. Default `0.025`, or the motion theme. */
  stagger?: number;
  className?: string;
  /** Classes applied to the duplicate hover layer. */
  overlayClassName?: string;
  href?: string;
  transition?: Transition;
} & Omit<
  React.ComponentPropsWithoutRef<"a">,
  | "children"
  | "style"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDrop"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
>;

const renderChar = (char: string) => (char === " " ? " " : char);

/**
 * Splits text into characters that roll up and away on hover, while a
 * duplicate layer rolls in from below — staggered letter by letter in the
 * same order on enter and leave. Renders an anchor when `href` is provided,
 * otherwise a span.
 */
export function FlipText({
  text,
  duration,
  stagger,
  className,
  overlayClassName,
  href,
  transition,
  ...props
}: FlipTextProps) {
  const [hovered, setHovered] = useState(false);
  const motionTheme = useMotionTheme();
  const step = stagger ?? motionTheme?.stagger ?? 0.025;
  const charTransition: Transition =
    motionTheme && duration === undefined && transition === undefined
      ? motionTheme.spring
      : {
          ...(transition ?? { ease: "easeInOut" }),
          duration: duration ?? motionTheme?.duration ?? 0.25,
        };
  const characters = text.split("");

  const renderRow = (isOverlay: boolean) => (
    <div
      className={cn(isOverlay && "absolute inset-0", overlayClassName)}
      aria-hidden={isOverlay}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={false}
          animate={{
            y: hovered
              ? isOverlay
                ? "0%"
                : "-100%"
              : isOverlay
                ? "100%"
                : "0%",
          }}
          transition={{ ...charTransition, delay: step * i }}
          className="inline-block will-change-transform"
        >
          {renderChar(char)}
        </motion.span>
      ))}
    </div>
  );

  const shared = {
    onHoverStart: () => setHovered(true),
    onHoverEnd: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    "aria-label": text,
    className: cn(
      "relative block overflow-hidden whitespace-nowrap",
      className,
    ),
    style: { lineHeight: 1 },
  };

  if (href) {
    return (
      <motion.a href={href} {...shared} {...props}>
        {renderRow(false)}
        {renderRow(true)}
      </motion.a>
    );
  }

  return (
    <motion.span {...shared} {...props}>
      {renderRow(false)}
      {renderRow(true)}
    </motion.span>
  );
}
