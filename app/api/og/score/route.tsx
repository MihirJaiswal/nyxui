import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard } from "@/components/tools/og-card";
import { BRAND_HEX } from "@/lib/brand";
import { scoreLabel } from "@/lib/site-score/report";
import { scanSite, SCORE_TTL_SECONDS } from "@/lib/site-score/scan";
import type { SiteScore } from "@/lib/site-score/types";

export const dynamic = "force-dynamic";

const SIZE = 340;
const RADIUS = 148;
const LENGTH = 2 * Math.PI * RADIUS;

function Dial({ score }: { score: number | null }): React.ReactElement {
  return (
    <div
      style={{
        width: SIZE,
        height: SIZE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="18"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={BRAND_HEX}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={`${((score ?? 72) / 100) * LENGTH} ${LENGTH}`}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <div style={{ display: "flex", fontSize: 128, letterSpacing: "-0.05em" }}>
        {score ?? "?"}
      </div>
    </div>
  );
}

const shorten = (host: string): string =>
  host.length > 34 ? `${host.slice(0, 33)}…` : host;

/**
 * Share card for a result. The score is worked out here, never taken from
 * the address, so nobody can make a card with a score they didn't get.
 */
export async function GET(request: Request): Promise<Response> {
  const site = new URL(request.url).searchParams.get("site") ?? "";
  let result: SiteScore | null = null;
  try {
    if (site && site.length <= 500)
      result = await scanSite(site, request.headers);
  } catch {
    // Falls through to the general card.
  }
  const best = [...(result?.categories ?? [])]
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((category) => category.name);
  const image = new ImageResponse(
    (
      <OgCard
        eyebrow={result ? "Design score" : "Free tool"}
        title={result ? shorten(result.host) : "Score my site"}
        summary={
          result
            ? `${scoreLabel(result.score)}. Strongest in ${best.join(" and ")}.`
            : "Get a design score for any website, with specific fixes."
        }
        motif={<Dial score={result?.score ?? null} />}
      />
    ),
    OG_SIZE,
  );
  image.headers.set("Cache-Control", `public, max-age=${SCORE_TTL_SECONDS}`);
  return image;
}
