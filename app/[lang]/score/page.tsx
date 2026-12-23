import type { Metadata } from "next";
import { JsonLd } from "@/components/global/JsonLd";
import { Section } from "@/components/global/Section";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { SCORE_FAQ, ScoreGuide } from "@/components/score/ScoreGuide";
import { ScoreTool } from "@/components/score/ScoreTool";
import { createBreadcrumbSchema } from "@/lib/docs-schema";
import { setRequestLocale } from "@/lib/i18n/server";
import { parseSite } from "@/lib/site-score/fetch-site";
import { scoreHref } from "@/lib/site-score/report";
import { CHECKS } from "@/lib/site-score/checks";
import { siteLinks } from "@/lib/links";
import { SCORE_CATEGORIES } from "@/lib/site-score/types";
import { getSkills } from "@/lib/skills";
import { absoluteUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ site?: string | string[] }>;
}

const URL_SCORE = absoluteUrl(siteLinks.score);
const DESCRIPTION =
  "Check any website's design for free. Get a score out of 100 and a list of fixes for typography, color, layout, motion and accessibility. No sign-up.";

const SCHEMAS = [
  createBreadcrumbSchema([
    { name: "Home", url: absoluteUrl("/") },
    { name: "Website design checker", url: URL_SCORE },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Score My Site",
    alternateName: ["Website design checker", "Website design score"],
    description: DESCRIPTION,
    url: URL_SCORE,
    image: absoluteUrl("/api/og/score"),
    featureList: SCORE_CATEGORIES.map((name) => `${name} checks`),
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "Nyx UI" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: SCORE_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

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
    : "Free Website Design Checker: Score My Site";
  const description = host
    ? `See how ${host} scores on typography, color, layout, motion and accessibility.`
    : DESCRIPTION;
  const image = absoluteUrl(
    site
      ? `/api/og/score?${scoreHref(site.href).split("?")[1]}`
      : "/api/og/score",
  );
  return {
    title,
    description,
    keywords: [
      "website design checker",
      "website design score",
      "score my website",
      "rate my website design",
      "website design audit",
      "ui design checker",
      "website grader",
    ],
    // Shared results point here too, so links to them count for this page.
    alternates: { canonical: URL_SCORE },
    openGraph: {
      title,
      description,
      url: site ? absoluteUrl(scoreHref(site.href)) : URL_SCORE,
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
    <main className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-background">
      {SCHEMAS.map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
      <Section as="header" ruled={false}>
        <LandingBackdrop />
        <div className="relative px-6 pt-16 pb-8 sm:px-10 md:px-12 md:pt-20">
          {/* The search phrase is the H1; the name is display copy. */}
          <h1 className="mb-5 font-mono text-xs tracking-widest text-brand uppercase">
            Free website design checker
          </h1>
          <p className="text-4xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-5xl">
            Score my site
          </p>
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
      <ScoreGuide />
    </main>
  );
}
