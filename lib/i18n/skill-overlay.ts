import { allSkillTranslations } from "content-collections";
import type { Locale } from "./config";

interface SkillText {
  title: string;
  summary: string;
  intro: string;
}

/**
 * A skill's title, summary and intro in `locale`, falling back to the English
 * fields when there is no translation (or no overlay, as in the public mirror).
 */
export function localizeSkill<T extends SkillText & { slug: string }>(
  skill: T,
  locale: Locale,
): T {
  if (locale === "en") return skill;
  const tr = allSkillTranslations.find((d) => d.locale === locale)?.skills[
    skill.slug
  ];
  return tr ? { ...skill, ...tr } : skill;
}
