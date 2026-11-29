import { cn } from "@/lib/utils";

interface OrbitLoaderProps {
  /** Overall diameter in pixels. Default `48`. */
  size?: number;
  /** Any valid CSS colour for the orbiting dots. Default `currentColor`. */
  color?: string;
  /** Colour for the orbit rings themselves. Default is a muted border tone. */
  ringColor?: string;
  /** Show the ring strokes? Default `true`. */
  showRings?: boolean;
  /** Base rotation period in seconds — the inner ring. Default `1.2`. */
  speed?: number;
  /** Number of orbiting rings. 1–4. Default `3`. */
  rings?: number;
  /**
   * Length of the glowing comet tail behind each dot, in degrees of arc.
   * `0` hides it. Default `120`.
   */
  tail?: number;
  /** Extra classes applied to the root `<span>`. */
  className?: string;
  /** Accessible label. Default `"Loading"`. */
  label?: string;
}

const CLAMP = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

/**
 * A compact loader made of nested orbit rings. Each dot drags a fading
 * comet tail along its track; rings alternate direction and start at
 * staggered phases, so the dots never align for long. Pure CSS — zero JS
 * runtime.
 */
export function OrbitLoader({
  size = 48,
  color = "currentColor",
  ringColor,
  showRings = true,
  speed = 1.2,
  rings = 3,
  tail = 120,
  className,
  label = "Loading",
}: OrbitLoaderProps) {
  const safeRings = CLAMP(Math.round(rings), 1, 4);
  const safeTail = CLAMP(tail, 0, 340);
  const trackColor =
    ringColor ?? "color-mix(in oklab, currentColor 14%, transparent)";
  const dot = Math.max(3, Math.round(size * 0.09));
  // Stroke width shared by the track and the tail, so the tail reads as
  // the track lighting up behind the dot.
  const stroke = Math.max(1.5, dot * 0.45);
  // Cut a ring out of a filled disc: transparent inside, opaque for the
  // outer `stroke` pixels.
  const ringMask = `radial-gradient(farthest-side, transparent calc(100% - ${stroke}px), #000 calc(100% - ${stroke - 0.75}px))`;

  return (
    <>
      {/* React 19 hoists and dedupes styles that carry href + precedence,
          so twenty loaders on a page still inject one rule. */}
      <style href="nyxui-orbit-loader" precedence="default">
        {ORBIT_KEYFRAMES}
      </style>
      <span
        role="status"
        className={cn("relative inline-block shrink-0", className)}
        style={{
          width: size,
          height: size,
          // Only set colour when asked, so `text-*` classes keep working.
          color: color === "currentColor" ? undefined : color,
        }}
      >
        {Array.from({ length: safeRings }).map((_, i) => {
          // Evenly space ring diameters; the outer ring leaves room for the
          // dot's glow so nothing is clipped by the box.
          const t = (i + 1) / safeRings;
          const ringSize = Math.max(dot * 3, (size - dot) * (0.36 + t * 0.64));
          // Alternate direction + stagger speed so dots never synchronise.
          const reverse = i % 2 === 1;
          const dur = speed * (0.8 + i * 0.6);
          // Negative delay starts each ring part-way through its turn, so
          // the dots begin spread around the circle instead of stacked at
          // 12 o'clock.
          const delay = -dur * (i / safeRings);
          // The tail trails the dot (parked at 12 o'clock) on the side it
          // is moving away from.
          const tailGradient = reverse
            ? `conic-gradient(currentColor 0deg, transparent ${safeTail}deg)`
            : `conic-gradient(from ${360 - safeTail}deg, transparent 0deg, currentColor ${safeTail}deg, transparent ${safeTail}deg)`;
          return (
            <span
              key={i}
              aria-hidden="true"
              className="orbit-ring absolute top-1/2 left-1/2 rounded-full"
              style={{
                width: ringSize,
                height: ringSize,
                marginTop: -ringSize / 2,
                marginLeft: -ringSize / 2,
                animation: `orbit-spin ${dur}s linear ${delay}s infinite${reverse ? " reverse" : ""}`,
              }}
            >
              {showRings && (
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: trackColor,
                    mask: ringMask,
                    WebkitMask: ringMask,
                  }}
                />
              )}
              {safeTail > 0 && (
                <span
                  className="absolute inset-0 rounded-full opacity-80"
                  style={{
                    background: tailGradient,
                    mask: ringMask,
                    WebkitMask: ringMask,
                  }}
                />
              )}
              <span
                className="absolute left-1/2 rounded-full bg-current"
                style={{
                  width: dot,
                  height: dot,
                  top: stroke / 2 - dot / 2,
                  marginLeft: -dot / 2,
                  boxShadow: `0 0 ${dot * 1.5}px color-mix(in oklab, currentColor 70%, transparent)`,
                }}
              />
            </span>
          );
        })}
        <span className="sr-only">{label}</span>
      </span>
    </>
  );
}

const ORBIT_KEYFRAMES = `
@keyframes orbit-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .orbit-ring { animation-duration: 4s !important; }
}
`;

export default OrbitLoader;
