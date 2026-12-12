import type { TechKey } from "@/components/components/mdx/tech-stack";

export interface TemplateShot {
  src: string;
  /** Short page name shown under the screenshot. */
  label: string;
}

export interface TemplateFeature {
  title: string;
  body: string;
}

/**
 * Everything a template's product page shows beyond its MDX overview.
 * Typed here rather than in frontmatter, where a YAML slip drops the
 * whole document silently.
 */
export interface TemplateDetail {
  downloadUrl: string;
  previewUrl: string;
  /** Looping screen recording for the large preview. */
  video: string;
  shots: readonly TemplateShot[];
  features: readonly TemplateFeature[];
  /** Setup steps; `backticks` render as inline code. */
  steps: readonly string[];
  stack: readonly TechKey[];
}

export const TEMPLATE_DETAILS: Record<string, TemplateDetail> = {
  "minimalist-portfolio": {
    downloadUrl:
      "https://github.com/MihirJaiswal/minimal-portfolio/archive/refs/tags/v1.0.0.zip",
    previewUrl: "https://minimal-portfolio-three-azure.vercel.app/",
    video: "/assets/videos/minimalist-portfolio.mp4",
    shots: [
      {
        src: "/assets/images/templates/minimalist-portfolio/home.webp",
        label: "Home",
      },
      {
        src: "/assets/images/templates/minimalist-portfolio/articles.webp",
        label: "Blog",
      },
      {
        src: "/assets/images/templates/minimalist-portfolio/article.webp",
        label: "Blog post",
      },
      {
        src: "/assets/images/templates/minimalist-portfolio/project.webp",
        label: "Project",
      },
    ],
    features: [
      {
        title: "An MDX blog",
        body: "Write posts as MDX files. Each one gets its own page with a date, reading time and tags.",
      },
      {
        title: "Project pages",
        body: "A projects list, plus a page per project with a cover, a write-up, its stack and links.",
      },
      {
        title: "Content in two files",
        body: "Your name, links, skills, experience and projects live in config files, not in components.",
      },
      {
        title: "A floating dock",
        body: "One bar at the bottom holds the page links, your socials and the theme switch.",
      },
      {
        title: "Dark and light",
        body: "Both themes are built in and switch from the dock.",
      },
      {
        title: "Ready for Vercel",
        body: "Download, fill in your details and deploy. You can be live in minutes.",
      },
    ],
    steps: [
      "Download the template and install its packages.",
      "Fill in `project.ts` and `constants.ts` in `lib/`.",
      "Swap the placeholder images for your own.",
      "Add posts as MDX files in `content/`, then deploy to Vercel.",
    ],
    stack: ["nextjs", "react", "typescript", "tailwindcss", "shadcn"],
  },
};
