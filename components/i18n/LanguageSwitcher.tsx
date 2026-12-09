"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Check, Languages } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LOCALES,
  LOCALE_META,
  localizeHref,
  stripLocale,
} from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "./I18nProvider";

/** Navbar language menu: the same page in every language. */
export function LanguageSwitcher({
  className,
}: {
  className?: string;
}): React.ReactElement {
  const locale = useLocale();
  const t = useT();
  const { path } = stripLocale(usePathname() || "/");

  const remember = (l: string): void => {
    try {
      localStorage.setItem("nyx-locale-choice", l);
    } catch {}
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t.common.language}
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-lg text-neutral-500 transition-colors outline-none hover:bg-neutral-100 hover:text-neutral-950 focus-visible:ring-2 focus-visible:ring-brand dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-white",
          className,
        )}
      >
        <Languages className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {LOCALES.map((l) => (
          <DropdownMenuItem key={l} asChild>
            <NextLink
              href={localizeHref(path, l)}
              hrefLang={LOCALE_META[l].hreflang}
              lang={LOCALE_META[l].hreflang}
              onClick={() => remember(l)}
              className="flex items-center justify-between gap-3"
            >
              {LOCALE_META[l].label}
              {l === locale && <Check className="size-3.5 text-brand" />}
            </NextLink>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
