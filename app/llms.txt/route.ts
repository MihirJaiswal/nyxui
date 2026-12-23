import { allDocs } from "content-collections";
import { externalLinks } from "@/lib/links";
import { getMessages } from "@/lib/i18n/messages";
import { getSkills, skillHref, skillRawUrl } from "@/lib/skills";
import { TOOL_COPY_KEY, TOOL_SLUGS, toolHref } from "@/lib/tools";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

// Plain-text index following the llms.txt convention (https://llmstxt.org).
// LLM crawlers (ChatGPT, Claude, Perplexity, etc.) prefer this flat index
// over scraping a JS-rendered sidebar, so it gets cited far more often.
export function GET() {
  const published = allDocs
    .filter((doc) => doc.published)
    .filter((doc) => !doc.slugAsParams.startsWith("pro/"));

  const bySection = (prefix: string) =>
    published
      .filter((doc) => doc.slugAsParams.startsWith(`${prefix}/`))
      .map((doc) => ({
        title: doc.title,
        description: doc.description ?? "",
        url: `${externalLinks.site}/${doc.slugAsParams}`,
        md: `${externalLinks.site}/${doc.slugAsParams}.md`,
      }))
      .sort((a, b) => a.title.localeCompare(b.title));

  const components = bySection("components");
  const templates = bySection("templates");
  const blocks = bySection("blocks");

  const lines: string[] = [
    "# Nyx UI",
    "",
    "> Open-source React component library for Next.js. Animated, accessible, Tailwind-styled components shipped via the shadcn registry format — copy and paste into any project.",
    "",
    "Install any component with the shadcn CLI:",
    "`npx shadcn@latest add https://nyxui.com/r/<name>.json`",
    "",
    "The raw markdown source of every page is available by appending `.md` to its URL (for example `/components/card-stack.md`). Fetch those for clean, parseable docs.",
    "",
    "## Core",
    `- [Home](${externalLinks.site}/): Project overview.`,
    `- [Components](${externalLinks.site}/components): All free components.`,
    `- [Blocks](${externalLinks.site}/blocks): Larger page sections.`,
    `- [Templates](${externalLinks.site}/templates): Full-page starters.`,
    `- [Playground](${externalLinks.site}/playground): Interactive component explorer.`,
    `- [Design Tools](${externalLinks.site}/tools): Free in-browser CSS generators (box-shadow, mesh gradient, background pattern, clip-path, SVG line drawing, color converter).`,
    `- [Score My Site](${externalLinks.site}/score): Free website design checker. Scores any public page out of 100 on typography, color, layout, motion, accessibility and polish, with specific fixes.`,
    `- [Agent Skills](${externalLinks.site}/skills): SKILL.md files that teach coding agents frontend UI craft; a few are free, the rest are Nyx UI Pro.`,
    `- [Pricing](${externalLinks.site}/pro): Nyx UI Pro plans.`,
    "",
  ];

  const section = (title: string, items: typeof components) => {
    if (items.length === 0) return;
    lines.push(`## ${title}`);
    for (const item of items) {
      const desc = item.description ? `: ${item.description}` : "";
      // Strict llms.txt format: `- [Title](url): description`. The raw
      // markdown URL is discoverable per-page via
      // `<link rel="alternate" type="text/markdown">`, so we don't append
      // it inline here — strict validators reject anything after the
      // description.
      lines.push(`- [${item.title}](${item.url})${desc}`);
    }
    lines.push("");
  };

  section("Components", components);
  section("Blocks", blocks);
  section("Templates", templates);

  lines.push("## Tools");
  const tools = getMessages("en").tools;
  for (const slug of TOOL_SLUGS) {
    const meta = tools[TOOL_COPY_KEY[slug]].meta;
    lines.push(
      `- [${meta.h1}](${absoluteUrl(toolHref(slug))}): ${meta.seoDescription}`,
    );
  }
  lines.push("");

  lines.push("## Skills");
  for (const skill of getSkills()) {
    // Free skills link straight to the markdown so agents can read them.
    lines.push(
      skill.free
        ? `- [${skill.title}](${skillRawUrl(skill.slug)}): ${skill.summary} (free)`
        : `- [${skill.title}](${absoluteUrl(skillHref(skill.slug))}): ${skill.summary} (Nyx UI Pro)`,
    );
  }
  lines.push("");

  lines.push("## Optional");
  lines.push(
    `- [Full documentation](${externalLinks.site}/llms-full.txt): Every doc page concatenated as raw markdown.`,
  );
  lines.push(`- [GitHub](${externalLinks.githubRepo}): Source repository.`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
