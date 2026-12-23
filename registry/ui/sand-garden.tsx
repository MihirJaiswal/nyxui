"use client";

import { useEffect, useId, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SandGardenStone {
  /** Centre of the stone, as a percentage of the garden. */
  x: number;
  y: number;
  /** Width in pixels. */
  size: number;
}

export interface SandGardenHandle {
  /** Draws a board across the tray, leaving fresh, even sand behind it. */
  smooth: () => void;
}

export interface SandGardenProps {
  /** Stones resting on the sand. The rake goes around them. */
  stones?: SandGardenStone[];
  /** Prongs on the rake. Default `7`. */
  tines?: number;
  /** Space between grooves, in pixels. Default `9`. */
  spacing?: number;
  /** Colour of the sand. Any CSS colour except a `var()`. */
  sand?: string;
  /** Wooden tray around the sand. Default `true`. */
  frame?: boolean;
  /** Describes the garden to screen readers. */
  label?: string;
  /** Gives access to `smooth()`. */
  ref?: React.Ref<SandGardenHandle>;
  /** Anything to place on top, such as a heading. */
  children?: React.ReactNode;
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

interface Garden {
  move: (point: Point) => void;
  stop: () => void;
  smooth: () => void;
}

const DEFAULT_STONES: SandGardenStone[] = [
  { x: 27, y: 60, size: 104 },
  { x: 37, y: 38, size: 52 },
  { x: 75, y: 34, size: 76 },
];
/** Rings raked around every stone. */
const RINGS = 4;
/** Points kept for redrawing after a resize. */
const MEMORY = 6000;
/** Long strokes are stored in pieces, so old ones can be dropped. */
const STROKE = 400;
/** Low light from the top left, which is what makes the grooves stand out. */
const LIGHT = { x: -0.56, y: -0.62, z: 0.55 };
/** Fainter light from the side, so grooves along the main one still show. */
const FILL = { x: 0.5, y: -0.5, z: 0.7 };
const GRAIN = 256;
const SWEEP_MS = 1100;

const mix = (from: number, to: number, t: number): number => {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

function toRgb(color: string): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [220, 201, 163];
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [red, green, blue] = ctx.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

/** How far out a stone's edge is at an angle. Every stone is a bit uneven. */
const outline = (angle: number, seed: number): number =>
  1 +
  0.06 * Math.sin(2 * angle + seed * 2.1) +
  0.045 * Math.sin(3 * angle + seed * 4.7) +
  0.018 * Math.sin(5 * angle + seed * 1.3);

/**
 * A tray of sand to rake. The surface is a real height map, lit from one side,
 * so grooves cut through each other the way they do in sand.
 */
export function SandGarden({
  stones = DEFAULT_STONES,
  tines = 7,
  spacing = 9,
  sand = "#DCC9A3",
  frame = true,
  label = "Raked sand garden with smooth stones",
  ref,
  children,
  className,
}: SandGardenProps): React.JSX.Element {
  const id = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rakeRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const strokesRef = useRef<Point[][]>([]);
  const gardenRef = useRef<Garden | null>(null);
  // Stones are usually written inline; compare them by content instead.
  const stonesKey = JSON.stringify(stones);
  const prongs = Math.max(2, Math.round(tines));
  const pitch = Math.max(4, spacing);

  useImperativeHandle(
    ref,
    () => ({ smooth: () => gardenRef.current?.smooth() }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const rocks = JSON.parse(stonesKey) as SandGardenStone[];
    const [red, green, blue] = toRgb(sand);
    const grain = Float32Array.from({ length: GRAIN * GRAIN }, Math.random);

    let ratio = 1;
    let gap = pitch;
    let width = 0;
    let height = 0;
    /** Height of the sand: -1 in a groove, 1 on a ridge. */
    let sandMap = new Float32Array(0);
    /** The untouched garden, for smoothing it over. */
    let freshMap = new Float32Array(0);
    let stoneMap = new Float32Array(0);
    /** How much of a pixel is stone, and how much light reaches the sand. */
    let cover = new Float32Array(0);
    let shade = new Float32Array(0);
    let guarded = new Uint8Array(0);

    let last: Point | null = null;
    let facing: number | null = null;
    let current: Point[] | null = null;
    let sweep = 0;

    const grainAt = (x: number, y: number): number =>
      grain[(y % GRAIN) * GRAIN + (x % GRAIN)] - 0.5;

    /** Works out everything that only depends on the size of the tray. */
    const build = (): void => {
      const size = width * height;
      sandMap = new Float32Array(size);
      freshMap = new Float32Array(size);
      stoneMap = new Float32Array(size);
      cover = new Float32Array(size);
      shade = new Float32Array(size).fill(1);
      guarded = new Uint8Array(size);

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          // Nobody rakes a perfectly straight line.
          const wander =
            Math.sin(x / (gap * 21)) * 0.09 + Math.sin(x / (gap * 8.3)) * 0.04;
          freshMap[y * width + x] =
            Math.cos(2 * Math.PI * (y / gap + wander)) + grainAt(x, y) * 0.3;
        }
      }

      const nearest = new Float32Array(size).fill(Infinity);
      rocks.forEach((rock, index) => {
        const seed = index + 1;
        const cx = (rock.x / 100) * width;
        const cy = (rock.y / 100) * height;
        const rx = (rock.size / 2) * ratio;
        const ry = rx * 0.76;
        const lean = Math.sin(seed * 3.3) * 0.35;
        const cos = Math.cos(lean);
        const sin = Math.sin(lean);
        /** Distance from the centre, where 1 is the edge of the stone. */
        const reach = (x: number, y: number): number => {
          const u = ((x - cx) * cos + (y - cy) * sin) / rx;
          const v = ((y - cy) * cos - (x - cx) * sin) / ry;
          return Math.hypot(u, v) / outline(Math.atan2(v, u), seed);
        };
        const margin = rx * 1.5 + gap * (RINGS + 1);
        const fall = rx * 0.26;

        for (
          let y = Math.max(0, Math.floor(cy - margin));
          y < Math.min(height, cy + margin);
          y++
        ) {
          for (
            let x = Math.max(0, Math.floor(cx - margin));
            x < Math.min(width, cx + margin);
            x++
          ) {
            const i = y * width + x;
            const rho = Math.max(0.001, reach(x, y));
            const length = Math.hypot(x - cx, y - cy);
            const distance = length - length / rho;

            if (distance < nearest[i]) {
              nearest[i] = distance;
              if (distance < gap * (RINGS + 0.5)) {
                // Only the stone itself stops the rake, not the rings.
                if (distance < gap * 0.35) guarded[i] = 1;
                freshMap[i] =
                  distance > 0
                    ? -Math.cos(2 * Math.PI * (distance / gap)) +
                      grainAt(x, y) * 0.3
                    : 0;
              }
            }
            // Dome that is flat on top and rolls off steeply at the rim.
            if (rho < 1.05) {
              const dome = Math.pow(Math.max(0, 1 - Math.pow(rho, 2.3)), 0.62);
              stoneMap[i] = Math.max(stoneMap[i], dome * rx * 0.62);
              cover[i] = Math.max(cover[i], mix(0.8, -0.8, distance));
            }
            // Cast shadow, softer further out, plus a dark line of contact.
            const cast = mix(1.22, 0.72, reach(x - fall, y - fall * 1.1));
            const contact = mix(rx * 0.14, 0, Math.max(0, distance));
            shade[i] *= (1 - cast * 0.52) * (1 - contact * 0.35);
          }
        }
      });
      sandMap.set(freshMap);
    };

    /** Lights part of the garden and paints it. */
    const render = (
      left: number,
      top: number,
      right: number,
      bottom: number,
    ): void => {
      const x0 = Math.max(0, Math.floor(left));
      const y0 = Math.max(0, Math.floor(top));
      const x1 = Math.min(width, Math.ceil(right));
      const y1 = Math.min(height, Math.ceil(bottom));
      if (x1 <= x0 || y1 <= y0) return;
      const image = ctx.createImageData(x1 - x0, y1 - y0);
      const { data } = image;
      const depth = gap * 0.105;
      let out = 0;

      for (let y = y0; y < y1; y++) {
        const up = y > 0 ? -width : 0;
        const down = y < height - 1 ? width : 0;
        for (let x = x0; x < x1; x++) {
          const i = y * width + x;
          const before = x > 0 ? i - 1 : i;
          const after = x < width - 1 ? i + 1 : i;
          const stone = cover[i];
          let r = 0;
          let g = 0;
          let b = 0;

          if (stone < 1) {
            const nx = (sandMap[before] - sandMap[after]) * 0.5 * depth;
            const ny = (sandMap[i + up] - sandMap[i + down]) * 0.5 * depth;
            const lit =
              Math.max(0, nx * LIGHT.x + ny * LIGHT.y + LIGHT.z) /
              Math.sqrt(nx * nx + ny * ny + 1) /
              LIGHT.z;
            const side =
              Math.max(0, nx * FILL.x + ny * FILL.y + FILL.z) / FILL.z;
            const speck = grainAt(x, y);
            // Deep sand is darker; a few grains catch the light.
            const tone =
              (0.34 + 0.42 * Math.min(lit, 1.45) + 0.24 * side) *
              (0.98 + sandMap[i] * 0.075) *
              (1 + speck * 0.16 + (speck > 0.47 ? 0.16 : 0)) *
              shade[i];
            r = red * tone;
            g = green * tone * (0.985 + 0.015 * tone);
            b = blue * tone * (0.95 + 0.05 * tone);
          }

          if (stone > 0) {
            const nx = (stoneMap[before] - stoneMap[after]) * 0.5;
            const ny = (stoneMap[i + up] - stoneMap[i + down]) * 0.5;
            const length = Math.sqrt(nx * nx + ny * ny + 1);
            const lit = Math.max(
              0,
              (nx * LIGHT.x + ny * LIGHT.y + LIGHT.z) / length,
            );
            // Granite: a dark base, pale flecks, and a soft sheen.
            const speck = grainAt(x >> 1, y >> 1);
            const fleck = speck > 0.4 ? 26 : speck < -0.42 ? -16 : speck * 12;
            const bounce = Math.max(0, ny / length) * 0.16;
            const sheen = Math.pow(lit, 9) * 58;
            const tone = 0.24 + lit * 0.92;
            const base = 92 + fleck;
            r = r * (1 - stone) + (base * tone + sheen + red * bounce) * stone;
            g =
              g * (1 - stone) +
              ((base + 2) * tone + sheen + green * bounce) * stone;
            b =
              b * (1 - stone) +
              ((base + 7) * tone + sheen + blue * bounce) * stone;
          }

          data[out++] = r;
          data[out++] = g;
          data[out++] = b;
          data[out++] = 255;
        }
      }
      ctx.putImageData(image, x0, y0);
    };

    /** Presses the rake into the sand at one spot. */
    const press = (cx: number, cy: number, angle: number): void => {
      const nx = -Math.sin(angle);
      const ny = Math.cos(angle);
      const half = (prongs * gap) / 2;
      const berm = gap * 0.3;
      for (let d = -half - berm; d <= half + berm; d += 0.5) {
        const x = Math.round(cx + nx * d);
        const y = Math.round(cy + ny * d);
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const i = y * width + x;
        if (guarded[i]) continue;
        // Measured from the pixel itself, so the grooves stay smooth.
        const across = (x - cx) * nx + (y - cy) * ny;
        const profile =
          Math.cos(2 * Math.PI * (across / gap + prongs / 2)) +
          grainAt(x, y) * 0.3;
        // Sand pushed aside piles up along the edges.
        sandMap[i] =
          Math.abs(across) > half ? Math.max(sandMap[i], profile) : profile;
      }
    };

    const rake = (from: Point, to: Point, paint: boolean): void => {
      const dx = (to.x - from.x) * ratio;
      const dy = (to.y - from.y) * ratio;
      const distance = Math.hypot(dx, dy);
      if (!distance) return;
      const heading = Math.atan2(dy, dx);
      const before: number = facing ?? heading;
      // Turn gradually, so the prongs draw curves instead of kinks.
      let turn = heading - before;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      turn *= Math.min(1, distance / (gap * 4));
      facing = before + turn;

      const half = (prongs * gap) / 2;
      const steps = Math.ceil(Math.max(distance, Math.abs(turn) * half) / 0.7);
      for (let step = 1; step <= steps; step++) {
        const t = step / steps;
        press(
          from.x * ratio + dx * t,
          from.y * ratio + dy * t,
          before + turn * t,
        );
      }
      if (!paint) return;
      const pad = half + gap;
      render(
        Math.min(from.x, to.x) * ratio - pad,
        Math.min(from.y, to.y) * ratio - pad,
        Math.max(from.x, to.x) * ratio + pad,
        Math.max(from.y, to.y) * ratio + pad,
      );
    };

    const placeRake = (point: Point): void => {
      const element = rakeRef.current;
      if (!element) return;
      element.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${facing ?? -0.5}rad)`;
    };

    const remember = (point: Point): void => {
      current?.push({
        x: (point.x * ratio) / width,
        y: (point.y * ratio) / height,
      });
    };

    const endSweep = (): void => {
      cancelAnimationFrame(sweep);
      sweep = 0;
      if (boardRef.current) boardRef.current.style.opacity = "0";
    };

    const begin = (point: Point): void => {
      current = [];
      strokesRef.current.push(current);
      let kept = 0;
      for (const stroke of strokesRef.current) kept += stroke.length;
      while (kept > MEMORY && strokesRef.current.length > 1) {
        kept -= strokesRef.current.shift()?.length ?? 0;
      }
      remember(point);
    };

    gardenRef.current = {
      move: (point) => {
        if (sweep) {
          // The board is passing; wait for it to finish.
          last = null;
        } else if (!last) {
          last = point;
          facing = null;
          begin(point);
        } else if (Math.hypot(point.x - last.x, point.y - last.y) >= 2) {
          rake(last, point, true);
          last = point;
          remember(point);
          if (current && current.length >= STROKE) begin(point);
        }
        placeRake(point);
      },
      stop: () => {
        last = null;
        current = null;
      },
      smooth: () => {
        endSweep();
        strokesRef.current = [];
        last = null;
        current = null;
        const board = boardRef.current;
        if (
          !board ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          sandMap.set(freshMap);
          render(0, 0, width, height);
          return;
        }
        let done = 0;
        const began = performance.now();
        const frameStep = (now: number): void => {
          const t = Math.min(1, Math.max(0, now - began) / SWEEP_MS);
          const edge = Math.round(width * (t * t * (3 - 2 * t)));
          for (let y = 0; y < height; y++) {
            const row = y * width;
            sandMap.set(freshMap.subarray(row + done, row + edge), row + done);
          }
          render(done - 1, 0, edge + 1, height);
          done = edge;
          board.style.opacity = t < 1 ? "1" : "0";
          board.style.transform = `translateX(${edge / ratio}px)`;
          sweep = t < 1 ? requestAnimationFrame(frameStep) : 0;
        };
        sweep = requestAnimationFrame(frameStep);
      },
    };

    const resize = (): void => {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.round(canvas.clientWidth * ratio);
      const nextHeight = Math.round(canvas.clientHeight * ratio);
      if (!nextWidth || !nextHeight) return;
      if (nextWidth === width && nextHeight === height) return;
      endSweep();
      width = canvas.width = nextWidth;
      height = canvas.height = nextHeight;
      gap = pitch * ratio;
      build();
      const place = (point: Point): Point => ({
        x: (point.x * width) / ratio,
        y: (point.y * height) / ratio,
      });
      for (const stroke of strokesRef.current) {
        facing = null;
        for (let i = 1; i < stroke.length; i++) {
          rake(place(stroke[i - 1]), place(stroke[i]), false);
        }
      }
      render(0, 0, width, height);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(sweep);
      gardenRef.current = null;
    };
  }, [pitch, prongs, sand, stonesKey]);

  const locate = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handleMove = (event: React.PointerEvent<HTMLCanvasElement>): void => {
    // A second finger would drag the rake back and forth.
    if (!event.isPrimary) return;
    gardenRef.current?.move(locate(event));
    if (rakeRef.current) rakeRef.current.dataset.state = "down";
  };

  // For a finger, this also runs when it lifts or starts to scroll.
  const handleLeave = (): void => {
    gardenRef.current?.stop();
    if (rakeRef.current) rakeRef.current.dataset.state = "hidden";
  };

  const head = prongs * pitch;

  return (
    <div
      className={cn(
        "relative h-104 w-full max-w-3xl",
        frame && "rounded-xl p-3",
        className,
      )}
      style={
        frame
          ? {
              backgroundColor: "#4A2F1D",
              backgroundImage:
                "repeating-linear-gradient(91deg, rgb(0 0 0 / 0.12) 0 1px, transparent 1px 5px, rgb(255 220 170 / 0.05) 5px 6px, transparent 6px 13px), linear-gradient(180deg, #6B4529, #3E2616)",
              boxShadow:
                "inset 0 1px 0 rgb(255 225 185 / 0.35), inset 0 -2px 3px rgb(0 0 0 / 0.45)",
            }
          : undefined
      }
    >
      <div
        className={cn(
          "relative size-full overflow-hidden",
          frame ? "rounded-sm" : "rounded-xl",
        )}
        style={{ backgroundColor: sand }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full cursor-none touch-pan-y"
          onPointerEnter={handleMove}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        />
        {frame && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow:
                "inset 5px 7px 10px rgb(40 20 0 / 0.55), inset -1px -1px 2px rgb(255 240 210 / 0.4)",
            }}
          />
        )}
        <div
          ref={boardRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-2 w-4 opacity-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #7A5232, #B98553 35%, #8A5C38)",
            boxShadow: "4px 3px 8px rgb(40 20 0 / 0.5)",
          }}
        />
        <div
          ref={rakeRef}
          aria-hidden
          data-state="hidden"
          className="pointer-events-none absolute top-0 left-0 size-0 transition-opacity duration-150 data-[state=hidden]:opacity-0"
        >
          <svg
            width={220}
            height={head + 20}
            viewBox={`-20 ${-head / 2 - 10} 220 ${head + 20}`}
            className="absolute -left-5 overflow-visible"
            style={{
              top: -head / 2 - 10,
              filter: "drop-shadow(5px 7px 4px rgb(50 25 0 / 0.45))",
            }}
          >
            <defs>
              <linearGradient id={`${id}-handle`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#D9A871" />
                <stop offset="0.5" stopColor="#B27C48" />
                <stop offset="1" stopColor="#7C502B" />
              </linearGradient>
              <linearGradient id={`${id}-head`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#8D5D34" />
                <stop offset="0.45" stopColor="#C8935B" />
                <stop offset="1" stopColor="#8A5930" />
              </linearGradient>
            </defs>
            {Array.from({ length: prongs }, (_, i) => (
              <rect
                key={i}
                x={-7}
                y={(i + 0.5) * pitch - head / 2 - 1.75}
                width={9}
                height={3.5}
                rx={1.75}
                fill="#6A4425"
              />
            ))}
            <rect
              x={4}
              y={-4}
              width={190}
              height={8}
              rx={4}
              fill={`url(#${id}-handle)`}
            />
            <rect
              x={-2}
              y={-head / 2 - 3}
              width={11}
              height={head + 6}
              rx={3}
              fill={`url(#${id}-head)`}
            />
          </svg>
        </div>
        {children && (
          <div className="pointer-events-none relative">{children}</div>
        )}
      </div>
    </div>
  );
}

export default SandGarden;
