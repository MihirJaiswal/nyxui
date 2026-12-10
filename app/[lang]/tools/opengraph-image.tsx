import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard, ToolMotif } from "@/components/tools/og-card";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { TOOL_SLUGS } from "@/lib/tools";

/** Social card for /tools. English only (no CJK glyphs in the OG font). */

export const alt = "Nyx UI free CSS generators and design tools";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image(): Promise<ImageResponse> {
  const copy = getMessages(DEFAULT_LOCALE).tools.index;
  return new ImageResponse(
    (
      <OgCard
        eyebrow={`${TOOL_SLUGS.length} free tools`}
        title={copy.hero.h1}
        summary="Shadows, mesh gradients, patterns, clip-paths, SVG line drawing and color. Copy CSS, Tailwind or React."
        motif={<ToolMotif slug="mesh-gradient-generator" />}
      />
    ),
    size,
  );
}
