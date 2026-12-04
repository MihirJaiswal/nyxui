"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

type HeaderState = "top" | "scrolled" | "hidden";

/** One scripted scroll position per tick: down hides, up reveals, the band inverts. */
const STOPS = [0, 300, 210, 600, 500, 0] as const;
const LINKS = ["Product", "Pricing", "Docs"] as const;

/** Content offsets used by the scripted scroll. The inverse band starts at 480px. */
function Page(): React.ReactElement {
  return (
    <div className="flex flex-col">
      {/* hero: 288px */}
      <section className="flex h-72 flex-col justify-end gap-3 px-6 pb-10">
        <span className="w-fit rounded-full bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
          Release 4.2
        </span>
        <h3 className="text-3xl font-semibold tracking-tight text-balance text-neutral-900 dark:text-neutral-100">
          Ship calmer interfaces
        </h3>
        <p className="max-w-xs text-sm text-neutral-500 dark:text-neutral-400">
          Tokens, components and motion that agree with each other.
        </p>
      </section>
      {/* features: 192px */}
      <section className="grid h-48 grid-cols-3 gap-3 px-6 py-6">
        {["Tokens", "Motion", "Review"].map((t) => (
          <div
            key={t}
            className="flex flex-col justify-between rounded-xl bg-white p-3 smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900"
          >
            <span className="size-6 rounded-md bg-indigo-500/15" />
            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
              {t}
            </span>
          </div>
        ))}
      </section>
      {/* inverse band: 480px → 736px */}
      <section
        data-header-theme="inverse"
        className="flex h-64 flex-col justify-center gap-4 bg-neutral-900 px-6 text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        <h4 className="text-2xl font-semibold tracking-tight">
          Built for long sessions
        </h4>
        <div className="grid grid-cols-3 gap-3 text-sm">
          {[
            ["42ms", "p95 latency"],
            ["99.98%", "uptime"],
            ["0", "layout shifts"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-lg font-medium tabular-nums">{v}</p>
              <p className="text-xs opacity-60">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3 px-6 py-10">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="h-3 rounded-full bg-neutral-200 dark:bg-neutral-800"
            style={{ width: `${90 - i * 9}%` }}
          />
        ))}
      </section>
    </div>
  );
}

function Nav({ className }: { className?: string }): React.ReactElement {
  return (
    <div
      className={cn("flex h-14 items-center justify-between px-6", className)}
    >
      <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
        <Hexagon className="size-4" strokeWidth={2.5} aria-hidden />
        Northwind
      </span>
      <nav aria-label="Main" className="flex items-center gap-4 text-xs">
        {LINKS.map((l) => (
          <span key={l} className="hidden opacity-70 sm:inline">
            {l}
          </span>
        ))}
        <span className="rounded-full bg-current/10 px-3 py-1.5 font-medium">
          Sign in
        </span>
      </nav>
    </div>
  );
}

/** Scrolls the inner page to the scripted stop for this tick. */
function useScriptedScroll(
  ref: React.RefObject<HTMLDivElement | null>,
  tick: number,
  reduce: boolean,
): void {
  useEffect(() => {
    ref.current?.scrollTo({
      top: STOPS[tick % STOPS.length],
      behavior: reduce ? "auto" : "smooth",
    });
  }, [ref, tick, reduce]);
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const scrollRef = useRef<HTMLDivElement>(null);
  useScriptedScroll(scrollRef, tick, false);

  return (
    <div className="relative size-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
      <div
        ref={scrollRef}
        className="absolute inset-x-4 top-12 bottom-0 overflow-y-auto rounded-t-xl bg-neutral-50 smooth-shadow-ring-sm [scrollbar-width:none] dark:bg-neutral-950"
      >
        <Page />
      </div>
      {/* Opaque, always there, never adapts to what is under it. */}
      <header className="absolute inset-x-4 top-12 z-10 rounded-t-xl bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100">
        <Nav />
      </header>
    </div>
  );
}

/* ------------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = !!useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<HeaderState>("top");
  const [inverse, setInverse] = useState(false);
  useScriptedScroll(scrollRef, tick, reduce);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const band = el.querySelector<HTMLElement>("[data-header-theme]");
    let last = el.scrollTop;
    let travel = 0; // distance moved since the direction last changed
    let frame = 0;

    const update = (): void => {
      frame = 0;
      const y = Math.max(0, el.scrollTop);
      const dy = y - last;
      last = y;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;

      const focusInside = !!headerRef.current?.contains(document.activeElement);
      setState((prev) => {
        if (y < 10) return "top";
        if (focusInside || reduce) return "scrolled";
        if (travel > 8 && y > 64) return "hidden"; // hiding needs a deliberate move
        if (travel < -4) return "scrolled"; // revealing is easier
        return prev === "top" ? "scrolled" : prev;
      });

      if (band) {
        // Rect check in scroll coordinates: is the band under the 56px bar?
        const top = band.offsetTop - y;
        setInverse(top < 40 && top + band.offsetHeight > 16);
      }
    };

    const onScroll = (): void => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  const scrolled = state !== "top";

  return (
    <div className="relative size-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
      <div
        ref={scrollRef}
        className="absolute inset-x-4 top-12 bottom-0 overflow-y-auto rounded-t-xl bg-neutral-50 smooth-shadow-ring-sm [scrollbar-width:none] dark:bg-neutral-950"
      >
        <Page />
      </div>

      {/* Clip the header to the window so "hidden" slides out of view. */}
      <div className="pointer-events-none absolute inset-x-4 top-12 bottom-0 z-10 overflow-hidden rounded-t-xl">
        <motion.header
          ref={headerRef}
          data-state={state}
          initial={false}
          animate={{ y: state === "hidden" ? "-100%" : "0%" }}
          transition={
            reduce
              ? { duration: 0 }
              : state === "hidden"
                ? { duration: 0.3, ease: [0.4, 0, 1, 1] }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
          }
          className={cn(
            "pointer-events-auto absolute inset-x-0 top-0 transition-[background-color,color,backdrop-filter] duration-300 motion-reduce:transition-none",
            !scrolled &&
              "bg-transparent text-neutral-900 dark:text-neutral-100",
            scrolled &&
              !inverse &&
              "bg-neutral-50/75 text-neutral-900 backdrop-blur-md dark:bg-neutral-950/70 dark:text-neutral-100",
            scrolled &&
              inverse &&
              "bg-neutral-900/70 text-white backdrop-blur-md dark:bg-neutral-100/75 dark:text-neutral-900",
          )}
        >
          <Nav />
          {/* Hairline: an overlay, so it never adds height. */}
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 bottom-0 h-px bg-current transition-opacity duration-300",
              scrolled ? "opacity-10" : "opacity-0",
            )}
          />
        </motion.header>
      </div>

      <span className="absolute right-3 bottom-3 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] text-neutral-600 smooth-shadow-ring-xs smooth-ring-black/10 dark:bg-neutral-900 dark:text-neutral-400">
        {state}
        {inverse && state !== "hidden" ? " · inverse" : ""}
      </span>
    </div>
  );
}

export const siteHeadersExample: SkillExample = {
  Before,
  After,
  caption:
    "The same page scrolled down, up and across a contrasting band. Scroll the pane too.",
  rules: [
    "Transparent at the top, blur and hairline once scrolled",
    "Hides after 8px down, returns after 4px up",
    "Inverts while a contrasting section is under the bar",
    "Passive listener, one rAF per frame, translate only",
  ],
  controls: ["play"],
};
