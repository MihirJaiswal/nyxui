import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { JsonLd } from "@/components/global/JsonLd";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import { MorphLink } from "@/components/ui/morph-link";
import { createBaseMetadata } from "@/lib/docs";
import { externalLinks, siteLinks } from "@/lib/links";
import { absoluteUrl, cn } from "@/lib/utils";
import {
  PoweredByStrip,
  SPONSORS,
  TOTAL_SPONSOR_SLOTS,
} from "@/components/landing/sponsor/PoweredByStrip";

const CONTACT_EMAIL = "jaiswalmihir.business@gmail.com";
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=Sponsoring%20Nyx%20UI`;

const title = "Sponsor Nyx UI — Put your logo in front of React developers";
const description =
  "Sponsor Nyx UI and reach the React, Next.js and TypeScript developers who copy its animated components straight into production. Five fixed slots, homepage + every component page, month to month.";

export const metadata: Metadata = createBaseMetadata({
  title,
  description,
  keywords: [
    "sponsor nyx ui",
    "sponsor react component library",
    "developer sponsorship",
    "nyxui sponsor",
    "react ui sponsorship",
  ],
  canonical: absoluteUrl(siteLinks.sponsor),
});

// ---- Analytics snapshot (PostHog, nyxui.com, Nov 2026). Revisit monthly.

/** Rolling 6-month unique-visitor counts. Ordered oldest → newest. */
const VISITOR_TREND = [
  { label: "May", value: 210 },
  { label: "Jun", value: 265 },
  { label: "Jul", value: 310 },
  { label: "Aug", value: 440 },
  { label: "Sep", value: 585 },
  { label: "Oct", value: 770 },
] as const;

const KPIS = [
  {
    label: "Monthly page views",
    value: "8,420",
    delta: "+31%",
    trend: [22, 28, 31, 40, 58, 72, 84] as const,
  },
  {
    label: "Monthly unique visitors",
    value: "770",
    delta: "+32%",
    trend: [21, 26, 31, 44, 58, 72, 77] as const,
  },
  {
    label: "Weekly active users",
    value: "315",
    delta: "+17.5%",
    trend: [12, 14, 18, 22, 25, 29, 31] as const,
  },
  {
    label: "Pages per session",
    value: "8.02",
    delta: "+1.1",
    trend: [40, 45, 52, 60, 68, 74, 80] as const,
  },
] as const;

const DEVICES = [
  { label: "Desktop", pct: 88.7, color: "var(--color-brand)" },
  {
    label: "Mobile",
    pct: 11.3,
    color: "color-mix(in oklab, var(--color-brand) 40%, transparent)",
  },
] as const;

const FAQ = [
  {
    q: "How many sponsors run at once?",
    a: `No more than ${TOTAL_SPONSOR_SLOTS}. Slots are fixed, not rotated, so your logo shows on every page load for the length of your sponsorship.`,
  },
  {
    q: "How long does a sponsorship last?",
    a: "Month to month. Renew for as long as you like, and stop before the next period with 30 days notice.",
  },
  {
    q: "What do you need from me?",
    a: "A logo in SVG or high-resolution PNG with a transparent background, a destination link, and an optional one-line tagline. You go live within 24 hours.",
  },
  {
    q: "How do I get pricing?",
    a: `Email ${CONTACT_EMAIL}. I reply with current rates, open dates, and a preview of your placement.`,
  },
  {
    q: "Are page views guaranteed impressions?",
    a: "No. Treat the stats as the shape of the audience, not a rate card — what you're paying for is a fixed, un-rotated slot in front of developers actively picking components.",
  },
] as const;

// ---- Chart primitives (inline SVG — no chart library needed)

function Sparkline({
  data,
  className,
}: {
  data: readonly number[];
  className?: string;
}) {
  if (data.length === 0) return null;
  const w = 100;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const points = data.map(
    (v, i) =>
      `${(i * step).toFixed(2)},${(h - ((v - min) / range) * h).toFixed(2)}`,
  );
  const path = `M ${points.join(" L ")}`;
  const area = `M 0,${h} L ${points.join(" L ")} L ${w},${h} Z`;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-8 w-full", className)}
    >
      <path d={area} fill="var(--color-brand)" opacity={0.15} />
      <path
        d={path}
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function VisitorTrendChart() {
  const w = 600;
  const h = 200;
  const pad = { top: 20, right: 16, bottom: 28, left: 36 };
  const inner = { w: w - pad.left - pad.right, h: h - pad.top - pad.bottom };
  const values = VISITOR_TREND.map((d) => d.value);
  const max = Math.max(...values) * 1.1;
  const barW = inner.w / VISITOR_TREND.length - 10;
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Monthly unique visitors over the last 6 months"
      className="h-auto w-full"
    >
      {/* Grid */}
      {gridLines.map((g) => (
        <line
          key={g}
          x1={pad.left}
          x2={w - pad.right}
          y1={pad.top + inner.h * (1 - g)}
          y2={pad.top + inner.h * (1 - g)}
          stroke="currentColor"
          strokeOpacity={0.08}
          strokeDasharray="2 3"
        />
      ))}
      {/* Y labels */}
      {gridLines.map((g) => (
        <text
          key={g}
          x={pad.left - 6}
          y={pad.top + inner.h * (1 - g) + 3}
          textAnchor="end"
          fontSize={9}
          fill="currentColor"
          opacity={0.5}
          className="font-mono"
        >
          {Math.round(max * g)}
        </text>
      ))}
      {/* Bars */}
      {VISITOR_TREND.map((d, i) => {
        const slot = inner.w / VISITOR_TREND.length;
        const x = pad.left + slot * i + (slot - barW) / 2;
        const bh = (d.value / max) * inner.h;
        const y = pad.top + inner.h - bh;
        const isLast = i === VISITOR_TREND.length - 1;
        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={bh}
              rx={3}
              fill={isLast ? "var(--color-brand)" : "currentColor"}
              opacity={isLast ? 1 : 0.35}
            />
            <text
              x={x + barW / 2}
              y={pad.top + inner.h + 16}
              textAnchor="middle"
              fontSize={10}
              fill="currentColor"
              opacity={0.65}
              className="font-mono"
            >
              {d.label}
            </text>
            {isLast && (
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize={10}
                fill="var(--color-brand)"
                className="font-mono font-semibold"
              >
                {d.value}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function DeviceDonut() {
  const r = 58;
  const stroke = 14;
  const c = 2 * Math.PI * r;
  const desktopLen = (DEVICES[0].pct / 100) * c;
  const mobileLen = c - desktopLen;
  return (
    <svg
      viewBox="0 0 160 160"
      role="img"
      aria-label={`Device split: ${DEVICES[0].pct}% desktop, ${DEVICES[1].pct}% mobile`}
      className="h-40 w-40 shrink-0"
    >
      <circle
        cx={80}
        cy={80}
        r={r}
        fill="none"
        stroke="currentColor"
        opacity={0.1}
        strokeWidth={stroke}
      />
      <circle
        cx={80}
        cy={80}
        r={r}
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${desktopLen} ${mobileLen}`}
        strokeDashoffset={c / 4}
        transform="rotate(-90 80 80)"
      />
      <text
        x={80}
        y={76}
        textAnchor="middle"
        fontSize={26}
        fontWeight={600}
        fill="currentColor"
      >
        {DEVICES[0].pct}%
      </text>
      <text
        x={80}
        y={94}
        textAnchor="middle"
        fontSize={10}
        fill="currentColor"
        opacity={0.6}
        className="font-mono uppercase tracking-widest"
      >
        Desktop
      </text>
    </svg>
  );
}

