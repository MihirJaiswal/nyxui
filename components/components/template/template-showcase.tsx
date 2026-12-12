import { Maximize } from "lucide-react";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n/server";
import { SURFACE } from "@/components/global/surface";

interface TemplateShowcaseProps {
  videoSrc: string;
  fullscreenHref?: string;
  className?: string;
}

export default function TemplateShowcase({
  videoSrc,
  fullscreenHref,
  className,
}: TemplateShowcaseProps) {
  const t = getT().docs.preview;
  return (
    <div
      className={cn(
        "not-prose relative my-5 overflow-hidden",
        SURFACE.card,
        className,
      )}
    >
      {/* Top bar */}
      <div className="flex h-10 items-center justify-between px-4">
        <span className="text-sm font-medium text-muted-foreground">
          {t.preview}
        </span>
        {fullscreenHref && (
          <a
            href={fullscreenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-control hover:text-foreground"
            aria-label={t.openFullScreen}
          >
            <Maximize size={16} />
          </a>
        )}
      </div>

      {/* Video */}
      <div className="relative border-t border-border/60">
        <video
          autoPlay
          loop
          muted
          src={videoSrc}
          className="w-full aspect-4/3 md:aspect-video object-cover"
        />
      </div>
    </div>
  );
}
