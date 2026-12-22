import type { SiteScore } from "./types";

export function scoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 55) return "Needs polish";
  return "Needs work";
}

/** Short, shareable address of a result. */
export const scoreHref = (url: string): string => {
  const { host, pathname, search } = new URL(url);
  const site = `${host.replace(/^www\./, "")}${pathname === "/" ? "" : pathname}${search}`;
  return `/score?site=${encodeURIComponent(site)}`;
};

/** The findings as instructions a coding agent can act on. */
export function agentPrompt(result: SiteScore): string {
  const issues = result.checks.filter((check) => check.status !== "pass");
  return [
    `A design scan of ${result.url} scored ${result.score}/100. Fix the issues below in this project, most important first.`,
    "",
    ...issues.flatMap((check, i) => [
      `${i + 1}. ${check.title} (${check.category})`,
      `   Found: ${check.detail}`,
      `   Fix: ${check.fix}`,
    ]),
    "",
    "Find the source of each issue in the code before changing it. Fix shared styles and components rather than patching single pages, and don't change the visual identity. If a finding is intentional or wrong, say so and skip it. Finish with a short list of what you changed.",
  ].join("\n");
}
