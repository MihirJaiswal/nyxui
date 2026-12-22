"use client";

import { motion, useReducedMotion } from "motion/react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import Link from "@/components/i18n/link";
import { useSitePathname } from "@/components/i18n/use-site-pathname";
import {
  blockCategoryHref,
  categoryHref,
  externalLinks,
  itemHref,
  siteLinks,
} from "@/lib/links";
import { INNER, containerVariantFor } from "@/lib/layout";
import { cn, getCurrentYear } from "@/lib/utils";
import { XTwitterIcon } from "./icons/XTwitterIcon";
import { useT } from "@/components/i18n/I18nProvider";
import { format, type Messages } from "@/lib/i18n/messages";

type FooterLink = { label: string; href: string; external?: boolean };

type LinkGroupId = "components" | "blocks" | "library" | "categories";

/**
 * Footer columns. Component names stay in English (they are registry item
 * names); everything else reads from the dictionary at render time.
 */
function getLinkGroups(
  t: Messages,
): { id: LinkGroupId; title: string; links: FooterLink[] }[] {
  const f = t.global.footer;
  return [
    {
      id: "components",
      title: f.groups.components,
      links: [
        {
          label: "Cyberpunk Card",
          href: itemHref("components", "cyberpunk-card"),
        },
        {
          label: "Morphing Blob",
          href: itemHref("components", "morphing-blob"),
        },
        { label: "Terminal", href: itemHref("components", "terminal") },
        {
          label: "Aurora Background",
          href: itemHref("components", "bubble-background"),
        },
        { label: "Marquee", href: itemHref("components", "marquee") },
        { label: "Shining Card", href: itemHref("components", "shining-card") },
        { label: "Glow Card", href: itemHref("components", "glow-card") },
        { label: "Logo Cycle", href: itemHref("components", "logo-cycle") },
        { label: "Lamp Heading", href: itemHref("components", "lamp-heading") },
        {
          label: "Animated Text",
          href: itemHref("components", "animated-text"),
        },
        {
          label: "Image Scanner",
          href: itemHref("components", "image-scanner"),
        },
        { label: f.viewAll, href: siteLinks.components },
      ],
    },
    {
      id: "blocks",
      title: f.groups.blocks,
      links: [
        { label: f.blocks.hero, href: blockCategoryHref("Hero") },
        { label: f.blocks.navigation, href: blockCategoryHref("Navigation") },
        { label: f.blocks.feature, href: blockCategoryHref("Feature") },
        { label: f.blocks.bento, href: blockCategoryHref("Bento") },
        {
          label: f.blocks.interactions,
          href: blockCategoryHref("Interactions"),
        },
        { label: f.blocks.logoCloud, href: blockCategoryHref("Logo Cloud") },
        { label: f.blocks.mockups, href: blockCategoryHref("Mockups") },
        { label: f.blocks.pricing, href: blockCategoryHref("Pricing") },
        { label: f.blocks.footer, href: blockCategoryHref("Footer") },
        { label: f.viewAll, href: siteLinks.blocks },
      ],
    },
    {
      id: "library",
      title: f.groups.library,
      links: [
        { label: f.library.components, href: siteLinks.components },
        { label: f.library.blocks, href: siteLinks.blocks },
        { label: f.library.templates, href: siteLinks.templates },
        { label: f.library.playground, href: siteLinks.playground },
        { label: f.library.skills, href: siteLinks.skills },
        { label: f.library.tools, href: siteLinks.tools },
        { label: t.global.score.title, href: siteLinks.score },
        { label: f.library.categories, href: siteLinks.category },
        { label: f.library.docs, href: siteLinks.docs },
        { label: f.library.pro, href: "/pro" },
        { label: f.library.designEngineering, href: "/design-engineering" },
        { label: f.library.sponsor, href: siteLinks.sponsor },
      ],
    },
    {
      id: "categories",
      title: f.groups.categories,
      links: [
        { label: f.categories.cards, href: categoryHref("Cards") },
        { label: f.categories.animation, href: categoryHref("Animation") },
        { label: f.categories.typography, href: categoryHref("Typography") },
        { label: f.categories.interactive, href: categoryHref("Interactive") },
        { label: f.categories.effects, href: categoryHref("Effects") },
        { label: f.categories.loaders, href: categoryHref("Loaders") },
        { label: f.categories.logos, href: categoryHref("Logos") },
        { label: f.categories.backgrounds, href: categoryHref("Background") },
        { label: f.categories.media, href: categoryHref("Media") },
      ],
    },
  ];
}

