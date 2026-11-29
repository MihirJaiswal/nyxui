"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface RipplePondProps {
  /** Simulation cell size in pixels. Lower = finer waves + more CPU. Default `4`. */
  cellSize?: number;
  /**
   * How strong each click/hover is. 1 is a gentle ripple; higher values
   * crank the amplitude. Default `18`.
   */
  strength?: number;
  /**
   * Energy retained each frame. 0 damps instantly, 1 means waves never
   * decay. Default `0.985`.
   */
  damping?: number;
  /**
   * Fire a ripple on pointer move in addition to press. Default `true`.
   * Hover ripples use a lower strength so the surface isn't saturated.
   * Ignored when the user prefers reduced motion.
   */
  ripplesOnHover?: boolean;
  /**
   * Let ambient droplets fall at random so the surface is alive before
   * anyone touches it. Default `false`. Ignored for reduced motion.
   */
  rain?: boolean;
  /** Any valid CSS colour for the lit wave crests. Default: sky blue. */
  color?: string;
  /** Any valid CSS colour for the pond surface. Default: card tone. */
  background?: string;
  className?: string;
}

type Rgb = readonly [number, number, number];

/**
 * A procedural 2-D water surface. The surface is a grid of height samples;
 * each frame, every cell becomes the average of its four neighbours minus
 * the previous value (classic Hugo Elias water sim), damped. The field is
 * shaded from its slope — crests facing the light glow in `color`, troughs
 * fall into shadow — and drawn at grid resolution, then smoothly upscaled,
 * so waves read as liquid rather than pixels. The loop sleeps once the
 * surface is calm or scrolled out of view, and wakes on the next touch.
 */
