"use client";

import { CheckIcon, CopyIcon } from "lucide-react";

import { Event, trackEvent } from "@/lib/event";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { useT } from "@/components/i18n/I18nProvider";

interface CopyButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  value: string;
  src: string;
  event?: Event["name"];
}

export function CopyButton({
  value,
  className,
  src,
  variant = "ghost",
  event,
  "aria-label": ariaLabel,
  ...props
}: CopyButtonProps) {
  const t = useT();
  const { copy, hasCopied } = useCopyToClipboard();

  return (
    <Button
      size="icon"
      variant={variant}
      className={cn(
        "relative z-10 size-6 text-neutral-50 hover:bg-neutral-700 hover:text-neutral-50 [&_svg]:size-3",
        className,
      )}
      onClick={() => {
        copy(value).then(() => {
          if (event) {
            trackEvent({
              name: event,
              properties: {
                name: src,
                code: value,
              },
            });
          }
        });
      }}
      aria-label={ariaLabel ?? t.docs.code.copy}
      {...props}
    >
      <span className="sr-only">{t.docs.code.copy}</span>
      {hasCopied ? <CheckIcon className="text-brand" /> : <CopyIcon />}
    </Button>
  );
}
