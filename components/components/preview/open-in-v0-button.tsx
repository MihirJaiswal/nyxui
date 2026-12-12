"use client";

import { Button } from "@/components/ui/button";
import { V0Icon } from "@/components/global/icons/V0Icon";
import { useT } from "@/components/i18n/I18nProvider";

export function OpenInV0Button({ url }: { url: string }) {
  const t = useT();
  return (
    <Button
      aria-label={t.docs.preview.openInV0}
      className="relative z-30 size-7 rounded-md border-none bg-transparent p-0 text-muted-foreground hover:bg-control hover:text-foreground"
      asChild
      size="icon"
      variant="ghost"
    >
      <a
        href={`https://v0.dev/chat/api/open?url=${url}`}
        target="_blank"
        rel="noreferrer"
      >
        <V0Icon className="size-5 text-current" />
      </a>
    </Button>
  );
}
