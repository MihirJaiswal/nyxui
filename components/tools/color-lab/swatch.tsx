"use client";

import { CHECKER } from "@/components/tools/shared";
import { cn } from "@/lib/utils";

interface SwatchButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** Any CSS colour. */
  color: string;
  /** Accessible name, also the native tooltip. */
  label: string;
  active?: boolean;
}

/** Small square colour chip that is a real button. */
export function SwatchButton({
  color,
  label,
  active,
  className,
  children,
  ...props
}: SwatchButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "relative size-7 shrink-0 overflow-hidden rounded-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transition-none motion-reduce:hover:scale-100",
        CHECKER,
        active && "ring-2 ring-foreground ring-offset-2 ring-offset-card",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(128,128,128,0.3)]"
        style={{ backgroundColor: color }}
      />
      {children}
    </button>
  );
}

/** Uppercase mono caption used above groups inside sections. */
export function Caption({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <h3
      className={cn(
        "font-mono text-[11px] uppercase tracking-widest text-muted-foreground",
        className,
      )}
    >
      {children}
    </h3>
  );
}
