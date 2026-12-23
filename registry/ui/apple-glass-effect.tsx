"use client";

import { cn } from "@/lib/utils";
import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export interface GlassOptions {
  /** `liquid` bends what's behind the edges, `frosted` only blurs it. */
  mode: "liquid" | "frosted";
  /** Backdrop blur in px. */
  blur: number;
  /** How far the edges bend what's behind them, in px. */
  refraction: number;
  /** Width of the bending rim, in px. */
  depth: number;
  /** Rainbow split at the edges, in px. */
  dispersion: number;
  /** Backdrop saturation in percent. */
  saturation: number;
  /** Fill on top of the backdrop. Any CSS color, best mostly transparent. */
  tint: string;
  /** Edge highlight strength, 0 to 100. */
  highlight: number;
  /** Drop shadow strength, 0 to 100. */
  shadow: number;
}

export type GlassLook = "dome" | "prism" | "crystal" | "frost";

/** Ready-made settings. Any prop you pass wins over the look's value. */
export const GLASS_LOOKS: Record<GlassLook, GlassOptions> = {
  // Blurry inside, with a thick lens-like rim.
  dome: {
    mode: "liquid",
    blur: 7,
    refraction: 110,
    depth: 56,
    dispersion: 3,
    saturation: 150,
    tint: "rgba(255, 255, 255, 0.06)",
    highlight: 85,
    shadow: 50,
  },
  // Splits colour into a rainbow at the edges.
  prism: {
    mode: "liquid",
    blur: 0,
    refraction: 70,
    depth: 34,
    dispersion: 24,
    saturation: 160,
    tint: "rgba(255, 255, 255, 0.02)",
    highlight: 70,
    shadow: 35,
  },
  // Hard bend at the rim, a sharp clear middle.
  crystal: {
    mode: "liquid",
    blur: 0,
    refraction: 100,
    depth: 26,
    dispersion: 4,
    saturation: 110,
    tint: "rgba(255, 255, 255, 0.03)",
    highlight: 90,
    shadow: 30,
  },
  // A light blur and a gentle rim, easy to read through.
  frost: {
    mode: "liquid",
    blur: 3,
    refraction: 34,
    depth: 20,
    dispersion: 0,
    saturation: 120,
    tint: "rgba(255, 255, 255, 0.12)",
    highlight: 60,
    shadow: 35,
  },
};

export interface GlassContainerProps
  extends React.ComponentProps<"div">,
    Partial<GlassOptions> {
  /** Starting point for every option below. */
  look?: GlassLook;
  /** Corner radius in px. Leave it out to use a `rounded-*` class. */
  radius?: number;
}

interface Shape {
  width: number;
  height: number;
  radius: number;
}

/**
 * The displacement map, as SVG. Red rises left to right and blue top to
 * bottom, so every pixel would be pushed away from the centre; a blurred
 * neutral-grey panel on top cancels that everywhere except a rim `depth`
 * wide, which is where the glass bends what's behind it.
 */
function displacementMap(
  { width: w, height: h, radius }: Shape,
  depth: number,
): string {
  const d = Math.max(1, Math.min(depth, Math.min(w, h) / 2 - 1));
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
    "<defs>",
    '<linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>',
    '<linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient>',
    `<filter id="b"><feGaussianBlur stdDeviation="${d / 2}"/></filter>`,
    "</defs>",
    `<rect width="${w}" height="${h}" fill="url(#x)"/>`,
    `<rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>`,
    `<rect x="${d}" y="${d}" width="${w - 2 * d}" height="${h - 2 * d}" rx="${Math.max(0, radius - d)}" fill="#808080" filter="url(#b)"/>`,
    "</svg>",
  ].join("");
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const subscribe = (): (() => void) => () => {};

/** SVG filters on a backdrop only render in Chromium-based browsers. */
function canRefract(): boolean {
  const nav = navigator as Navigator & {
    userAgentData?: { brands: { brand: string }[] };
  };
  return !!nav.userAgentData?.brands.some((b) => b.brand === "Chromium");
}

/** Size and corner radius of an element, kept up to date. */
function useShape(ref: React.RefObject<HTMLElement | null>): Shape | null {
  const [shape, setShape] = useState<Shape | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = (): void => {
      const width = node.offsetWidth;
      const height = node.offsetHeight;
      if (width < 4 || height < 4) return setShape(null);
      const corner = getComputedStyle(node).borderTopLeftRadius;
      const half = Math.min(width, height) / 2;
      const value = parseFloat(corner) || 0;
      const radius = corner.endsWith("%") ? (value / 100) * half * 2 : value;
      const next = { width, height, radius: Math.min(half, radius) };
      setShape((prev) =>
        prev?.width === next.width &&
        prev.height === next.height &&
        prev.radius === next.radius
          ? prev
          : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  });

  return shape;
}

