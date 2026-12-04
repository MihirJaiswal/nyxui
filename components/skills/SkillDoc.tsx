"use client";

import { useMDXComponent } from "@content-collections/mdx/react";
import { Code, Pre } from "@/components/components/mdx/CodeBlock";
import { text } from "@/components/components/mdx/typography";
import { cn } from "@/lib/utils";

type El<T extends HTMLElement = HTMLElement> = React.HTMLAttributes<T>;

/**
 * Typography for SKILL.md bodies: lighter than the component docs, since a
 * skill is mostly prose and rules rather than API reference.
 */
const components = {
  h2: ({ className, ...props }: El<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "-mx-6 mt-14 scroll-mt-24 border-t border-border/60 px-6 pt-10 text-xl font-medium tracking-tight text-foreground first:mt-0 first:border-t-0 first:pt-0 sm:-mx-10 sm:px-10 md:-mx-12 md:px-12",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: El<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "mt-8 scroll-mt-24 text-[15px] font-medium text-foreground",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: El<HTMLParagraphElement>) => (
    <p
      className={cn(
        "mt-4 text-[15px] leading-7 text-muted-foreground",
        className,
      )}
      {...props}
    />
  ),
  strong: ({ className, ...props }: El) => (
    <strong
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  ),
  a: ({
    className,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className={cn(
        "text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground",
        className,
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: El<HTMLUListElement>) => (
    <ul
      className={cn(
        "mt-4 flex flex-col gap-2.5 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:top-2.75 [&>li]:before:left-1 [&>li]:before:size-1 [&>li]:before:rounded-full [&>li]:before:bg-muted-foreground/50",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: El<HTMLOListElement>) => (
    <ol
      className={cn(
        "mt-4 flex list-decimal flex-col gap-2.5 pl-5 marker:font-mono marker:text-xs marker:text-muted-foreground/70",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: El<HTMLLIElement>) => (
    <li
      className={cn("text-[15px] leading-7 text-muted-foreground", className)}
      {...props}
    />
  ),
  code: (props: El & { "data-language"?: string }) =>
    props["data-language"] !== undefined ? (
      <Code {...props} />
    ) : (
      <code
        {...props}
        className={cn(
          "font-mono text-[0.86em] text-foreground",
          props.className,
        )}
      />
    ),
  pre: Pre,
  figure: text.figure,
  table: ({ className, ...props }: El<HTMLTableElement>) => (
    <div className="mt-6 w-full overflow-x-auto">
      <table
        className={cn("w-full border-collapse text-left text-sm", className)}
        {...props}
      />
    </div>
  ),
  thead: (props: El<HTMLTableSectionElement>) => <thead {...props} />,
  tr: ({ className, ...props }: El<HTMLTableRowElement>) => (
    <tr className={cn("border-b border-border/50", className)} {...props} />
  ),
  th: ({ className, ...props }: El<HTMLTableCellElement>) => (
    <th
      className={cn(
        "py-2.5 pr-6 text-xs font-medium text-muted-foreground last:pr-0",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: El<HTMLTableCellElement>) => (
    <td
      className={cn(
        "py-2.5 pr-6 align-top text-[13px] text-foreground/80 last:pr-0",
        className,
      )}
      {...props}
    />
  ),
};

export function SkillDoc({ code }: { code: string }): React.ReactElement {
  const Component = useMDXComponent(code);
  return (
    <div className="min-w-0">
      <Component components={components} />
    </div>
  );
}
