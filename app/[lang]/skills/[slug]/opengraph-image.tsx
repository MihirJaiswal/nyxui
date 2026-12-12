import { ImageResponse } from "next/og";
import { getSkill, getSkills } from "@/lib/skills";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { BRAND_TILE_GRADIENT } from "@/lib/brand";

/**
 * Per-skill social card: the topic big, what it is underneath, and whether
 * it's free. Same look as the homepage card, no fonts or images to load.
 */

export const alt = "Nyx UI agent skill";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams(): { slug: string }[] {
  return getSkills().map((skill) => ({ slug: skill.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string; lang?: string }>;
}): Promise<ImageResponse> {
  const { slug, lang } = await params;
  // Always English: the bundled OG font has no CJK/Hangul glyphs.
  void lang;
  const copy = getMessages(DEFAULT_LOCALE).skills.ogImage;
  const skill = getSkill(slug);
  const title = skill?.title ?? copy.fallbackTitle;
  const summary = skill?.summary ?? copy.fallbackSummary;
  const free = skill?.free ?? false;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#050506",
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 85% 15%, rgba(232, 111, 50, 0.35) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 10% 90%, rgba(232, 111, 50, 0.15) 0%, transparent 55%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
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
              {copy.brand}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
              background: free
                ? "rgba(16, 185, 129, 0.16)"
                : "rgba(232, 111, 50, 0.18)",
              color: free ? "#6ee7b7" : "#f5a37a",
            }}
          >
            {free ? copy.freeBadge : copy.proBadge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 26,
              fontFamily: "ui-monospace, monospace",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {`.claude/skills/${slug}/SKILL.md`}
          </div>
          <div
            style={{
              fontSize: title.length > 22 ? 76 : 92,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "rgba(255,255,255,0.62)",
              maxWidth: 940,
              lineHeight: 1.3,
            }}
          >
            {summary}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
