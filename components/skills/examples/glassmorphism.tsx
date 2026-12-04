"use client";
/* eslint-disable @next/next/no-img-element -- demo backdrop, plain img on purpose */

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { Home, Library, Play, Radio, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ------------------------------------------------------------ refraction */

/**
 * Builds a displacement map for a rounded rectangle: neutral grey in the
 * middle (no bend), and near the rim each pixel points inward along the
 * edge normal, so the backdrop is pulled in and squeezed like a thick,
 * convex glass edge. R = x shift, G = y shift, 128 = none.
 */
function lensMap(w: number, h: number, r: number, bezel: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const cx = w / 2;
  const cy = h / 2;
  const hx = w / 2 - r;
  const hy = h / 2 - r;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - cx;
      const py = y + 0.5 - cy;
      const qx = Math.abs(px) - hx;
      const qy = Math.abs(py) - hy;
      // Signed distance to the rounded rect (negative inside).
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const d = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;

      // Outward normal of the nearest edge.
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy) || 1;
        nx = (qx / len) * Math.sign(px);
        ny = (qy / len) * Math.sign(py);
      } else if (qx > qy) {
        nx = Math.sign(px);
      } else {
        ny = Math.sign(py);
      }

      // 0 deep inside, 1 at the rim; a convex (circular) bevel profile.
      const t = Math.min(Math.max(1 + d / bezel, 0), 1);
      const m = 1 - Math.sqrt(1 - t * t);

      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * m * 127;
      img.data[i + 1] = 128 - ny * m * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

/**
 * Liquid glass surface: refracting rim + specular edge + a whisper of tint.
 *
 * Rather than `backdrop-filter: url()` (Chromium-only, and its filter space
 * doesn't line up with the element), the glass renders its own copy of the
 * backdrop, kept aligned every frame, and bends that copy with an ordinary
 * `filter: url()`, which works in every engine.
 */
