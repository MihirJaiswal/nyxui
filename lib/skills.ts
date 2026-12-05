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

/* ------------------------------------------------------------------ SEO */

/** Trim to a search-snippet length on a word boundary. */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** The "Use whenever …" trigger sentence from a skill description. */
export function skillTriggers(skill: Skill): string | null {
  const match = /\bUse (?:it )?when(?:ever)? [\s\S]*$/i.exec(skill.description);
  return match ? match[0].trim() : null;
}

/** Page title: the topic first, then where it runs. */
export function skillSeoTitle(skill: Skill): string {
  // "Glassmorphism UI Skill", but not "UI Review UI Skill".
  const name = /\bUI\b/.test(skill.title)
    ? `${skill.title} Skill`
    : `${skill.title} UI Skill`;
  return skill.free
    ? `${name} for Claude Code (Free)`
    : `${name} for Claude Code & AI Agents`;
}

/** Meta description: summary, then what you get, within ~158 characters. */
export function skillSeoDescription(skill: Skill): string {
  const tail = skill.free
    ? "Free Claude Code skill with a live demo."
    : "Claude Code skill with a live demo.";
  return clip(`${skill.summary} ${tail}`, 158);
}

export interface SkillFaq {
  question: string;
  answer: string;
}

/** Visible FAQ (and its FAQPage schema): the questions people search. */
export function skillFaq(skill: Skill, total: number): SkillFaq[] {
  const command = `curl -fsSL ${shortHost()}/i/${skill.slug} | sh`;
  const triggers = skillTriggers(skill);
  return [
    {
      question: `What does the ${skill.title} skill do?`,
      answer: clip(`${skill.summary} ${skill.intro}`, 420),
    },
    ...(triggers
      ? [
          {
            question: `When does my agent use the ${skill.title} skill?`,
            answer: clip(triggers, 420),
          },
        ]
      : []),
    {
      question: `How do I install the ${skill.title} skill?`,
      answer: skill.free
        ? `Run ${command} in your project. It saves the file to .claude/skills/${skill.slug}/SKILL.md, and Claude Code loads it automatically whenever a task matches. Add -s -- -g after sh to install it for every project.`
        : `Sign in with your Nyx UI Pro email and copy the one-line install command from this page. It saves the file to .claude/skills/${skill.slug}/SKILL.md, and Claude Code loads it automatically whenever a task matches.`,
    },
    {
      question: "Does it work with Grok Build, Codex and other coding agents?",
      answer:
        "Yes. A skill is a plain Markdown file. Claude Code reads it natively from .claude/skills; other agents can use the same file through their rules or AGENTS.md.",
    },
    {
      question: `Is the ${skill.title} skill free?`,
      answer: skill.free
        ? "Yes. It is free to read, copy and install, with no account needed."
        : `It is part of Nyx UI Pro, which unlocks all ${total} agent skills plus the Pro components and blocks. A few skills are free to try.`,
    },
  ];
}

/** Up to `count` other skills, same category first, for internal links. */
export function getRelatedSkills(skill: Skill, count = 3): Skill[] {
  const others = getSkills().filter((s) => s.slug !== skill.slug);
  const same = others.filter((s) => s.category === skill.category);
  const rest = others.filter((s) => s.category !== skill.category);
  return [...same, ...rest].slice(0, count);
}

/** JSON-LD for one skill page: article, FAQ and access. */
export function createSkillSchemas(
  skill: Skill,
  faq: SkillFaq[],
): Record<string, unknown>[] {
  const url = absoluteUrl(skillHref(skill.slug));
  const publisher = {
    "@type": "Organization",
    name: "Nyx UI",
    url: absoluteUrl("/"),
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: skillSeoTitle(skill),
      name: `${skill.title} skill`,
      description: skillSeoDescription(skill),
      abstract: skill.intro,
      url,
      mainEntityOfPage: url,
      keywords: [
        `${skill.title} skill`,
        "UI skill",
        "Claude Code skill",
        "agent skill",
        "SKILL.md",
        ...skill.tags,
      ].join(", "),
      about: skill.tags.map((tag) => ({ "@type": "Thing", name: tag })),
      proficiencyLevel: "Expert",
      author: publisher,
      publisher,
      isAccessibleForFree: skill.free,
      // Pro skills: declare the gated part so search engines don't read the
      // lock as cloaking.
      ...(skill.free
        ? {}
        : {
            hasPart: {
              "@type": "WebPageElement",
              isAccessibleForFree: false,
              cssSelector: ".skill-paywall",
            },
          }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
}
