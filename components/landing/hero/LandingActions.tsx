import { ArrowUpRight } from "lucide-react";
import { siteLinks } from "@/lib/links";
import { MorphLink } from "@/components/ui/morph-link";
import { getT } from "@/lib/i18n/server";

export function LandingActions(): React.ReactElement {
  const t = getT();
  return (
    <div className="flex justify-center border-border/60 py-7">
      <MorphLink href={siteLinks.components}>
        <div className="flex items-center gap-1">
          <span>{t.landing.hero.allComponents}</span>
          <ArrowUpRight className="inline size-4" />
        </div>
      </MorphLink>
    </div>
  );
}
