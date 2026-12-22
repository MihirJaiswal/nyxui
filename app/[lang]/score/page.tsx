import type { Metadata } from "next";
import { Section } from "@/components/global/Section";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { ScoreTool } from "@/components/score/ScoreTool";
import { setRequestLocale } from "@/lib/i18n/server";
import { parseSite } from "@/lib/site-score/fetch-site";
import { scoreHref } from "@/lib/site-score/report";
import { CHECKS } from "@/lib/site-score/checks";
import { getSkills } from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ site?: string | string[] }>;
}

/** The requested address if it is a valid public one, otherwise null. */
function readSite(site: string | string[] | undefined): URL | null {
  if (typeof site !== "string" || site.length > 500) return null;
  try {
    return parseSite(site);
  } catch {
    return null;
  }
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const site = readSite((await searchParams).site);
  const host = site?.host.replace(/^www\./, "");
  const title = host
    ? `${host} design score`
    : "Score My Site: Free Website Design Checker";
  const description = host
    ? `See how ${host} scores on typography, color, layout, motion and accessibility.`
    : "Paste a link and get a design score out of 100, with specific fixes for typography, color, layout, motion and accessibility.";
  const image = absoluteUrl(
    site
      ? `/api/og/score?${scoreHref(site.href).split("?")[1]}`
      : "/api/og/score",
  );
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl("/score") },
    // Results are for sharing; only the tool itself belongs in search.
    robots: { index: !site, follow: true },
    openGraph: {
      title,
      description,
      url: absoluteUrl(site ? scoreHref(site.href) : "/score"),
      siteName: "Nyx UI",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ScorePage({
  params,
  searchParams,
}: PageProps): Promise<React.ReactElement> {
  setRequestLocale((await params).lang);
  const site = readSite((await searchParams).site);
  const skills = Object.fromEntries(
    getSkills().map((skill) => [skill.slug, skill.title]),
  );
  return (
    <main className="relative flex min-h-dvh flex-col w-full overflow-x-clip bg-background">
      <Section as="header" ruled={false}>
        <LandingBackdrop />
        <div className="relative px-6 pt-16 pb-8 sm:px-10 md:px-12 md:pt-20">
          <h1 className="text-4xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-5xl">
            Score my site
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-pretty text-muted-foreground">
            Paste a link to get a design score out of 100 and the fixes that
            would raise it. It runs {CHECKS.length} checks on the page&apos;s
            real HTML and CSS.
          </p>
        </div>
      </Section>
      <ScoreTool
        initialSite={
          site ? decodeURIComponent(scoreHref(site.href).split("site=")[1]) : ""
        }
        skills={skills}
      />
    </main>
  );
}
