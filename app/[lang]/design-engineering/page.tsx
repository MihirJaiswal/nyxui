import { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { siteLinks } from "@/lib/links";
import { MorphLink } from "@/components/ui/morph-link";
import { TiledImage } from "@/components/landing/features/TiledImage";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { withLanguages } from "@/lib/i18n/seo";
import { Gap } from "@/components/i18n/Gap";

function getBaseMetadata(): Metadata {
  const m = getT().docs.meta.designEngineering;
  return {
    title: m.title,
    description: m.description,
    keywords: [
      "design engineering",
      "design engineer",
      "ui engineering",
      "design systems",
      "nyx ui",
    ],
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: absoluteUrl("/design-engineering"),
      siteName: "Nyx UI",
    },
    alternates: {
      canonical: absoluteUrl("/design-engineering"),
    },
  };
}

const sectionId = (i: number): string => `de-section-${i + 1}`;

export default async function DesignEngineeringPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<React.ReactElement> {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const t = getT().docs.designEngineering;
  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
      <div className="relative z-10 mx-auto max-w-295 border-border/60 bg-background lg:border-x">
        {/* Header */}
        <header className="relative border-b border-border/60">
          <div className="relative overflow-x-clip">
            <LandingBackdrop />
            <div className="relative px-6 py-16 md:py-20 lg:px-12">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-widest text-brand">
                {t.eyebrow}
              </p>
              <h1
                id="de-heading"
                className="max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl"
              >
                {t.titleLine1}
                <br />
                {t.titleLead}
                <Gap />
                <span className="font-caveat text-brand text-5xl sm:text-6xl md:text-7xl">
                  {t.titleAccent}
                </span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                {t.intro}
              </p>
            </div>
          </div>
        </header>

        {/* Sticky image + scrolling article */}
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* Tiled image — sticks on lg while the article scrolls */}
          <div className="border-b border-border/60 lg:border-b-0">
            <div className="p-6 lg:sticky lg:top-13 lg:p-10">
              <TiledImage className="mx-auto max-w-md" />
            </div>
          </div>

          {/* Article body */}
          <article className="divide-y divide-border/60 border-l border-border/60">
            {t.sections.map((section, i) => (
              <section
                key={section.heading}
                id={sectionId(i)}
                className="scroll-mt-20 px-6 py-12 sm:px-10 md:px-12 md:py-[57.5px]"
              >
                <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
                  {section.heading}
                </h2>
                <div className="flex max-w-2xl flex-col gap-4">
                  {section.body.map((para, i) => (
                    <p
                      key={i}
                      className="text-base leading-7 text-muted-foreground"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-border/60 px-6 py-10 sm:px-10 md:px-12 gap-4">
          <p className="max-w-md text-sm text-muted-foreground">
            {t.footerCta}
          </p>
          <MorphLink href={siteLinks.components} className="w-fit shrink-0">
            <div className="flex items-center gap-1">
              <span>{t.browseComponents}</span>
              <ArrowUpRight className="inline size-4" />
            </div>
          </MorphLink>
        </div>
      </div>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  return withLanguages(getBaseMetadata(), "/design-engineering", locale);
}
