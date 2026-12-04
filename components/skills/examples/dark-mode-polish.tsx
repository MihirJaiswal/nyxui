"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const ROLES = ["Admin", "Editor", "Viewer"] as const;

/** Every class that differs between the naive and the polished dark UI. */
interface Look {
  floor: string;
  glow?: string;
  card: string;
  edge?: string;
  title: string;
  body: string;
  label: string;
  well: string;
  placeholder: string;
  menu: string;
  item: string;
  itemActive: string;
  check: string;
  ghost: string;
  primary: string;
}

const NAIVE: Look = {
  floor: "bg-black",
  card: "border border-neutral-600 bg-neutral-900 shadow-[0_0_24px_rgba(34,211,238,0.5)]",
  title: "font-bold text-white",
  body: "text-neutral-600",
  label: "font-bold text-white",
  // Same color as the card, gray hex border: nothing reads as recessed.
  well: "border border-neutral-600 bg-neutral-900 text-white",
  placeholder: "text-neutral-700",
  // Same color again, and a black shadow that vanishes on black.
  // eslint-disable-next-line no-restricted-syntax -- the deliberate "before"
  menu: "border border-neutral-600 bg-neutral-900 shadow-xl shadow-black",
  item: "text-white",
  itemActive: "bg-blue-600 text-white",
  check: "text-white",
  ghost: "border border-neutral-600 text-white",
  primary: "bg-blue-600 font-bold text-white",
};

const POLISHED: Look = {
  floor: "bg-neutral-950",
  glow: "bg-indigo-500/10",
  card: "border border-white/[0.08] bg-neutral-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]",
  edge: "bg-gradient-to-r from-transparent via-white/20 to-transparent",
  title: "font-medium text-neutral-100",
  body: "text-neutral-400",
  label: "text-neutral-300",
  // Recessed: darker than the card, with a faint inset hairline.
  well: "bg-black/30 text-neutral-200 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]",
  placeholder: "text-neutral-500",
  // Raised: one step lighter than the card, a white-alpha edge, a deep shadow.
  menu: "bg-neutral-800 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_0_0_1px_rgb(255_255_255/0.1),0_16px_40px_-8px_rgb(0_0_0/0.8)]",
  item: "text-neutral-300",
  itemActive: "bg-white/[0.06] text-neutral-100",
  check: "text-indigo-300",
  ghost: "text-neutral-300 hover:bg-white/5",
  primary: "bg-indigo-400 font-medium text-neutral-950",
};

function InviteDialog({
  look,
  open,
}: {
  look: Look;
  open: boolean;
}): React.ReactElement {
  const reduce = useReducedMotion();

  return (
    <div className={cn("relative w-72 rounded-2xl p-5 text-left", look.card)}>
      {look.edge && (
        <span
          aria-hidden
          className={cn("absolute inset-x-6 top-0 h-px", look.edge)}
        />
      )}
      <p className={cn("text-sm", look.title)}>Invite to workspace</p>
      <p className={cn("mt-1 text-xs", look.body)}>
        They get access to all 12 projects.
      </p>

      <div
        className={cn(
          "mt-4 flex h-9 items-center gap-2 rounded-lg px-3 text-xs",
          look.well,
        )}
      >
        <Mail className={cn("size-3.5", look.placeholder)} />
        <span className={look.placeholder}>name@company.com</span>
      </div>

      <div className="relative mt-3 flex items-center justify-between">
        <span className={cn("text-xs", look.label)}>Role</span>
        <span
          className={cn(
            "flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs",
            look.well,
          )}
        >
          Editor
          <ChevronDown className={cn("size-3.5", look.placeholder)} />
        </span>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={reduce ? false : { opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduce
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -4, scale: 0.97 }
              }
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top right" }}
              className={cn(
                "absolute top-10 -right-8 z-10 w-36 rounded-xl p-1",
                look.menu,
              )}
            >
              {ROLES.map((r) => (
                <li
                  key={r}
                  className={cn(
                    "flex h-7 items-center justify-between rounded-lg px-2.5 text-xs",
                    r === "Editor" ? look.itemActive : look.item,
                  )}
                >
                  {r}
                  {r === "Editor" && (
                    <Check className={cn("size-3.5", look.check)} />
                  )}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <span
          className={cn(
            "flex h-8 items-center rounded-lg px-3 text-xs",
            look.ghost,
          )}
        >
          Cancel
        </span>
        <span
          className={cn(
            "flex h-8 items-center rounded-lg px-3 text-xs",
            look.primary,
          )}
        >
          Send invite
        </span>
      </div>
    </div>
  );
}

/** Light pages get a framed dark canvas; dark pages use the pane itself. */
function Canvas({
  look,
  children,
}: {
  look: Look;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="size-full bg-neutral-100 p-3 dark:bg-transparent dark:p-0">
      <div
        className={cn(
          "relative flex size-full items-center justify-center overflow-hidden rounded-lg p-6 dark:rounded-none",
          look.floor,
        )}
      >
        {look.glow && (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl",
              look.glow,
            )}
          />
        )}
        {children}
      </div>
    </div>
  );
}

/** The menu is open on two of every four ticks. */
const isOpen = (tick: number): boolean => tick % 4 >= 1 && tick % 4 <= 2;

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Canvas look={NAIVE}>
      <InviteDialog look={NAIVE} open={isOpen(tick)} />
    </Canvas>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return (
    <Canvas look={POLISHED}>
      <InviteDialog look={POLISHED} open={isOpen(tick)} />
    </Canvas>
  );
}

export const darkModePolishExample: SkillExample = {
  Before,
  After,
  caption:
    "The same invite dialog on a dark app, with its role menu opening and closing.",
  rules: [
    "Surfaces get lighter as they rise: floor 950, card 900, menu 800",
    "Inputs recess below the card instead of matching it",
    "White-alpha hairlines and a lit top edge, never gray hex borders",
    "A calmer accent with dark text on it; meta text passes 4.5:1",
  ],
  controls: ["play"],
};
