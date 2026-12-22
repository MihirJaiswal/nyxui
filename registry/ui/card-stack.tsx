"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import {
  useMotionTheme,
  type ResolvedMotionTheme,
} from "@/registry/ui/motion-theme";

export type SwipeDirection = "left" | "right";

export interface CardStackProps<T> {
  /** Items to render as cards. First item is on top. */
  items: T[];
  /** Renders each item's card content. */
  renderCard: (item: T, index: number) => ReactNode;
  /** Stable key for each item. Defaults to the index. */
  getKey?: (item: T, index: number) => string | number;
  /** Horizontal drag distance in pixels that triggers a swipe. Default `120`. */
  threshold?: number;
  /** How many cards are visible in the stack at once. Default `3`. */
  stackSize?: number;
  /** Pixel offset between stacked cards. Default `14`. */
  stackOffset?: number;
  /** Scale decrement per level back in the stack. Default `0.06`. */
  stackScale?: number;
  /** Called when a card is swiped off. */
  onSwipe?: (item: T, direction: SwipeDirection) => void;
  /** Called when the stack is empty. */
  onEmpty?: () => void;
  /** Extra classes on the stack wrapper. */
  className?: string;
  /** Extra classes on each individual card surface. */
  cardClassName?: string;
}

/**
 * A stack of draggable cards, Tinder-style. The top card can be flicked
 * left or right; past the threshold it flies off and the next card
 * promotes to the top. Below the top card, two more are shown scaled and
 * offset to give a sense of depth. Uses `motion/react` for the drag
 * physics and exit animation. The top card is focusable and responds to
 * the left/right arrow keys.
 */
export function CardStack<T>({
  items,
  renderCard,
  getKey,
  threshold = 120,
  stackSize = 3,
  stackOffset = 14,
  stackScale = 0.06,
  onSwipe,
  onEmpty,
  className,
  cardClassName,
}: CardStackProps<T>) {
  const [removed, setRemoved] = useState<Array<string | number>>([]);
  // Direction of the most recent swipe. Fed to AnimatePresence as `custom`
  // so the exiting card flies the way it was thrown — an exit computed at
  // render time would only ever see the card at rest.
  const [lastDirection, setLastDirection] = useState<SwipeDirection>("right");
  const reduceMotion = useReducedMotion() ?? false;

  const keyed = useMemo(
    () =>
      items.map((item, index) => ({
        item,
        index,
        key: getKey ? getKey(item, index) : index,
      })),
    [items, getKey],
  );
  const visible = keyed.filter(({ key }) => !removed.includes(key));

  const swipe = (key: string | number, direction: SwipeDirection) => {
    const entry = visible.find((v) => v.key === key);
    if (!entry) return;
    setLastDirection(direction);
    setRemoved((prev) => [...prev, key]);
    onSwipe?.(entry.item, direction);
    if (visible.length === 1) onEmpty?.();
  };

  // Only the top `stackSize` cards are mounted — anything deeper is cheap
  // to render but adds no value visually.
  const slice = visible.slice(0, stackSize);

  return (
    <div
      className={cn("relative isolate h-full w-full select-none", className)}
    >
      <AnimatePresence custom={lastDirection}>
        {slice.map(({ item, index, key }, level) => (
          <Card
            key={key}
            level={level}
            offset={stackOffset}
            scaleStep={stackScale}
            interactive={level === 0}
            threshold={threshold}
            reduceMotion={reduceMotion}
            onSwipe={(dir) => swipe(key, dir)}
            className={cardClassName}
          >
            {renderCard(item, index)}
          </Card>
        ))}
      </AnimatePresence>
    </div>
  );
}

interface CardProps {
  children: ReactNode;
  level: number;
  offset: number;
  scaleStep: number;
  interactive: boolean;
  threshold: number;
  reduceMotion: boolean;
  onSwipe: (direction: SwipeDirection) => void;
  className?: string;
}

/** A flick faster than this (px/s) swipes even if it's short of `threshold`. */
const FLICK_VELOCITY = 600;

const cardVariants = (motionTheme: ResolvedMotionTheme | null) => ({
  exit: (direction: SwipeDirection) => ({
    x: direction === "right" ? 600 : -600,
    rotate: (direction === "right" ? 28 : -28) * (motionTheme?.travel ?? 1),
    opacity: 0,
    transition: motionTheme?.exit ?? {
      duration: 0.35,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
  exitReduced: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
});

function Card({
  children,
  level,
  offset,
  scaleStep,
  interactive,
  threshold,
  reduceMotion,
  onSwipe,
  className,
}: CardProps) {
  const motionTheme = useMotionTheme();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);

  const restTranslateY = level * offset;
  const restScale = 1 - level * scaleStep;

  return (
    <motion.div
      role={interactive ? "group" : undefined}
      aria-roledescription={interactive ? "card" : undefined}
      aria-label={
        interactive ? "Swipe, or press the left or right arrow key" : undefined
      }
      aria-hidden={!interactive}
      tabIndex={interactive ? 0 : -1}
      onKeyDown={(event) => {
        if (!interactive) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          onSwipe("left");
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          onSwipe("right");
        }
      }}
      drag={interactive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      // How a card that wasn't thrown far enough springs back.
      dragTransition={
        motionTheme
          ? {
              bounceStiffness: motionTheme.physics.stiffness,
              bounceDamping: motionTheme.physics.damping,
            }
          : undefined
      }
      // Lift the card off the stack while it's held.
      whileDrag={{ scale: 1.03 }}
      onDragEnd={(_, info) => {
        const { offset: o, velocity: v } = info;
        if (o.x > threshold || (o.x > 0 && v.x > FLICK_VELOCITY))
          onSwipe("right");
        else if (o.x < -threshold || (o.x < 0 && v.x < -FLICK_VELOCITY))
          onSwipe("left");
      }}
      style={{
        x: interactive ? x : 0,
        rotate: interactive ? rotate : 0,
        zIndex: 100 - level,
      }}
      variants={cardVariants(motionTheme)}
      initial={
        reduceMotion
          ? false
          : {
              y: restTranslateY + 20 * (motionTheme?.travel ?? 1),
              scale: restScale,
              opacity: 0,
            }
      }
      animate={{ y: restTranslateY, scale: restScale, opacity: 1 }}
      exit={reduceMotion ? "exitReduced" : "exit"}
      transition={
        reduceMotion
          ? { duration: 0 }
          : (motionTheme?.spring ?? {
              type: "spring",
              stiffness: 260,
              damping: 28,
            })
      }
      className={cn(
        "absolute inset-0 origin-bottom rounded-2xl bg-card smooth-shadow-ring-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        interactive
          ? "cursor-grab active:cursor-grabbing"
          : "pointer-events-none",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

export default CardStack;
