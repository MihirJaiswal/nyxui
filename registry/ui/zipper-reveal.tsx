"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface ZipperRevealProps {
  /** What is inside. It can't be used until the zip is open. */
  children: React.ReactNode;
  /** The fabric the zip is sewn into. */
  cover: React.ReactNode;
  /** Names the zip for screen readers. Default `"Zip"`. */
  label?: string;
  /** Colour of the teeth and pull. Default `"#D8B45A"`. */
  metal?: string;
  /** Colour of the fabric tape beside the teeth. Default `"#23262E"`. */
  tape?: string;
  /** Colour of the thread that holds the tape. Default `"#F4E7D3"`. */
  thread?: string;
  /** Called when the zip is fully opened, and again when it is closed. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

interface Size {
  width: number;
  height: number;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** Distance between neighbouring teeth on one side, in pixels. */
const PITCH = 9;
/** Space the pull keeps clear at either end. */
const INSET = 26;
/** Points used to trace each edge. */
const STEPS = 28;
/** Past this point, letting go opens the rest of the way. */
const FINISH = 0.9;

const pullY = (progress: number, { height }: Size): number =>
  INSET + progress * Math.max(0, height - INSET * 2);

/** How far each side has pulled away from the centre at a given height. */
function gapAt(
  y: number,
  progress: number,
  spread: number,
  size: Size,
): number {
  const above = pullY(progress, size) - y;
  if (above <= 0 && spread === 0) return 0;
  const half = size.width / 2 + 24;
  const curve = Math.min(1, (Math.max(0, above) / size.height) ** 1.5 * 0.95);
  return half * (curve + (1 - curve) * spread);
}

function coverClip(progress: number, spread: number, size: Size): string {
  if (!size.width) return "none";
  const { width, height } = size;
  const bottom = spread > 0 ? height : pullY(progress, size);
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const y = (i / STEPS) * bottom;
    const gap = gapAt(y, progress, spread, size);
    left.push(`${width / 2 - gap}px ${y}px`);
    right.unshift(`${width / 2 + gap}px ${y}px`);
  }
  // Around the outside, then down one edge of the gap and up the other.
  return `polygon(0 0, ${left.join(", ")}, ${right.join(", ")}, ${width}px 0, ${width}px ${height}px, 0 ${height}px)`;
}

