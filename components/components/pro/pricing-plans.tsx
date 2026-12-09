"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useProAccess } from "@/components/providers/pro-access-provider";
import { MorphLink } from "@/components/ui/morph-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { CELL, Eyebrow, ProSection } from "./pro-section";
import { Gap } from "@/components/i18n/Gap";

/**
 * Full-bleed strip rendered between sections on pages that have a pricing
 * block and a signed-out user. Renders nothing when signed in.
 */
export function SignInStrip() {
  const t = useT();
  const { user, loading, signIn } = useProAccess();
  const [signingIn, setSigningIn] = useState(false);

  if (user) return null;

  const handleSignIn = async () => {
    setSigningIn(true);
    try {
      await signIn();
    } catch {
      // Popup dismissed.
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <ProSection>
      <p className="px-6 py-6 text-sm text-muted-foreground sm:px-10 md:px-12">
        {t.pro.signIn.prompt}{" "}
        <button
          type="button"
          onClick={() => void handleSignIn()}
          disabled={signingIn || loading}
          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand disabled:opacity-50"
        >
          {signingIn ? t.pro.signIn.signingIn : t.pro.signIn.button}
        </button>
      </p>
    </ProSection>
  );
}

/**
 * Prices are display-only — Polar is the source of truth for what a
 * customer is charged. Keep these in sync with the products in Polar.
 */

export const LIFETIME_PRICE = "$149";
export const ANNUAL_PRICE = "$129";
const LIFETIME_WAS_PRICE = "$179";
const ANNUAL_WAS_PRICE = "$149";

interface PricingPlansProps {
  annualProductId?: string;
  lifetimeProductId?: string;
}

export function PricingPlans({
  annualProductId,
  lifetimeProductId,
}: PricingPlansProps) {
  const t = useT();
  const copy = t.pro.pricing;
  const { user, entitled, plan } = useProAccess();

  const features = [
    copy.features.everything,
    copy.features.source,
    copy.features.releases,
    copy.features.license,
  ];

  const freeFeatures = [
    copy.freeFeatures.count,
    copy.freeFeatures.install,
    copy.freeFeatures.license,
    copy.freeFeatures.weekly,
  ];

  const checkoutHref = (productId?: string) => {
    if (!productId) return undefined;
    const params = new URLSearchParams({ products: productId });
    // Lock checkout to the signed-in address so entitlement matches on the
    // way back — this is why access "just works" after paying.
    if (user?.email) params.set("customerEmail", user.email);
    return `/api/checkout?${params.toString()}`;
  };

  if (entitled) {
    return (
      <ProSection>
        <div className={cn(CELL, "flex flex-col items-start")}>
          <Eyebrow>{copy.entitled.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-2xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl">
            {copy.entitled.titleLead}
            <Gap />
            <span className="font-caveat text-5xl text-brand sm:text-6xl">
              {copy.entitled.titleAccent}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            {format(copy.entitled.activeOn, {
              plan:
                plan === "lifetime"
                  ? copy.entitled.lifetime
                  : copy.entitled.annual,
            })}{" "}
            <span className="text-foreground">{user?.email}</span>
            {copy.entitled.unlocked}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MorphLink href="/blocks">
              <div className="flex items-center gap-1">
                <span>{copy.entitled.browseBlocks}</span>
                <ArrowUpRight className="inline size-4" />
              </div>
            </MorphLink>
            <a
              href={
                process.env.NEXT_PUBLIC_POLAR_PORTAL_URL ??
                "https://polar.sh/purchases"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {copy.entitled.manageBilling}
            </a>
          </div>
        </div>
      </ProSection>
    );
  }

  const plans = [
    {
      id: "free" as const,
      name: copy.plans.free.name,
      price: "$0",
      cadence: copy.plans.free.cadence,
      blurb: copy.plans.free.blurb,
      cta: copy.browseFree,
      href: "/components",
      external: false,
      features: freeFeatures,
      featured: false,
    },
    {
      id: "lifetime" as const,
      name: copy.plans.lifetime.name,
      price: LIFETIME_PRICE,
      wasPrice: LIFETIME_WAS_PRICE,
      offLabel: format(copy.percentOff, { percent: 17 }),
      cadence: copy.plans.lifetime.cadence,
      blurb: copy.plans.lifetime.blurb,
      cta: copy.plans.lifetime.cta,
      href: checkoutHref(lifetimeProductId),
      external: false,
      features,
      featured: true,
    },
    {
      id: "annual" as const,
      name: copy.plans.annual.name,
      price: ANNUAL_PRICE,
      wasPrice: ANNUAL_WAS_PRICE,
      offLabel: format(copy.percentOff, { percent: 13 }),
      cadence: copy.plans.annual.cadence,
      blurb: copy.plans.annual.blurb,
      cta: copy.plans.annual.cta,
      href: checkoutHref(annualProductId),
      external: false,
      features,
      featured: false,
    },
  ];

  return (
    <ProSection>
      <div className={cn(CELL, "pb-6 sm:pb-8")}>
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-md text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
          {copy.title}
        </h2>
      </div>

      <div className="grid gap-4 px-6 pb-10 sm:grid-cols-3 sm:px-10 sm:pb-12 md:px-12 lg:grid-cols-3">
        {plans.map((tier) => {
          const isPaid = tier.id !== "free";
          return (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col rounded-2xl bg-card",
                tier.featured
                  ? "smooth-shadow-ring-md smooth-ring-brand/40"
                  : "border border-border/60",
              )}
            >
              {tier.featured && (
                <span className="absolute -top-2.5 left-6 rounded-full bg-brand px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-brand-foreground uppercase">
                  {copy.bestValue}
                </span>
              )}
              {isPaid && tier.offLabel && (
                <span className="absolute top-0 right-0 rounded-tr-2xl rounded-bl-2xl border-b border-l border-border/60 bg-muted/60 px-3 py-1.5 font-mono text-[10px] font-medium tracking-wide text-brand">
                  {tier.offLabel}
                </span>
              )}

              <div className="flex items-baseline gap-2 px-6 sm:px-8 pt-6 sm:pt-8 pb-2">
                <span className="text-4xl leading-none font-semibold tracking-tight text-foreground sm:text-5xl">
                  {tier.price}
                </span>
                {isPaid && tier.wasPrice && (
                  <span className="text-lg leading-none font-medium tracking-tight text-muted-foreground/70 line-through">
                    {tier.wasPrice}
                  </span>
                )}
                <span className="text-sm text-muted-foreground">
                  {tier.cadence}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium text-foreground px-6 sm:px-8">
                {tier.name}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground px-6 sm:px-8">
                {tier.blurb}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border/60 p-6 sm:p-8">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="px-6 sm:px-8">
                {tier.href ? (
                  <Button
                    asChild
                    variant={tier.featured ? "default" : "outline"}
                    className="w-full group"
                  >
                    <a href={tier.href}>
                      {tier.cta}
                      <ArrowUpRight className="size-4 transition-transform duration-200 ease-in group-hover:-translate-y-0.25" />
                    </a>
                  </Button>
                ) : (
                  <p className="text-center font-mono text-xs text-muted-foreground">
                    {copy.checkoutPending}
                  </p>
                )}
              </div>

              <p className="mt-4 text-center font-mono text-[11px] leading-relaxed text-muted-foreground/80 pb-6 sm:pb-8">
                {isPaid ? (
                  user ? (
                    <>
                      {copy.billingTo}{" "}
                      <span className="text-foreground">{user.email}</span>
                    </>
                  ) : (
                    copy.accessTiedToEmail
                  )
                ) : (
                  copy.noSignInRequired
                )}
              </p>
            </div>
          );
        })}
      </div>
    </ProSection>
  );
}

export default PricingPlans;
