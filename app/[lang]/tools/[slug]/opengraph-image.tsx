import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard, ToolMotif } from "@/components/tools/og-card";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  isToolSlug,
  TOOL_COPY_KEY,
  TOOL_SLUGS,
  type ToolSlug,
} from "@/lib/tools";

/** Per-tool social card: keyword title, summary and a motif of the output. */

export const alt = "Nyx UI design tool";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams(): { slug: ToolSlug }[] {
  return TOOL_SLUGS.map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string; lang?: string }>;
}): Promise<ImageResponse> {
  const { slug } = await params;
  // Always English: the bundled OG font has no CJK/Hangul glyphs.
  const tools = getMessages(DEFAULT_LOCALE).tools;
  const resolved: ToolSlug = isToolSlug(slug) ? slug : TOOL_SLUGS[0];
  const meta = tools[TOOL_COPY_KEY[resolved]].meta;

  return new ImageResponse(
    (
      <OgCard
        eyebrow={`Free tool · ${meta.title}`}
        title={meta.h1}
        summary={meta.summary}
        motif={<ToolMotif slug={resolved} />}
      />
    ),
    size,
  );
}
