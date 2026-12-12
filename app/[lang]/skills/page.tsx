import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { MorphLink } from "@/components/ui/morph-link";
import { Section, Eyebrow } from "@/components/global/Section";
import { SkillsGallery } from "@/components/skills/SkillsGallery";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import { JsonLd } from "@/components/global/JsonLd";
import { createBaseMetadata } from "@/lib/docs";
import { siteLinks } from "@/lib/links";
import { getSkills, SKILL_CATEGORIES, skillHref } from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";
import { getLocale, getT, setRequestLocale } from "@/lib/i18n/server";
import { format, getMessages, type Messages } from "@/lib/i18n/messages";
import { Gap } from "@/components/i18n/Gap";

/** Page title and description, with the live skill counts. */
function pageCopy(t: Messages): { title: string; description: string } {
  const skills = getSkills();
  const values = {
    total: skills.length,
    freeCount: skills.filter((s) => s.free).length,
  };
  return {
    title: format(t.skills.index.meta.title, values),
    description: format(t.skills.index.meta.description, values),
  };
}

/** The questions people type before they find a skills library. */
function getFaq(t: Messages): { question: string; answer: string }[] {
  const faq = t.skills.index.faq;
  const free = getSkills(getLocale()).filter((s) => s.free);
  return [
    faq.whatAreUiSkills,
    faq.whatAreClaudeSkills,
    faq.howToInstall,
    faq.otherAgents,
    {
      question: faq.whichFree.question,
      answer: format(faq.whichFree.answer, {
        freeCount: free.length,
        list: free.map((s) => s.title).join(", "),
      }),
    },
    faq.difference,
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const { title, description } = pageCopy(getMessages(locale));
  return createBaseMetadata({
    locale,
    title,
    description,
    keywords: [
      "ui skills",
      "ui skill",
      "ui design skills",
      "frontend ui skills",
      "ui skills for ai agents",
      "claude code ui skills",
      "claude code skills",
      "claude skills",
      "agent skills",
      "SKILL.md",
      "free claude code skills",
      "claude code frontend skills",
      "frontend design skill",
      "ui design skill",
      "grok build skills",
      "codex skills",
      "ai frontend design",
      "nyx ui skills",
    ],
    canonical: absoluteUrl(siteLinks.skills),
  });
}

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<React.ReactElement> {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const t = getT();
  const copy = t.skills.index;
  const skills = getSkills(getLocale());
  const freeCount = skills.filter((s) => s.free).length;
  const { title, description } = pageCopy(t);
  const faq = getFaq(t);

  const url = absoluteUrl(siteLinks.skills);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: skills.length,
        itemListElement: skills.map((skill, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(skillHref(skill.slug)),
          name: format(copy.listItemName, { title: skill.title }),
        })),
      },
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

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
      {schemas.map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
      <Section as="header">
        <LandingBackdrop />
        <div className="relative px-6 py-16 md:py-20 lg:px-12">
          <Eyebrow className="mb-5">{copy.hero.eyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {copy.hero.titleLead}
            <Gap />
            <span className="font-caveat text-brand text-5xl sm:text-6xl md:text-7xl">
              {copy.hero.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            {format(copy.hero.intro, { count: skills.length, freeCount })}
          </p>
        </div>
      </Section>

      <SkillsGallery
        categories={SKILL_CATEGORIES}
        skills={skills.map((skill, i) => ({
          slug: skill.slug,
          href: skillHref(skill.slug),
          title: skill.title,
          summary: skill.summary,
          tags: skill.tags,
          category: skill.category,
          number: i + 1,
          free: skill.free,
        }))}
      />

      <Section innerClassName="px-6 py-12 sm:px-10 md:px-12">
        <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
          {copy.howItWorks.heading}
        </h2>
        <div className="flex max-w-2xl flex-col gap-4 text-base leading-7 text-muted-foreground">
          <p>
            {copy.howItWorks.p1Before}
            <code>SKILL.md</code>
            {copy.howItWorks.p1After}
          </p>
          <p>
            {copy.howItWorks.p2Before}
            <code>.claude/skills/</code>
            {copy.howItWorks.p2Middle}
            <code>~/.claude/skills/</code>
            {copy.howItWorks.p2AfterPersonal}
            <code>AGENTS.md</code>
            {copy.howItWorks.p2End}
          </p>
        </div>
      </Section>

      <Section innerClassName="px-6 py-12 sm:px-10 md:px-12">
        <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
          {copy.faqHeading}
        </h2>
        <LandingFaqAccordion
          items={faq.map((f) => ({ q: f.question, a: f.answer }))}
          className="-mx-6 sm:-mx-10 md:-mx-12"
        />
      </Section>

      {/* Last band: the footer draws the closing rule. */}
      <Section
        ruled={false}
        innerClassName="flex flex-col items-center justify-between gap-4 px-6 py-10 sm:px-10 md:flex-row md:px-12"
      >
        <p className="max-w-md text-sm text-muted-foreground">
          {copy.cta.text}
        </p>
        <MorphLink href={siteLinks.components} className="w-fit shrink-0">
          <div className="flex items-center gap-1">
            <span>{copy.cta.button}</span>
            <ArrowUpRight className="inline size-4" />
          </div>
        </MorphLink>
      </Section>
    </main>
  );
}
