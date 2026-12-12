import { ArrowUpRight, ChevronRight, Download } from "lucide-react";
import Link from "@/components/i18n/link";
import { CELL, CELL_X, Eyebrow, Section } from "@/components/global/Section";
import { StepCards } from "@/components/global/StepCards";
import { SURFACE } from "@/components/global/surface";
import { LandingBackdrop } from "@/components/landing/hero/LandingBackdrop";
import { buttonVariants } from "@/components/ui/button";
import { MorphLink } from "@/components/ui/morph-link";
import { techComponents } from "@/components/components/mdx/tech-stack";
import { getT } from "@/lib/i18n/server";
import { siteLinks } from "@/lib/links";
import type { TemplateDetail } from "@/lib/templates";
import { cn } from "@/lib/utils";

interface TemplateDetailViewProps {
  title: string;
  description: string;
  detail: TemplateDetail;
}

const H2 = "mb-6 text-xl font-medium tracking-tight text-foreground";

/**
 * A template's product page: header with the two actions, a large looping
 * preview, a gallery of its pages, features, setup steps and its stack.
 */
export function TemplateDetailView({
  title,
  description,
  detail,
}: TemplateDetailViewProps): React.ReactElement {
  const all = getT();
  const t = all.docs.templatePage;
  const host = new URL(detail.previewUrl).host;

  return (
    <>
      <Section as="header" innerClassName={cn(CELL_X, "pt-10 pb-12 md:pt-14")}>
        <LandingBackdrop />
        <div className="relative">
          <nav
            aria-label={all.docs.breadcrumbs.templates}
            className="flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link
              href={siteLinks.templates}
              className="transition-colors hover:text-foreground"
            >
              {all.docs.breadcrumbs.templates}
            </Link>
            <ChevronRight aria-hidden className="size-3.5 opacity-60" />
            <span aria-current="page" className="text-foreground">
              {title}
            </span>
          </nav>

          <Eyebrow className="mt-8 mb-3">{t.freeTag}</Eyebrow>
          <h1 className="text-4xl leading-tight font-medium tracking-tight text-foreground md:text-5xl">
            {title}
          </h1>
          {/* Description on the left, the two actions on the right. */}
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
            <p className="max-w-xl text-base leading-7 text-pretty text-muted-foreground">
              {description}
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={detail.downloadUrl}
                className={cn(buttonVariants(), "gap-2 rounded-lg")}
              >
                {t.download}
                <Download aria-hidden className="size-4" />
              </a>
              <a
                href={detail.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "gap-2 rounded-lg",
                )}
              >
                {t.preview}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section innerClassName={CELL}>
        {/* The live site in a browser frame; the bar links to the demo. */}
        <figure className={cn(SURFACE.card, "overflow-hidden")}>
          <a
            href={detail.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-10 items-center gap-3 px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
          >
            <span aria-hidden className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-control-strong" />
              <span className="size-2.5 rounded-full bg-control-strong" />
              <span className="size-2.5 rounded-full bg-control-strong" />
            </span>
            <span className="mx-auto truncate rounded-md bg-control px-3 py-0.5 font-mono text-11 text-muted-foreground transition-colors group-hover:text-foreground">
              {host}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-4 text-muted-foreground transition-colors group-hover:text-foreground"
            />
          </a>
          <video
            autoPlay
            loop
            muted
            playsInline
            src={detail.video}
            aria-label={title}
            className="aspect-4/3 w-full border-t border-border/60 object-cover md:aspect-video"
          />
        </figure>
      </Section>

      <Section innerClassName={CELL}>
        <h2 className={H2}>{t.pagesHeading}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {detail.shots.map((shot) => (
            <li key={shot.src}>
              <figure className={cn(SURFACE.cardLink, "hover:bg-panel")}>
                <div className={cn(SURFACE.frame, "aspect-4/3")}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshots, already sized WebP */}
                  <img
                    src={shot.src}
                    alt={`${title}: ${shot.label}`}
                    loading="lazy"
                    className="size-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-1 pt-3 pb-1 text-sm text-foreground">
                  {shot.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section innerClassName={CELL}>
        <h2 className={H2}>{t.featuresHeading}</h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {detail.features.map((f) => (
            <li key={f.title}>
              <h3 className="text-sm font-medium text-foreground">{f.title}</h3>
              <p className="mt-1 text-sm leading-6 text-pretty text-muted-foreground">
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section innerClassName={CELL}>
        <h2 className={H2}>{t.setupHeading}</h2>
        <StepCards steps={detail.steps} />
      </Section>

      <Section innerClassName={CELL}>
        <h2 className={H2}>{t.stackHeading}</h2>
        <ul className="flex flex-wrap gap-3">
          {detail.stack.map((key) => (
            <li
              key={key}
              className="flex items-center gap-2.5 rounded-lg bg-control py-1.5 pr-3.5 pl-1.5 text-sm text-foreground"
            >
              <span className="[&>svg]:size-7">{techComponents[key].icon}</span>
              {techComponents[key].name.trim()}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        ruled={false}
        innerClassName={cn(
          CELL_X,
          "flex flex-col items-start justify-between gap-4 py-10 md:flex-row md:items-center",
        )}
      >
        <p className="max-w-md text-sm text-muted-foreground">{t.ctaText}</p>
        <MorphLink href={siteLinks.components} className="w-fit shrink-0">
          <div className="flex items-center gap-1">
            <span>{t.ctaButton}</span>
            <ArrowUpRight aria-hidden className="inline size-4" />
          </div>
        </MorphLink>
      </Section>
    </>
  );
}