function LiquidGlass({
  className,
  radius,
  bezel = 18,
  strength = 46,
  paneRef,
  backdrop,
  children,
}: {
  className?: string;
  radius: number;
  bezel?: number;
  strength?: number;
  /** The element the backdrop fills; the copy is aligned to it. */
  paneRef: React.RefObject<HTMLDivElement | null>;
  backdrop: React.ReactNode;
  children?: React.ReactNode;
}): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
  const id = `lg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(
    null,
  );

  // One displacement map per size, rebuilt only when the glass resizes.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const build = (): void => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (w && h)
        setMap({
          url: lensMap(w, h, Math.min(radius, w / 2, h / 2), bezel),
          w,
          h,
        });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius, bezel]);

  // Keep the backdrop copy registered under the glass, written straight to
  // the DOM each frame (no React state on the hot path). Offscreen panes skip
  // the measuring entirely.
  const inView = useInView(paneRef);
  useAnimationFrame(() => {
    if (!inView) return;
    const el = ref.current;
    const pane = paneRef.current;
    const clone = cloneRef.current;
    if (!el || !pane || !clone) return;
    const a = el.getBoundingClientRect();
    const b = pane.getBoundingClientRect();
    clone.style.width = `${b.width}px`;
    clone.style.height = `${b.height}px`;
    clone.style.transform = `translate(${b.left - a.left}px, ${b.top - a.top}px)`;
  });

  return (
    <div
      ref={ref}
      className={cn("relative isolate", className)}
      style={{ borderRadius: radius }}
    >
      {map && (
        <svg aria-hidden className="absolute size-0">
          <filter
            id={id}
            x="0"
            y="0"
            width={map.w}
            height={map.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={map.url}
              x="0"
              y="0"
              width={map.w}
              height={map.h}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={strength}
              xChannelSelector="R"
              yChannelSelector="G"
              result="bent"
            />
            <feGaussianBlur in="bent" stdDeviation="0.5" result="soft" />
            <feColorMatrix in="soft" type="saturate" values="1.5" />
          </filter>
        </svg>
      )}
      {/* 1. The lens: an aligned copy of the backdrop, bent at the rim. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden"
        style={{ borderRadius: radius }}
      >
        <div
          className="relative size-full"
          style={{ filter: map ? `url(#${id}) brightness(1.06)` : undefined }}
        >
          <div ref={cloneRef} className="absolute top-0 left-0">
            {backdrop}
          </div>
        </div>
      </div>
      {/* 2. Tint: a whisper, lighter in light mode, smoky in dark. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-white/[0.08] dark:bg-black/[0.12]"
        style={{ borderRadius: radius }}
      />
      {/* 3. Specular rim: bright top-left, softer bottom-right, plus float. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 shadow-[inset_1.5px_1.5px_1px_-0.5px_rgb(255_255_255/0.85),inset_-1px_-1px_1px_-0.5px_rgb(255_255_255/0.45),inset_0_0_0_0.5px_rgb(255_255_255/0.35),inset_0_-10px_18px_-12px_rgb(255_255_255/0.35),0_10px_30px_-8px_rgb(0_0_0/0.35)]"
        style={{ borderRadius: radius }}
      />
      {children}
    </div>
  );
}

/** The 2020 look, for comparison: thick frost, flat white fill, a hard border. */
function FrostedGlass({
  className,
  radius,
  children,
}: {
  className?: string;
  radius: number;
  paneRef: React.RefObject<HTMLDivElement | null>;
  backdrop: React.ReactNode;
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "relative border border-white/40 bg-white/25 backdrop-blur-xl",
        className,
      )}
      style={{ borderRadius: radius }}
    >
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- scene */

const TABS = [
  { label: "Home", Icon: Home },
  { label: "Search", Icon: Search },
  { label: "Radio", Icon: Radio },
  { label: "Library", Icon: Library },
] as const;

/** Lens stops, in pane fractions, for the idle autoplay. */
const STOPS = [
  { x: 0.18, y: 0.36 },
  { x: 0.42, y: 0.3 },
  { x: 0.62, y: 0.42 },
  { x: 0.36, y: 0.48 },
] as const;

function Backdrop(): React.ReactElement {
  return (
    <>
      <img
        src="/blocks/images/footer/footer1.webp"
        alt=""
        className="absolute inset-0 size-full object-cover object-[50%_60%]"
      />
      {/* Hard-edged type behind the glass is what makes refraction visible. */}
      <div className="absolute inset-x-0 top-[14%] px-8">
        <p className="text-[64px] leading-[0.9] font-semibold tracking-[-0.05em] text-white/95">
          Golden
          <br />
          hour
        </p>
        <p className="mt-3 flex gap-1.5">
          {["#f97316", "#facc15", "#22d3ee", "#a78bfa", "#f43f5e"].map((c) => (
            <span
              key={c}
              className="h-2 w-8 rounded-full"
              style={{ background: c }}
            />
          ))}
        </p>
      </div>
    </>
  );
}

function Scene({
  tick,
  liquid,
}: {
  tick: number;
  liquid: boolean;
}): React.ReactElement {
  const reduce = !!useReducedMotion();
  const paneRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lastTouch = useRef(0);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = paneRef.current;
    if (!el) return;
    const m = (): void => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Idle autoplay: glide the lens between stops; yield to the user for 4s.
  useEffect(() => {
    if (!size.w || reduce || Date.now() - lastTouch.current < 4000) return;
    const s = STOPS[tick % STOPS.length];
    const opts = {
      type: "spring",
      stiffness: 60,
      damping: 16,
      mass: 1.2,
    } as const;
    const a = animate(x, s.x * size.w - 48, opts);
    const b = animate(y, s.y * size.h - 48, opts);
    return () => {
      a.stop();
      b.stop();
    };
  }, [tick, size, reduce, x, y]);

  const Glass = liquid ? LiquidGlass : FrostedGlass;

  return (
    <div
      ref={paneRef}
      className="relative size-full overflow-hidden bg-neutral-900"
    >
      <Backdrop />

      {/* Draggable lens. */}
      <motion.div
        drag
        dragConstraints={paneRef}
        dragElastic={0.12}
        dragMomentum={false}
        onPointerDown={() => {
          lastTouch.current = Date.now();
        }}
        style={{ x, y }}
        className="absolute top-0 left-0 z-10 cursor-grab touch-none active:cursor-grabbing"
      >
        <Glass
          radius={48}
          paneRef={paneRef}
          backdrop={<Backdrop />}
          className="grid size-24 place-items-center"
        >
          <Play
            className={cn(
              "size-6 translate-x-0.5",
              liquid
                ? "fill-white text-white drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]"
                : "fill-white/80 text-white/80",
            )}
          />
        </Glass>
      </motion.div>

      {/* iOS-style tab bar. */}
      <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center">
        <Glass
          radius={28}
          paneRef={paneRef}
          backdrop={<Backdrop />}
          className="flex h-14 items-center gap-1 px-2"
        >
          {TABS.map(({ label, Icon }, i) => (
            <span
              key={label}
              className={cn(
                "flex w-16 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium",
                i === 0
                  ? liquid
                    ? "bg-white/25 text-white"
                    : "bg-white/40 text-white"
                  : "text-white/85",
                liquid && "drop-shadow-[0_1px_1px_rgb(0_0_0/0.3)]",
              )}
            >
              <Icon className="size-4" />
              {label}
            </span>
          ))}
        </Glass>
      </div>
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return <Scene tick={tick} liquid={false} />;
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return <Scene tick={tick} liquid />;
}

export const glassmorphismExample: SkillExample = {
  Before,
  After,
  caption:
    "A glass play button and tab bar over a photo. Drag the button across the type to see the edge bend it.",
  rules: [
    "Clear, not frosted: the backdrop stays sharp in the middle",
    "A displacement map bends the backdrop only at the rim, like thick glass",
    "Specular rim: bright top-left, soft bottom-right, no hard border",
    "The lens bends a mirrored copy of the backdrop, so it works in every browser",
  ],
  controls: ["play"],
};
