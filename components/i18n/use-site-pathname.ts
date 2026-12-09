"use client";

import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/i18n/config";

/**
 * The current path without its language prefix ("/ja/skills" -> "/skills").
 * Use it for every active-link or layout check: English pages are prerendered
 * under /en, so the raw pathname differs between server and client there.
 */
export function useSitePathname(): string {
  return stripLocale(usePathname() || "/").path;
}
