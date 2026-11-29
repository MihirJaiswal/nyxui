import { notFound } from "next/navigation";
import { allDocs } from "content-collections";
import { externalLinks } from "@/lib/links";

export const dynamic = "force-static";

interface Params {
  params: Promise<{ section: string; slug: string }>;
}

const ALLOWED = new Set(["components", "templates", "blocks"]);

// Serves raw MDX for a doc so LLM crawlers (and anyone else) can fetch the
// clean source instead of scraping a JS-rendered page. Rewritten here by
// middleware when a URL ends in `.md`.
export async function GET(_request: Request, { params }: Params) {
  const { section, slug } = await params;
  if (!ALLOWED.has(section)) notFound();

  const doc = allDocs.find((d) => {
    if (!d.published) return false;
    return (
      d.slugAsParams === `${section}/${slug}` ||
      d.slugAsParams === `pro/${section}/${slug}`
    );
  });
  if (!doc) notFound();

  const header = [
    `# ${doc.title}`,
    "",
    doc.description ? `> ${doc.description}` : null,
    doc.description ? "" : null,
    `Source: ${externalLinks.site}/${doc.slugAsParams}`,
    "",
    "---",
    "",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return new Response(header + doc.body.raw, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
