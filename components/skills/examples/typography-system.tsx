"use client";

import type { ExamplePaneProps, SkillExample } from "./types";

/** Installs counter: digit shapes chosen so proportional widths differ a lot. */
const INSTALLS = ["11,171", "48,096", "21,117", "80,958"] as const;

const COPY = {
  eyebrow: "Release notes · v4.2",
  headline: "Interfaces that feel considered, not assembled",
  body: "A type system is a handful of decisions made once: a scale, a measure, and tracking that changes with size. Every page inherits them.",
} as const;

function Frame({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="@container relative flex size-full items-center justify-center overflow-hidden bg-white font-[family-name:var(--font-geist-sans)] dark:bg-neutral-950">
      <div className="w-full px-6 pt-8 @md:px-10">{children}</div>
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const stats = [
    { label: "Installs", value: INSTALLS[tick % INSTALLS.length] },
    { label: "Components", value: "128" },
    { label: "Gzipped", value: "4.2 kB" },
  ];

  return (
    <Frame>
      <p className="mb-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
        {COPY.eyebrow}
      </p>
      <h2 className="mb-4 text-3xl font-bold text-gray-900 @md:text-4xl dark:text-white">
        {COPY.headline}
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">{COPY.body}</p>
      <div className="mt-6 flex gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {s.value}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const stats = [
    { label: "Installs", value: INSTALLS[tick % INSTALLS.length] },
    { label: "Components", value: "128" },
    { label: "Gzipped", value: "4.2 kB" },
  ];

  return (
    <Frame>
      <p className="font-mono text-[11px] leading-[1.4] tracking-[0.1em] text-neutral-500 uppercase dark:text-neutral-400">
        {COPY.eyebrow}
      </p>
      <h2 className="mt-3 max-w-[18ch] text-[clamp(1.75rem,1rem+4cqi,2.5rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance text-neutral-950 dark:text-neutral-50">
        {COPY.headline}
      </h2>
      <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-pretty text-neutral-600 dark:text-neutral-400">
        {COPY.body}
      </p>
      <dl className="mt-6 flex gap-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-1">
            <dt className="font-mono text-[10px] leading-[1.4] tracking-[0.1em] text-neutral-500 uppercase dark:text-neutral-400">
              {s.label}
            </dt>
            <dd className="text-xl leading-none font-medium tracking-[-0.01em] text-neutral-950 tabular-nums dark:text-neutral-50">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

export const typographySystemExample: SkillExample = {
  Before,
  After,
  caption:
    "A release-notes hero. Watch the install counter: one row jitters, one holds still.",
  rules: [
    "Display tracking at -0.035em, leading 1.05, fluid clamp() size",
    "text-balance on the headline, text-pretty and a 46ch measure on the body",
    "Mono uppercase eyebrow and labels with +0.1em tracking",
    "tabular-nums on any number that changes",
  ],
  controls: ["play"],
};
