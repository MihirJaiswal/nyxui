import { componentsData } from "@/registry/Data";
import ComponentGrid from "@/components/components/gallery/ComponentGrid";
import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { categoryHref, siteLinks, tagToSlug } from "@/lib/links";
import { createBaseMetadata } from "@/lib/docs";
import { createBreadcrumbSchema } from "@/lib/docs-schema";
import { JsonLd } from "@/components/global/JsonLd";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format } from "@/lib/i18n/messages";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

async function getCategoryFromParams(params: Promise<{ category: string }>) {
  const { category } = await params;
  return category ? decodeURIComponent(category) : null;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const decodedCategory = await getCategoryFromParams(params);
  const t = getT();

  if (!decodedCategory) {
    return (
      <div>
        <p className="text-muted-foreground">{t.docs.category.notFound}</p>
      </div>
    );
  }

  const hasAny = Object.values(componentsData.components).some((c) =>
    c.tags.some((t) => t.toLowerCase() === decodedCategory.toLowerCase()),
  );

  const titleCategory =
    decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1);
  const breadcrumbData = createBreadcrumbSchema([
    { name: "Nyx UI", url: absoluteUrl("/") },
    {
      name: t.docs.breadcrumbs.components,
      url: absoluteUrl(siteLinks.components),
    },
    {
      name: titleCategory,
      url: absoluteUrl(categoryHref(decodedCategory.toLowerCase())),
    },
  ]);

  return (
    <div>
      <JsonLd data={breadcrumbData} />
      <ComponentGrid type="components" category={decodedCategory} />

      {!hasAny && (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">
            {t.docs.category.noComponents}
          </p>
        </div>
      )}
    </div>
  );
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const decodedCategory = await getCategoryFromParams(params);
  const normalized = decodedCategory ? decodedCategory.toLowerCase() : "";
  const m = getT().docs.meta.category;
  const titleCategory = decodedCategory
    ? decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1)
    : m.fallbackCategory;

  const description = decodedCategory
    ? format(m.description, { category: titleCategory })
    : m.fallbackDescription;

  return createBaseMetadata({
    locale,
    title: format(m.title, { category: titleCategory }),
    description,
    keywords: [
      `${titleCategory.toLowerCase()} components`,
      "nyx ui",
      "nyxui",
      "react components",
      "next.js components",
      "tailwind css",
    ],
    canonical: absoluteUrl(categoryHref(normalized)),
  });
}

export const revalidate = 86400; // Revalidate daily

export async function generateStaticParams(): Promise<
  Awaited<CategoryPageProps["params"]>[]
> {
  const categories = new Set<string>();

  Object.values(componentsData.components).forEach((component) => {
    component.tags.forEach((tag) => {
      categories.add(tagToSlug(tag));
    });
  });

  return Array.from(categories).map((category) => ({
    category,
  }));
}