function edgePath(
  side: -1 | 1,
  progress: number,
  spread: number,
  size: Size,
  /** Moves the line away from the gap, into the fabric. */
  inset = 0,
): string {
  if (!size.width) return "";
  const points: string[] = [];
  for (let i = 0; i <= STEPS * 2; i++) {
    const y = (i / (STEPS * 2)) * size.height;
    const x =
      size.width / 2 + side * (gapAt(y, progress, spread, size) + inset);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

/** Lines square to the edge, so they fan out where it curves. */
function spokes(
  side: -1 | 1,
  progress: number,
  spread: number,
  size: Size,
  { every, from, to }: { every: number; from: number; to: number },
): string {
  if (!size.width) return "";
  let path = "";
  const start = side === -1 ? every / 2 : every;
  for (let y = start; y < size.height; y += every) {
    const gap = gapAt(y, progress, spread, size);
    const slope =
      gapAt(y + 1, progress, spread, size) -
      gapAt(y - 1, progress, spread, size);
    const length = Math.hypot(slope, 2);
    const nx = (side * 2) / length;
    const ny = -slope / length;
    const x = size.width / 2 + side * gap;
    path += `M${(x + nx * from).toFixed(1)} ${(y + ny * from).toFixed(1)}L${(x + nx * to).toFixed(1)} ${(y + ny * to).toFixed(1)}`;
  }
  return path;
}

/** The shank clamps the tape; the head crosses over to the other side. */
const SHANK = { every: PITCH, from: -1, to: 6.5 };
const HEAD = { every: PITCH, from: -3.4, to: -0.6 };
/** Short creases where the fabric gathers against the tape. */
const PUCKER = { every: 23, from: 17, to: 34 };

const SIDES = [-1, 1] as const;

/**
 * A panel closed by a working zip. Drag the pull down and the teeth part
 * behind it; at the bottom the cover falls open and what's inside is usable.
 */
export function ZipperReveal({
  children,
  cover,
  label = "Zip",
  metal = "#D8B45A",
  tape = "#23262E",
  thread = "#F4E7D3",
  onOpenChange,
  className,
}: ZipperRevealProps): React.JSX.Element {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const grab = useRef(0);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();

  const target = useMotionValue(0);
  const progress = useSpring(target, { stiffness: 700, damping: 48 });
  /** 0 while zipping, 1 once the cover has fallen away to the sides. */
  const spread = useMotionValue(0);
  const inputs = [progress, spread];

  const clipPath = useTransform(inputs, ([p, s]: number[]) =>
    coverClip(p, s, size),
  );
  const useLine = (draw: (p: number, s: number) => string) =>
    useTransform(inputs, ([p, s]: number[]) => draw(p, s));
  const both = (draw: (side: -1 | 1) => string): string =>
    SIDES.map(draw).join("");
  const edge = useLine((p, s) => both((side) => edgePath(side, p, s, size)));
  const tapeLine = useLine((p, s) =>
    both((side) => edgePath(side, p, s, size, 6)),
  );
  const ribLine = useLine((p, s) =>
    both((side) => edgePath(side, p, s, size, 9.5)),
  );
  const hem = useLine((p, s) => both((side) => edgePath(side, p, s, size, 14)));
  const roll = useLine((p, s) =>
    both((side) => edgePath(side, p, s, size, 27)),
  );
  const seam = useLine((p, s) =>
    both((side) => edgePath(side, p, s, size, 18)),
  );
  const pucker = useLine((p, s) =>
    both((side) => spokes(side, p, s, size, PUCKER)),
  );
  const shanks = useLine((p, s) =>
    both((side) => spokes(side, p, s, size, SHANK)),
  );
  const heads = useLine((p, s) =>
    both((side) => spokes(side, p, s, size, HEAD)),
  );
  /** The tab swings on its bridge, towards the hand and back. */
  const swing = useSpring(0, { stiffness: 170, damping: 6, mass: 0.5 });
  // Once open, the pull tucks into the bottom edge, out of the content's way.
  const handleY = useTransform(
    inputs,
    ([p, s]: number[]) => pullY(p, size) + s * 20,
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = (): void =>
      setSize({ width: node.clientWidth, height: node.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const bright = `color-mix(in srgb, ${metal}, white 65%)`;
  const dark = `color-mix(in srgb, ${metal}, #1E0F00 62%)`;

  const moveTo = (next: number): void => {
    const clamped = clamp(next, 0, 1);
    target.set(clamped);
    if (reduceMotion) progress.jump(clamped);
    setValue(clamped);
  };

  const changeOpen = (next: boolean): void => {
    if (next === open) return;
    setOpen(next);
    animate(spread, next ? 1 : 0, {
      duration: reduceMotion ? 0 : next ? 0.55 : 0.3,
      ease: next ? [0.3, 0, 0.2, 1] : "easeOut",
    });
    onOpenChange?.(next);
  };

  const progressFrom = (clientY: number): number => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return value;
    return (
      (clientY - grab.current - rect.top - INSET) /
      Math.max(1, rect.height - INSET * 2)
    );
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const top = ref.current?.getBoundingClientRect().top ?? 0;
    grab.current = event.clientY - top - handleY.get();
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const next = progressFrom(event.clientY);
    moveTo(next);
    const rect = event.currentTarget.getBoundingClientRect();
    if (!reduceMotion) {
      const aside = event.clientX - rect.left - rect.width / 2;
      swing.set(clamp(aside * -0.7, -34, 34));
    }
    if (next < FINISH) changeOpen(false);
  };

  const handleRelease = (): void => {
    swing.set(0);
    if (value < FINISH) return;
    moveTo(1);
    changeOpen(true);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const targets: Record<string, number> = {
      ArrowDown: value + 0.1,
      ArrowRight: value + 0.1,
      ArrowUp: value - 0.1,
      ArrowLeft: value - 0.1,
      Home: 0,
      End: 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    moveTo(next);
    changeOpen(next >= 0.99);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "relative isolate w-80 overflow-hidden rounded-2xl",
        className,
      )}
    >
      <div inert={!open}>{children}</div>

      {/* Shadow the fabric drops on what is inside */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
      >
        <motion.path
          d={edge}
          stroke="#1A0E05"
          strokeOpacity="0.55"
          strokeWidth="26"
          style={{ filter: "blur(9px)" }}
          transform="translate(0 6)"
        />
      </svg>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ clipPath }}
      >
        {cover}
        {/* The fabric rolls up towards the zip and gathers along it. */}
        <svg className="absolute inset-0 size-full" fill="none">
          <motion.path
            d={roll}
            stroke="#fff"
            strokeOpacity="0.2"
            strokeWidth="11"
            style={{ filter: "blur(6px)" }}
          />
          <motion.path
            d={hem}
            stroke="#000"
            strokeOpacity="0.6"
            strokeWidth="9"
            style={{ filter: "blur(4px)" }}
          />
          <motion.path
            d={pucker}
            stroke="#000"
            strokeOpacity="0.22"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ filter: "blur(3px)" }}
          />
          <motion.path
            d={seam}
            stroke="#000"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="6 4"
            transform="translate(0 1)"
          />
          <motion.path
            d={seam}
            stroke={thread}
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
        </svg>
      </motion.div>

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
      >
        <motion.path d={tapeLine} stroke={tape} strokeWidth="13.5" />
        {/* Weave */}
        <motion.path
          d={tapeLine}
          stroke="#fff"
          strokeOpacity="0.1"
          strokeWidth="13.5"
          strokeDasharray="1 1.6"
        />
        <motion.path
          d={ribLine}
          stroke="#000"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <g strokeLinecap="round" transform="translate(0.6 1.8)">
          <motion.path
            d={shanks}
            stroke="#000"
            strokeOpacity="0.55"
            strokeWidth="4.5"
          />
          <motion.path
            d={heads}
            stroke="#000"
            strokeOpacity="0.55"
            strokeWidth="5.5"
          />
        </g>
        <g strokeLinecap="round">
          <motion.path d={shanks} stroke={dark} strokeWidth="4.6" />
          <motion.path d={heads} stroke={dark} strokeWidth="5.8" />
          <motion.path d={shanks} stroke={metal} strokeWidth="3" />
          <motion.path d={heads} stroke={metal} strokeWidth="4.2" />
          <g transform="translate(0 -0.9)">
            <motion.path d={shanks} stroke={bright} strokeWidth="1" />
            <motion.path d={heads} stroke={bright} strokeWidth="1.4" />
          </g>
        </g>
        {size.width > 0 && (
          <rect
            x={size.width / 2 - 7}
            y={size.height - 9}
            width="14"
            height="7"
            rx="1.5"
            fill={metal}
            stroke={dark}
          />
        )}
      </svg>

      <motion.div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value * 100)}
        aria-valuetext={open ? "Open" : `${Math.round(value * 100)}% unzipped`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleRelease}
        onPointerCancel={handleRelease}
        onKeyDown={handleKeyDown}
        className="absolute top-0 left-1/2 -mt-5 -ml-6 flex h-20 w-12 cursor-grab touch-none justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
        style={{ y: handleY, visibility: size.width ? "visible" : "hidden" }}
      >
        <svg
          viewBox="0 0 48 80"
          className="size-full overflow-visible"
          style={{ filter: "drop-shadow(1px 4px 3px rgb(0 0 0 / 0.55))" }}
          aria-hidden
        >
          <defs>
            <linearGradient id={`${id}-body`} x1="0" x2="1">
              <stop offset="0" stopColor={dark} />
              <stop offset="0.22" stopColor={bright} />
              <stop offset="0.5" stopColor={metal} />
              <stop offset="0.8" stopColor={metal} />
              <stop offset="1" stopColor={dark} />
            </linearGradient>
            <linearGradient id={`${id}-tab`} x1="0" x2="1" y2="0.3">
              <stop offset="0" stopColor={bright} />
              <stop offset="0.35" stopColor={metal} />
              <stop offset="1" stopColor={dark} />
            </linearGradient>
          </defs>
          {/* Body: wide where the two sides part, narrow where they meet */}
          <path
            d="M10 5Q10 1 15 1.500L24 6L33 1.500Q38 1 38 5L35.500 30Q35 35 30 35H18Q13 35 12.500 30Z"
            fill={`url(#${id}-body)`}
            stroke={dark}
          />
          <path
            d="M15 5L24 9.500L33 5"
            fill="none"
            stroke={bright}
            strokeLinecap="round"
          />
          <motion.g
            style={{
              rotate: swing,
              transformBox: "view-box",
              transformOrigin: "24px 23px",
            }}
          >
            <path
              fillRule="evenodd"
              d="M18 25Q18 19 24 19Q30 19 30 25L33.500 69Q34 78 24 78Q14 78 14.500 69ZM21.500 26V31Q21.500 33 24 33Q26.500 33 26.500 31V26Q26.500 23.500 24 23.500Q21.500 23.500 21.500 26ZM19.500 56L19 67Q19 73 24 73Q29 73 29 67L28.500 56Q28.500 53 24 53Q19.500 53 19.500 56Z"
              fill={`url(#${id}-tab)`}
              stroke={dark}
            />
            <path
              d="M19.500 36L17.500 64"
              stroke={bright}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </motion.g>
          {/* Bridge the tab hangs from */}
          <path
            d="M20.500 13Q20.500 10 24 10Q27.500 10 27.500 13V25Q27.500 28 24 28Q20.500 28 20.500 25Z"
            fill={`url(#${id}-body)`}
            stroke={dark}
          />
        </svg>
      </motion.div>
    </div>
  );
}

export default ZipperReveal;