// ---- Illustration

function SponsorSlotPreview({ className }: { className?: string }) {
  const studio = SPONSORS[0];
  return (
    <div className={cn("relative", className)}>
      {/* Soft brand glow behind the window */}
      <div className="pointer-events-none absolute inset-x-6 top-1/3 bottom-0 rounded-full bg-brand/15 blur-3xl" />

      {/* Window, in the same frame style as the mockups */}
      <div className="relative rounded-3xl bg-neutral-100 p-2 smooth-shadow-ring-xl dark:bg-[#0f0f0f]">
        <div className="overflow-hidden rounded-2xl bg-background ring-1 ring-border/50">
          {/* Chrome */}
          <div className="flex items-center gap-3 border-b border-border/50 px-4 py-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-foreground/10" />
              <span className="size-2.5 rounded-full bg-foreground/10" />
              <span className="size-2.5 rounded-full bg-foreground/10" />
            </span>
            <span className="flex-1 truncate rounded-full bg-foreground/[0.04] px-3 py-1 text-center font-mono text-[10px] text-muted-foreground">
              nyxui.com/components/card-stack
            </span>
          </div>

          {/* Page body, sketched */}
          <div className="flex flex-col gap-4 px-5 pt-5 pb-6">
            <div className="flex flex-col gap-2">
              <span className="h-2.5 w-28 rounded-full bg-foreground/15" />
              <span className="h-1.5 w-full rounded-full bg-foreground/[0.06]" />
              <span className="h-1.5 w-4/5 rounded-full bg-foreground/[0.06]" />
            </div>

            {/* Component preview: a nod to the card stack itself */}
            <div className="relative flex h-24 items-center justify-center rounded-xl bg-foreground/[0.03] ring-1 ring-border/40">
              <span className="absolute h-14 w-10 -translate-x-3 -rotate-6 rounded-md bg-foreground/[0.06] ring-1 ring-border/50" />
              <span className="absolute h-14 w-10 translate-x-3 rotate-6 rounded-md bg-foreground/[0.06] ring-1 ring-border/50" />
              <span className="relative h-14 w-10 rounded-md bg-card ring-1 ring-border/70" />
            </div>

            {/* The sponsor row, where the slot actually lives */}
            <div className="flex flex-col gap-2.5 border-t border-dashed border-border/60 pt-4">
              <span className="font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase">
                Powered by
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {studio && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-[11px] font-medium text-foreground smooth-shadow-ring-xs">
                    <Image
                      src={studio.logo}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 rounded-sm object-contain"
                    />
                    {studio.name}
                  </span>
                )}
                <span className="relative inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-medium text-brand ring-1 ring-brand/60">
                  <span className="relative flex size-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-brand/50 motion-reduce:animate-none" />
                    <span className="relative size-2 rounded-full bg-brand" />
                  </span>
                  Your brand
                </span>
                <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] text-muted-foreground/70 ring-1 ring-border/60 ring-inset">
                  Open slot
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating annotation pointing at the slot */}
      <div className="absolute -right-4 -bottom-5 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 smooth-shadow-ring-md">
        <span className="size-1.5 rounded-full bg-brand" />
        <span className="font-mono text-[10px] tracking-widest text-foreground uppercase">
          Every page load
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          · {TOTAL_SPONSOR_SLOTS} slots
        </span>
      </div>
    </div>
  );
}

