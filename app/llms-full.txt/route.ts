import { allDocs } from "content-collections";
import { externalLinks } from "@/lib/links";

export const dynamic = "force-static";

// Full concatenated markdown of every public doc, following the llms-full.txt
// convention. Lets an LLM fetch the whole library in one request.
export function GET() {
  const published = allDocs
    .filter((doc) => doc.published)
    .filter((doc) => !doc.slugAsParams.startsWith("pro/"))
    .sort((a, b) => a.slugAsParams.localeCompare(b.slugAsParams));

  const parts: string[] = [
    "# Nyx UI — Full Documentation",
    "",
    "> Open-source React component library for Next.js. Animated, accessible, Tailwind-styled components shipped via the shadcn registry format.",
    "",
    "Install any component with: `npx shadcn@latest add https://nyxui.com/r/<name>.json`",
    "",
    "Each section below is one documentation page. The heading is the page URL on nyxui.com; the body is its raw markdown.",
    "",
    "---",
    "",
  ];

  for (const doc of published) {
    const url = `${externalLinks.site}/${doc.slugAsParams}`;
    parts.push(`# ${doc.title}`);
    parts.push("");
    parts.push(`Source: ${url}`);
    if (doc.description) {
      parts.push("");
      parts.push(`> ${doc.description}`);
    }
    parts.push("");
    parts.push(doc.body.raw.trim());
    parts.push("");
    parts.push("---");
    parts.push("");
  }

  return new Response(parts.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
