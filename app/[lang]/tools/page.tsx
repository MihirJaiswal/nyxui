import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import { JsonLd } from "@/components/global/JsonLd";
import { MorphLink } from "@/components/ui/morph-link";
import { ToolsGallery } from "@/components/tools/ToolsGallery";
import { ToolsSidebar } from "@/components/tools/ToolsSidebar";
import { CONTAINER } from "@/lib/layout";
import { Gap } from "@/components/i18n/Gap";
import { createBaseMetadata } from "@/lib/docs";
import { siteLinks } from "@/lib/links";
import { TOOL_COPY_KEY, TOOL_SLUGS, toolHref } from "@/lib/tools";
import { absoluteUrl, cn } from "@/lib/utils";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format, getMessages, type Messages } from "@/lib/i18n/messages";

function getFaq(t: Messages): { question: string; answer: string }[] {
  const faq = t.tools.index.faq;
  return [faq.free, faq.output, faq.saved, faq.nyxui];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const copy = getMessages(locale).tools.index.meta;
  return createBaseMetadata({
    locale,
    title: copy.title,
    description: format(copy.description, { count: TOOL_SLUGS.length }),
    // Keywords stay English (searchers often type the English term).
    keywords: [
      "css tools",
      "css generator",
      "design tools",
      "box shadow generator",
      "css box shadow",
      "tailwind shadow generator",
      "mesh gradient generator",
      "animated gradient",
      "css background pattern generator",
      "css dot pattern",
      "clip path generator",
      "css clip-path",
      "svg line drawing animation",
      "svg path animation",
      "color converter",
      "contrast checker",
      "color palette generator",
      "nyx ui tools",
    ],
    canonical: absoluteUrl(siteLinks.tools),
    // The generated card (opengraph-image.tsx next to this page).
    image: absoluteUrl(`${siteLinks.tools}/opengraph-image`),
  });
}

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<React.ReactElement> {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const t = getT();
  const copy = t.tools.index;
  const faq = getFaq(t);
  const count = TOOL_SLUGS.length;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.meta.title,
      description: format(copy.meta.description, { count }),
      url: absoluteUrl(siteLinks.tools),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: count,
        itemListElement: TOOL_SLUGS.map((slug, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(toolHref(slug)),
          name: format(copy.listItemName, {
            title: t.tools[TOOL_COPY_KEY[slug]].meta.title,
          }),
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
      <div className={cn(CONTAINER.wide, "relative flex gap-4 lg:gap-8")}>
        <ToolsSidebar />

        <div className="relative mx-auto w-full max-w-workspace min-w-0 flex-1 border-x border-border/60">
          {/* Only behind the main column, not the sidebar. */}
          <LandingBackdrop className="left-0 w-full translate-x-0" />
          <header className="relative px-4 pt-10 pb-10 sm:px-6 md:pt-12">
            {/* The keyword phrase is the H1; the tagline is display copy. */}
            <h1 className="mb-5 font-mono text-11 uppercase tracking-widest text-brand">
              {copy.hero.h1}
            </h1>
            <p className="max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {copy.hero.titleLead}
              <Gap />
              <span className="font-caveat text-brand text-5xl sm:text-6xl md:text-7xl">
                {copy.hero.titleAccent}
              </span>
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
              {format(copy.hero.intro, { count })}
            </p>
          </header>

          <ToolsGallery slugs={TOOL_SLUGS} />

          <section className="overflow-x-clip border-t border-border/60 px-4 py-12 sm:px-6">
            <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
              {copy.faqHeading}
            </h2>
            <LandingFaqAccordion
              keepMounted
              items={faq.map((f) => ({ q: f.question, a: f.answer }))}
              className="-mx-6 sm:-mx-10 md:-mx-12"
            />
          </section>

          <section className="flex flex-col items-center justify-between gap-4 border-t border-border/60 px-4 py-10 sm:px-6 md:flex-row">
            <p className="max-w-md text-sm text-muted-foreground">
              {copy.cta.text}
            </p>
            <MorphLink href={siteLinks.components} className="w-fit shrink-0">
              <div className="flex items-center gap-1">
                <span>{copy.cta.button}</span>
                <ArrowUpRight className="inline size-4" />
              </div>
            </MorphLink>
          </section>
        </div>
      </div>
    </main>
  );
}
