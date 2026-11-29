import { DocPageHeader } from "@/components/components/doc-page-header";
import { DocPageLayout } from "@/components/components/doc-page-layout";
import { DocBreadcrumbs } from "@/components/components/doc-breadcrumbs";
import { absoluteUrl } from "@/lib/utils";
import {
  createBaseMetadata,
  extractHeadings,
  generateDocKeywords,
  generateDocStaticParams,
  getDocFromParams,
  type SlugPageProps,
} from "@/lib/docs";
import {
  createBreadcrumbSchema,
  createComponentSchema,
} from "@/lib/docs-schema";
import {
  externalLinks,
  itemHref,
  playgroundComponentHref,
  siteLinks,
} from "@/lib/links";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MorphLink } from "@/components/ui/morph-link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/global/JsonLd";
import { RelatedComponents } from "@/components/components/related-components";
import { PoweredByStrip } from "@/components/landing/sponsor/PoweredByStrip";

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const doc = await getDocFromParams(params, "components");

  if (!doc) {
    return {
      title: "Component Not Found | Nyx UI",
      description: "The requested component could not be found.",
    };
  }

  const { slug } = await params;
  const componentName = slug?.[0];
  const componentKeywords = generateDocKeywords({
    title: doc.title,
    description: doc.description || "",
    noun: "component",
    extraKeywords: [
      "ui library",
      `${doc.title.toLowerCase()} ui library`,
      `${doc.title.toLowerCase()} component library`,
    ],
  });
  const enhancedTitle = `${doc.title} Component - React & Next.js | Nyx UI Library`;
  const enhancedDescription = `${doc.description || `${doc.title} component for React and Next.js applications.`} Built with Tailwind CSS, TypeScript, and Framer Motion. Part of Nyx UI component library. Free to use, customizable, and accessible.`;
  const canonical = absoluteUrl(itemHref("components", componentName));

  return {
    ...createBaseMetadata({
      title: enhancedTitle,
      description: enhancedDescription,
      keywords: componentKeywords,
      canonical,
      image: absoluteUrl(`/api/og?type=components&slug=${componentName}`),
      type: "article",
      markdown: absoluteUrl(itemHref("components", componentName) + ".md"),
    }),
    authors: [{ name: "Mihir Jaiswal", url: externalLinks.twitter }],
    creator: "Nyx UI",
    publisher: "Nyx UI",
    openGraph: {
      title: `${doc.title} - React Component | Nyx UI`,
      locale: "en_US",
    },
    category: "Web Development",
    other: {
      "article:section": "UI Components",
      "article:tag": doc.tags?.join(", ") || "React, UI Components, Next.js",
    },
  };
}

export async function generateStaticParams(): Promise<
  Awaited<SlugPageProps["params"]>[]
> {
  return generateDocStaticParams("components");
}

export default async function ComponentPage({ params }: SlugPageProps) {
  const doc = await getDocFromParams(params, "components");
  const { slug } = await params;
  const componentName = slug?.[0];

  if (!doc || !doc.published) {
    notFound();
  }

  const headings = extractHeadings(doc.body.raw);

  const schemaData = createComponentSchema(doc, componentName);
  const breadcrumbData = createBreadcrumbSchema([
    { name: "Nyx UI", url: absoluteUrl("/") },
    { name: "Components", url: absoluteUrl(siteLinks.components) },
    {
      name: doc.title,
      url: absoluteUrl(itemHref("components", componentName)),
    },
  ]);

  return (
    <>
      <JsonLd data={schemaData} />
      <JsonLd data={breadcrumbData} />

      {/* Additional meta tags in head */}
      <meta name="component-name" content={doc.title} />
      <meta name="ui-library" content="Nyx UI" />
      <meta name="framework" content="React, Next.js" />
      <meta name="styling" content="Tailwind CSS" />

      <div className="w-full mx-auto max-w-[120ch]">
        <DocBreadcrumbs
          items={[
            { label: "Components", href: siteLinks.components },
            { label: doc.title },
          ]}
        />

        <DocPageHeader
          title={doc.title}
          description={doc.description}
          tags={doc.tags}
          links={doc.links}
          author={doc.author}
          date={doc.date}
          action={
            <MorphLink href={playgroundComponentHref(componentName)}>
              <div className="flex items-center gap-1">
                <span className="text-xs">Open in Playground</span>
                <ArrowUpRight className="inline size-4" />
              </div>
            </MorphLink>
          }
        />

        <DocPageLayout
          code={doc.body.code}
          type="components"
          headings={headings}
          footer={
            <>
              <RelatedComponents slug={componentName} />
              <div className="mt-12 border-t border-border/60 pt-8">
                <PoweredByStrip align="start" />
              </div>
            </>
          }
        />
      </div>
    </>
  );
}
