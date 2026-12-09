import { getT } from "@/lib/i18n/server";
import { InstallCommandCopy } from "./InstallCommandCopy";

export function LandingFeatureGrid(): React.ReactElement {
  const t = getT();
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 border-y border-border/60">
      <ul className="relative mx-auto grid max-w-295 divide-y divide-border/60 md:grid-cols-3 sm:divide-x sm:divide-y-0">
        <li className="order-2 flex flex-col items-center justify-center gap-3 px-6 py-10 text-center md:order-1">
          <div className="rounded-full p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/landing-page/star.svg"
              alt=""
              aria-hidden
              className="w-4"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {t.landing.featureGrid.openSource}
          </p>
        </li>

        <li className="order-1 relative isolate flex min-h-28 flex-col items-center justify-center gap-3 overflow-hidden px-6 py-10 text-center md:order-2">
          <span
            aria-hidden="true"
            className="absolute -bottom-44 left-1/2 h-25 w-72 -translate-x-1/2 bg-brand/70 clip-path: ellipse(48% 29% at 52% 50%); blur-3xl hidden dark:block"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-4 left-1/2 h-6 w-36 -translate-x-1/2 rounded-full bg-brand/35 blur-xl hidden dark:block"
          />
          <span className="relative z-10 font-caveat text-xl text-foreground/85">
            {t.landing.featureGrid.tryIt}
          </span>
          <InstallCommandCopy />
        </li>

        <li className="order-3 flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
          <div className="rounded-full p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/landing-page/grid.svg"
              alt=""
              aria-hidden
              className="w-4"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {t.landing.featureGrid.typeSafe}
          </p>
        </li>
      </ul>
    </div>
  );
}
