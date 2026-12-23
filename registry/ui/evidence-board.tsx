"use client";

import { useRef, useState } from "react";
import {
  motion,
  motionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface EvidenceItem {
  id: string;
  /** Names the item for screen readers, e.g. "Photo of the cat". */
  label: string;
  /** Where the pin starts, as a percentage of the board. */
  x: number;
  y: number;
  /** Tilt in degrees. Default `0`. */
  rotate?: number;
  /** The note, photo or clipping itself. */
  content: React.ReactNode;
}

export interface EvidenceBoardProps {
  items: EvidenceItem[];
  /** Pairs of item ids to tie together. */
  strings?: readonly (readonly [from: string, to: string])[];
  /** Colour of the string and pins. Default `"#D32F2F"`. */
  stringColor?: string;
  /** How far the string hangs, from `0` (taut) to `1`. Default `0.35`. */
  slack?: number;
  /** Names the board for screen readers. Default `"Evidence board"`. */
  label?: string;
  className?: string;
}

interface Pin {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/** Two sizes of random grain, drawn by the browser so there's no image. */
const grain = (frequency: number, seed: number, color: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='g' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='2' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='${color}'/></filter><rect width='260' height='260' filter='url(#g)'/></svg>`,
  )}")`;
const CORK = [
  // Rows set red, green, blue, then how much of the noise shows.
  grain(0.16, 4, "0 0 0 0 0.27 0 0 0 0 0.14 0 0 0 0 0.05 0 0 0 9 -5"),
  grain(0.3, 9, "0 0 0 0 0.93 0 0 0 0 0.79 0 0 0 0 0.57 0 0 0 8 -4.6"),
].join(", ");

const clamp = (value: number): number => Math.min(97, Math.max(3, value));

function Thread({
  from,
  to,
  color,
  slack,
}: {
  from: Pin;
  to: Pin;
  color: string;
  slack: number;
}) {
  const reduceMotion = useReducedMotion();
  const ends = [from.x, from.y, to.x, to.y];
  const middleX = useTransform(ends, ([ax, , bx]: number[]) => (ax + bx) / 2);
  const middleY = useTransform(ends, ([ax, ay, bx, by]: number[]) => {
    // A string has a fixed feel of length: the closer its ends, the deeper
    // it hangs. The curve only reaches half of its control point.
    const reach = Math.hypot(bx - ax, by - ay);
    return (ay + by) / 2 + slack * Math.max(6, 60 - reach * 0.6);
  });
  // The middle trails behind the pins, which is what makes it swing.
  const swing = { stiffness: 130, damping: 7, mass: 0.6 };
  const swingX = useSpring(middleX, swing);
  const swingY = useSpring(middleY, swing);
  const d = useTransform(
    [...ends, reduceMotion ? middleX : swingX, reduceMotion ? middleY : swingY],
    ([ax, ay, bx, by, mx, my]: number[]) =>
      `M${ax} ${ay}Q${mx} ${my} ${bx} ${by}`,
  );

  return (
    <g fill="none" strokeLinecap="round">
      <motion.path
        d={d}
        stroke="#000"
        strokeOpacity="0.28"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
        transform="translate(0.3 0.9)"
      />
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

function Pinned({
  item,
  pin,
  color,
  order,
  onLift,
  boardRef,
}: {
  item: EvidenceItem;
  pin: Pin;
  color: string;
  order: number;
  onLift: () => void;
  boardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [held, setHeld] = useState(false);
  const grab = useRef({ x: 0, y: 0 });
  const left = useTransform(pin.x, (v) => `${v}%`);
  const top = useTransform(pin.y, (v) => `${v}%`);

  const locate = (event: React.PointerEvent): { x: number; y: number } => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };
  };

  const handlePointerDown = (event: React.PointerEvent): void => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = locate(event);
    grab.current = { x: at.x - pin.x.get(), y: at.y - pin.y.get() };
    setHeld(true);
    onLift();
  };

  const handlePointerMove = (event: React.PointerEvent): void => {
    if (!held) return;
    const at = locate(event);
    pin.x.set(clamp(at.x - grab.current.x));
    pin.y.set(clamp(at.y - grab.current.y));
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    const step = event.shiftKey ? 8 : 2;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    pin.x.set(clamp(pin.x.get() + move[0]));
    pin.y.set(clamp(pin.y.get() + move[1]));
    onLift();
  };

  return (
    <motion.div
      role="group"
      aria-roledescription="movable item"
      aria-label={item.label}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onKeyDown={handleKeyDown}
      className="group absolute cursor-grab touch-none outline-none select-none active:cursor-grabbing"
      style={{ left, top, zIndex: order }}
    >
      {/* Hangs from the pin, so it turns around it. */}
      <motion.div
        className="origin-top"
        initial={false}
        animate={{
          rotate: held ? 0 : (item.rotate ?? 0),
          scale: held ? 1.04 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 12 }}
        style={{ x: "-50%", y: -10 }}
      >
        <div
          className={cn(
            "rounded-xs transition-[filter] group-focus-visible:ring-2 group-focus-visible:ring-sky-400",
            held ? "drop-shadow-2xl" : "drop-shadow-md",
          )}
        >
          {item.content}
        </div>
      </motion.div>
      <span
        aria-hidden
        className="absolute -top-2 -left-2 size-4 rounded-full"
        style={{
          backgroundColor: color,
          backgroundImage:
            "radial-gradient(circle at 34% 30%, rgb(255 255 255 / 0.75), transparent 34%), radial-gradient(circle at 60% 70%, rgb(0 0 0 / 0.35), transparent 60%)",
          boxShadow: "1px 4px 4px rgb(0 0 0 / 0.4)",
        }}
      />
    </motion.div>
  );
}

/**
 * A corkboard of pinned notes joined with string. Drag anything and the
 * string follows, swinging before it settles.
 */
export function EvidenceBoard({
  items,
  strings = [],
  stringColor = "#D32F2F",
  slack = 0.35,
  label = "Evidence board",
  className,
}: EvidenceBoardProps): React.JSX.Element {
  const boardRef = useRef<HTMLDivElement>(null);
  const [pins] = useState(() => new Map<string, Pin>());
  // Last touched goes on top, like picking up paper.
  const [stack, setStack] = useState<string[]>([]);

  const pinFor = (item: EvidenceItem): Pin => {
    let pin = pins.get(item.id);
    if (!pin) {
      pin = { x: motionValue(item.x), y: motionValue(item.y) };
      pins.set(item.id, pin);
    }
    return pin;
  };
  const byId = new Map(items.map((item) => [item.id, item]));
  const ties = strings.flatMap(([from, to]) => {
    const a = byId.get(from);
    const b = byId.get(to);
    return a && b ? [{ a, b }] : [];
  });

  return (
    <div
      ref={boardRef}
      role="group"
      aria-label={label}
      className={cn(
        "relative isolate aspect-4/3 w-full max-w-3xl overflow-hidden rounded-xl border-8 border-amber-950",
        className,
      )}
      style={{ backgroundColor: "#C39A66", backgroundImage: CORK }}
    >
      {items.map((item) => (
        <Pinned
          key={item.id}
          item={item}
          pin={pinFor(item)}
          color={stringColor}
          order={stack.indexOf(item.id) + 1}
          onLift={() =>
            setStack((ids) => [...ids.filter((id) => id !== item.id), item.id])
          }
          boardRef={boardRef}
        />
      ))}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
        style={{ zIndex: items.length + 1 }}
      >
        {ties.map(({ a, b }) => (
          <Thread
            key={`${a.id}-${b.id}`}
            from={pinFor(a)}
            to={pinFor(b)}
            color={stringColor}
            slack={slack}
          />
        ))}
      </svg>
      {ties.length > 0 && (
        <ul className="sr-only">
          {ties.map(({ a, b }) => (
            <li key={`${a.id}-${b.id}`}>
              {a.label} is tied to {b.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EvidenceBoard;
