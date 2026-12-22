"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { Section } from "@/components/global/Section";
import { scoreHref } from "@/lib/site-score/report";
import type { SiteScore } from "@/lib/site-score/types";
import { cn } from "@/lib/utils";
import { ScoreReport } from "./ScoreReport";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; result: SiteScore };

interface ScoreToolProps {
  /** Scored on arrival, for shared links. */
  initialSite: string;
  /** Skill titles by slug. */
  skills: Record<string, string>;
}

export function ScoreTool({
  initialSite,
  skills,
}: ScoreToolProps): React.ReactElement {
  const [site, setSite] = useState(initialSite);
  const [state, setState] = useState<State>({
    status: initialSite ? "loading" : "idle",
  });
  const request = useRef<AbortController | null>(null);

  const score = useCallback(async (target: string): Promise<void> => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setState({ status: "loading" });
    try {
      const response = await fetch(
        `/api/score?site=${encodeURIComponent(target)}`,
        { signal: controller.signal },
      );
      const body = (await response.json()) as SiteScore | { error: string };
      if (controller.signal.aborted) return;
      if ("error" in body) {
        setState({ status: "error", message: body.error });
        return;
      }
      setState({ status: "done", result: body });
      window.history.replaceState(null, "", scoreHref(body.url));
    } catch {
      if (!controller.signal.aborted)
        setState({
          status: "error",
          message: "Couldn't score that site. Check your connection.",
        });
    }
  }, []);

  useEffect(() => {
    if (initialSite) void score(initialSite);
    return () => request.current?.abort();
  }, [initialSite, score]);

  const loading = state.status === "loading";
  return (
    <>
      <Section
        ruled={state.status === "done"}
        // The last section fills the page, so its side rails reach the footer.
        className={cn(state.status !== "done" && "flex flex-1")}
        innerClassName="w-full px-6 pb-12 sm:px-10 md:px-12"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (site.trim()) void score(site.trim());
          }}
          className="flex max-w-xl flex-col gap-2 sm:flex-row"
        >
          <input
            value={site}
            onChange={(event) => setSite(event.target.value)}
            aria-label="Website address"
            aria-describedby="score-message"
            aria-invalid={state.status === "error"}
            placeholder="yoursite.com"
            inputMode="url"
            autoCapitalize="none"
            autoComplete="url"
            autoCorrect="off"
            spellCheck={false}
            maxLength={500}
            className="h-12 w-full min-w-0 shrink-0 rounded-xl bg-control sm:w-auto sm:flex-1 px-4 text-base text-foreground ring-brand transition-colors outline-none placeholder:text-muted-foreground hover:bg-control-strong focus-visible:ring-2"
          />
          <button
            type="submit"
            disabled={loading || !site.trim()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:opacity-50"
          >
            {loading ? (
              <Loader2
                aria-hidden
                className="size-4 animate-spin motion-reduce:animate-none"
              />
            ) : null}
            {loading ? "Scoring" : "Get my score"}
          </button>
        </form>
        <p
          id="score-message"
          aria-live="polite"
          className="mt-3 min-h-6 text-sm leading-6 text-muted-foreground"
        >
          {state.status === "error" ? (
            <span className="text-red-600 dark:text-red-400">
              {state.message}
            </span>
          ) : loading ? (
            "Reading the page and its styles. This takes a few seconds."
          ) : state.status === "done" ? (
            <span className="sr-only">
              {state.result.host} scored {state.result.score} out of 100.
            </span>
          ) : (
            "Free, no sign-up. Works on any public page."
          )}
        </p>
      </Section>
      {state.status === "done" ? (
        <ScoreReport
          key={state.result.scannedAt}
          result={state.result}
          skills={skills}
        />
      ) : null}
    </>
  );
}
