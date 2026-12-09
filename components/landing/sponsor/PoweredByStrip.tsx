import Image from "next/image";
import Link from "@/components/i18n/link";
import { Plus } from "lucide-react";
import { externalLinks, siteLinks } from "@/lib/links";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n/server";

interface Sponsor {
  name: string;
  href: string;
  /** Path to the sponsor logo in `/public`. Rendered via `next/image`. */
  logo: string;
}

// Current active sponsors. Add new ones here — the strip and the /sponsor
// page both read from this list so they stay in sync.
export const SPONSORS: ReadonlyArray<Sponsor> = [
  {
    name: "NYX Studio",
    href: externalLinks.nyxStudio,
    logo: "/assets/sponsors/nyx-studio.png",
  },
];

/**
 * Compact horizontal row shown on the landing hero and at the bottom of
 * every component docs page. Reads from {@link SPONSORS}; empty "Your logo"
 * placeholder slots link to `/sponsor`.
 */
export const TOTAL_SPONSOR_SLOTS = 5;

export function PoweredByStrip({
  className,
  totalSlots = TOTAL_SPONSOR_SLOTS,
  align = "center",
}: {
  className?: string;
  /** Total slots; whatever sponsors don't fill is shown as dotted "Your logo" placeholders. */
  totalSlots?: number;
  align?: "center" | "start";
}) {
  const empties = Math.max(0, totalSlots - SPONSORS.length);
  const t = getT();

  // Deliberately quiet: sponsors read as a credit line, and open slots are
  // light dotted outlines rather than filled pills.
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground/70 uppercase">
        {t.landing.sponsor.sponsoredBy}
      </span>

      {SPONSORS.map((sponsor) => (
        <Link
          key={sponsor.name}
          href={sponsor.href}
          target="_blank"
          rel="noopener sponsored"
          className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Image
            src={sponsor.logo}
            alt=""
            width={16}
            height={16}
            className="size-4 rounded-sm object-contain"
          />
          <span>{sponsor.name}</span>
        </Link>
      ))}

      {Array.from({ length: empties }).map((_, i) => (
        <Link
          key={`empty-${i}`}
          href={siteLinks.sponsor}
          aria-label={t.landing.sponsor.becomeSponsor}
          className="group inline-flex items-center gap-1.5 rounded-full border border-dotted border-border px-3 py-1 text-muted-foreground/70 transition-colors hover:border-foreground/40 hover:text-foreground"
        >
          <Plus
            aria-hidden="true"
            className="size-3 transition-transform group-hover:rotate-90"
          />
          <span>{t.landing.sponsor.yourLogo}</span>
        </Link>
      ))}
    </div>
  );
}
