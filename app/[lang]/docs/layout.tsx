import React from "react";
import type { Metadata } from "next";
import SidebarLayout from "@/components/global/SidebarLayout";
import { absoluteUrl } from "@/lib/utils";
import { externalLinks, siteLinks } from "@/lib/links";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { withLanguages } from "@/lib/i18n/seo";

function getBaseMetadata(): Metadata {
  const m = getT().docs.meta.docs;
  return {
    metadataBase: new URL(`${externalLinks.site}/`),
    title: m.title,
    description: m.description,
    keywords: [
      "React components",
      "UI library",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Framer Motion",
      "responsive design",
      "accessible components",
      "nyx UI",
      "web development",
      "frontend framework",
    ],
    authors: [{ name: "Mihir Jaiswal", url: externalLinks.twitter }],
    creator: "Mihir Jaiswal",
    publisher: "Mihir Jaiswal",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: absoluteUrl(siteLinks.components),
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: absoluteUrl(siteLinks.components),
      siteName: m.ogSiteName,
      title: m.ogTitle,
      description: m.ogDescription,
      images: [
        {
          url: "/assets/images/docs/docs-cover.png",
          width: 1200,
          height: 630,
          alt: m.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.twitterTitle,
      description: m.twitterDescription,
      images: ["/assets/logos/nyx.webp"],
      creator: "@nuvyx_ui",
      site: "@nuvyx_ui",
    },
    category: "Technology",
    classification: "Web Development",
    applicationName: "Nyx UI",
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SidebarLayout>{children}</SidebarLayout>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  return withLanguages(getBaseMetadata(), "/docs", locale);
}
