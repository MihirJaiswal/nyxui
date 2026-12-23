import { MetadataRoute } from "next";

// Known AI crawler user agents, each listed explicitly so sites that scan
// for a per-UA rule treat Nyx UI as a positive signal rather than falling
// through to the wildcard. Keep this list in alphabetical order.
const AI_CRAWLERS = [
  "Applebot-Extended", // Apple Intelligence training opt-out signal
  "Bytespider", // ByteDance
  "CCBot", // Common Crawl (used by many model trainers)
  "ChatGPT-User", // ChatGPT user-triggered fetches
  "Claude-SearchBot", // Claude web search
  "Claude-User", // Claude user-triggered fetches
  "ClaudeBot", // Anthropic training
  "GPTBot", // OpenAI training
  "Google-Extended", // Gemini/Vertex training (not Google Search)
  "OAI-SearchBot", // ChatGPT search
  "Perplexity-User", // Perplexity user-triggered fetches
  "PerplexityBot", // Perplexity
];

// /_next/static/ is deliberately NOT disallowed: it holds the CSS and JS that
// crawlers (Googlebot especially) need to render pages. Blocking it makes
// pages look broken to them and hurts how they're understood and ranked.
// /api/og/ is allowed on every group: X and others skip share images that
// robots.txt blocks.
const DISALLOW = ["/api/", "/admin/", "/*.json"];
// AI agents may fetch the /r/*.json component registry to install components,
// so their rules leave JSON open.
const AI_DISALLOW = ["/api/", "/admin/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/md/", "/api/og/"],
        disallow: DISALLOW,
      },
      {
        // Googlebot reads only its own group, so it repeats the shared rules.
        userAgent: "Googlebot",
        allow: ["/", "/api/md/", "/api/og/"],
        disallow: DISALLOW,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/api/md/", "/api/og/", "/llms.txt", "/llms-full.txt"],
        disallow: AI_DISALLOW,
      })),
    ],
    sitemap: "https://nyxui.com/sitemap.xml",
    host: "https://nyxui.com/",
  };
}
