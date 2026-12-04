import { cn } from "@/lib/utils";

type BandTag = "section" | "header" | "div" | "nav";

interface BandProps extends React.HTMLAttributes<HTMLElement> {
  as?: BandTag;
  /** Classes for the centred content column. */
  innerClassName?: string;
  /** Draw the full-width rule under this band. */
  ruled?: boolean;
}

/**
 * Full-bleed section: the horizontal rule spans the viewport while content
 * sits in the site's centred, side-ruled column (same as the landing page).
 */
export function Band({
  as: Tag = "section",
  className,
  innerClassName,
  ruled = true,
  children,
  ...props
}: BandProps): React.ReactElement {
  return (
    <Tag
      className={cn(
        "relative w-full",
        ruled && "border-b border-border/60",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "relative mx-auto max-w-295 border-x border-border/60",
          innerClassName,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
