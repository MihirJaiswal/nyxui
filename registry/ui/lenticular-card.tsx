"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface LenticularCardProps {
  /** Picture seen when the card is tilted left, and at rest. */
  front: React.ReactNode;
  /** Picture seen when the card is tilted right. */
  back: React.ReactNode;
  /** Describes both pictures to screen readers. */
  label: string;
  /** Number of plastic ribs across the card. Default `44`. */
  ribs?: number;
  /**
   * How unevenly the ribs turn over, from `0` (all together) to `2` (a slow
   * wipe across the card). Default `0.6`.
   */
  spread?: number;
  /** Furthest the card rotates, in degrees. Default `16`. */
  maxTilt?: number;
  /** Rock the card gently while nobody is touching it. Default `true`. */
  sway?: boolean;
  className?: string;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/**
 * Mask that uncovers the back picture rib by rib. Under every rib the back
 * grows from the left edge, and ribs further right start later, the way the
 * viewing angle changes across a real lenticular print.
 */
function ribMask(turn: number, ribs: number, spread: number): string {
  const stops: string[] = [];
  for (let i = 0; i < ribs; i++) {
    const shown = clamp(turn * (1 + spread) - spread * (i / ribs), 0, 1);
    const start = (i / ribs) * 100;
    const end = ((i + 1) / ribs) * 100;
    const cut = start + (end - start) * shown;
    stops.push(
      `#000 ${start.toFixed(3)}%`,
      `#000 ${cut.toFixed(3)}%`,
      `transparent ${cut.toFixed(3)}%`,
      `transparent ${end.toFixed(3)}%`,
    );
  }
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}

/**
 * A ribbed plastic card holding two pictures. Tilting it with the pointer,
 * a finger or the arrow keys turns one picture into the other.
 */
export function LenticularCard({
  front,
  back,
  label,
  ribs = 44,
  spread = 0.6,
  maxTilt = 16,
  sway = true,
  className,
}: LenticularCardProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  // Applied after mount: the server can't know the setting, and rendering a
  // different rotation than it did would break hydration.
  const [reduceMotion, setReduceMotion] = useState(false);
  const inView = useInView(ref, { amount: 0.3 });
  const [held, setHeld] = useState(false);
  const [value, setValue] = useState(-100);

  const ribCount = Math.max(1, Math.round(ribs));

  // -1 is tilted fully left, 1 fully right.
  const tilt = useMotionValue(-1);
  const pitch = useMotionValue(0);
  const smoothTilt = useSpring(tilt, { stiffness: 170, damping: 24 });
  const smoothPitch = useSpring(pitch, { stiffness: 170, damping: 24 });

  const rotateY = useTransform(smoothTilt, (v) =>
    reduceMotion ? 0 : v * maxTilt,
  );
  const rotateX = useTransform(smoothPitch, (v) =>
    reduceMotion ? 0 : v * maxTilt * -0.5,
  );
  // Hold each picture whole for a little of the travel at either end.
  const mask = useTransform(smoothTilt, (v) =>
    ribMask(clamp((v + 0.8) / 1.6, 0, 1), ribCount, Math.max(0, spread)),
  );
  // The pictures sit behind the lens, so they slide against each other.
  const frontX = useTransform(smoothTilt, (v) => `${(v + 1) * -1.2}%`);
  const backX = useTransform(smoothTilt, (v) => `${(1 - v) * 1.2}%`);
  const glareX = useTransform(smoothTilt, (v) => `${v * -45}%`);

  useEffect(() => {
    setReduceMotion(Boolean(prefersReduced));
  }, [prefersReduced]);

  useEffect(() => {
    if (held || reduceMotion) return;
    let cancelled = false;
    let controls = animate(tilt, -1, { duration: 0.6, ease: "easeOut" });
    pitch.set(0);
    if (sway && inView) {
      controls.then(() => {
        if (cancelled) return;
        controls = animate(tilt, 1, {
          duration: 2.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          repeatDelay: 0.9,
          delay: 0.6,
        });
      });
    }
    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [held, inView, pitch, reduceMotion, sway, tilt]);

  const moveTo = (next: number): void => {
    const clamped = clamp(next, -1, 1);
    tilt.set(clamped);
    if (reduceMotion) smoothTilt.jump(clamped);
    setValue(Math.round(clamped * 100));
  };

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>): void => {
    // The wrapper doesn't rotate, so its box is a steady thing to measure.
    const rect = event.currentTarget.getBoundingClientRect();
    setHeld(true);
    moveTo(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pitch.set(clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const current = held ? value / 100 : tilt.get();
    const targets: Record<string, number> = {
      ArrowLeft: current - 0.2,
      ArrowDown: current - 0.2,
      ArrowRight: current + 0.2,
      ArrowUp: current + 0.2,
      Home: -1,
      End: 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setHeld(true);
    moveTo(next);
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={-100}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={value < 0 ? "Tilted left" : "Tilted right"}
      onPointerDown={handlePointer}
      onPointerMove={handlePointer}
      onPointerLeave={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onBlur={() => setHeld(false)}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative aspect-[3/4] w-72 touch-pan-y rounded-2xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
      style={{ perspective: 900 }}
    >
      <motion.div
        className="relative size-full overflow-hidden rounded-[inherit]"
        style={{ rotateX, rotateY }}
      >
        <motion.div
          className="absolute inset-0 scale-105"
          style={{ x: frontX }}
        >
          {front}
        </motion.div>

        {/* The mask stays put while the picture slides beneath it. */}
        <motion.div
          className="absolute inset-0"
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          <motion.div
            className="absolute inset-0 scale-105"
            style={{ x: backX }}
          >
            {back}
          </motion.div>
        </motion.div>

        {/* Each rib is a half-cylinder: lit on one side, shaded on the other. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(0 0 0 / 0.26), rgb(255 255 255 / 0.2) 35%, rgb(255 255 255 / 0.04) 65%, rgb(0 0 0 / 0.26))",
            backgroundSize: `${100 / ribCount}% 100%`,
          }}
        />
        <motion.div
          className="pointer-events-none absolute -inset-x-1/2 inset-y-0"
          style={{
            x: glareX,
            backgroundImage:
              "linear-gradient(100deg, transparent 38%, rgb(255 255 255 / 0.28) 50%, transparent 62%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/20 ring-inset" />
      </motion.div>
    </div>
  );
}

export default LenticularCard;
