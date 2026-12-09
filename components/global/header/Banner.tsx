"use client";

import { useT } from "@/components/i18n/I18nProvider";

export const Banner = () => {
  const t = useT();
  return (
    <div
      className="w-full bg-linear-to-r from-purple-600 via-blue-600 to-pink-600 px-4 py-1 font-sans text-sm font-medium tracking-tight text-white"
      style={{
        backgroundSize: "200% 100%",
        animation: "gradientMove 3s ease-in-out infinite",
      }}
    >
      <h1 className="text-center">
        {t.global.banner.introducing}{" "}
        <span className="rounded-sm px-1 py-0.75 font-bold">Nyx UI v1.2.0</span>{" "}
        <span className="hidden md:inline">{t.global.banner.tagline}</span>
      </h1>
    </div>
  );
};
