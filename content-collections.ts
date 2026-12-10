import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { codeImport } from "remark-code-import";
import remarkGfm from "remark-gfm";
import { createHighlighter } from "shiki";
import { visit } from "unist-util-visit";
import { rehypeComponent } from "./lib/rehype-component";
import { rehypeNpmCommand } from "./lib/rehype-npm-command";
import { rehypeShikiClasses } from "./lib/rehype-shiki-classes";
import { getNyxuiTheme } from "./lib/shiki-themes";

const prettyCodeOptions: Options = {
  theme: {
    dark: "nyxui-dark" as never,
    light: "github-light-default",
  },
  keepBackground: true,
  getHighlighter: async (options) => {
    const nyxuiDark = await getNyxuiTheme();
    const opts = options as unknown as { themes?: unknown; langs?: unknown };
    return createHighlighter({
      ...opts,
      themes: [nyxuiDark, "github-light-default"],
    } as never);
  },
  onVisitLine(node) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node) {
    if (!node.properties.className) {
      node.properties.className = [];
    }
    node.properties.className.push("line--highlighted");
  },
  onVisitHighlightedChars(node) {
    if (!node.properties.className) {
      node.properties.className = [];
    }
    node.properties.className = ["word--highlighted"];
  },
};

type RehypePlugins = NonNullable<
  NonNullable<Parameters<typeof compileMDX>[2]>["rehypePlugins"]
>;

const docRehypePlugins: RehypePlugins = [
  rehypeSlug,
  rehypeComponent,
  () => (tree) => {
    visit(tree, (node) => {
      if (node?.type === "element" && node?.tagName === "pre") {
        const [codeEl] = node.children;
        if (codeEl.tagName !== "code") {
          return;
        }
        if (codeEl.data?.meta) {
          const regex = /event="([^"]*)"/;
          const match = codeEl.data?.meta.match(regex);
          if (match) {
            node.__event__ = match ? match[1] : null;
            codeEl.data.meta = codeEl.data.meta.replace(regex, "");
          }
        }
        node.__rawString__ = codeEl.children?.[0].value;
        node.__src__ = node.properties?.__src__;
        node.__style__ = node.properties?.__style__;
      }
    });
  },
  [rehypePrettyCode, prettyCodeOptions],
  () => (tree) => {
    visit(tree, (node) => {
      if (node?.type === "element" && node?.tagName === "figure") {
        if (!("data-rehype-pretty-code-figure" in node.properties)) {
          return;
        }

        const preElement = node.children.at(-1);
        if (preElement.tagName !== "pre") {
          return;
        }

        preElement.properties["__withMeta__"] =
          node.children.at(0).tagName === "div";
        preElement.properties["__rawString__"] = node.__rawString__;

        if (node.__src__) {
          preElement.properties["__src__"] = node.__src__;
        }

        if (node.__event__) {
          preElement.properties["__event__"] = node.__event__;
        }

        if (node.__style__) {
          preElement.properties["__style__"] = node.__style__;
        }
      }
    });
  },
  rehypeShikiClasses,
  rehypeNpmCommand,
  [
    rehypeAutolinkHeadings,
    {
      properties: {
        className: ["subheading-anchor"],
        ariaLabel: "Link to section",
      },
    },
  ],
];

const documents = defineCollection({
  name: "Doc",
  directory: "content/docs",
  include: "**/*.mdx",
  schema: (z) => ({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().default(true),
    date: z.string().optional(),
    author: z.string().optional(),
    links: z
      .object({
        doc: z.string().optional(),
        api: z.string().optional(),
      })
      .optional(),
    featured: z.boolean().optional().default(false),
    component: z.boolean().optional().default(false),
    toc: z.boolean().optional().default(true),
    image: z.string().optional(),
  }),
  transform: async (document, context) => {
    const slugAsParams = document._meta.path
      .replace(/\\/g, "/")
      .replace(/\/index$/, "");
    const body = await compileMDX(context, document, {
      remarkPlugins: [codeImport, remarkGfm],
      rehypePlugins: docRehypePlugins,
    });
    return {
      ...document,
      // The previous `image: ${APP_URL}/og?title=...&description=...` was
      // pointing at a `/og` route that was never implemented, so every
      // component page's og:image and twitter:image were 404s. Social
      // previews now come from `app/components/[...slug]/opengraph-image.tsx`
      // via Next's file convention, which generates a real PNG per
      // component. We leave `image` to whatever the MDX frontmatter sets,
      // which is used as a page-body preview, not as a social card.
      slug: `/components/${slugAsParams}`,
      slugAsParams: slugAsParams,
      body: {
        raw: document.content,
        code: body,
      },
    };
  },
});

// Pro agent skills: `content/skills/<slug>/SKILL.md`, the same file users drop into
// `.claude/skills/<slug>/`. The frontmatter stays agent-standard (name +
// description); site-only fields are stripped from the downloaded file.
// NOT the repo-root `skills/` dir: that holds private Pro/internal skills.
// Bodies are Pro-gated unless `free: true` (see lib/skill-access.ts);
// content/skills never reaches the public mirror.
const skills = defineCollection({
  name: "Skill",
  directory: "content/skills",
  include: "*/SKILL.md",
  schema: (z) => ({
    name: z.string(),
    description: z.string(),
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    // Keep in sync with SKILL_CATEGORIES in lib/skills.ts.
    category: z.enum(["Motion", "Visual", "Product UI"]).default("Product UI"),
    published: z.boolean().default(true),
    order: z.number().default(100),
    /** Free skills are public end to end; the rest are Nyx UI Pro. */
    free: z.boolean().default(false),
  }),
  transform: async (document, context) => {
    const slug = document._meta.directory;
    // The page renders its own <h1>, so drop the leading `# Title` line.
    const content = document.content.replace(/^\s*# .*\n/, "");
    // The opening paragraph, as plain text: a public teaser for search and
    // the page intro, even when the rest of the skill is Pro.
    const intro =
      content
        .trim()
        .split(/\n\s*\n/)[0]
        ?.replace(/\s+/g, " ")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .trim() ?? "";
    const body = await compileMDX(
      context,
      { ...document, content },
      {
        remarkPlugins: [remarkGfm],
        rehypePlugins: docRehypePlugins,
      },
    );
    // What the user installs: agent-standard frontmatter + the body.
    const raw = [
      "---",
      `name: ${document.name}`,
      `description: ${JSON.stringify(document.description)}`,
      "---",
      "",
      document.content.trim(),
      "",
    ].join("\n");
    return { ...document, slug, intro, raw, body: { code: body } };
  },
});

// Translated skill title/summary/intro, one file per language:
// `content/skills/_i18n/<locale>.json`. Private like the skills themselves.
const skillTranslations = defineCollection({
  name: "SkillTranslation",
  directory: "content/skills/_i18n",
  include: "*.json",
  parser: "json",
  schema: (z) => ({
    skills: z.record(
      z.object({ title: z.string(), summary: z.string(), intro: z.string() }),
    ),
  }),
  transform: async (document) => ({
    ...document,
    locale: document._meta.path,
  }),
});

export default defineConfig({
  collections: [documents, skills, skillTranslations],
});
