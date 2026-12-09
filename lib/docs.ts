import { allDocs, type Doc } from "content-collections";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { languageAlternates, ogLocale } from "@/lib/i18n/seo";
import type { Metadata } from "next";

export interface SlugPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export type DocSection = "components" | "templates" | "blocks";

export async function getDocFromParams(
  params: SlugPageProps["params"],
  section: DocSection,
): Promise<Doc | null> {
  const { slug } = await params;
  const itemSlug = slug?.[0];

  if (!itemSlug) {
    return null;
  }

  const possibleSlugs = [
    `${section}/${itemSlug}`,
    `pro/${section}/${itemSlug}`,
    itemSlug,
  ];

  return (
    allDocs.find((doc) => possibleSlugs.includes(doc.slugAsParams)) ?? null
  );
}

export function generateDocStaticParams(
  section: DocSection,
): Awaited<SlugPageProps["params"]>[] {
  try {
    return allDocs
      .filter(
        (doc) => doc.slugAsParams.startsWith(`${section}/`) && doc.published,
      )
      .map((doc) => ({
        slug: [doc.slugAsParams.replace(`${section}/`, "")],
      }));
  } catch (error) {
    console.error(`Error in generateStaticParams for ${section}:`, error);
    return [];
  }
}

export function generateDocKeywords({
  title,
  description,
  noun,
  extraKeywords = [],
}: {
  title: string;
  description?: string;
  noun: "component" | "template";
  extraKeywords?: string[];
}): string[] {
  const itemName = title.toLowerCase();
  const keywords = [
    `${itemName} nyx ui ${noun}`,
    `nyx ui ${itemName} ${noun}`,
    `${itemName} nyxui ${noun}`,
    `nyxui ${itemName}`,
    `${itemName} react ${noun}`,
    `react ${itemName} ${noun}`,
    `next.js ${itemName} ${noun}`,
    `${itemName} nextjs ${noun}`,
    `tailwind ${itemName} ${noun}`,
    `${itemName} ui ${noun}`,
    `${itemName} typescript ${noun}`,
    `${itemName} framer motion ${noun}`,
    ...extraKeywords,
  ];

  if (description) {
    const descWords = description.toLowerCase().match(/\b\w{4,}\b/g) || [];
    descWords.forEach((word) => {
      if (!word.includes(noun) && !word.includes("react")) {
        keywords.push(`${word} ${itemName} ${noun}`);
      }
    });
  }

  return keywords;
}

interface CreateBaseMetadataOptions {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  image?: string;
  twitterCreator?: string;
  type?: "website" | "article";
  /** Public URL of the raw-markdown version, exposed via `<link rel="alternate" type="text/markdown">`. */
  markdown?: string;
  /** Page language: localizes the canonical and adds hreflang alternates. */
  locale?: Locale;
}

/**
 * Returns the shared metadata fields (openGraph, twitter, robots,
 * alternates.canonical, title, description, keywords) used by all
 * listing/detail pages. Each page merges its unique fields on top.
 */
export function createBaseMetadata({
  title,
  description,
  keywords,
  canonical,
  image = "/assets/logos/nyx.webp",
  twitterCreator = "@mihir_jaiswal_",
  type = "website",
  markdown,
  locale = DEFAULT_LOCALE,
}: CreateBaseMetadataOptions): Metadata {
  const alternates = languageAlternates(canonical, locale);
  const pageUrl = String(alternates.canonical ?? canonical);
  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type,
      url: pageUrl,
      siteName: "Nyx UI",
      ...ogLocale(locale),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: twitterCreator,
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      ...alternates,
      ...(markdown
        ? {
            // Signals to LLM crawlers that a clean-markdown version of this
            // page is available at `markdown`. Mintlify, Anthropic, and
            // Vercel docs all expose their docs this way; it's a non-trivial
            // lift for citation quality in ChatGPT/Claude web search.
            types: { "text/markdown": markdown },
          }
        : {}),
    },
  };
}

export interface TocHeading {
  depth: number;
  text: string;
  slug: string;
}

export function extractHeadings(raw: string): TocHeading[] {
  const headings: TocHeading[] = [];
  let match: RegExpExecArray | null;
  const re = /^(#{2,3})\s+(.+)$/gm;

  while ((match = re.exec(raw)) !== null) {
    const depth = match[1].length;
    const raw_text = match[2]
      .replace(/`/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .trim();
    const slug = raw_text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    headings.push({ depth, text: raw_text, slug });
  }
  return headings;
}
