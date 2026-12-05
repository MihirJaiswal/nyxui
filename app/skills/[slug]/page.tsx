import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Star } from "lucide-react";
import { JsonLd } from "@/components/global/JsonLd";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { SkillExampleFrame } from "@/components/skills/SkillExample";
import { Band } from "@/components/skills/Band";
import { SkillBody } from "@/components/skills/SkillBody";
import { SkillDoc } from "@/components/skills/SkillDoc";
import { SkillInstall } from "@/components/skills/SkillInstall";
import { SkillToc } from "@/components/skills/SkillToc";
import { createBaseMetadata } from "@/lib/docs";
import { createBreadcrumbSchema } from "@/lib/docs-schema";
import { siteLinks } from "@/lib/links";
import {
  createSkillSchemas,
  getAdjacentSkills,
  getRelatedSkills,
  getSkill,
  getSkillHeadings,
  getSkills,
  skillFaq,
  skillHref,
  skillInstallOptions,
  skillSeoDescription,
  skillSeoTitle,
} from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";

interface SkillPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getSkills().map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: SkillPageProps): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) return { title: "Skill Not Found" };

  const topic = skill.title.toLowerCase();
  return createBaseMetadata({
    title: skillSeoTitle(skill),
    description: skillSeoDescription(skill),
    keywords: [
      `${topic} skill`,
      `${topic} claude code`,
      `${topic} claude skill`,
      `${topic} cursor rules`,
      `${topic} skill.md`,
      "claude code skills",
      "agent skills",
      "SKILL.md",
      ...(skill.free ? ["free claude code skill"] : []),
      ...skill.tags.map((tag) => tag.toLowerCase()),
    ],
    canonical: absoluteUrl(skillHref(skill.slug)),
    // The generated per-skill card (opengraph-image.tsx next to this page).
    image: absoluteUrl(`${skillHref(skill.slug)}/opengraph-image`),
    type: "article",
  });
}

