import { getT } from "@/lib/i18n/server";
import { Gap } from "@/components/i18n/Gap";

export function LandingHeroIntro(): React.ReactElement {
  const t = getT();
  return (
    <div className="mx-auto max-w-3xl px-6 text-center">
      <h1 className="text-balance text-5xl font-medium dark:font-normal tracking-[-0.03em] sm:text-7xl leading-[0.68]">
        {t.landing.hero.titleLine1}
        <br />
        {t.landing.hero.titleLine2}
        <Gap />
        <span className="font-caveat text-brand tracking-[-0.04em] text-6xl sm:text-8xl font-bold">
          {t.landing.hero.titleAccent}
        </span>
      </h1>
      <p className="mx-auto pt-2 max-w-4xl text-pretty text-foreground/80 text-sm sm:text-xl lg:text-2xl">
        {t.landing.hero.description}
      </p>
    </div>
  );
}
