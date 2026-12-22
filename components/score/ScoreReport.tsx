"use client";

import Link from "@/components/i18n/link";
import { Bot, Check, CircleAlert, Link2, TriangleAlert } from "lucide-react";
import { Section } from "@/components/global/Section";
import { ToolButton, useCopy } from "@/components/tools/shared";
import { agentPrompt, scoreHref, scoreLabel } from "@/lib/site-score/report";
import type { CheckResult, SiteScore } from "@/lib/site-score/types";
import { absoluteUrl, cn } from "@/lib/utils";
import { ScoreRing } from "./ScoreRing";

const BAND = "px-6 py-10 sm:px-10 md:px-12";

function Issue({
  check,
  skill,
}: {
  check: CheckResult;
  skill?: string;
}): React.ReactElement {
  const failed = check.status === "fail";
  const Icon = failed ? CircleAlert : TriangleAlert;
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 py-5">
      <Icon
        role="img"
        aria-label={failed ? "Problem" : "Could be better"}
        className={cn(
          "mt-0.5 size-5",
          failed ? "text-red-500" : "text-amber-500",
        )}
      />
      <div className="min-w-0">
        <h3 className="text-base font-medium text-foreground">{check.title}</h3>
        <p className="mt-1 text-sm leading-6 wrap-break-word text-muted-foreground">
          {check.detail}
        </p>
        <p className="mt-2 text-sm leading-6 text-pretty text-foreground">
          {check.fix}
        </p>
        {check.skill && skill ? (
          <Link
            href={`/skills/${check.skill}`}
            className="mt-2 inline-block rounded text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
          >
            Learn it: {skill}
          </Link>
        ) : null}
      </div>
      <span
        className="text-sm whitespace-nowrap text-muted-foreground tabular-nums"
        title="Points this would add"
      >
        +{check.lost}
      </span>
    </li>
  );
}

interface ScoreReportProps {
  result: SiteScore;
  /** Skill titles by slug. */
  skills: Record<string, string>;
}

export function ScoreReport({
  result,
  skills,
}: ScoreReportProps): React.ReactElement {
  const { copy } = useCopy();
  const issues = result.checks.filter((check) => check.status !== "pass");
  const passed = result.checks.filter((check) => check.status === "pass");
  const link = absoluteUrl(scoreHref(result.url));
  const post = `https://x.com/intent/post?${new URLSearchParams({
    text: `${result.host} scored ${result.score}/100 for design`,
    url: link,
  })}`;

  return (
    <>
      <Section innerClassName={cn(BAND, "flex flex-col gap-10 md:flex-row")}>
        <div className="flex flex-col items-center gap-4 md:w-56">
          <ScoreRing score={result.score} />
          <div className="text-center">
            <p className="text-lg font-medium text-foreground">
              {scoreLabel(result.score)}
            </p>
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="rounded text-sm break-all text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              {result.host}
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-8">
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {result.categories.map(({ name, score }) => (
              <div key={name}>
                <div className="flex justify-between text-sm">
                  <dt className="text-foreground">{name}</dt>
                  <dd className="text-muted-foreground tabular-nums">
                    {score}
                  </dd>
                </div>
                <div
                  aria-hidden
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-control-strong"
                >
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            {issues.length > 0 ? (
              <ToolButton
                variant="primary"
                onClick={() => copy(agentPrompt(result))}
              >
                <Bot aria-hidden />
                Copy fixes for your agent
              </ToolButton>
            ) : null}
            <ToolButton onClick={() => copy(link)}>
              <Link2 aria-hidden />
              Copy link
            </ToolButton>
            <a
              href={post}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center rounded-lg bg-control-strong px-3 text-xs font-medium text-foreground transition-colors hover:bg-control-thumb focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              Share on X
            </a>
          </div>
        </div>
      </Section>

      {result.partial ? (
        <Section innerClassName="px-6 py-4 sm:px-10 md:px-12">
          <p className="text-sm leading-6 text-muted-foreground">
            This page is mostly built by JavaScript in the browser, which the
            scan doesn&apos;t run. Treat the score as a rough guide.
          </p>
        </Section>
      ) : null}

      {issues.length > 0 ? (
        <Section innerClassName={BAND}>
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            Fix these first
          </h2>
          <ul className="mt-2 divide-y divide-border/60">
            {issues.map((check) => (
              <Issue
                key={check.id}
                check={check}
                skill={check.skill ? skills[check.skill] : undefined}
              />
            ))}
          </ul>
        </Section>
      ) : null}

      <Section
        ruled={false}
        className="flex flex-1"
        innerClassName={cn(BAND, "w-full")}
      >
        <h2 className="text-xl font-medium tracking-tight text-foreground">
          Already good
        </h2>
        <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {passed.map((check) => (
            <li key={check.id} className="flex gap-3 text-sm leading-6">
              <Check
                aria-hidden
                className="mt-1 size-4 shrink-0 text-emerald-500"
              />
              <span className="text-foreground">{check.title}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm leading-6 text-muted-foreground">
          The scan reads code, so it can&apos;t judge taste or anything drawn by
          JavaScript. Fixed something? Results refresh after 10 minutes.
        </p>
      </Section>
    </>
  );
}
