import { MetadataRoute } from "next";
import {
  DEFAULT_LOCALE,
  LOCALES,
  localizeHref,
  stripLocale,
} from "@/lib/i18n/config";
import { languageAlternates } from "@/lib/i18n/seo";
import { allDocs } from "content-collections";
import { absoluteUrl } from "@/lib/utils";
import { categoryHref, itemHref, siteLinks } from "@/lib/links";
import { componentsData } from "@/registry/Data";
import { getSkills, skillHref } from "@/lib/skills";
import { TOOL_SLUGS, toolHref } from "@/lib/tools";
import { blockCategoryHref, getBlockCategory } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date();

  // Main pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(siteLinks.home),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl(siteLinks.docs),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl(siteLinks.components),
      lastModified: date,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl(siteLinks.blocks),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl(siteLinks.templates),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl(siteLinks.category),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl(siteLinks.skills),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...getSkills().map(
      (skill) =>
        ({
          url: absoluteUrl(skillHref(skill.slug)),
          lastModified: date,
          changeFrequency: "monthly",
          // Free skills carry the full text, so they're the stronger pages.
          priority: skill.free ? 0.8 : 0.7,
        }) as MetadataRoute.Sitemap[number],
    ),
    {
      url: absoluteUrl(siteLinks.tools),
      lastModified: date,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...TOOL_SLUGS.map(
      (slug) =>
        ({
          url: absoluteUrl(toolHref(slug)),
          lastModified: date,
          changeFrequency: "monthly",
          priority: 0.7,
        }) as MetadataRoute.Sitemap[number],
    ),
    {
      url: absoluteUrl(siteLinks.playground),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const componentPages: MetadataRoute.Sitemap = (allDocs || [])
    .filter(
      (doc) => doc.slugAsParams?.startsWith("components/") && doc.published,
    )
    .map((doc) => {
      const slug = doc.slugAsParams.replace("components/", "");
      return {
        url: absoluteUrl(itemHref("components", slug)),
        lastModified: date,
        changeFrequency: "monthly",
        priority: 0.7,
      } as MetadataRoute.Sitemap[number];
    });

  const templatePages: MetadataRoute.Sitemap = (allDocs || [])
    .filter(
      (doc) => doc.slugAsParams?.startsWith("templates/") && doc.published,
    )
    .map((doc) => {
      const slug = doc.slugAsParams.replace("templates/", "");
      return {
        url: absoluteUrl(itemHref("templates", slug)),
        lastModified: date,
        changeFrequency: "monthly",
        priority: 0.6,
      } as MetadataRoute.Sitemap[number];
    });

  const allTags = new Set<string>();
  (allDocs || [])
    .filter(
      (doc) => doc.slugAsParams?.startsWith("components/") && doc.published,
    )
    .forEach((doc) => {
      const tags = doc.tags as string[] | undefined;
      if (Array.isArray(tags)) {
        tags.forEach((tag) => allTags.add(tag));
      }
    });

  const categoryPages: MetadataRoute.Sitemap = Array.from(allTags).map(
    (tag) => ({
      url: absoluteUrl(categoryHref(tag)),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.6,
    }),
  );

  const blockTags = new Set<string>();
  Object.entries(componentsData.blocks).forEach(([slug, block]) => {
    blockTags.add(getBlockCategory(slug, block.tags ?? []));
  });

  const blockCategoryPages: MetadataRoute.Sitemap = Array.from(blockTags).map(
    (tag) => ({
      url: absoluteUrl(blockCategoryHref(tag)),
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.6,
    }),
  );

  const allPages = [
    ...mainPages,
    ...componentPages,
    ...templatePages,
    ...categoryPages,
    ...blockCategoryPages,
  ];

  const uniquePages = allPages.filter(
    (page, index, self) => index === self.findIndex((p) => p.url === page.url),
  );

  // Every page in every language, each listing all its alternates, so
  // search engines index the translations as their own pages.
  const localized = uniquePages.flatMap((page) => {
    const { languages } = languageAlternates(page.url, DEFAULT_LOCALE);
    return LOCALES.map((locale) => ({
      ...page,
      url: absoluteUrl(
        localizeHref(stripLocale(new URL(page.url).pathname).path, locale),
      ),
      alternates: { languages: languages as Record<string, string> },
    }));
  });

  // English only for now, so it has no alternates.
  return [
    ...localized,
    {
      url: absoluteUrl(siteLinks.score),
      lastModified: date,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
