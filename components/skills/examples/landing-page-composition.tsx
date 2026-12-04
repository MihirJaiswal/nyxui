"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SkillExample } from "./types";

function Before(): React.ReactElement {
  return (
    <div className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-white px-6 text-center dark:bg-neutral-950">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-gradient-to-tr from-purple-500 via-blue-500 to-pink-500 opacity-60 blur-2xl"
      />
      <h3 className="relative text-2xl font-bold text-neutral-900 dark:text-white">
        The Future of Productivity Is Here
      </h3>
      <p className="relative mt-3 max-w-sm text-xs text-neutral-600 dark:text-neutral-400">
        Our innovative platform empowers teams to achieve more with cutting-edge
        solutions designed for the modern workplace.
      </p>
      <div className="relative mt-5 flex flex-wrap items-center justify-center gap-2">
        {["Get Started", "Learn More", "Contact Sales"].map((label, i) => (
          <span
            key={label}
            className={cn(
              "rounded-md px-3 py-1.5 text-[11px] font-semibold text-white",
              i === 0 && "bg-blue-600",
              i === 1 && "bg-purple-600",
              i === 2 && "bg-neutral-700",
            )}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

const INVOICES = [
  { client: "Northwind Studio", amount: "$5,112.40", status: "Paid" },
  { client: "Juniper & Co", amount: "$2,480.00", status: "Paid" },
  { client: "Atlas Robotics", amount: "$9,950.00", status: "Reminded" },
  { client: "Fernhill", amount: "$760.00", status: "Sent" },
] as const;

const STATUS: Record<(typeof INVOICES)[number]["status"], string> = {
  Paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Reminded: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Sent: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400",
};

/** The product as a wide app window, cropped by the bottom of the hero. */
function AppWindow(): React.ReactElement {
  return (
    <div className="overflow-hidden rounded-t-xl bg-white smooth-shadow-ring-xl smooth-ring-black/[0.07] dark:bg-neutral-900 dark:smooth-ring-white/10">
      <div className="flex h-6 items-center gap-1 border-b border-neutral-100 px-2.5 dark:border-white/5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-neutral-200 dark:bg-white/15"
          />
        ))}
      </div>
      <div className="flex">
        <div className="hidden w-24 shrink-0 flex-col gap-1 border-r border-neutral-100 p-2 text-[9px] text-neutral-500 @md:flex dark:border-white/5 dark:text-neutral-400">
          <span className="rounded-md bg-neutral-100 px-1.5 py-1 font-medium text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-100">
            Invoices
          </span>
          <span className="px-1.5 py-1">Clients</span>
          <span className="px-1.5 py-1">Reminders</span>
        </div>
        <div className="min-w-0 flex-1 p-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[9px] text-neutral-500 dark:text-neutral-400">
                Paid this month
              </p>
              <p className="text-base leading-5 font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-neutral-50">
                $48,210
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
              avg. 3 days to paid
            </span>
          </div>
          <div className="mt-2.5 divide-y divide-neutral-100 dark:divide-white/5">
            {INVOICES.map((inv) => (
              <div
                key={inv.client}
                className="flex items-center gap-2 py-1.5 text-[10px]"
              >
                <span className="min-w-0 flex-1 truncate text-neutral-800 dark:text-neutral-200">
                  {inv.client}
                </span>
                <span className="text-neutral-500 tabular-nums dark:text-neutral-400">
                  {inv.amount}
                </span>
                <span
                  className={cn(
                    "w-14 rounded-full py-0.5 text-center text-[9px] font-medium",
                    STATUS[inv.status],
                  )}
                >
                  {inv.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function After(): React.ReactElement {
  return (
    <div className="@container relative flex size-full flex-col items-center overflow-hidden bg-white pt-9 text-center dark:bg-neutral-950">
      <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] text-neutral-600 dark:bg-white/[0.06] dark:text-neutral-300">
        New: automatic reminders
        <ArrowRight className="size-2.5" />
      </span>
      <h3 className="mt-3 max-w-[16ch] px-6 text-[30px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-neutral-900 dark:text-neutral-50">
        Get paid in days, not weeks
      </h3>
      <p className="mt-2.5 max-w-[38ch] px-6 text-xs leading-[1.55] text-pretty text-neutral-500 dark:text-neutral-400">
        Invoices that send, follow up and reconcile themselves.
      </p>
      <div className="mt-4 flex items-center gap-1.5">
        <span className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-[11px] font-medium text-white dark:bg-white dark:text-neutral-900">
          Start free
        </span>
        <span className="rounded-lg px-3.5 py-1.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-300">
          See a demo
        </span>
      </div>

      {/* The product, wider than the copy and cut by the fold. */}
      <div className="relative mt-7 w-[88%] max-w-[30rem] flex-1">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-6 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-400/15"
        />
        <div className="relative">
          <AppWindow />
        </div>
      </div>
    </div>
  );
}

export const landingPageCompositionExample: SkillExample = {
  Before,
  After,
  caption: "A landing hero, shrunk to fit. Same slot, different composition.",
  rules: [
    "Headline is a concrete outcome in under 8 words",
    "One filled primary CTA, one ghost secondary, never three",
    "The visual is the real product, wider than the copy, cut by the fold",
    "One idea per hero: copy, action, product. Nothing else competes",
  ],
  controls: [],
};
