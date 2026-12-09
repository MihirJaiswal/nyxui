import { ComponentBentoGrid } from "@/components/landing/bento/ComponentBentoGrid";
import { BlocksShowcase } from "@/components/landing/blocks/BlocksShowcase";
import { LandingCta } from "@/components/landing/cta/LandingCta";
import { LandingFaq } from "@/components/landing/faq/LandingFaq";
import { FeaturesGrid } from "@/components/landing/features/FeaturesGrid";
import { Landing } from "@/components/landing/Landing";
import { PlaygroundShowcase } from "@/components/landing/playground/PlaygroundShowcase";
import { componentRegistry } from "@/components/playground/registry";
import { componentsData } from "@/registry/Data";
import { setRequestLocale } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { withLanguages } from "@/lib/i18n/seo";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const components = Object.entries(componentRegistry).map(
    ([slug, component]) => {
      const componentData = componentsData.components[slug];

      return {
        slug,
        name: componentData?.title ?? component.name,
        image: componentData?.image,
        heroImage: componentData?.heroImage,
      };
    },
  );

  return (
    <div data-home-page className="flex flex-1 flex-col overflow-hidden">
      <Landing components={components} />
      <ComponentBentoGrid />
      <PlaygroundShowcase />
      <BlocksShowcase />
      <FeaturesGrid />
      <LandingFaq />
      <LandingCta />
    </div>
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
  return withLanguages({}, "/", locale);
}
