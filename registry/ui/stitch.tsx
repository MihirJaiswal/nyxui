"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface StitchShapeBase {
  /** SVG path data, in the units of `viewBox`. */
  d: string;
  /** Thread colour. Any CSS colour except a `var()`. */
  color: string;
}

export type StitchShape =
  | (StitchShapeBase & {
      /** Packs the inside of the path with rows of thread. */
      type?: "fill";
      /** Direction the rows run, in degrees. Default `0`. */
      angle?: number;
    })
  | (StitchShapeBase & {
      /** Lays threads side by side across the path, like a patch border. */
      type: "satin";
      /** Width of the band, in `viewBox` units. Default `6`. */
      width?: number;
    })
  | (StitchShapeBase & {
      /** Sews single dashes along the path. */
      type: "running";
    });

export interface StitchProps {
  /** Shapes to sew, in order. Later shapes sit on top. */
  shapes: StitchShape[];
  /** Describes the finished picture to screen readers. */
  label: string;
  /** Coordinate space of the paths. Default `[200, 200]`. */
  viewBox?: readonly [width: number, height: number];
  /** Seconds the whole piece takes to sew. Default `5`. */
  duration?: number;
  /** Thickness of the thread, in `viewBox` units. Default `1.6`. */
  thread?: number;
  /** Length of one stitch, in `viewBox` units. Default `9`. */
  stitchLength?: number;
  /** Show the needle while sewing. Default `true`. */
  needle?: boolean;
  /** Called when the last stitch lands. */
  onComplete?: () => void;
  className?: string;
}

interface Thread {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  /** Lightness wobble from -1 to 1, so no two threads look identical. */
  tone: number;
}

/** Repeatable noise: redrawing after a resize must give the same picture. */
const noise = (n: number): number => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

function fillThreads(
  path: Path2D,
  outline: SVGPathElement,
  ctx: CanvasRenderingContext2D,
  angle: number,
  gap: number,
  length: number,
): Omit<Thread, "color" | "tone">[] {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // Bounds of the shape in a frame where the rows are horizontal.
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  const total = outline.getTotalLength();
  const samples = Math.max(60, Math.min(600, Math.ceil(total / 2)));
  for (let i = 0; i <= samples; i++) {
    const p = outline.getPointAtLength((i / samples) * total);
    const u = p.x * cos + p.y * sin;
    const v = -p.x * sin + p.y * cos;
    minU = Math.min(minU, u);
    maxU = Math.max(maxU, u);
    minV = Math.min(minV, v);
    maxV = Math.max(maxV, v);
  }

  const threads: Omit<Thread, "color" | "tone">[] = [];
  const probe = 0.6;
  let row = 0;
  for (let v = minV + gap / 2; v < maxV; v += gap, row++) {
    const line: Omit<Thread, "color" | "tone">[] = [];
    const push = (from: number, to: number): void => {
      if (to - from < probe) return;
      line.push({
        x1: from * cos - v * sin,
        y1: from * sin + v * cos,
        x2: to * cos - v * sin,
        y2: to * sin + v * cos,
      });
    };
    // Needle holes shift each row, so the fill never shows a seam.
    const shift = ((row * 0.382) % 1) * length;
    let start: number | null = null;
    for (let u = minU - probe; u <= maxU + probe * 2; u += probe) {
      const inside = ctx.isPointInPath(
        path,
        u * cos - v * sin,
        u * sin + v * cos,
      );
      if (inside && start === null) start = u;
      if (inside || start === null) continue;
      let from = start;
      let hole = Math.ceil((start - shift) / length) * length + shift;
      // Skip holes so close to an edge that they would leave a stub.
      if (hole - from < length * 0.25) hole += length;
      while (hole < u - length * 0.25) {
        push(from, hole);
        from = hole;
        hole += length;
      }
      push(from, u);
      start = null;
    }
    if (row % 2) {
      line.reverse();
      for (const t of line) {
        [t.x1, t.y1, t.x2, t.y2] = [t.x2, t.y2, t.x1, t.y1];
      }
    }
    threads.push(...line);
  }
  return threads;
}

function satinThreads(
  outline: SVGPathElement,
  gap: number,
  width: number,
): Omit<Thread, "color" | "tone">[] {
  const total = outline.getTotalLength();
  const count = Math.max(1, Math.round(total / gap));
  return Array.from({ length: count }, (_, i) => {
    const at = (i / count) * total;
    const p = outline.getPointAtLength(at);
    const before = outline.getPointAtLength(Math.max(0, at - 0.5));
    const after = outline.getPointAtLength(Math.min(total, at + 0.5));
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    const size = Math.hypot(dx, dy) || 1;
    const side = (i % 2 ? -1 : 1) * (width / 2);
    const nx = (-dy / size) * side;
    const ny = (dx / size) * side;
    return { x1: p.x - nx, y1: p.y - ny, x2: p.x + nx, y2: p.y + ny };
  });
}

function runningThreads(
  outline: SVGPathElement,
  length: number,
): Omit<Thread, "color" | "tone">[] {
  const total = outline.getTotalLength();
  const count = Math.max(1, Math.round(total / length));
  const step = total / count;
  return Array.from({ length: count }, (_, i) => {
    const a = outline.getPointAtLength(i * step);
    const b = outline.getPointAtLength((i + 0.62) * step);
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  });
}

