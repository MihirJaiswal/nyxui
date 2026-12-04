"use client";

import Link from "next/link";
import { ArrowUpRight, Loader2, Lock, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProAccess } from "@/components/providers/pro-access-provider";
import { PRO_URL } from "@/registry/Data";
import { SkillDoc } from "./SkillDoc";
import { useProSkill } from "./use-pro-skill";

/** Placeholder prose behind the lock: line widths only, no real content. */
const GHOST_LINES = [
  92, 100, 84, 96, 60, 0, 88, 100, 94, 72, 0, 98, 90, 100, 66,
];

function Ghost(): React.ReactElement {
  return (
    <div aria-hidden className="pointer-events-none select-none blur-[3px]">
      <div className="mb-6 h-5 w-48 rounded bg-foreground/15" />
      <div className="flex flex-col gap-3">
        {GHOST_LINES.map((w, i) =>
          w === 0 ? (
            <div key={i} className="h-3" />
          ) : (
            <div
              key={i}
              className="h-2.5 rounded-full bg-foreground/10"
              style={{ width: `${w}%` }}
            />
          ),
        )}
      </div>
      <div className="mt-8 h-36 rounded-xl bg-foreground/[0.06]" />
    </div>
  );
}

/**
 * The SKILL.md body. Rendered only for signed-in Pro customers; everyone
 * else sees what the skill covers (the page's table of contents) and a lock.
 */
export function SkillBody({
  slug,
  sections,
}: {
  slug: string;
  /** Number of `##` sections, for the locked summary. */
  sections: number;
}): React.ReactElement {
  const { state, retry } = useProSkill(slug);
  const { user, signIn, loading } = useProAccess();

  if (state.status === "ready") return <SkillDoc code={state.data.code} />;

  if (state.status === "loading") {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Loader2
          aria-hidden
          className="size-5 animate-spin text-muted-foreground"
        />
        <span className="sr-only">Loading skill</span>
      </div>
    );
  }

  if (state.status === "error" && user) {
    const noPlan = state.reason === "no_plan";
    if (!noPlan) {
      return (
        <div className="flex min-h-60 flex-col items-center justify-center gap-3 text-center">
          <TriangleAlert aria-hidden className="size-5 text-destructive" />
          <p className="text-sm text-muted-foreground">{state.message}</p>
          <button
            type="button"
            onClick={retry}
            className="text-sm font-medium text-foreground underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      );
    }
  }

  return (
    <div className="relative min-h-[34rem] overflow-hidden">
      <Ghost />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-background/70 to-background" />
      <div className="absolute inset-x-0 top-24 flex justify-center px-4">
        <div className="flex w-full max-w-sm flex-col items-center rounded-2xl bg-white px-6 py-7 text-center smooth-shadow-ring-lg dark:bg-neutral-900">
          <span className="flex size-10 items-center justify-center rounded-full bg-brand/10">
            <Lock aria-hidden className="size-4 text-brand" />
          </span>
          <h2 className="mt-4 text-base font-medium tracking-tight text-foreground">
            The full skill is part of Pro
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-balance text-muted-foreground">
            {user
              ? `${user.email} doesn't have an active plan. Buy with this email and the skill unlocks here instantly.`
              : `${sections} sections of rules, numbers and before/after examples, plus the one-line install for your agent.`}
          </p>
          <div className="mt-5 flex w-full flex-col gap-2">
            <Button asChild className="w-full">
              <Link href={PRO_URL} prefetch={false}>
                Get Nyx UI Pro
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </Button>
            {!user && (
              <button
                type="button"
                disabled={loading}
                onClick={() => void signIn().catch(() => {})}
                className="py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
              >
                Already have Pro? Sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
