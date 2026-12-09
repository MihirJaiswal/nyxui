"use client";

import NextLink from "next/link";
import { forwardRef } from "react";
import { localizeHref } from "@/lib/i18n/config";
import { useLocale } from "./I18nProvider";

type Props = React.ComponentProps<typeof NextLink>;

/**
 * next/link that keeps the reader in their language: internal string hrefs
 * get the current locale prefix ("/skills" -> "/ja/skills" on Japanese pages).
 */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { href, ...props },
  ref,
) {
  const locale = useLocale();
  const localized =
    typeof href === "string" ? localizeHref(href, locale) : href;
  return <NextLink ref={ref} href={localized} {...props} />;
});

export default Link;
