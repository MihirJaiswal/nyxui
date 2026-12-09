import { Metadata } from "next";
import { CONTAINER } from "@/lib/layout";
import { absoluteUrl, cn } from "@/lib/utils";
import PlaygroundClient from "@/components/playground/playground-shell/PlaygroundClient";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { withLanguages } from "@/lib/i18n/seo";

function getBaseMetadata(): Metadata {
  const m = getT().docs.meta.playground;
  return {
    title: m.title,
    description: m.description,
    keywords: [
      "component playground",
      "react component editor",
      "live preview",
      "component customization",
      "nyx ui playground",
      "react components",
      "interactive editor",
    ],
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: absoluteUrl("/playground"),
      siteName: "Nyx UI",
      images: [
        {
          url: "/api/og/playground",
          width: 1200,
          height: 630,
          alt: m.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.twitterDescription,
      images: ["/assets/logos/nyx.webp"],
      creator: "@mihir_jaiswal_",
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: absoluteUrl("/playground"),
    },
  };
}

export default async function PlaygroundPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  return (
    <div className={cn(CONTAINER.wide, "py-6")}>
      <PlaygroundClient />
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
  return withLanguages(getBaseMetadata(), "/playground", locale);
}
