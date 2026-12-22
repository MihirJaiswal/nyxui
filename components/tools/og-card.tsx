import type { ToolSlug } from "@/lib/tools";
import { BRAND_HEX, BRAND_TILE_GRADIENT } from "@/lib/brand";

/**
 * Social cards for /tools and each tool, rendered by `next/og` (Satori), so
 * only inline styles and flexbox. Text is English: the OG font has no
 * CJK/Hangul glyphs. Each tool gets a motif of what it makes.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const BRAND = BRAND_HEX;

/** Title size that keeps the longest word, such as a domain, in its column. */
function titleSize(title: string): number {
  const longest = Math.max(...title.split(" ").map((word) => word.length));
  return Math.min(
    title.length > 26 ? 64 : 76,
    Math.floor(600 / (longest * 0.54)),
  );
}

/** Card frame: brand mark, eyebrow, title, summary and a motif on the right. */
export function OgCard({
  eyebrow,
  title,
  summary,
  motif,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  motif: React.ReactElement;
}): React.ReactElement {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        padding: "64px 72px",
        gap: 48,
        backgroundColor: "#050506",
        backgroundImage:
          "radial-gradient(ellipse 60% 50% at 85% 15%, rgba(232, 111, 50, 0.28) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 10% 90%, rgba(232, 111, 50, 0.12) 0%, transparent 55%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: BRAND_TILE_GRADIENT,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            Nyx UI Tools
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 22,
              fontFamily: "ui-monospace, monospace",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: BRAND,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: titleSize(title),
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(255,255,255,0.62)",
              lineHeight: 1.35,
            }}
          >
            {summary}
          </div>
        </div>
      </div>
      <div
        style={{
          width: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {motif}
      </div>
    </div>
  );
}

const tile = {
  width: 360,
  height: 360,
  borderRadius: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
} as const;

/** A visual of what each tool produces. */
export function ToolMotif({ slug }: { slug: ToolSlug }): React.ReactElement {
  switch (slug) {
    case "box-shadow-generator":
      return (
        <div style={{ ...tile, backgroundColor: "#e7e5e4" }}>
          <div
            style={{
              width: 220,
              height: 150,
              borderRadius: 24,
              backgroundColor: "white",
              boxShadow:
                "0 1px 2px rgba(15,23,42,0.06), 0 4px 8px rgba(15,23,42,0.06), 0 16px 32px rgba(15,23,42,0.10), 0 40px 70px rgba(15,23,42,0.14)",
            }}
          />
        </div>
      );
    case "mesh-gradient-generator":
      return (
        <div
          style={{
            ...tile,
            backgroundColor: "#1b1033",
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #ff7a3d 0%, transparent 55%), radial-gradient(circle at 80% 30%, #7b5cff 0%, transparent 55%), radial-gradient(circle at 40% 85%, #ff3d77 0%, transparent 55%), radial-gradient(circle at 85% 85%, #22d3ee 0%, transparent 50%)",
          }}
        />
      );
    case "css-pattern-generator":
      return (
        <div
          style={{
            ...tile,
            backgroundColor: "#0a0a0b",
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.45) 2px, transparent 2.5px)",
            backgroundSize: "24px 24px",
          }}
        />
      );
    case "clip-path-generator":
      return (
        <div style={{ ...tile, backgroundColor: "#0a0a0b" }}>
          <svg width="260" height="260" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff8a3d" />
                <stop offset="0.5" stopColor="#ff3d77" />
                <stop offset="1" stopColor="#7b5cff" />
              </linearGradient>
            </defs>
            <polygon
              points="50,2 61,35 97,35 68,57 79,92 50,71 21,92 32,57 3,35 39,35"
              fill="url(#g)"
            />
          </svg>
        </div>
      );
    case "svg-line-drawing-animation":
      return (
        <div style={{ ...tile, backgroundColor: "#0a0a0b" }}>
          <svg width="300" height="200" viewBox="0 0 200 120">
            <path
              d="M10 80 C 30 10, 50 10, 60 60 S 90 110, 110 50 S 150 0, 165 60 S 185 100, 192 70"
              fill="none"
              stroke={BRAND}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "color-converter":
      return (
        <div style={{ ...tile, gap: 10, backgroundColor: "#0a0a0b" }}>
          {[
            "#fde7dc",
            "#f8b99a",
            "#f08a5d",
            BRAND_HEX,
            "#b9481a",
            "#7a2c0e",
          ].map((c) => (
            <div
              key={c}
              style={{
                width: 40,
                height: 200,
                borderRadius: 14,
                backgroundColor: c,
              }}
            />
          ))}
        </div>
      );
    case "glassmorphism-generator":
      return (
        <div
          style={{
            ...tile,
            position: "relative",
            backgroundColor: "#171717",
          }}
        >
          <svg
            width="360"
            height="360"
            viewBox="0 0 360 360"
            style={{ position: "absolute", left: 0, top: 0 }}
          >
            {Array.from({ length: 14 }, (_, i) => (
              <rect
                key={i}
                x={i * 36 - 180}
                y="-40"
                width="18"
                height="520"
                fill={i % 2 ? "#fff1e8" : BRAND}
                transform="rotate(35 180 180)"
              />
            ))}
          </svg>
          <div
            style={{
              width: 240,
              height: 160,
              borderRadius: 40,
              backgroundColor: "rgba(255,255,255,0.55)",
              boxShadow:
                "inset 0 2px 0 rgba(255,255,255,0.9), inset 0 0 0 2px rgba(255,255,255,0.45), 0 24px 50px rgba(0,0,0,0.35)",
            }}
          />
        </div>
      );
  }
}
