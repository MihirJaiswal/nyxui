import { ArrowUpRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import type { Messages } from "@/lib/i18n/messages";
import { SURFACE } from "@/components/global/surface";
import { cn } from "@/lib/utils";

type ToolSeo = Messages["tools"]["shadows"]["seo"];
type DetailCopy = Messages["tools"]["detail"];

interface ToolGuideProps {
  headings: Pick<
    DetailCopy,
    "howToHeading" | "featuresHeading" | "faqHeading" | "relatedHeading"
  >;
  seo: ToolSeo;
  related: readonly { slug: string; title: string }[];
}

/** One heading style for every section of the guide. */
const H2 = "mb-5 text-xl font-medium tracking-tight text-foreground";

/**
 * The tool's FAQ, led by its explainer as the first question so the copy
 * appears once. Shared by the accordion and the FAQPage JSON-LD.
 */
export function toolFaq(seo: ToolSeo): { q: string; a: string }[] {
  return [
    { q: seo.explainer.title, a: seo.explainer.body.join(" ") },
    ...seo.faq,
  ];
}

/**
 * Server-rendered guide under a tool: how-to steps, then one accordion that
 * opens with what the tool outputs and continues with the FAQ (answers stay
 * in the HTML), then related components.
 * All of it is in the first paint, so it adds no layout shift.
 */
export function ToolGuide({
  headings,
  seo,
  related,
}: ToolGuideProps): React.ReactElement {
  return (
    <>
      <section className="border-t border-border/60 px-4 py-12 sm:px-6">
        <h2 className={H2}>{headings.howToHeading}</h2>
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {seo.howTo.map((step, i) => (
            <li
              key={step}
              className={cn(SURFACE.card, "relative flex flex-col gap-4 p-5")}
            >
              <span
                aria-hidden
                className="flex size-7 shrink-0 self-start items-center justify-center rounded-lg bg-brand/10 font-mono text-xs font-medium text-brand"
              >
                {i + 1}
              </span>
              <p className="text-sm leading-6 text-pretty text-foreground/90">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="overflow-x-clip border-t border-border/60 px-4 py-12 sm:px-6">
        <h2 className={cn(H2, "mb-2")}>{headings.faqHeading}</h2>
        <LandingFaqAccordion
          keepMounted
          items={[
            {
              q: headings.featuresHeading,
              a: (
                <ul className="grid gap-x-8 gap-y-2.5 pt-1 sm:grid-cols-2">
                  {seo.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              ),
            },
            ...toolFaq(seo).map((item) => ({ q: item.q, a: item.a })),
          ]}
          className="-mx-6 sm:-mx-10 md:-mx-12"
        />
      </section>

      {related.length ? (
        <section className="border-t border-border/60 px-4 py-12 sm:px-6">
          <h2 className={H2}>{headings.relatedHeading}</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/components/${item.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-control px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {item.title}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
