import { componentsData } from "@/registry/Data";
import Link from "@/components/i18n/link";
import { categoryHref } from "@/lib/links";
import { getT, setRequestLocale } from "@/lib/i18n/server";
import { format } from "@/lib/i18n/messages";
import type { Metadata } from "next";
import { withLanguages } from "@/lib/i18n/seo";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const allTags = new Set<string>();
  Object.values(componentsData.components).forEach((component) => {
    component.tags.forEach((tag) => allTags.add(tag));
  });

  const sortedTags = Array.from(allTags).sort();
  const t = getT();

  const tagCounts: Record<string, number> = {};
  sortedTags.forEach((tag) => {
    tagCounts[tag] = Object.values(componentsData.components).filter(
      (component) => component.tags.some((t) => t === tag),
    ).length;
  });

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
        {sortedTags.map((tag) => (
          <Link
            key={tag}
            href={categoryHref(tag)}
            className="bg-card border-card dark:bg-border/20 hover:bg-accent group relative flex cursor-pointer flex-col overflow-hidden rounded-[20px] border p-3 h-70"
          >
            <div className="flex items-center justify-between gap-2 px-2 pb-2">
              <p className="font-medium text-foreground line-clamp-1">{tag}</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-muted-foreground text-sm font-medium">
                  {format(
                    tagCounts[tag] === 1
                      ? t.docs.category.countOne
                      : t.docs.category.countOther,
                    { count: tagCounts[tag] },
                  )}
                </span>
              </div>
            </div>

            <div className="inset-ring-shadow relative w-full flex-1 overflow-hidden border border-border rounded-2xl flex items-center justify-center">
              <div className="w-14 h-14 rounded-full shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/logos/nyx-logo.webp"
                  alt={tag}
                  className="inline-block rounded-lg w-full h-full drop-shadow-[1px_0_0_black]"
                  loading="lazy"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  return withLanguages({}, "/category", locale);
}
