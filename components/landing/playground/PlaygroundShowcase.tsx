"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { siteLinks } from "@/lib/links";
import { MorphLink } from "@/components/ui/morph-link";
import { useT } from "@/components/i18n/I18nProvider";
import { Gap } from "@/components/i18n/Gap";

export function PlaygroundShowcase(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useT();

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.src = "/assets/videos/playground-demo-dark.mp4";
            video.load();
            video.play().catch(() => {});
            observer.disconnect();
          }
        });
      },
      { rootMargin: "200px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 border-b border-border/60">
      <div className="relative mx-auto max-w-295 border-x border-border/60 pt-12">
        <div className="grid gap-10 border-b border-border/60 px-6 py-10 sm:py-16 md:grid-cols-[1fr_0.8fr] md:px-12 md:py-20">
          <div>
            <p className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand">
              {t.landing.playground.eyebrow}
            </p>
            <h2 className="max-w-xl text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
              {t.landing.playground.titleLine1}
              <br />
              {t.landing.playground.titleLine2}
              <Gap />
              <span className="font-caveat text-brand text-6xl">
                {t.landing.playground.titleAccent}
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="max-w-lg text-base leading-7 text-muted-foreground">
              {t.landing.playground.description}
            </p>
            <MorphLink href={siteLinks.playground} className="mt-7 w-fit">
              <div className="flex items-center gap-1">
                <span>{t.landing.playground.cta}</span>
                <ArrowUpRight className="inline size-4" />
              </div>
            </MorphLink>
          </div>
        </div>

        <div>
          <div ref={containerRef} className="w-[91.5%] mx-auto">
            <video
              ref={videoRef}
              poster="/assets/videos/playground-demo-dark-poster.avif"
              className="w-full"
              muted
              loop
              playsInline
              controls
              preload="none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
