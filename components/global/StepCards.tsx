import { SURFACE } from "@/components/global/surface";
import { cn } from "@/lib/utils";

/** Text with `backtick` spans rendered as inline code. */
function withInlineCode(text: string): React.ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={i}
        className="rounded bg-control px-1 py-0.5 font-mono text-[0.9em] text-foreground"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

/**
 * Numbered steps as a row of cards: four across on wide screens, two on
 * tablets, one on phones. Used by the tool guides and template pages.
 */
export function StepCards({
  steps,
  className,
}: {
  steps: readonly string[];
  className?: string;
}): React.ReactElement {
  return (
    <ol className={cn("grid gap-3 sm:grid-cols-2 xl:grid-cols-4", className)}>
      {steps.map((step, i) => (
        <li
          key={step}
          className={cn(SURFACE.card, "relative flex flex-col gap-4 p-5")}
        >
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center self-start rounded-lg bg-brand/10 font-mono text-xs font-medium text-brand"
          >
            {i + 1}
          </span>
          <p className="text-sm leading-6 text-pretty text-foreground/90">
            {withInlineCode(step)}
          </p>
        </li>
      ))}
    </ol>
  );
}
