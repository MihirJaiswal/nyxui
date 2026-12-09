"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useT } from "@/components/i18n/I18nProvider";

interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overrides the localized "View Code" label on the expand button. */
  expandButtonTitle?: string;
  /** Uses the localized "Expand" label instead of "View Code". */
  compactLabel?: boolean;
}

export function CodeBlockWrapper({
  expandButtonTitle,
  compactLabel = false,
  className,
  children,
  ...props
}: CodeBlockProps) {
  const t = useT();
  const expandLabel =
    expandButtonTitle ??
    (compactLabel ? t.docs.code.expand : t.docs.code.viewCode);
  const [isOpened, setIsOpened] = React.useState(false);

  return (
    <Collapsible open={isOpened} onOpenChange={setIsOpened}>
      <div className={cn("relative overflow-hidden", className)} {...props}>
        <CollapsibleContent
          forceMount
          className={cn("overflow-hidden", !isOpened && "max-h-72")}
        >
          <div
            className={cn(
              "[&_pre]:my-0 [&_pre]: max-h-162 rounded-md [&_pre]:pb-25",
              !isOpened ? "[&_pre]:overflow-hidden" : "[&_pre]:overflow-auto]",
            )}
          >
            {children}
          </div>
        </CollapsibleContent>
        <div
          className={cn(
            "absolute flex items-center justify-center bg-linear-to-b from-background/10 to-background to-90% p-2",
            isOpened
              ? "inset-x-0 bottom-0 h-12 from-background/30"
              : "inset-0 ",
          )}
        >
          <CollapsibleTrigger asChild>
            <Button variant="secondary" className="mb-8 h-8 text-xs">
              {isOpened ? t.docs.code.collapse : expandLabel}
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>
    </Collapsible>
  );
}
