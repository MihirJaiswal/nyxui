import { Mdx } from "@/components/components/mdx/mdx-components";
import { TemplateDetailView } from "@/components/components/template/TemplateDetailView";
import { CONTAINER } from "@/lib/layout";
import { TEMPLATE_DETAILS } from "@/lib/templates";
import { absoluteUrl, cn } from "@/lib/utils";
import {
  createBaseMetadata,
  generateDocKeywords,
  generateDocStaticParams,
  getDocFromParams,
  type SlugPageProps,
} from "@/lib/docs";
import {
  createBreadcrumbSchema,
  createTemplateSchema,
} from "@/lib/docs-schema";
import { externalLinks, itemHref, siteLinks } from "@/lib/links";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/global/JsonLd";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format } from "@/lib/i18n/messages";

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const template = await getDocFromParams(params, "templates");
  const m = getT().docs.meta.templatePage;

  if (!template) {
    return {
      title: m.notFoundTitle,
      description: m.notFoundDescription,
    };
  }

  const { slug } = await params;
  const templateName = slug?.[0];
  const templateKeywords = generateDocKeywords({
    title: template.title,
    description: template.description || "",
    noun: "template",
    extraKeywords: [
      "web template",
      `${template.title.toLowerCase()} website template`,
      `${template.title.toLowerCase()} landing page`,
      `${template.title.toLowerCase()} dashboard template`,
      "ui template library",
      "react template library",
      "nextjs template library",
    ],
  });
  // Titles may already end in "Template"; the format string adds its own.
  const name = template.title.replace(/\s+template$/i, "");
  const enhancedTitle = format(m.title, { title: name });
  const enhancedDescription = `${template.description || format(m.fallbackDescription, { title: template.title })} ${m.descriptionSuffix}`;
  const canonical = absoluteUrl(itemHref("templates", templateName));

  const base = createBaseMetadata({
    locale,
    title: enhancedTitle,
    description: enhancedDescription,
    keywords: templateKeywords,
    canonical,
    image: absoluteUrl(`/api/og?type=templates&slug=${templateName}`),
    twitterCreator: "@nuvyx_ui",
    type: "article",
    markdown: absoluteUrl(itemHref("templates", templateName) + ".md"),
  });
  return {
    ...base,
    authors: [{ name: "Mihir Jaiswal", url: externalLinks.twitter }],
    creator: "Nyx UI",
    publisher: "Nyx UI",
    openGraph: {
      ...base.openGraph,
      title: format(m.ogTitle, { title: name }),
      siteName: m.ogSiteName,
    },
    category: "Web Development",
    other: {
      "article:section": "UI Templates",
      "article:tag":
        template.tags?.join(", ") || "React, UI Templates, Next.js",
    },
  };
}

export async function generateStaticParams(): Promise<
  Awaited<SlugPageProps["params"]>[]
> {
  return generateDocStaticParams("templates");
}

export default async function TemplatePage({ params }: SlugPageProps) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const template = await getDocFromParams(params, "templates");
  const { slug } = await params;
  const templateName = slug?.[0];

  if (!template || !template.published) {
    notFound();
  }

  const t = getT();
  const detail = templateName ? TEMPLATE_DETAILS[templateName] : undefined;
  const schemaData = createTemplateSchema(template, templateName);
  const breadcrumbData = createBreadcrumbSchema([
    { name: "Nyx UI", url: absoluteUrl("/") },
    {
      name: t.docs.breadcrumbs.templates,
      url: absoluteUrl(siteLinks.templates),
    },
    {
      name: template.title,
      url: absoluteUrl(itemHref("templates", templateName)),
    },
  ]);

  return (
    <>
      <JsonLd data={schemaData} />
      <JsonLd data={breadcrumbData} />

      {/* Additional meta tags in head */}
      <meta name="template-name" content={template.title} />
      <meta name="template-library" content="Nyx UI" />
      <meta name="framework" content="React, Next.js" />
      <meta name="styling" content="Tailwind CSS" />
      <meta name="template-type" content="Website Template" />

      {detail ? (
        <TemplateDetailView
          title={template.title}
          description={template.description}
          detail={detail}
        />
      ) : (
        <div className={cn(CONTAINER.narrow, "py-12")}>
          <h1 className="text-4xl font-medium tracking-tight">
            {template.title}
          </h1>
          <div className="mdx-content pt-6">
            <Mdx code={template.body.code} />
          </div>
        </div>
      )}
    </>
  );
}
