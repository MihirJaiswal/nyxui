import { allSkills, type Skill } from "content-collections";
import { absoluteUrl } from "@/lib/utils";
import { format, type Messages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";
import { localizeSkill } from "@/lib/i18n/skill-overlay";

export type { Skill };

/** Gallery filter groups, in display order. */
export const SKILL_CATEGORIES = ["Motion", "Visual", "Product UI"] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

/**
 * Published skills, in display order. With a locale, title, summary and intro
 * come from that language's overlay (order stays the English one).
 */
export function getSkills(locale: Locale = "en"): Skill[] {
  return allSkills
    .filter((skill) => skill.published)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
    .map((skill) => localizeSkill(skill, locale));
}

export function getSkill(
  slug: string,
  locale: Locale = "en",
): Skill | undefined {
  return getSkills(locale).find((skill) => skill.slug === slug);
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
export function skillInstallOptions(
  slug: string,
  t: Messages,
): SkillInstallOption[] {
  const url = `${shortHost()}/i/${slug}`;
  const copy = t.skills.install.scopes;
  const make = (
    id: SkillInstallOption["id"],
    pipe: string,
    path: string,
  ): SkillInstallOption => ({
    id,
    label: copy[id].label,
    hint: copy[id].hint,
    command: `curl -fsSL ${url} ${pipe}`,
    parts: { tool: "curl -fsSL", url, pipe },
    path,
  });
  return [
    make("project", "| sh", `.claude/skills/${slug}/SKILL.md`),
    make("personal", "| sh -s -- -g", `~/.claude/skills/${slug}/SKILL.md`),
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
export function getAdjacentSkills(
  slug: string,
  locale: Locale = "en",
): {
  prev: Skill | undefined;
  next: Skill | undefined;
} {
  const skills = getSkills(locale);
  const index = skills.findIndex((skill) => skill.slug === slug);
  return { prev: skills[index - 1], next: skills[index + 1] };
}

/* ------------------------------------------------------------------ SEO */

/** Trim to a search-snippet length on a word boundary. */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  // CJK text has no spaces: cut at the limit instead of a word boundary.
  const space = cut.lastIndexOf(" ");
  return `${space > max * 0.6 ? cut.slice(0, space) : cut}…`;
}

/** The "Use whenever …" trigger sentence from a skill description. */
export function skillTriggers(skill: Skill): string | null {
  const match = /\bUse (?:it )?when(?:ever)? [\s\S]*$/i.exec(skill.description);
  return match ? match[0].trim() : null;
}

/** Page title: the topic first, then where it runs. */
export function skillSeoTitle(skill: Skill, t: Messages): string {
  const copy = t.skills.seo;
  // "Glassmorphism UI Skill", but not "UI Review UI Skill".
  const name = format(
    /\bUI\b/.test(skill.title) ? copy.nameWithoutUi : copy.nameWithUi,
    { title: skill.title },
  );
  return format(skill.free ? copy.titleFree : copy.titlePro, { name });
}

/** Meta description: summary, then what you get, within ~158 characters. */
export function skillSeoDescription(skill: Skill, t: Messages): string {
  const tail = skill.free
    ? t.skills.seo.descriptionTailFree
    : t.skills.seo.descriptionTailPro;
  return clip(`${skill.summary} ${tail}`, 158);
}

export interface SkillFaq {
  question: string;
  answer: string;
}

/** Visible FAQ (and its FAQPage schema): the questions people search. */
export function skillFaq(skill: Skill, total: number, t: Messages): SkillFaq[] {
  const copy = t.skills.seo.faq;
  const command = `curl -fsSL ${shortHost()}/i/${skill.slug} | sh`;
  const path = `.claude/skills/${skill.slug}/SKILL.md`;
  const title = skill.title;
  const triggers = skillTriggers(skill);
  return [
    {
      question: format(copy.whatQuestion, { title }),
      answer: clip(`${skill.summary} ${skill.intro}`, 420),
    },
    ...(triggers
      ? [
          {
            question: format(copy.whenQuestion, { title }),
            answer: clip(triggers, 420),
          },
        ]
      : []),
    {
      question: format(copy.installQuestion, { title }),
      answer: skill.free
        ? format(copy.installAnswerFree, { command, path })
        : format(copy.installAnswerPro, { path }),
    },
    {
      question: copy.agentsQuestion,
      answer: copy.agentsAnswer,
    },
    {
      question: format(copy.freeQuestion, { title }),
      answer: skill.free
        ? copy.freeAnswerFree
        : format(copy.freeAnswerPro, { total }),
    },
  ];
}

/** Up to `count` other skills, same category first, for internal links. */
export function getRelatedSkills(
  skill: Skill,
  count = 3,
  locale: Locale = "en",
): Skill[] {
  const others = getSkills(locale).filter((s) => s.slug !== skill.slug);
  const same = others.filter((s) => s.category === skill.category);
  const rest = others.filter((s) => s.category !== skill.category);
  return [...same, ...rest].slice(0, count);
}

/** JSON-LD for one skill page: article, FAQ and access. */
export function createSkillSchemas(
  skill: Skill,
  faq: SkillFaq[],
  t: Messages,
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
      headline: skillSeoTitle(skill, t),
      name: format(t.skills.seo.articleName, { title: skill.title }),
      description: skillSeoDescription(skill, t),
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