const white = (alpha: number): string => `rgba(255, 255, 255, ${alpha})`;
const black = (alpha: number): string => `rgba(0, 0, 0, ${alpha})`;

/** Lit edges, then the shadow the glass casts. */
function edges(highlight: number, shadow: number): string {
  const h = highlight / 100;
  const s = shadow / 100;
  return [
    `inset 0 1px 0 0 ${white(h * 0.9)}`,
    `inset 0 0 0 1px ${white(h * 0.3)}`,
    `inset 0 -1px 1px 0 ${white(h * 0.25)}`,
    `0 2px 6px ${black(s * 0.18)}`,
    `0 16px 40px -12px ${black(s * 0.45)}`,
  ].join(", ");
}

/** Keeps one colour channel, so each can bend by a different amount. */
const CHANNELS = [
  {
    name: "red",
    offset: 1,
    matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  },
  {
    name: "green",
    offset: 0,
    matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  },
  {
    name: "blue",
    offset: -1,
    matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
  },
];

/**
 * A pane of glass around any content. In Chromium its edges bend, split and
 * magnify whatever is behind them; other browsers get the frosted version.
 * It measures itself, so it can be any size and shape.
 */
export function GlassContainer({
  look = "dome",
  mode,
  blur,
  refraction,
  depth,
  dispersion,
  saturation,
  tint,
  highlight,
  shadow,
  radius,
  className,
  style,
  children,
  ...props
}: GlassContainerProps): React.JSX.Element {
  const base = GLASS_LOOKS[look];
  const bend = refraction ?? base.refraction;
  const rim = depth ?? base.depth;
  const split = dispersion ?? base.dispersion;
  const soften = blur ?? base.blur;
  const vivid = saturation ?? base.saturation;

  const paneRef = useRef<HTMLDivElement>(null);
  const shape = useShape(paneRef);
  const supported = useSyncExternalStore(subscribe, canRefract, () => false);
  const id = `glass-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const wanted = (mode ?? base.mode) === "liquid";
  const liquid = wanted && supported && !!shape;
  const map = useMemo(
    () => (liquid && shape ? displacementMap(shape, rim) : ""),
    [liquid, shape, rim],
  );
  // Clear looks have no blur; without the bend they need some to read as glass.
  const frosted = `blur(${wanted ? Math.max(4, soften) : soften}px) saturate(${vivid}%)`;

  return (
    <div
      className={cn("relative isolate rounded-4xl p-6 text-white", className)}
      style={{
        ...(radius === undefined ? {} : { borderRadius: radius }),
        ...style,
      }}
      {...props}
    >
      {liquid && shape && (
        <svg width="0" height="0" aria-hidden className="absolute">
          <filter
            id={id}
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={map}
              x="0"
              y="0"
              width={shape.width}
              height={shape.height}
              preserveAspectRatio="none"
              result="map"
            />
            {split > 0 ? (
              <>
                {CHANNELS.map(({ name, offset, matrix }) => (
                  <React.Fragment key={name}>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale={Math.max(0, bend + offset * split)}
                      xChannelSelector="R"
                      yChannelSelector="B"
                      result={`${name}-bent`}
                    />
                    <feColorMatrix
                      in={`${name}-bent`}
                      values={matrix}
                      result={name}
                    />
                  </React.Fragment>
                ))}
                <feBlend in="red" in2="green" mode="screen" result="yellow" />
                <feBlend in="yellow" in2="blue" mode="screen" result="bent" />
              </>
            ) : (
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={bend}
                xChannelSelector="R"
                yChannelSelector="B"
                result="bent"
              />
            )}
            <feColorMatrix
              in="bent"
              type="saturate"
              values={String(vivid / 100)}
              result="vivid"
            />
            <feGaussianBlur in="vivid" stdDeviation={soften} />
          </filter>
        </svg>
      )}
      {/* The glass itself, behind the content. */}
      <div
        ref={paneRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          background: tint ?? base.tint,
          boxShadow: edges(highlight ?? base.highlight, shadow ?? base.shadow),
          WebkitBackdropFilter: frosted,
          backdropFilter: liquid ? `url(#${id})` : frosted,
        }}
      />
      {children}
    </div>
  );
}
