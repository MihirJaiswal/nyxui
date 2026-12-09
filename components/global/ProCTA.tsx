"use client";

import Link from "@/components/i18n/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PRO_URL } from "@/registry/Data";
import { cn } from "@/lib/utils";
import { useT } from "@/components/i18n/I18nProvider";

interface ProCTAProps {
  className?: string;
  title?: string;
  description?: string;
  href?: string;
}

/**
 * Upsell banner rendered at the bottom of docs pages.
 * Links to the Pro pricing page. A client component so it can read the
 * dictionary whether MDX renders it on the server or the client.
 */
export function ProCTA({
  className,
  title,
  description,
  href = PRO_URL,
}: ProCTAProps) {
  const t = useT();
  return (
    <section
      className={cn(
        "mt-12 rounded-[20px] border border-border/60 bg-card p-6 sm:p-8",
        className,
      )}
    >
      <div className="flex flex-col gap-4 text-center sm:text-left">
        <div className="space-y-2">
          <h2 className="flex items-center justify-center gap-2 text-lg font-medium text-card-foreground sm:justify-start">
            <Sparkles aria-hidden="true" className="size-4 text-brand" />
            {title ?? t.global.proCta.title}
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:mx-0">
            {description ?? t.global.proCta.description}
          </p>
        </div>

        <Link
          href={href}
          className="inline-flex items-center justify-center gap-1.5 self-start rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          {t.global.proCta.button}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
        <p className="text-xs text-muted-foreground">{t.global.proCta.note}</p>
      </div>
    </section>
  );
}

export default ProCTA;