const SOCIALS = [
  { label: "X / Twitter", href: externalLinks.twitter, icon: XTwitterIcon },
  { label: "LinkedIn", href: externalLinks.linkedin, icon: LinkedInLogoIcon },
  { label: "GitHub", href: externalLinks.githubRepo, icon: GitHubLogoIcon },
];

const SIBLING_SITES = [
  { label: "NYX Studio", href: externalLinks.nyxStudio },
  { label: "DreamMist", href: externalLinks.dreamMist },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 26 } as const,
  },
};

function FooterLinkItem({ label, href, external }: FooterLink) {
  const className =
    "group/l relative w-fit text-sm text-muted-foreground/70 transition-colors hover:text-foreground";
  const content = (
    <span className="relative">
      {label}
      <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover/l:scale-x-100" />
    </span>
  );
  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function LinkGroup({ title, links }: { title: string; links: FooterLink[] }) {
  const t = useT();
  return (
    <motion.nav
      className="flex flex-col gap-4"
      aria-label={format(t.global.footer.groupLinks, { title })}
      variants={itemVariants}
    >
      <h2 className="text-11 font-medium tracking-[0.14em] uppercase text-muted-foreground">
        {title}
      </h2>
      <div className="flex flex-col items-start gap-2.5">
        {links.map((link) => (
          <FooterLinkItem key={link.href} {...link} />
        ))}
      </div>
    </motion.nav>
  );
}

export default function FooterSection() {
  const t = useT();
  const prefersReducedMotion = useReducedMotion();
  const initial = prefersReducedMotion ? undefined : ("hidden" as const);
  const animate = prefersReducedMotion ? undefined : ("visible" as const);
  const isNarrow = containerVariantFor(useSitePathname()) === "narrow";
  const container = INNER[containerVariantFor(useSitePathname())];
  const linkGroups = getLinkGroups(t);
  const groups = isNarrow
    ? linkGroups.filter((group) => group.id !== "categories")
    : linkGroups;

  return (
    <footer
      className="relative w-full border-t border-border/60 bg-background"
      role="contentinfo"
      aria-label={t.global.footer.siteFooter}
    >
      <div className={cn(container, "flex flex-col")}>
        <motion.div
          className={cn(
            "grid grid-cols-2 gap-x-12 gap-y-12 py-14 sm:grid-cols-3 sm:gap-y-14",
            isNarrow
              ? "lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]"
              : "lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]",
          )}
          initial={initial}
          animate={animate}
          variants={containerVariants}
        >
          {/* Brand column */}
          <motion.div
            className="flex max-w-sm flex-col gap-5 col-span-full lg:col-span-1"
            variants={itemVariants}
          >
            <Link
              href={siteLinks.home}
              aria-label={t.global.footer.homeLink}
              className="w-fit"
            >
              <p className="text-2xl leading-none font-semibold tracking-tight">
                NYX{" "}
                <span className="font-caveat text-brand font-black">UI</span>
              </p>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-84">
              {t.global.footer.tagline}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.global.footer.builtBy}{" "}
              <a
                href={externalLinks.portfolio}
                target="_blank"
                rel="noopener"
                className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
              >
                Mihir Jaiswal
              </a>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.global.footer.alsoBy}{" "}
              {SIBLING_SITES.map(({ label, href }, i) => (
                <span key={label}>
                  {i > 0 && " · "}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                  >
                    {label}
                  </a>
                </span>
              ))}
            </p>
            <div
              className="flex items-center gap-2"
              aria-label={t.global.footer.socialLinks}
            >
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="flex size-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {groups.map(({ id, title, links }) => (
            <LinkGroup key={id} title={title} links={links} />
          ))}
        </motion.div>
      </div>

      <div className="h-px w-full shrink-0 bg-border/60" aria-hidden="true" />

      <div className={cn(container, "flex flex-col")}>
        <div className="flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <span className="font-mono text-xs text-muted-foreground">
            {format(t.global.footer.copyright, { year: getCurrentYear() })}
          </span>
          <span className="font-mono text-10 tracking-widest uppercase text-foreground/40">
            {t.global.footer.motto}
          </span>
        </div>
      </div>
    </footer>
  );
}