export default async function SkillPage({
  params,
}: SkillPageProps): Promise<React.ReactElement> {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();

  const all = getSkills();
  const index = all.findIndex((s) => s.slug === skill.slug);
  const headings = getSkillHeadings(skill);
  const { prev, next } = getAdjacentSkills(skill.slug);
  const related = getRelatedSkills(skill);
  const faq = skillFaq(skill, all.length);

  const breadcrumbData = createBreadcrumbSchema([
    { name: "Nyx UI", url: absoluteUrl("/") },
    { name: "Skills", url: absoluteUrl(siteLinks.skills) },
    { name: skill.title, url: absoluteUrl(skillHref(skill.slug)) },
  ]);

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
      <JsonLd data={breadcrumbData} />
      {createSkillSchemas(skill, faq).map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
      {/* Hero: title on the left, install on the right */}
      <Band as="header" innerClassName="overflow-x-clip">
        <LandingBackdrop />
        <div className="relative px-6 py-12 sm:px-10 md:px-12 md:py-16">
          <div className="max-w-xl">
            <Link
              href={siteLinks.skills}
              className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              All skills
            </Link>
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand">
              Skill {String(index + 1).padStart(2, "0")}
              <span className="text-muted-foreground">·</span>
              {skill.free ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Free
                </span>
              ) : (
                <span className="inline-flex items-center gap-1">
                  <Star aria-hidden className="size-2.5 fill-brand" />
                  Pro
                </span>
              )}
            </p>
            <h1 className="text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl">
              {skill.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              {skill.summary}
            </p>
            <SkillInstall
              className="mt-8"
              slug={skill.slug}
              options={skillInstallOptions(skill.slug)}
              freeRaw={skill.free ? skill.raw : undefined}
            />
          </div>
        </div>
      </Band>

      {/* Live before / after */}
      <section aria-labelledby="example-heading">
        <SkillExampleFrame slug={skill.slug} headingId="example-heading" />
      </section>

      {/* The skill file: frontmatter + body, with an on-page rail */}
      <Band innerClassName="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <article className="min-w-0 px-6 py-12 sm:px-10 md:px-12 md:py-16">
          <div className="mb-14 overflow-hidden rounded-xl bg-white smooth-shadow-ring-xs dark:bg-card">
            <div className="flex items-center gap-3 border-b border-border/60 px-4 py-2.5">
              <span className="truncate font-mono text-xs text-muted-foreground">
                {skill.slug}/SKILL.md
              </span>
              {skill.free ? (
                <span className="ml-auto inline-flex shrink-0 items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  Free
                </span>
              ) : (
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
                  <Lock aria-hidden className="size-3" />
                  Pro
                </span>
              )}
            </div>
            {/* The frontmatter, shown as the file itself: one mono face,
                a line gutter, quiet keys, bright values. */}
            <div className="py-3 font-mono text-[12.5px] leading-6">
              {[
                { n: 1, rule: true },
                { n: 2, k: "name", v: skill.name, strong: true },
                { n: 3, k: "description", v: skill.description },
                { n: 4, rule: true },
              ].map((line) => (
                <div key={line.n} className="flex">
                  <span
                    aria-hidden
                    className="w-10 shrink-0 pr-3 text-right text-muted-foreground/40 tabular-nums select-none"
                  >
                    {line.n}
                  </span>
                  {line.rule ? (
                    <span className="text-muted-foreground/50">---</span>
                  ) : (
                    <span className="flex min-w-0 flex-1 pr-5">
                      <span className="shrink-0 text-muted-foreground">
                        {line.k}:&nbsp;
                      </span>
                      <span
                        className={
                          line.strong
                            ? "text-brand"
                            : "min-w-0 text-foreground/80"
                        }
                      >
                        {line.v}
                      </span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          {skill.free ? (
            // Free: the whole skill, rendered on the server and indexable.
            <SkillDoc code={skill.body.code} />
          ) : (
            <>
              {/* Public: the opening and what's inside. The rest is Pro. */}
              {skill.intro && (
                <p className="text-[15px] leading-7 text-muted-foreground">
                  {skill.intro}
                </p>
              )}
              {headings.length > 0 && (
                <div className="mt-8 mb-12">
                  <h2 className="text-base font-medium tracking-tight text-foreground">
                    What&apos;s inside
                  </h2>
                  <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-sm text-muted-foreground sm:grid-cols-2">
                    {headings.map((h, i) => (
                      <li key={h.id} className="flex gap-2.5">
                        <span className="font-mono text-[11px] leading-5 text-muted-foreground/60 tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {h.text}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="skill-paywall">
                <SkillBody slug={skill.slug} sections={headings.length} />
              </div>
            </>
          )}
        </article>

        {headings.length > 0 && (
          <aside className="hidden border-l border-border/60 px-8 py-16 lg:block">
            <div className="sticky top-24">
              <SkillToc headings={headings} />
            </div>
          </aside>
        )}
      </Band>

      {/* FAQ: the questions people search, answered in plain text */}
      <Band innerClassName="px-6 py-12 sm:px-10 md:px-12 md:py-16">
        <h2 className="text-xl font-medium tracking-tight text-foreground">
          {skill.title} skill FAQ
        </h2>
        <div className="mt-6 divide-y divide-border/60 border-y border-border/60">
          {faq.map((item) => (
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
              <p className="mt-2.5 max-w-3xl text-sm leading-6 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Band>

      {/* Related skills: internal links by topic */}
      {related.length > 0 && (
        <Band innerClassName="px-6 py-12 sm:px-10 md:px-12">
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            Related skills
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={skillHref(r.slug)}
                  className="group flex h-full flex-col gap-1.5 rounded-xl bg-white p-4 smooth-shadow-ring-xs transition-colors hover:bg-muted/40 dark:bg-card"
                >
                  <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                    {r.title}
                    {r.free ? (
                      <span className="rounded-full bg-emerald-500/10 px-1.5 py-px text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                        Free
                      </span>
                    ) : (
                      <Star
                        aria-label="Pro"
                        className="size-2.5 fill-brand text-brand"
                      />
                    )}
                  </span>
                  <span className="text-[13px] leading-5 text-muted-foreground">
                    {r.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Band>
      )}

      {/* Prev / next */}
      <Band as="nav" aria-label="More skills" innerClassName="grid grid-cols-2">
        {prev ? (
          <Link
            href={skillHref(prev.slug)}
            className="group flex flex-col gap-1 border-r border-border/60 px-6 py-8 transition-colors hover:bg-muted/30 sm:px-10 md:px-12"
          >
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="text-base font-medium text-foreground">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="border-r border-border/60" />
        )}
        {next ? (
          <Link
            href={skillHref(next.slug)}
            className="group flex flex-col items-end gap-1 px-6 py-8 text-right transition-colors hover:bg-muted/30 sm:px-10 md:px-12"
          >
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              Next
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-base font-medium text-foreground">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </Band>
    </main>
  );
}
