import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { JsonLd } from "@/components/global/JsonLd";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { ToolGuide, toolFaq } from "@/components/tools/ToolGuide";
import { ToolLoader } from "@/components/tools/ToolLoader";
import { ToolTile } from "@/components/tools/ToolsGallery";
import { ToolsSidebar } from "@/components/tools/ToolsSidebar";
import { CONTAINER } from "@/lib/layout";
import { createBaseMetadata } from "@/lib/docs";
import { createBreadcrumbSchema } from "@/lib/docs-schema";
import { siteLinks } from "@/lib/links";
import {
  isToolSlug,
  TOOL_COPY_KEY,
  TOOL_RELATED,
  TOOL_SLUGS,
  type ToolSlug,
  toolHref,
} from "@/lib/tools";
import { absoluteUrl, cn } from "@/lib/utils";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { getMessages } from "@/lib/i18n/messages";
import { LOCALE_META } from "@/lib/i18n/config";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: ToolSlug }[] {
  return TOOL_SLUGS.map((slug) => ({ slug }));
}

/** English keywords per tool (searchers often type the English term). */
const KEYWORDS: Record<ToolSlug, string[]> = {
  "box-shadow-generator": [
    "box shadow generator",
    "css box shadow generator",
    "box shadow maker",
    "shadow maker",
    "layered box shadow",
    "smooth shadow",
    "tailwind shadow generator",
    "inset shadow",
    "dark mode shadow",
  ],
  "mesh-gradient-generator": [
    "mesh gradient generator",
    "mesh gradient maker",
    "animated mesh gradient",
    "css mesh gradient",
    "gradient background generator",
    "webgl gradient",
    "react gradient background",
    "grainy gradient",
  ],
  "css-pattern-generator": [
    "css pattern generator",
    "css pattern maker",
    "pattern maker",
    "css background pattern generator",
    "css dot pattern",
    "css grid background",
    "tailwind background pattern",
    "css stripes",
    "background mask fade",
  ],
  "clip-path-generator": [
    "clip path generator",
    "css clip-path generator",
    "clip-path maker",
    "clip-path polygon",
    "css polygon generator",
    "css shape generator",
    "svg clip path",
  ],
  "svg-line-drawing-animation": [
    "svg line drawing animation",
    "svg line drawer",
    "svg path animation generator",
    "stroke-dashoffset animation",
    "hand drawn svg animation",
    "animate svg path react",
    "motion pathLength",
  ],
  "color-converter": [
    "color converter",
    "hex to rgb",
    "hex to hsl",
    "hex to oklch",
    "color contrast checker",
    "wcag contrast checker",
    "color palette generator",
    "color blindness simulator",
    "shadcn theme generator",
  ],
  "glassmorphism-generator": [
    "glassmorphism generator",
    "liquid glass css",
    "liquid glass generator",
    "frosted glass css",
    "glassmorphism css",
    "backdrop-filter generator",
    "svg displacement map",
    "apple liquid glass web",
  ],
};

/** Other names people search for each tool (WebApplication.alternateName). */
const ALTERNATE_NAMES: Record<ToolSlug, string[]> = {
  "box-shadow-generator": [
    "Box Shadow Maker",
    "Shadow Maker",
    "CSS Shadow Generator",
    "Tailwind Shadow Generator",
  ],
  "mesh-gradient-generator": [
    "Mesh Gradient Maker",
    "Animated Gradient Generator",
    "Gradient Background Generator",
  ],
  "css-pattern-generator": [
    "CSS Pattern Maker",
    "Pattern Maker",
    "CSS Background Pattern Generator",
  ],
  "clip-path-generator": [
    "Clip-Path Maker",
    "CSS Polygon Generator",
    "CSS Shape Generator",
  ],
  "svg-line-drawing-animation": [
    "SVG Line Drawer",
    "SVG Path Animation Generator",
    "Line Drawing Animation Maker",
  ],
  "color-converter": [
    "Color Lab",
    "HEX to RGB Converter",
    "Color Contrast Checker",
    "Color Palette Generator",
  ],
  "glassmorphism-generator": [
    "Liquid Glass Generator",
    "Glassmorphism CSS Generator",
    "Frosted Glass CSS Generator",
  ],
};

