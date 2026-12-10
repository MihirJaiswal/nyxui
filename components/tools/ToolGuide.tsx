import { ArrowUpRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import type { Messages } from "@/lib/i18n/messages";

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

const H2 =
  "mb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground";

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
 * Server-rendered guide under a tool: how to use it, what it outputs, a FAQ
 * (answers stay in the HTML) and related components.
 * All of it is in the first paint, so it adds no layout shift.
 */
export function ToolGuide({
  headings,
  seo,
  related,
}: ToolGuideProps): React.ReactElement {
  return (
    <section className="border-t border-border/60">
      <div className="mx-auto grid w-full max-w-420 border-border/60 2xl:border-x gap-10 px-3 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className={H2}>{headings.howToHeading}</h2>
          <ol className="flex flex-col gap-3">
            {seo.howTo.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm leading-6">
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-[11px] text-muted-foreground dark:bg-neutral-800"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5 text-foreground/90">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className={H2}>{headings.featuresHeading}</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {seo.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2.5 text-sm leading-6 text-foreground/90"
              >
                <span
                  aria-hidden
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-420 border-border/60 2xl:border-x px-3 pb-12 sm:px-6 overflow-x-clip">
        <h2 className="mb-2 text-xl font-medium tracking-tight text-foreground">
          {headings.faqHeading}
        </h2>
        <LandingFaqAccordion
          keepMounted
          items={toolFaq(seo).map((item) => ({ q: item.q, a: item.a }))}
          className="-mx-6 sm:-mx-10 md:-mx-12"
        />
      </div>

      {related.length ? (
        <div className="mx-auto w-full max-w-420 border-border/60 2xl:border-x px-3 pb-12 sm:px-6">
          <h2 className={H2}>{headings.relatedHeading}</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/components/${item.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-900"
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
        </div>
      ) : null}
    </section>
  );
}
