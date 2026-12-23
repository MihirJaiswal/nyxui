"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface ContactSheetFrame {
  src: string;
  alt: string;
}

export interface ContactSheetProps {
  frames: ContactSheetFrame[];
  /** Frames on each strip of film. Default `3`. */
  columns?: number;
  /** Widest the loupe gets, in pixels. It shrinks on small screens. Default `190`. */
  loupeSize?: number;
  /** How much the loupe magnifies. Default `1.7`. */
  zoom?: number;
  /** Printed along the edge of the film. Default `"NYX 400"`. */
  film?: string;
  /** Frames circled at the start, by index. */
  defaultPicked?: number[];
  /** Called with every circled index when a frame is circled or cleared. */
  onPickedChange?: (picked: number[]) => void;
  className?: string;
}

function Perforations() {
  return (
    <div
      aria-hidden
      className="h-2.5 bg-stone-100"
      style={{
        WebkitMaskImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Crect x='4' y='2' width='8' height='6' rx='1.5'/%3E%3C/svg%3E\")",
        maskImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Crect x='4' y='2' width='8' height='6' rx='1.5'/%3E%3C/svg%3E\")",
        maskRepeat: "repeat-x",
        WebkitMaskRepeat: "repeat-x",
      }}
    />
  );
}

/** A ring drawn by hand in red grease pencil. */
function PencilMark({ animate }: { animate: boolean }) {
  return (
    <svg
      viewBox="0 0 150 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-1.5 z-10 size-[calc(100%+0.75rem)] overflow-visible"
      aria-hidden
    >
      <motion.path
        d="M58 7C24 9 5 27 6 52C8 82 42 95 82 93C122 91 146 74 144 47C142 20 108 4 66 8C54 9 44 12 36 17"
        fill="none"
        stroke="#E5281F"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: animate ? 0.45 : 0, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * A strip of negatives on a light table. The loupe shows whatever is under it
 * as a finished colour photo, and clicking a frame circles it in red pencil.
 */
export function ContactSheet({
  frames,
  columns = 3,
  loupeSize: maxLoupeSize = 190,
  zoom = 1.7,
  film = "NYX 400",
  defaultPicked = [],
  onPickedChange,
  className,
}: ContactSheetProps): React.JSX.Element {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number[]>(defaultPicked);
  const [width, setWidth] = useState(0);
  const reduceMotion = useReducedMotion();
  // On a phone a full-size loupe would hide most of the sheet.
  const loupeSize = width ? Math.min(maxLoupeSize, width * 0.42) : maxLoupeSize;

  const perStrip = Math.max(1, Math.round(columns));
  const strips = Array.from(
    { length: Math.ceil(frames.length / perStrip) },
    (_, i) => frames.slice(i * perStrip, (i + 1) * perStrip),
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 36 });
  const sy = useSpring(y, { stiffness: 420, damping: 36 });
  const loupeX = useTransform(sx, (v) => v - loupeSize / 2);
  const loupeY = useTransform(sy, (v) => v - loupeSize / 2);
  // Keep the point under the loupe's centre fixed while it magnifies.
  const viewX = useTransform(sx, (v) => loupeSize / 2 - v * zoom);
  const viewY = useTransform(sy, (v) => loupeSize / 2 - v * zoom);

  const moveLoupe = (toX: number, toY: number): void => {
    x.set(toX);
    y.set(toY);
    if (reduceMotion) {
      sx.jump(toX);
      sy.jump(toY);
    }
  };

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    let placed = false;
    const measure = (): void => {
      setWidth(sheet.clientWidth);
      const first = sheet.querySelector("button");
      if (placed || !first || !sheet.clientWidth) return;
      placed = true;
      // Start on the first frame, so it's clear what the loupe does.
      const a = sheet.getBoundingClientRect();
      const b = first.getBoundingClientRect();
      const startX = b.left - a.left + b.width / 2;
      const startY = b.top - a.top + b.height / 2;
      for (const [value, to] of [
        [x, startX],
        [sx, startX],
        [y, startY],
        [sy, startY],
      ] as const) {
        value.jump(to);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(sheet);
    return () => observer.disconnect();
  }, [sx, sy, x, y]);

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>): void => {
    const rect = event.currentTarget.getBoundingClientRect();
    moveLoupe(event.clientX - rect.left, event.clientY - rect.top);
  };

  const handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    // A click already put the loupe where the pointer is.
    if (!event.currentTarget.matches(":focus-visible")) return;
    const sheet = sheetRef.current?.getBoundingClientRect();
    if (!sheet) return;
    const rect = event.currentTarget.getBoundingClientRect();
    moveLoupe(
      rect.left - sheet.left + rect.width / 2,
      rect.top - sheet.top + rect.height / 2,
    );
  };

  const toggle = (index: number): void => {
    const next = picked.includes(index)
      ? picked.filter((i) => i !== index)
      : [...picked, index].sort((a, b) => a - b);
    setPicked(next);
    onPickedChange?.(next);
  };

  const renderStrips = (developed: boolean): React.ReactNode =>
    strips.map((strip, row) => (
      <div key={row} className="bg-orange-950 py-1">
        <Perforations />
        <div
          className="grid gap-1.5 px-1.5"
          style={{ gridTemplateColumns: `repeat(${perStrip}, minmax(0, 1fr))` }}
        >
          {strip.map((frame, column) => {
            const index = row * perStrip + column;
            const isPicked = picked.includes(index);
            const photo = (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={frame.src}
                alt=""
                draggable={false}
                className="absolute inset-0 size-full object-cover"
                style={developed ? undefined : { filter: "invert(1)" }}
              />
            );
            return developed ? (
              <div key={index} className="relative aspect-3/2">
                {photo}
                {isPicked && <PencilMark animate={false} />}
              </div>
            ) : (
              <button
                key={index}
                type="button"
                aria-pressed={isPicked}
                aria-label={frame.alt}
                onClick={() => toggle(index)}
                onFocus={handleFocus}
                className="relative isolate aspect-3/2 cursor-none outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {photo}
                {/* Colour negatives have an orange base; without it this is
                    just an inverted photo. */}
                <span className="absolute inset-0 bg-orange-400 mix-blend-multiply" />
                {isPicked && <PencilMark animate={!reduceMotion} />}
              </button>
            );
          })}
        </div>
        <Perforations />
        <div
          aria-hidden
          className="flex justify-around px-1.5 font-mono text-[0.5rem] leading-3 text-amber-400"
        >
          {strip.map((_, column) => (
            <span key={column}>
              {film} ▸ {row * perStrip + column + 1}
            </span>
          ))}
        </div>
      </div>
    ));

  return (
    <div
      className={cn(
        "w-full max-w-2xl overflow-hidden rounded-xl bg-stone-100 p-4 sm:p-6",
        className,
      )}
    >
      <div
        ref={sheetRef}
        className="relative flex flex-col gap-3"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
      >
        {renderStrips(false)}

        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-20 overflow-hidden rounded-full border-8 border-neutral-900 bg-stone-100"
          style={{
            width: loupeSize,
            height: loupeSize,
            x: loupeX,
            y: loupeY,
            boxSizing: "content-box",
            margin: -8,
            visibility: width ? "visible" : "hidden",
          }}
        >
          <motion.div
            className="absolute top-0 left-0 flex origin-top-left flex-col gap-3"
            style={{ width, x: viewX, y: viewY, scale: zoom }}
          >
            {renderStrips(true)}
          </motion.div>
          <div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 32% 24%, rgb(255 255 255 / 0.28), transparent 38%), radial-gradient(circle, transparent 62%, rgb(0 0 0 / 0.35))",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default ContactSheet;
