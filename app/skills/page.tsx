import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { MorphLink } from "@/components/ui/morph-link";
import { Band } from "@/components/skills/Band";
import { SkillsGallery } from "@/components/skills/SkillsGallery";
import { createBaseMetadata } from "@/lib/docs";
import { siteLinks } from "@/lib/links";
import { getSkills, SKILL_CATEGORIES, skillHref } from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";

const title = "Agent Skills for Frontend UI";
const description =
  "Agent skills that teach Claude Code, Cursor and other coding agents to build polished frontend UI: motion design, shadows and surfaces, dark mode and design review. One command to install.";

export const metadata: Metadata = createBaseMetadata({
  title,
  description,
  keywords: [
    "claude code skills",
    "agent skills",
    "frontend skills",
    "ui design skill",
    "SKILL.md",
    "cursor rules ui",
    "ai frontend design",
    "nyx ui skills",
  ],
  canonical: absoluteUrl(siteLinks.skills),
});

export default function SkillsPage(): React.ReactElement {
  const skills = getSkills();

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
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
            {skills.length} instruction files your coding agent loads when a
            task calls for them: motion, scroll, type, color, layout, forms and
            more, each with a live before and after. Included with Nyx UI Pro:
            install one with a single command and your agent stops shipping
            default-looking UI.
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
