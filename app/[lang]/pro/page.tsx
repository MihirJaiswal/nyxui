import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { pro } from "@/registry/registry-pro";
import { createBaseMetadata } from "@/lib/docs";
import { absoluteUrl, cn } from "@/lib/utils";
import { MorphLink } from "@/components/ui/morph-link";
import {
  PricingPlans,
  SignInStrip,
} from "@/components/components/pro/pricing-plans";
import {
  CELL,
  Eyebrow,
  ProSection,
} from "@/components/components/pro/pro-section";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { ProCtaMockup } from "@/components/components/pro/pro-cta-mockup";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format } from "@/lib/i18n/messages";
import { Gap } from "@/components/i18n/Gap";

const itemCount = pro.length;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  const t = getT();
  return createBaseMetadata({
    locale,
    title: t.pro.page.meta.title,
    description: format(t.pro.page.meta.description, { count: itemCount }),
    keywords: [
      "nyxui pro",
      "premium react components",
      "tailwind blocks",
      "react ui kit",
      "shadcn pro blocks",
      "nextjs landing page templates",
    ],
    canonical: absoluteUrl("/pro"),
  });
}

// Render per request: the Polar product ids are runtime secrets on Cloudflare
// and don't exist at build time, so a statically built page would ship
// without them and show "Checkout is being set up."
export const dynamic = "force-dynamic";

export default async function ProPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const t = getT();
  const copy = t.pro.page;
  const faqs = [
    { q: copy.faq.accessQ, a: copy.faq.accessA },
    { q: copy.faq.plansQ, a: copy.faq.plansA },
    { q: copy.faq.clientWorkQ, a: copy.faq.clientWorkA },
    { q: copy.faq.paymentQ, a: copy.faq.paymentA },
  ];
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Hero */}
      <ProSection>
        <div className={cn(CELL, "relative overflow-x-clip sm:py-20")}>
          <LandingBackdrop />
          <div className="relative">
            <Eyebrow>{copy.hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {copy.hero.titleLine1}
              <br />
              {copy.hero.titleLine2}
              <Gap />
              <span className="font-caveat text-5xl text-brand sm:text-6xl md:text-7xl">
                {copy.hero.titleAccent}
              </span>
            </h1>
            <p className="mt-6 text-muted-foreground">{copy.hero.intro}</p>
          </div>
        </div>
      </ProSection>

      {/* Pricing */}
      <PricingPlans
        annualProductId={process.env.POLAR_ANNUAL_PRODUCT_ID}
        lifetimeProductId={process.env.POLAR_LIFETIME_PRODUCT_ID}
      />

      <SignInStrip />

      {/* FAQ */}
      <ProSection>
        <div className={cn(CELL, "pb-0 sm:pb-0")}>
          <Eyebrow>{copy.faq.eyebrow}</Eyebrow>
        </div>
        <dl className="mt-8 divide-y divide-border/60 border-t border-border/60">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="grid gap-2 px-6 py-8 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-10 sm:px-10 md:px-12"
            >
              <dt className="text-base font-medium text-foreground">{faq.q}</dt>
              <dd className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </dd>
            </div>
          ))}
        </dl>
      </ProSection>

      {/* Contact strip */}
      <ProSection>
        <div className="px-6 py-6 sm:px-10 md:px-12">
          <p className="text-sm text-muted-foreground">
            {copy.contact}{" "}
            <a
              href="mailto:jaiswalmihir.business@gmail.com"
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
            >
              jaiswalmihir.business@gmail.com
            </a>
          </p>
        </div>
      </ProSection>

      {/* Closing CTA */}
      <ProSection bordered={false}>
        <div className="relative overflow-x-clip lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className={cn(CELL, "flex flex-col items-start sm:py-16")}>
            <h2 className="max-w-3xl text-3xl leading-[1.05] font-medium tracking-tight sm:text-5xl">
              {copy.cta.titleLine1}
              <br />
              {copy.cta.titleLine2}
              <Gap />
              <span className="font-caveat text-5xl text-brand sm:text-6xl">
                {copy.cta.titleAccent}
              </span>
            </h2>
            <MorphLink href="/blocks" className="mt-8">
              <div className="flex items-center gap-1">
                <span>{copy.cta.browseBlocks}</span>
                <ArrowUpRight className="inline size-4" />
              </div>
            </MorphLink>
          </div>
          <div className="relative hidden min-h-72 lg:block">
            <ProCtaMockup />
          </div>
        </div>
      </ProSection>
    </div>
  );
}