export function RipplePond({
  cellSize = 4,
  strength = 18,
  damping = 0.985,
  ripplesOnHover = true,
  rain = false,
  color = "var(--color-sky-400, #38bdf8)",
  background = "var(--color-card, rgb(20 20 22))",
  className,
}: RipplePondProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const hoverRipples = ripplesOnHover && !reduceMotion;
  const ambient = rain && !reduceMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // The field is painted into a grid-sized buffer, then stretched over
    // the canvas with smoothing on — that bilinear upscale is what turns
    // the cells into soft, continuous water.
    const buffer = document.createElement("canvas");
    const bctx = buffer.getContext("2d");
    if (!bctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let current: Float32Array = new Float32Array(0);
    let previous: Float32Array = new Float32Array(0);
    let image: ImageData | null = null;
    let raf = 0;
    let visible = true;

    const crest = toRgb(color, canvas);
    const surface = toRgb(background, canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      cols = Math.max(3, Math.ceil(width / cellSize));
      rows = Math.max(3, Math.ceil(height / cellSize));
      current = new Float32Array(cols * rows);
      previous = new Float32Array(cols * rows);
      buffer.width = cols;
      buffer.height = rows;
      image = bctx.createImageData(cols, rows);
    };

    const paint = () => {
      if (!image) return;
      const data = image.data;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let lit = 0;
          let shadow = 0;
          if (x > 0 && y > 0 && x < cols - 1 && y < rows - 1) {
            // Slope towards a light in the top-left: positive faces catch
            // the light, negative faces fall into shadow.
            const slope =
              previous[i - 1] -
              previous[i + 1] +
              (previous[i - cols] - previous[i + cols]);
            const height = Math.abs(previous[i]);
            lit = Math.min(1, Math.max(0, slope * 0.09) + height * 0.025);
            shadow = Math.min(0.55, Math.max(0, -slope * 0.05));
          }
          const keep = 1 - shadow;
          const o = i * 4;
          data[o] = (surface[0] + (crest[0] - surface[0]) * lit) * keep;
          data[o + 1] = (surface[1] + (crest[1] - surface[1]) * lit) * keep;
          data[o + 2] = (surface[2] + (crest[2] - surface[2]) * lit) * keep;
          data[o + 3] = 255;
        }
      }
      bctx.putImageData(image, 0, 0);
      ctx.drawImage(buffer, 0, 0, width, height);
    };

    const splash = (x: number, y: number, amount: number) => {
      const cx = Math.round(x / cellSize);
      const cy = Math.round(y / cellSize);
      // A soft round drop (radius 2 cells) — reads as a droplet rather
      // than a square once the field is shaded.
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const d2 = dx * dx + dy * dy;
          if (d2 > 5) continue;
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx <= 0 || ny <= 0 || nx >= cols - 1 || ny >= rows - 1) continue;
          previous[ny * cols + nx] += amount * Math.exp(-d2 * 0.45);
        }
      }
      wake();
    };

    const step = () => {
      raf = 0;
      // Core wave kernel — borders are implicitly 0.
      let maxAmp = 0;
      for (let y = 1; y < rows - 1; y++) {
        const yi = y * cols;
        for (let x = 1; x < cols - 1; x++) {
          const i = yi + x;
          const avg =
            (previous[i - 1] +
              previous[i + 1] +
              previous[i - cols] +
              previous[i + cols]) *
              0.5 -
            current[i];
          current[i] = avg * damping;
          const amp = Math.abs(current[i]);
          if (amp > maxAmp) maxAmp = amp;
        }
      }
      const tmp = previous;
      previous = current;
      current = tmp;

      // Once the surface is visually flat, zero it so the final frame is
      // clean, and sleep until something disturbs it again.
      if (maxAmp < 0.05) {
        previous.fill(0);
        current.fill(0);
        paint();
        return;
      }
      paint();
      if (visible) raf = requestAnimationFrame(step);
    };

    function wake() {
      if (!raf && visible) raf = requestAnimationFrame(step);
    }

    resize();
    paint();

    const localPoint = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top] as const;
    };
    const handleDown = (event: PointerEvent) => {
      const [x, y] = localPoint(event);
      splash(x, y, strength);
    };
    const handleMove = (event: PointerEvent) => {
      // Dragging (any pointer, incl. touch) always ripples; plain hover
      // only when enabled.
      const pressed = event.buttons !== 0;
      if (!pressed && !hoverRipples) return;
      const [x, y] = localPoint(event);
      splash(x, y, strength * (pressed ? 0.3 : 0.1));
    };

    canvas.addEventListener("pointerdown", handleDown);
    canvas.addEventListener("pointermove", handleMove);
    const resizeObserver = new ResizeObserver(() => {
      resize();
      paint();
    });
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    viewObserver.observe(canvas);

    let rainTimer: ReturnType<typeof setTimeout> | undefined;
    const drip = () => {
      if (visible) {
        splash(
          Math.random() * width,
          Math.random() * height,
          strength * (0.35 + Math.random() * 0.45),
        );
      }
      rainTimer = setTimeout(drip, 700 + Math.random() * 1400);
    };
    if (ambient) rainTimer = setTimeout(drip, 300);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rainTimer);
      canvas.removeEventListener("pointerdown", handleDown);
      canvas.removeEventListener("pointermove", handleMove);
      resizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [cellSize, strength, damping, hoverRipples, ambient, color, background]);

  // touch-none so a finger drag ripples the pond instead of scrolling.
  return (
    <canvas
      ref={canvasRef}
      className={cn("block h-full w-full touch-none rounded-xl", className)}
      aria-hidden="true"
    />
  );
}

/**
 * Resolve any CSS colour — `var(--color-brand)`, `oklch(…)`, `color-mix(…)`
 * — to RGB. The value is applied to a probe element so variables resolve in
 * this subtree, then painted onto a 1×1 canvas and read back, which
 * normalises every colour space to sRGB bytes.
 */
function toRgb(value: string, context: HTMLElement): Rgb {
  const probe = document.createElement("span");
  probe.style.color = value;
  context.parentElement?.appendChild(probe);
  const computed = getComputedStyle(probe).color || value;
  probe.remove();

  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [255, 255, 255];
  g.fillStyle = computed;
  g.fillRect(0, 0, 1, 1);
  const [r, gr, b] = g.getImageData(0, 0, 1, 1).data;
  return [r, gr, b];
}

export default RipplePond;
