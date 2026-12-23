"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import React, { useRef } from "react";

export type PopTextProps = {
  text: string;
  color?: string;
  hoverColor?: string;
  className?: string;
};

/** How far the swell reaches on each side of the pointer, in em. */
const REACH = 1.7;
/** Extra size of the letter under the pointer. */
const GROW = 0.28;
/** Extra stroke of the letter under the pointer, in em. */
const THICKEN = 0.07;
/** Share of a letter's width it needs in extra room, for size and stroke. */
const ROOM = GROW + 0.14;

const FOLLOW = { stiffness: 380, damping: 38, mass: 0.6 };
const FADE = { stiffness: 170, damping: 26 };

interface Field {
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** 0 when the pointer is away, 1 when it is over the text. */
  presence: MotionValue<number>;
  /** Reach in px, measured from the font size. */
  reach: React.RefObject<number>;
}

/** 1 at the pointer, easing to 0 at the edge of its reach. */
const falloff = (distance: number): number =>
  Math.abs(distance) >= 1 ? 0 : (Math.cos(Math.PI * distance) + 1) / 2;

/** Room the letters between here and the pointer need: falloff, summed up. */
const spread = (distance: number): number => {
  const d = Math.max(-1, Math.min(1, distance));
  return (d + Math.sin(Math.PI * d) / Math.PI) / 2;
};

interface LetterProps {
  letter: string;
  field: Field;
  color: string;
  hoverColor: string;
  still: boolean;
}

function Letter({
  letter,
  field,
  color,
  hoverColor,
  still,
}: LetterProps): React.JSX.Element {
  const ref = useRef<HTMLSpanElement>(null);
  const { x, y, presence, reach } = field;

  // Offsets ignore transforms, so a moving letter never disturbs its own input.
  const inputs = [x, y, presence];
  const swell = useTransform(inputs, ([px, py, near]: number[]) => {
    const node = ref.current;
    if (!node) return 0;
    const dx = node.offsetLeft + node.offsetWidth / 2 - px;
    const dy = node.offsetTop + node.offsetHeight / 2 - py;
    return near * falloff(dx / reach.current) * falloff(dy / reach.current);
  });
  // Letters move aside for the ones that grow, instead of overlapping them.
  const shift = useTransform(inputs, ([px, py, near]: number[]) => {
    const node = ref.current;
    if (!node || still) return 0;
    const dx = node.offsetLeft + node.offsetWidth / 2 - px;
    const dy = node.offsetTop + node.offsetHeight / 2 - py;
    const room = spread(dx / reach.current) * falloff(dy / reach.current);
    return near * ROOM * reach.current * room;
  });
  const scale = useTransform(swell, (s) => (still ? 1 : 1 + GROW * s));
  const stroke = useTransform(swell, (s) => `${(THICKEN * s).toFixed(4)}em`);
  const tint = useTransform(
    swell,
    (s) =>
      `color-mix(in srgb, ${hoverColor} ${(s * 100).toFixed(1)}%, ${color})`,
  );

  return (
    <motion.span
      ref={ref}
      className="inline-block"
      style={{
        x: shift,
        scale,
        color: tint,
        WebkitTextStrokeWidth: stroke,
        // Grow up from the baseline.
        transformOrigin: "50% 78%",
      }}
    >
      {letter}
    </motion.span>
  );
}

/**
 * Heading whose letters swell around the pointer. Size, thickness and colour
 * follow it continuously, so it is smooth in any font, including those without
 * a variable weight.
 */
export function PopText({
  text,
  color = "#a5b4fc",
  hoverColor = "#e0e7ff",
  className,
}: PopTextProps): React.JSX.Element {
  const still = useReducedMotion() ?? false;
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const over = useMotionValue(0);
  const x = useSpring(targetX, FOLLOW);
  const y = useSpring(targetY, FOLLOW);
  const presence = useSpring(over, FADE);
  const reach = useRef(1);
  const field: Field = { x, y, presence, reach };

  const follow = (event: React.PointerEvent<HTMLHeadingElement>): void => {
    const heading = event.currentTarget;
    const rect = heading.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    if (over.get() === 0) {
      reach.current = REACH * parseFloat(getComputedStyle(heading).fontSize);
      // Swell where the pointer came in, not sweep over from where it left.
      if (presence.get() < 0.05) {
        x.jump(px);
        y.jump(py);
      }
      over.set(1);
    }
    targetX.set(px);
    targetY.set(py);
  };

  return (
    <h2
      style={{ color }}
      onPointerMove={follow}
      onPointerLeave={() => over.set(0)}
      onPointerCancel={() => over.set(0)}
      className={cn(
        "relative cursor-default text-center text-5xl font-thin",
        className,
      )}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter, i) => (
                <Letter
                  key={i}
                  letter={letter}
                  field={field}
                  color={color}
                  hoverColor={hoverColor}
                  still={still}
                />
              ))}
            </span>
          </React.Fragment>
        ))}
      </span>
    </h2>
  );
}
