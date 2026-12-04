"use client";

import { useState } from "react";
import { ArrowDown, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

type Status = "paid" | "pending" | "overdue" | "draft";

const ROWS: ReadonlyArray<{
  id: string;
  customer: string;
  email: string;
  status: Status;
  date: string;
  amount: number;
}> = [
  {
    id: "INV-0142",
    customer: "Northwind Studio",
    email: "billing@northwind.studio",
    status: "paid",
    date: "Mar 04, 2026",
    amount: 1200,
  },
  {
    id: "INV-0141",
    customer: "Acme Logistics",
    email: "ap@acmelogistics.com",
    status: "pending",
    date: "Mar 02, 2026",
    amount: 85.5,
  },
  {
    id: "INV-0140",
    customer: "Halcyon Health",
    email: "finance@halcyonhealth.org",
    status: "overdue",
    date: "Feb 21, 2026",
    amount: 12430,
  },
  {
    id: "INV-0139",
    customer: "Pinecrest Labs",
    email: "ops@pinecrestlabs.io",
    status: "paid",
    date: "Feb 18, 2026",
    amount: 640,
  },
  {
    id: "INV-0138",
    customer: "Orbit Coffee Co.",
    email: "hello@orbitcoffee.co",
    status: "draft",
    date: "Feb 11, 2026",
    amount: 2075.25,
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

const BEFORE_BADGE: Record<Status, string> = {
  paid: "bg-green-500",
  pending: "bg-yellow-500",
  overdue: "bg-red-600",
  draft: "bg-gray-500",
};

const AFTER_BADGE: Record<Status, string> = {
  paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  overdue: "bg-red-500/10 text-red-700 dark:text-red-400",
  draft: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400",
};

function Before(): React.ReactElement {
  return (
    <div className="@container relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-4 pt-8 dark:bg-neutral-950">
      <table className="w-full max-w-lg border-collapse border border-neutral-300 text-center text-[11px] text-neutral-800 dark:border-neutral-700 dark:text-neutral-200">
        <thead className="bg-neutral-200 dark:bg-neutral-800">
          <tr>
            {["Invoice", "Customer", "Status", "Date", "Amount"].map((h) => (
              <th
                key={h}
                className={cn(
                  "border border-neutral-300 px-2 py-2 font-bold uppercase dark:border-neutral-700",
                  h === "Date" && "hidden @sm:table-cell",
                  h === "Invoice" && "hidden @xs:table-cell",
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-neutral-900">
          {ROWS.map((r) => (
            <tr key={r.id}>
              <td className="hidden border border-neutral-300 px-2 py-2 @xs:table-cell dark:border-neutral-700">
                {r.id}
              </td>
              <td className="border border-neutral-300 px-2 py-2 dark:border-neutral-700">
                {r.customer}
              </td>
              <td className="border border-neutral-300 px-2 py-2 dark:border-neutral-700">
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[9px] font-bold text-white uppercase",
                    BEFORE_BADGE[r.status],
                  )}
                >
                  {r.status}
                </span>
              </td>
              <td className="hidden border border-neutral-300 px-2 py-2 @sm:table-cell dark:border-neutral-700">
                {r.date}
              </td>
              <td className="border border-neutral-300 px-2 py-2 dark:border-neutral-700">
                ${r.amount.toLocaleString("en-US")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The After table is sorted by its Amount column, as its header claims. */
const BY_AMOUNT = [...ROWS].sort((a, b) => b.amount - a.amount);

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? tick % ROWS.length;

  return (
    <div className="@container relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-4 pt-8 dark:bg-neutral-950">
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900 dark:smooth-ring-white/10">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-neutral-200 text-left text-[10px] text-neutral-500 dark:border-white/10 dark:text-neutral-400">
              <th
                scope="col"
                className="hidden py-2 pr-2 pl-3 font-medium @xs:table-cell"
              >
                Invoice
              </th>
              <th scope="col" className="py-2 pr-2 pl-3 font-medium @xs:pl-2">
                Customer
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                Status
              </th>
              <th
                scope="col"
                className="hidden px-2 py-2 font-medium @sm:table-cell"
              >
                Date
              </th>
              <th
                scope="col"
                aria-sort="descending"
                className="px-2 py-2 text-right font-medium text-neutral-800 dark:text-neutral-200"
              >
                <span className="inline-flex items-center gap-0.5">
                  Amount
                  <ArrowDown className="size-2.5" />
                </span>
              </th>
              <th scope="col" className="w-7 pr-2">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-white/5">
            {BY_AMOUNT.map((r, i) => (
              <tr
                key={r.id}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  "transition-colors duration-100 focus-within:bg-neutral-50 dark:focus-within:bg-white/[0.03]",
                  i === active && "bg-neutral-50 dark:bg-white/[0.03]",
                )}
              >
                <td className="hidden py-2 pr-2 pl-3 font-mono text-[10px] text-neutral-500 @xs:table-cell dark:text-neutral-400">
                  {r.id}
                </td>
                <td className="max-w-28 py-2 pr-2 pl-3 @xs:pl-2">
                  <span
                    className="block truncate text-neutral-900 dark:text-neutral-100"
                    title={r.customer}
                  >
                    {r.customer}
                  </span>
                  <span
                    className="block truncate text-[10px] text-neutral-500 dark:text-neutral-500"
                    title={r.email}
                  >
                    {r.email}
                  </span>
                </td>
                <td className="px-2 py-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium capitalize",
                      AFTER_BADGE[r.status],
                    )}
                  >
                    <span className="size-1 rounded-full bg-current" />
                    {r.status}
                  </span>
                </td>
                <td className="hidden px-2 py-2 whitespace-nowrap text-neutral-500 @sm:table-cell dark:text-neutral-400">
                  {r.date}
                </td>
                <td className="px-2 py-2 text-right text-neutral-900 tabular-nums dark:text-neutral-100">
                  {currency.format(r.amount)}
                </td>
                <td className="pr-2">
                  <button
                    type="button"
                    aria-label={`Actions for ${r.id}`}
                    className={cn(
                      "flex size-5 items-center justify-center rounded text-neutral-500 outline-none transition-opacity duration-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-neutral-400",
                      i === active ? "opacity-100" : "opacity-0",
                    )}
                  >
                    <MoreHorizontal className="size-3.5" aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const dataTablesExample: SkillExample = {
  Before,
  After,
  caption:
    "An invoices table. Same rows, same columns; hover a row in the right pane.",
  rules: [
    "Text left, numbers right with tabular-nums and fixed precision",
    "Horizontal dividers only, one container edge, no grid",
    "Badges tinted at 10%, sentence case, never solid fills",
    "Row actions appear on hover and focus, last column",
  ],
  controls: ["play"],
};
