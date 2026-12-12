import { cn } from "@/lib/utils";

type SectionTag = "section" | "header" | "div" | "nav" | "footer";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: SectionTag;
  /** Classes for the centred, side-ruled content column. */
  innerClassName?: string;
  /** Draw the full-width rule under this section. */
  ruled?: boolean;
  /**
   * Break out of a narrower parent so the rule still spans the viewport.
   * Only needed when the section is rendered inside a padded container.
   */
  bleed?: boolean;
  /**
   * Workbench width: no rails or cap, content lined up with the full-width
   * header (tool pages, like the docs and playground).
   */
  wide?: boolean;
}

/**
 * The site's page section: a full-width band whose bottom rule spans the
 * viewport, with content in the centred 1180px column between two vertical
 * rails (or, with `wide`, across the full width). Landing, Pro, Skills,
 * Tools, Sponsor and Design engineering all build their pages from it, so
 * their edges line up with the header.
 */
export function Section({
  as: Tag = "section",
  className,
  innerClassName,
  ruled = true,
  bleed = false,
  wide = false,
  children,
  ...props
}: SectionProps): React.ReactElement {
  return (
    <Tag
      className={cn(
        "relative w-full",
        bleed && "left-1/2 w-screen -translate-x-1/2",
        ruled && "border-b border-border/60",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "relative mx-auto max-w-295 border-x border-border/60",
          wide && "max-w-none border-x-0 px-4 sm:px-6",
          innerClassName,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}

/** Standard padding for a cell inside a Section. */
export const CELL = "px-6 py-10 sm:px-10 sm:py-12 md:px-12";

/** Horizontal padding only, for rows that set their own vertical rhythm. */
export const CELL_X = "px-6 sm:px-10 md:px-12";

/** Mono uppercase brand label that opens a section. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <p
      className={cn(
        "font-mono text-10 tracking-widest text-brand uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}