function planThreads(
  shapes: StitchShape[],
  ctx: CanvasRenderingContext2D,
  thread: number,
  length: number,
): Thread[] {
  const gap = thread * 0.82;
  const threads: Thread[] = [];
  for (const shape of shapes) {
    const outline = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path",
    );
    outline.setAttribute("d", shape.d);
    const lines =
      shape.type === "satin"
        ? satinThreads(outline, gap, shape.width ?? 6)
        : shape.type === "running"
          ? runningThreads(outline, length)
          : fillThreads(
              new Path2D(shape.d),
              outline,
              ctx,
              shape.angle ?? 0,
              gap,
              length,
            );
    for (const line of lines) {
      threads.push({
        ...line,
        color: shape.color,
        tone: noise(threads.length + 1),
      });
    }
  }
  return threads;
}

function drawThread(
  ctx: CanvasRenderingContext2D,
  t: Thread,
  width: number,
): void {
  const line = (dx: number, dy: number, inset: number): void => {
    const ix = (t.x2 - t.x1) * inset;
    const iy = (t.y2 - t.y1) * inset;
    ctx.beginPath();
    ctx.moveTo(t.x1 + ix + dx, t.y1 + iy + dy);
    ctx.lineTo(t.x2 - ix + dx, t.y2 - iy + dy);
    ctx.stroke();
  };
  ctx.lineCap = "round";
  ctx.lineWidth = width;
  ctx.strokeStyle = "rgb(0 0 0 / 0.3)";
  line(width * 0.22, width * 0.38, 0);
  ctx.strokeStyle = t.color;
  line(0, 0, 0);
  ctx.strokeStyle =
    t.tone > 0
      ? `rgb(255 255 255 / ${t.tone * 0.1})`
      : `rgb(0 0 0 / ${t.tone * -0.14})`;
  line(0, 0, 0);
  // The middle of a stitch rides highest, so it alone catches the light.
  ctx.lineWidth = width * 0.34;
  ctx.strokeStyle = "rgb(255 255 255 / 0.3)";
  line(-width * 0.12, -width * 0.2, 0.24);
}

/**
 * Embroiders SVG paths onto the page one stitch at a time, starting when
 * they scroll into view. Change the `key` to sew the piece again.
 */
export function Stitch({
  shapes,
  label,
  viewBox = [200, 200],
  duration = 5,
  thread = 1.6,
  stitchLength = 9,
  needle = true,
  onComplete,
  className,
}: StitchProps): React.JSX.Element {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const needleRef = useRef<SVGSVGElement>(null);
  const progressRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  const inView = useInView(wrapperRef, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [width, height] = viewBox;
  // Shapes are usually written inline; compare them by content instead.
  const shapesKey = JSON.stringify(shapes);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !inView) return;

    const size = Math.max(0.3, thread);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const threads = planThreads(
      JSON.parse(shapesKey) as StitchShape[],
      ctx,
      size,
      Math.max(size * 2, stitchLength),
    );

    let drawn = 0;
    let frame = 0;
    let last = 0;
    progressRef.current = reduceMotion || duration <= 0 ? 1 : 0;

    const sewTo = (count: number): void => {
      for (; drawn < count; drawn++) drawThread(ctx, threads[drawn], size);
    };

    const placeNeedle = (now: number): void => {
      const node = needleRef.current;
      const tip = threads[Math.min(drawn, threads.length - 1)];
      if (!node || !tip) return;
      const lift = Math.abs(Math.sin(now / 45)) * 9;
      node.style.opacity = progressRef.current < 1 ? "1" : "0";
      node.style.left = `${(tip.x2 / width) * 100}%`;
      node.style.top = `${(tip.y2 / height) * 100}%`;
      node.style.transform = `translate(${lift * 0.5}px, ${-lift}px)`;
    };

    const resize = (): void => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      ctx.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );
      drawn = 0;
      sewTo(Math.floor(progressRef.current * threads.length));
    };

    const tick = (now: number): void => {
      // Cap the step so a background tab resumes where it left off.
      const step = last ? Math.min(now - last, 250) : 0;
      last = now;
      progressRef.current = Math.min(
        1,
        progressRef.current + step / (duration * 1000),
      );
      sewTo(Math.floor(progressRef.current * threads.length));
      placeNeedle(now);
      if (progressRef.current < 1) frame = requestAnimationFrame(tick);
      else onCompleteRef.current?.();
    };

    resize();
    if (progressRef.current < 1) frame = requestAnimationFrame(tick);
    else onCompleteRef.current?.();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [
    duration,
    height,
    inView,
    reduceMotion,
    shapesKey,
    stitchLength,
    thread,
    width,
  ]);

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={label}
      className={cn("relative w-80 max-w-full", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      {needle && (
        <svg
          ref={needleRef}
          viewBox="0 0 40 72"
          className="pointer-events-none absolute -mt-18 h-18 w-10 opacity-0 transition-opacity duration-300"
          aria-hidden
        >
          <path
            d="M0 72L31 6Q34 1 37 3T38 10L2 72Z"
            fill="#D9DEE6"
            stroke="#6B7280"
            strokeWidth="0.8"
          />
          <path
            d="M33 9L30 16"
            stroke="#374151"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

export default Stitch;
