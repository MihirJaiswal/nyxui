import type { ReactNode } from "react";
import { JsonLd } from "@/components/global/JsonLd";
import { getT } from "@/lib/i18n/server";
import { LandingFaqAccordion } from "./LandingFaqAccordion";

export type FaqItem = {
  q: string;
  a: ReactNode;
  /** Plain-text version for JSON-LD structured data (code snippets included). */
  aText?: string;
};

// Shown inline in the shadcn answer; a command, so never translated.
const SHADCN_ADD_COMMAND =
  "npx shadcn@latest add https://nyxui.com/r/<component>.json";

export function LandingFaq() {
  const t = getT();
  const f = t.landing.faq;
  const faqs: ReadonlyArray<FaqItem> = [
    { q: f.whatIs.q, a: f.whatIs.a },
    { q: f.isFree.q, a: f.isFree.a },
    {
      q: f.shadcn.q,
      a: (
        <>
          {f.shadcn.aBefore}{" "}
          <code className="rounded-md bg-muted-foreground/15 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            {SHADCN_ADD_COMMAND}
          </code>{" "}
          {f.shadcn.aAfter}
        </>
      ),
      aText: `${f.shadcn.aBefore} \`${SHADCN_ADD_COMMAND}\` ${f.shadcn.aAfter}`,
    },
    { q: f.install.q, a: f.install.a },
    { q: f.frameworks.q, a: f.frameworks.a },
    { q: f.commercial.q, a: f.commercial.a },
  ];

  return (
    <section
      aria-label={f.ariaLabel}
      className="relative left-1/2 w-screen -translate-x-1/2 border-b border-border/60"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a, aText }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: aText ?? a },
          })),
        }}
      />

      <div className="mx-auto max-w-295 ">
        <div className="mx-auto border-x border-border/60 pt-16 sm:pt-24">
          <h2 className="max-w-xl px-6 text-4xl leading-tight font-medium tracking-tight text-foreground sm:px-10 sm:text-5xl md:px-12">
            {f.titleLine1}
            <br />
            <span className="font-caveat text-brand text-5xl sm:text-6xl">
              {f.titleAccent}
            </span>
          </h2>
          <p className="mt-3 max-w-xl px-6 text-base text-muted-foreground sm:px-10 md:px-12">
            {f.description}
          </p>

          <LandingFaqAccordion items={faqs} className="mt-10" />
        </div>
      </div>
    </section>
  );
}
