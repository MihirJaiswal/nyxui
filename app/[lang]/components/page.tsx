import ComponentGrid from "@/components/components/gallery/ComponentGrid";
import { getPublishedDocCount } from "@/lib/registry";
import { absoluteUrl, getCurrentYear } from "@/lib/utils";
import type { Metadata } from "next";
import { createBaseMetadata } from "@/lib/docs";
import { publisher } from "@/lib/docs-schema";
import { JsonLd } from "@/components/global/JsonLd";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format } from "@/lib/i18n/messages";

function getComponentCount() {
  return getPublishedDocCount("components");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const componentCount = getComponentCount();
  const currentYear = getCurrentYear();
  const canonical = absoluteUrl("/components");
  const m = getT().docs.meta.components;

  return createBaseMetadata({
    locale,
    title: m.title,
    description: format(m.description, { count: componentCount }),
    keywords: [
      "nyx ui components",
      "nyxui component library",
      "react ui components",
      "nextjs components",
      "tailwind css components",
      `react components ${currentYear}`,
      "free react components",
      "ui component library",
      "typescript components",
      "component collection",
    ],
    canonical,
    image: "/api/og/components",
  });
}

const ComponentsPage = async ({
  params,
}: {
  params: Promise<{ lang: string }>;
}) => {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const componentCount = getComponentCount();
  const m = getT().docs.meta.components;
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: m.jsonLdName,
    description: format(m.jsonLdDescription, { count: componentCount }),
    url: absoluteUrl("/components"),
    mainEntity: {
      "@type": "ItemList",
      name: m.jsonLdListName,
      numberOfItems: componentCount,
    },
    publisher,
  };

  return (
    <>
      <JsonLd data={schemaData} />
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
        <div className="flex-1 order-2 lg:order-1 min-w-0">
          <ComponentGrid />
        </div>
      </div>
    </>
  );
};

export default ComponentsPage;
