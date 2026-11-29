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
  "ClaudeBot", // Anthropic training
  "GPTBot", // OpenAI training
  "Google-Extended", // Gemini/Vertex training (not Google Search)
  "OAI-SearchBot", // ChatGPT search
  "PerplexityBot", // Perplexity
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/md/"],
        disallow: ["/api/", "/_next/static/", "/admin/", "/*.json"],
      },
      {
        userAgent: "Googlebot",
        allow: ["/", "/api/md/"],
        disallow: ["/api/", "/_next/static/"],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/api/md/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/_next/static/"],
      })),
    ],
    sitemap: "https://nyxui.com/sitemap.xml",
    host: "https://nyxui.com/",
  };
}
