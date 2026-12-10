import type { Metadata } from "next";
import localFont from "next/font/local";
import { Caveat, Geist, Geist_Mono } from "next/font/google";

// Only Satoshi, the main UI face, is preloaded. Every preloaded font is
// fetched at top priority on every page, competing with the stylesheet that
// blocks first paint. Geist Sans is a fallback behind Satoshi, Geist Mono is
// for code and Caveat is a decorative accent: they load when first used.
const CaveatFont = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat-next",
  display: "swap",
  preload: false,
});

const GeistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
  preload: false,
});

const GeistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

const Satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/global/Footer";
import { JsonLd } from "@/components/global/JsonLd";
import { externalLinks } from "@/lib/links";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/global/header/Navbar";
import { ProAccessProvider } from "@/components/providers/pro-access-provider";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { PostHogIdentityBridge } from "@/components/providers/posthog-identity-bridge";
import { ProUpsellPopup } from "@/components/global/ProUpsellPopup";
import { ScrollProgress } from "@/components/global/ScrollProgress";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { LanguageSuggestion } from "@/components/i18n/LanguageSuggestion";
import { isLocale, LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import { getMessages } from "@/lib/i18n/messages";
import "@/lib/i18n/messages/register";
import { setRequestLocale } from "@/lib/i18n/server";
import { ogLocale } from "@/lib/i18n/seo";

/**
 * One static build per language. No `dynamicParams = false` here: it would
 * apply to every route below (so /preview/* and the catch-all 404 could never
 * render in production). The middleware only ever sends known locales.
 */
export function generateStaticParams(): { lang: string }[] {
  return LOCALES.map((lang) => ({ lang }));
}

// Canonical Person entity, defined on mihirjaiswal.com and referenced by
// every sibling site so search engines merge them into one author.
const PERSON_ID = "https://mihirjaiswal.com/#person";

const baseMetadata: Metadata = {
  metadataBase: new URL(`${externalLinks.site}/`),
  // Title and description come from the dictionary (generateMetadata below).

  keywords: [
    "Nyx UI",
    "React component library",
    "React UI library",
    "animated React components",
    "Tailwind CSS components",
    "Next.js components",
    "Framer Motion components",
    "shadcn components",
  ],
  authors: [
    {
      name: "Mihir Jaiswal",
      url: externalLinks.portfolio,
    },
  ],
  creator: "Mihir Jaiswal",
  publisher: "Mihir Jaiswal",
  // Canonical and hreflang alternates are set per page (see lib/i18n/seo.ts),
  // so a translated page never inherits the English canonical.

  // Favicon + apple-touch-icon are picked up from app/icon.png and
  // app/apple-icon.png via Next's file conventions — no explicit config needed.
  openGraph: {
    images: [
      {
        url: "/assets/logos/nyx.webp",
        alt: "Nyx UI - Design Sharp. Ship Fast.",
      },
    ],
    type: "website",
    locale: "en_US",
    siteName: "Nyx UI",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/logos/nyx.webp"],
    creator: "@mihir_jaiswal_",
    site: "@mihir_jaiswal_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Web Development",
  verification: {
    google: "M2NNSOGxLgGT60G80UjLsGMvidIOIXtGO2OY4nJxe_k",
  },
  other: {
    "application-name": "Nyx UI",
    "msapplication-TileColor": "#000000",
    "theme-color": "#000000",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const meta = getMessages(locale).global.meta;
  return {
    ...baseMetadata,
    title: { default: meta.title, template: "%s | Nyx UI" },
    description: meta.description,
    openGraph: {
      ...baseMetadata.openGraph,
      title: meta.title,
      description: meta.ogDescription,
      ...ogLocale(locale),
    },
    twitter: {
      ...baseMetadata.twitter,
      title: meta.title,
      description: meta.twitterDescription,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = setRequestLocale(lang);
  return (
    <html
      lang={LOCALE_META[locale].hreflang}
      className={`${Satoshi.variable} ${GeistSans.variable} ${GeistMono.variable} ${CaveatFont.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD entities so Google can model the project cleanly:
            Person (author, shared by @id across Mihir's sites), Organization
            (publisher), WebSite (searchable site), and SoftwareApplication
            (what the product actually is). */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Mihir Jaiswal",
            url: externalLinks.portfolio,
            sameAs: ["https://github.com/mihirjaiswal"],
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${externalLinks.site}/#organization`,
            name: "Nyx UI",
            url: `${externalLinks.site}/`,
            logo: `${externalLinks.site}/assets/logos/nyx-logo.png`,
            sameAs: [externalLinks.githubRepo, externalLinks.twitter].filter(
              Boolean,
            ),
            founder: { "@id": PERSON_ID },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${externalLinks.site}/#website`,
            name: "Nyx UI",
            url: `${externalLinks.site}/`,
            author: { "@id": PERSON_ID },
            publisher: { "@id": `${externalLinks.site}/#organization` },
            inLanguage: LOCALE_META[locale].hreflang,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Nyx UI",
            description:
              "Nyx UI is an open-source React component library of animated, customizable components built with Tailwind CSS, TypeScript and Framer Motion.",
            url: `${externalLinks.site}/`,
            author: { "@id": PERSON_ID },
            publisher: { "@id": `${externalLinks.site}/#organization` },
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web Browser",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          }}
        />
      </head>
      <body className="bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {/* <Banner /> */}
          <I18nProvider locale={locale} messages={getMessages(locale)}>
            <PostHogProvider>
              <ProAccessProvider>
                <PostHogIdentityBridge />
                <div className="flex min-h-screen flex-col ">
                  <Navbar />
                  <main className="flex min-h-0 flex-1 flex-col">
                    {children}
                  </main>
                  <Footer />
                </div>
              </ProAccessProvider>
            </PostHogProvider>
            <ProUpsellPopup />
            <Toaster />
            <ScrollProgress />
            <LanguageSuggestion />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