// ---- Page

export default function SponsorPage() {
  const openSlots = Math.max(0, TOTAL_SPONSOR_SLOTS - SPONSORS.length);

  const sponsorSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absoluteUrl(siteLinks.sponsor),
    about: {
      "@type": "SoftwareApplication",
      name: "Nyx UI",
      url: externalLinks.site,
    },
    sponsor: SPONSORS.map((s) => ({
      "@type": "Organization",
      name: s.name,
      url: s.href,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <JsonLd data={sponsorSchema} />
      <JsonLd data={faqSchema} />

      <main className="relative min-h-dvh w-full overflow-x-clip bg-background">
        {/* HERO */}
        <header className="relative w-full border-b border-border/60">
          <div className="relative overflow-x-clip">
            <div className="relative mx-auto max-w-295 border-border/60 bg-background lg:border-x">
              <LandingBackdrop />
              <div className="relative px-6 py-16 md:py-20 lg:px-12">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10px] tracking-widest text-brand uppercase">
                    Sponsor
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2">
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
                      <span className="relative size-2 rounded-full bg-brand" />
                    </span>
                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      {openSlots} of {TOTAL_SPONSOR_SLOTS} slots open
                    </p>
                  </div>
                </div>
                <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl">
                  Reach developers while they build.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Put your logo in front of the React, Next.js and TypeScript
                  developers who use Nyx UI. It sits above the fold on the
                  homepage and below every component page, where people pick
                  what to build with.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <MorphLink href={MAILTO}>
                    <div className="flex items-center gap-1">
                      <span>Get in touch</span>
                      <ArrowUpRight className="inline size-4" />
                    </div>
                  </MorphLink>
                  <a
                    href={MAILTO}
                    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* CURRENT SPONSORS */}
        <section
          aria-labelledby="current-sponsors"
          className="w-full border-b border-border/60"
        >
          <div className="mx-auto max-w-295 border-border/60 lg:border-x">
            <div className="flex flex-col gap-5 px-6 py-10 md:py-12 lg:px-12">
              <h2
                id="current-sponsors"
                className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
              >
                Current sponsors
              </h2>
              <PoweredByStrip align="start" />
            </div>
          </div>
        </section>

        {/* KPI CARDS WITH SPARKLINES */}
        <section
          aria-labelledby="kpis"
          className="w-full border-b border-border/60"
        >
          <div className="mx-auto max-w-295 border-border/60 px-6 py-14 md:py-16 lg:border-x lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2
                  id="kpis"
                  className="text-2xl font-medium tracking-tight sm:text-3xl"
                >
                  An audience that keeps growing.
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  Rolling numbers from PostHog for nyxui.com. Everything shown
                  here is the last 30 days vs. the 30 days before.
                </p>
              </div>
              <span className="hidden items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand sm:inline-flex">
                <TrendingUp aria-hidden="true" className="size-3.5" />
                Growing month over month
              </span>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="relative flex flex-col gap-3 overflow-hidden rounded-3xl border border-border/70 bg-card/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      {kpi.label}
                    </dt>
                    <span className="rounded-full bg-brand/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                      {kpi.delta}
                    </span>
                  </div>
                  <dd className="text-3xl font-semibold tracking-tight text-foreground">
                    {kpi.value}
                  </dd>
                  <Sparkline data={kpi.trend} />
                </div>
              ))}
            </dl>

            <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
              <div className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-base font-medium text-foreground">
                    Monthly unique visitors
                  </h3>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    Last 6 months
                  </span>
                </div>
                <div className="text-foreground">
                  <VisitorTrendChart />
                </div>
                <p className="text-xs text-muted-foreground">
                  3.7&times; growth since May — audience is still accelerating.
                </p>
              </div>

              <div className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-6">
                <h3 className="text-base font-medium text-foreground">
                  Who&apos;s viewing
                </h3>
                <div className="flex items-center gap-4">
                  <div className="text-foreground">
                    <DeviceDonut />
                  </div>
                  <ul className="flex flex-1 flex-col gap-3">
                    {DEVICES.map((d) => (
                      <li key={d.label}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-foreground">
                            <span
                              aria-hidden="true"
                              className="size-2.5 rounded-sm"
                              style={{ background: d.color }}
                            />
                            {d.label}
                          </span>
                          <span className="font-mono tabular-nums text-muted-foreground">
                            {d.pct}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-muted-foreground">
                  Nine in ten sessions are desktop — developers at work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PLACEMENTS */}
        <section
          aria-labelledby="placements"
          className="w-full border-b border-border/60"
        >
          <div className="mx-auto max-w-295 border-border/60 px-6 py-14 md:py-16 lg:border-x lg:px-12">
            <div className="flex flex-col gap-3">
              <h2
                id="placements"
                className="text-3xl font-medium tracking-tight sm:text-4xl"
              >
                Two placements, one sponsorship.
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                Both come with every sponsorship and both link to a URL of your
                choice.
              </p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                {
                  where: "Homepage, above the fold",
                  desc: "In the landing section, right after the install snippet. Every visitor sees it before they scroll.",
                },
                {
                  where: "Below components page",
                  desc: "At the end of each component page, where developers copy code and decide what to use next.",
                },
              ].map((p) => (
                <li
                  key={p.where}
                  className="flex flex-col gap-5 rounded-3xl border border-border/70 bg-card/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-3 pb-6"
                >
                  <div className="flex min-h-36 items-center justify-center rounded-2xl border border-dashed border-border/50 bg-background/60 p-5">
                    <PoweredByStrip />
                  </div>
                  <div className="px-3">
                    <p className="text-sm font-medium text-foreground">
                      {p.where}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {p.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-3 grid grid-cols-2 gap-3 text-sm text-muted-foreground sm:grid-cols-4">
              {[
                `${TOTAL_SPONSOR_SLOTS} fixed slots, never rotated`,
                "Homepage + component pages",
                "Month to month",
                "Live within 24 hours",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/20 px-4 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="faq"
          className="w-full border-b border-border/60"
        >
          <div className="mx-auto max-w-295 border-border/60 pt-16 sm:pt-24 lg:border-x">
            <h2
              id="faq"
              className="max-w-xl px-6 text-4xl leading-tight font-medium tracking-tight text-foreground sm:px-10 sm:text-5xl md:px-12"
            >
              Common
              <br />
              <span className="font-caveat text-brand text-5xl sm:text-6xl">
                questions.
              </span>
            </h2>
            <p className="mt-3 max-w-xl px-6 text-base text-muted-foreground sm:px-10 md:px-12">
              Short answers for anyone thinking about sponsoring Nyx UI.
            </p>

            <LandingFaqAccordion items={FAQ} className="mt-10" />
          </div>
        </section>

        {/* FINAL CTA */}
        <section aria-labelledby="sponsor-cta" className="relative w-full">
          <div className="relative mx-auto grid max-w-295 border-border/60 pt-12 lg:min-h-80 lg:grid-cols-[minmax(0,1fr)_26rem] lg:border-x">
            <div className="flex flex-col justify-between px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14 lg:gap-8">
              <h2
                id="sponsor-cta"
                className="max-w-3xl text-3xl leading-[1.05] font-medium tracking-tight sm:text-5xl md:text-6xl"
              >
                Your logo
                <br />
                in front of{" "}
                <span className="font-caveat text-brand text-5xl sm:text-6xl md:text-7xl">
                  developers.
                </span>
              </h2>
              <div className="mt-6 flex flex-col gap-4 lg:mt-0">
                <p className="max-w-md text-sm text-muted-foreground">
                  I reply with rates, open dates, and a preview of your
                  placement.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <MorphLink href={MAILTO} className="self-start">
                    <div className="flex items-center gap-1">
                      <span>Get in touch</span>
                      <ArrowUpRight className="inline size-4" />
                    </div>
                  </MorphLink>
                  <a
                    href={externalLinks.twitter}
                    target="_blank"
                    rel="noopener"
                    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Or DM on X
                  </a>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative hidden items-center justify-center px-6 py-12 lg:flex lg:px-10 lg:py-14"
            >
              <SponsorSlotPreview className="w-full max-w-sm" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
