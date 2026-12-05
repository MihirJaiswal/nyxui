import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { MorphLink } from "@/components/ui/morph-link";
import { Band } from "@/components/skills/Band";
import { SkillsGallery } from "@/components/skills/SkillsGallery";
import { JsonLd } from "@/components/global/JsonLd";
import { createBaseMetadata } from "@/lib/docs";
import { siteLinks } from "@/lib/links";
import { getSkills, SKILL_CATEGORIES, skillHref } from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";

const total = getSkills().length;
const freeCount = getSkills().filter((s) => s.free).length;

const title = `Claude Code Skills for Frontend UI (${total} SKILL.md, ${freeCount} Free)`;
const description = `${total} agent skills that teach Claude Code, Cursor and Codex to build polished UI: motion, glassmorphism, dark mode, typography, forms and more. ${freeCount} free, one-line install.`;

/** The questions people type before they find a skills library. */
const FAQ = [
  {
    question: "What are Claude Code skills?",
    answer:
      "A skill is a folder with a SKILL.md file: a short description that tells the agent when to use it, and instructions it loads only when a task matches. Claude Code picks skills up from .claude/skills in your project or ~/.claude/skills for every project.",
  },
  {
    question: "How do I install a skill?",
    answer:
      "Open any skill and copy its one-line command, for example curl -fsSL nyxui.com/i/glassmorphism | sh. It writes .claude/skills/<name>/SKILL.md, and your agent uses it the next time a task calls for it.",
  },
  {
    question: "Do these skills work with Cursor, Codex or Windsurf?",
    answer:
      "Yes. Each skill is plain Markdown. Claude Code loads it natively; other coding agents can read the same file through their rules or AGENTS.md.",
  },
  {
    question: "Which skills are free?",
    answer: `${freeCount} skills are free to read and install with no account: ${getSkills()
      .filter((s) => s.free)
      .map((s) => s.title)
      .join(", ")}. The rest come with Nyx UI Pro.`,
  },
  {
    question: "What makes these different from a prompt or a rules file?",
    answer:
      "Each skill is specific: exact durations, easing curves, contrast ratios, shadow stacks and before/after code, plus a checklist the agent runs before it finishes. Every one has a live demo of the result.",
  },
] as const;

export const metadata: Metadata = createBaseMetadata({
  title,
  description,
  keywords: [
    "claude code skills",
    "claude skills",
    "agent skills",
    "SKILL.md",
    "free claude code skills",
    "claude code frontend skills",
    "frontend design skill",
    "ui design skill",
    "cursor rules ui",
    "codex skills",
    "ai frontend design",
    "nyx ui skills",
  ],
  canonical: absoluteUrl(siteLinks.skills),
});

export default function SkillsPage(): React.ReactElement {
  const skills = getSkills();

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
          name: `${skill.title} skill`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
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
      <Band as="header" innerClassName="overflow-x-clip">
        <LandingBackdrop />
        <div className="relative px-6 py-16 md:py-20 lg:px-12">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-widest text-brand">
            Agent skills
          </p>
          <h1 className="max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Give your agent{" "}
            <span className="font-caveat text-brand text-5xl sm:text-6xl md:text-7xl">
              taste.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            {skills.length} Claude Code skills your coding agent loads when a
            task calls for them: motion, glassmorphism, dark mode, type, color,
            layout, forms and more, each with a live demo. {freeCount} are free
            to install today; the rest come with Nyx UI Pro. One command, and
            your agent stops shipping default-looking UI.
          </p>
        </div>
      </Band>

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

      <Band innerClassName="px-6 py-12 sm:px-10 md:px-12">
        <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
          How skills work
        </h2>
        <div className="flex max-w-2xl flex-col gap-4 text-base leading-7 text-muted-foreground">
          <p>
            A skill is a folder with a <code>SKILL.md</code> file. The short
            description at the top tells the agent when to use it, and the body
            gets loaded only when it does, so skills cost nothing until
            they&apos;re needed.
          </p>
          <p>
            Claude Code picks up skills from <code>.claude/skills/</code> in
            your project or <code>~/.claude/skills/</code> for every project.
            Other agents can read the same file as plain instructions: paste it
            into Cursor rules or your <code>AGENTS.md</code>.
          </p>
        </div>
      </Band>

      <Band innerClassName="px-6 py-12 sm:px-10 md:px-12">
        <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
          Questions
        </h2>
        <div className="max-w-3xl divide-y divide-border/60 border-y border-border/60">
          {FAQ.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="text-muted-foreground transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Band>

      <Band innerClassName="flex flex-col items-center justify-between gap-4 px-6 py-10 sm:px-10 md:flex-row md:px-12">
        <p className="max-w-md text-sm text-muted-foreground">
          Skills pair best with components that already follow them.
        </p>
        <MorphLink href={siteLinks.components} className="w-fit shrink-0">
          <div className="flex items-center gap-1">
            <span>Browse components</span>
            <ArrowUpRight className="inline size-4" />
          </div>
        </MorphLink>
      </Band>
    </main>
  );
}
