import { badgeVariants } from "@/components/ui/badge";
import { categoryHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon } from "@radix-ui/react-icons";
import Link from "@/components/i18n/link";
import type { ReactNode } from "react";
import { getLocale, getT } from "@/lib/i18n/server";

interface DocLinkLabels {
  doc: string;
  api: string;
}

interface DocPageHeaderProps {
  title: string;
  description?: string;
  tags?: string[];
  tagBasePath?: string;
  author?: string;
  /** ISO date string for the page. Rendered inside a <time> tag. */
  date?: string;
  authorHref?: string;
  links?: {
    doc?: string;
    api?: string;
  };
  linkLabels?: DocLinkLabels;
  primaryDocLink?: boolean;
  action?: ReactNode;
}

function formatDate(iso: string, locale: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale === "en" ? "en-US" : locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function DocPageHeader({
  title,
  description,
  tags,
  tagBasePath = "/category",
  author,
  date,
  authorHref = "https://mihirjaiswal.com",
  links,
  linkLabels,
  primaryDocLink = false,
  action,
}: DocPageHeaderProps) {
  const t = getT().docs.docPageHeader;
  const locale = getLocale();
  const labels = linkLabels ?? { doc: t.docs, api: t.apiReference };
  const hasTags = Boolean(tags?.length);
  const hasByline = Boolean(author || date);

  return (
    <div className="py-3 space-y-4 mx-auto max-w-[120ch] w-full">
      <h1 className="scroll-m-20 text-3xl font-medium tracking-tight wrap-break-word sm:text-4xl">
        {title}
      </h1>

      {description && (
        <p className="leading-relaxed text-muted-foreground">{description}</p>
      )}

      {hasByline && (
        <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          {author && (
            <>
              <span>{t.by}</span>
              {authorHref ? (
                <a
                  href={authorHref}
                  target="_blank"
                  rel="noopener author"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {author}
                </a>
              ) : (
                <span className="font-medium text-foreground">{author}</span>
              )}
            </>
          )}
          {author && date && <span aria-hidden="true">·</span>}
          {date && (
            <span>
              {t.updated}{" "}
              <time dateTime={date} className="text-foreground">
                {formatDate(date, locale)}
              </time>
            </span>
          )}
        </p>
      )}

      {(hasTags || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {hasTags ? (
            <div className="flex flex-wrap gap-2">
              {tags?.map((tag) => (
                <Link
                  key={tag}
                  href={categoryHref(tag, tagBasePath)}
                  className={cn(
                    badgeVariants({ variant: "outline" }),
                    "h-7 rounded-lg border-border/60 bg-background px-2.5 text-xs font-medium text-muted-foreground shadow-none transition-colors hover:bg-muted hover:text-foreground",
                  )}
                >
                  {tag}
                </Link>
              ))}
            </div>
          ) : (
            <span aria-hidden="true" />
          )}
          {action}
        </div>
      )}

      {links && (
        <div className="flex items-center gap-2 pt-1">
          {links.doc && (
            <a
              href={links.doc}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                badgeVariants({
                  variant: primaryDocLink ? "default" : "secondary",
                }),
                "gap-1",
              )}
            >
              {labels.doc}
              <ExternalLinkIcon className="size-3" />
            </a>
          )}
          {links.api && (
            <a
              href={links.api}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(badgeVariants({ variant: "secondary" }), "gap-1")}
            >
              {labels.api}
              <ExternalLinkIcon className="size-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