const SUB_CATEGORY: Record<ToolSlug, string> = {
  "box-shadow-generator": "CSS generator",
  "mesh-gradient-generator": "Gradient generator",
  "css-pattern-generator": "CSS generator",
  "clip-path-generator": "CSS generator",
  "svg-line-drawing-animation": "SVG animation generator",
  "color-converter": "Color tool",
  "glassmorphism-generator": "CSS generator",
};

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const { slug } = await params;
  const t = getMessages(locale);
  if (!isToolSlug(slug)) return { title: t.tools.detail.notFoundTitle };
  const meta = t.tools[TOOL_COPY_KEY[slug]].meta;
  return createBaseMetadata({
    locale,
    title: meta.seoTitle,
    description: meta.seoDescription,
    keywords: [...KEYWORDS[slug], "nyx ui tools"],
    canonical: absoluteUrl(toolHref(slug)),
    // The generated per-tool card (opengraph-image.tsx next to this page).
    image: absoluteUrl(`${toolHref(slug)}/opengraph-image`),
  });
}

export default async function ToolPage({
  params,
}: ToolPageProps): Promise<React.ReactElement> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const { slug } = await params;
  if (!isToolSlug(slug)) notFound();
  const t = getT();
  const copy = t.tools;
  const tool = copy[TOOL_COPY_KEY[slug]];
  const { meta, seo } = tool;
  const others = TOOL_SLUGS.filter((s) => s !== slug);
  const url = absoluteUrl(toolHref(slug));

  const schemas = [
    createBreadcrumbSchema([
      {
        name: t.global.commandPalette.pages.home.title,
        url: absoluteUrl("/"),
      },
      { name: copy.detail.breadcrumb, url: absoluteUrl(siteLinks.tools) },
      { name: meta.title, url },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: meta.h1,
      alternateName: ALTERNATE_NAMES[slug],
      description: meta.seoDescription,
      url,
      screenshot: absoluteUrl(`${toolHref(slug)}/opengraph-image`),
      featureList: seo.features,
      applicationCategory: "DesignApplication",
      applicationSubCategory: SUB_CATEGORY[slug],
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      inLanguage: LOCALE_META[locale].hreflang,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "Nyx UI" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: LOCALE_META[locale].hreflang,
      mainEntity: toolFaq(seo).map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
      {schemas.map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
      <div className={cn(CONTAINER.wide, "relative flex gap-4 lg:gap-8")}>
        <ToolsSidebar current={slug} />

        <div className="relative mx-auto w-full max-w-workspace min-w-0 flex-1 border-x border-border/60">
          {/* Only behind the main column, not the sidebar. */}
          <LandingBackdrop className="left-0 w-full translate-x-0" />
          <div className="relative px-4 sm:px-6">
            <header className="relative flex flex-col gap-3 pt-10 pb-6 md:pt-12">
              <nav
                aria-label={copy.detail.breadcrumb}
                className="flex items-center gap-1.5 text-sm text-muted-foreground"
              >
                <Link
                  href={siteLinks.tools}
                  className="rounded transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {copy.detail.breadcrumb}
                </Link>
                <ChevronRight aria-hidden className="size-3.5 opacity-60" />
                <span aria-current="page" className="text-foreground">
                  {meta.title}
                </span>
              </nav>
              <div className="min-w-0">
                <h1 className="text-3xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-4xl">
                  {meta.h1}
                </h1>
                <p className="mt-2 max-w-2xl text-base leading-7 text-pretty text-muted-foreground">
                  {meta.summary}
                </p>
              </div>
            </header>

            <div className="relative pb-12">
              <ToolLoader slug={slug} />
            </div>
          </div>

          <ToolGuide
            headings={copy.detail}
            seo={seo}
            related={TOOL_RELATED[slug]}
          />

          {/* Below lg the sidebar is hidden, so the other tools sit here. */}
          <section className="border-t border-border/60 px-4 py-10 sm:px-6 lg:hidden">
            <h2 className="mb-4 font-mono text-11 uppercase tracking-widest text-muted-foreground">
              {copy.detail.moreTools}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {others.map((other, i) => (
                <li key={other}>
                  <ToolTile slug={other} index={i} compact />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
