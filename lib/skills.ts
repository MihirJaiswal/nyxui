import { allSkills, type Skill } from "content-collections";
import { absoluteUrl } from "@/lib/utils";

export type { Skill };

/** Gallery filter groups, in display order. */
export const SKILL_CATEGORIES = ["Motion", "Visual", "Product UI"] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

/** Published skills, in display order. */
export function getSkills(): Skill[] {
  return allSkills
    .filter((skill) => skill.published)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getSkill(slug: string): Skill | undefined {
  return getSkills().find((skill) => skill.slug === slug);
}

export function skillHref(slug: string): string {
  return `/skills/${slug}`;
}

/** Absolute URL of the installable SKILL.md file. */
export function skillRawUrl(slug: string): string {
  return absoluteUrl(`/skills/${slug}/SKILL.md`);
}

export interface SkillInstallOption {
  id: "project" | "personal";
  label: string;
  hint: string;
  /** Single line, what gets copied. */
  command: string;
  /** The command in display parts: tool, url, pipe. */
  parts: { tool: string; url: string; pipe: string };
  /** Where the file lands. */
  path: string;
}

/** The site host without a scheme, for short commands (`curl -L` follows to https). */
function shortHost(): string {
  return absoluteUrl("")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
}

/** One-line installs via the `/i/<slug>` script (project or user scope). */
export function skillInstallOptions(slug: string): SkillInstallOption[] {
  const url = `${shortHost()}/i/${slug}`;
  const make = (
    id: SkillInstallOption["id"],
    label: string,
    hint: string,
    pipe: string,
    path: string,
  ): SkillInstallOption => ({
    id,
    label,
    hint,
    command: `curl -fsSL ${url} ${pipe}`,
    parts: { tool: "curl -fsSL", url, pipe },
    path,
  });
  return [
    make(
      "project",
      "Project",
      "Commit it and your whole team gets it.",
      "| sh",
      `.claude/skills/${slug}/SKILL.md`,
    ),
    make(
      "personal",
      "Personal",
      "Available in every project on this machine.",
      "| sh -s -- -g",
      `~/.claude/skills/${slug}/SKILL.md`,
    ),
  ];
}

export interface SkillHeading {
  id: string;
  text: string;
}

/** Mirrors github-slugger (used by rehype-slug) for plain-text headings. */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/ /g, "-");
}

/** `##` headings of a skill body, skipping fenced code. */
export function getSkillHeadings(skill: Skill): SkillHeading[] {
  const headings: SkillHeading[] = [];
  let inFence = false;
  for (const line of skill.content.split("\n")) {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const match = /^## (.+)$/.exec(line);
    if (match) {
      const text = match[1].replace(/`/g, "").trim();
      headings.push({ id: slugifyHeading(text), text });
    }
  }
  return headings;
}

/** Previous and next skills in display order. */
export function getAdjacentSkills(slug: string): {
  prev: Skill | undefined;
  next: Skill | undefined;
} {
  const skills = getSkills();
  const index = skills.findIndex((skill) => skill.slug === slug);
  return { prev: skills[index - 1], next: skills[index + 1] };
}
