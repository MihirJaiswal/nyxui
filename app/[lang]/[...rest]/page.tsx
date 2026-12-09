import { notFound } from "next/navigation";
import { setRequestLocale } from "@/lib/i18n/server";

/**
 * Unmatched paths inside a language render that language's 404 page
 * (app/[lang]/not-found.tsx) inside its layout.
 */
export default async function CatchAll({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<never> {
  // So the 404 page renders in this language.
  setRequestLocale((await params).lang);
  notFound();
}
