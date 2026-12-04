"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleAlert, Eye, Loader2 } from "lucide-react";
import { NyxLogo } from "@/components/global/nyx-logo";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/**
 * Four looping phases of one sign-in attempt:
 * 0 typing the email · 1 email blurred while invalid · 2 email fixed,
 * typing the password · 3 submitting.
 */
type Phase = 0 | 1 | 2 | 3;

interface FieldState {
  value: string;
  focused: boolean;
  invalid: boolean;
}

function phaseOf(tick: number): Phase {
  return (tick % 4) as Phase;
}

function fields(phase: Phase): { email: FieldState; password: FieldState } {
  return {
    email: {
      value: phase <= 1 ? "maya@acme" : "maya@acme.com",
      focused: phase === 0,
      invalid: phase === 1,
    },
    password: {
      value: phase >= 2 ? "••••••••" : "",
      focused: phase === 2,
      invalid: false,
    },
  };
}

function Caret(): React.ReactElement {
  return (
    <span
      aria-hidden
      className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-neutral-900 dark:bg-neutral-100"
    />
  );
}

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-100 px-6 dark:bg-black">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ icons */

function GoogleMark(): React.ReactElement {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9Z"
      />
    </svg>
  );
}

function AppleMark(): React.ReactElement {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden>
      <path d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.8 1.3 10.3.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.2ZM13.9 5.1c.7-.9 1.2-2.1 1.1-3.3-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.2 1.1.1 2.3-.6 3-1.5Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ Before */

function BeforeInput({
  field,
  placeholder,
}: {
  field: FieldState;
  placeholder: string;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex h-8 items-center rounded-md border bg-white px-3 text-xs dark:bg-neutral-900",
        field.invalid
          ? "border-red-500"
          : "border-neutral-300 dark:border-neutral-700",
      )}
    >
      {field.value ? (
        <span className="text-neutral-900 dark:text-neutral-100">
          {field.value}
        </span>
      ) : (
        <span className="text-neutral-400 dark:text-neutral-500">
          {placeholder}
        </span>
      )}
      {field.focused && <Caret />}
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const phase = phaseOf(tick);
  const { email, password } = fields(phase);
  const pending = phase === 3;

  return (
    <Shell>
      <div className="w-full max-w-72 rounded-lg bg-white p-5 smooth-shadow-ring-sm dark:bg-neutral-900">
        <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          Login
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-medium text-white">
          <span className="rounded-md bg-red-500 py-1.5 text-center">
            Google
          </span>
          <span className="rounded-md bg-black py-1.5 text-center">Apple</span>
        </div>
        <p className="my-2 text-center text-xs text-neutral-400">or</p>
        <div className="grid gap-2">
          <BeforeInput field={email} placeholder="Email" />
          {email.invalid && (
            <p className="-mt-1 text-xs text-red-500">Invalid input</p>
          )}
          <BeforeInput field={password} placeholder="Password" />
          <div
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-md text-xs font-medium",
              pending
                ? "bg-neutral-300 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300"
                : "bg-blue-600 text-white",
            )}
          >
            {pending ? "Loading..." : "Submit"}
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

/** Shadow-only edges: an inset hairline at rest, a crisp 1px + soft halo on focus. */
const EDGE = {
  idle: "bg-white shadow-[inset_0_0_0_1px_rgb(0_0_0/0.09),0_1px_2px_rgb(0_0_0/0.04)] dark:bg-white/[0.03] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]",
  focus:
    "bg-white shadow-[0_0_0_1px_rgb(23_23_23),0_0_0_4px_rgb(23_23_23/0.08)] dark:bg-white/[0.05] dark:shadow-[0_0_0_1px_rgb(229_229_229),0_0_0_4px_rgb(255_255_255/0.1)]",
  invalid:
    "bg-white shadow-[0_0_0_1px_rgb(239_68_68),0_0_0_4px_rgb(239_68_68/0.12)] dark:bg-red-400/[0.04] dark:shadow-[0_0_0_1px_rgb(248_113_113),0_0_0_4px_rgb(248_113_113/0.15)]",
} as const;

const SECONDARY =
  "flex h-8 items-center justify-center gap-2 rounded-lg bg-white text-xs font-medium text-neutral-800 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.09),0_1px_2px_rgb(0_0_0/0.04)] dark:bg-white/[0.03] dark:text-neutral-200 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]";

function Input({
  field,
  placeholder,
  trailing,
}: {
  field: FieldState;
  placeholder: string;
  trailing?: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex h-8 items-center rounded-lg px-3 text-xs transition-[background-color,box-shadow] duration-150",
        field.invalid ? EDGE.invalid : field.focused ? EDGE.focus : EDGE.idle,
      )}
    >
      <span className="flex min-w-0 flex-1 items-center">
        {field.value ? (
          <span className="truncate text-neutral-900 dark:text-neutral-100">
            {field.value}
          </span>
        ) : (
          <span className="truncate text-neutral-400 dark:text-neutral-500">
            {placeholder}
          </span>
        )}
        {field.focused && <Caret />}
      </span>
      {trailing}
    </div>
  );
}

function Label({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="mb-1.5 flex items-baseline justify-between text-[11px]">
      <span className="font-medium text-neutral-700 dark:text-neutral-300">
        {children}
      </span>
      {aside}
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const phase = phaseOf(tick);
  const { email, password } = fields(phase);
  const pending = phase === 3;

  return (
    <Shell>
      <div className="w-full max-w-72 rounded-2xl bg-white px-6 py-4 smooth-shadow-ring-lg smooth-ring-black/[0.06] dark:bg-neutral-950 dark:smooth-ring-white/10">
        {/* Brand tile: soft gradient, hairline, a tiny drop. */}
        <div className="mx-auto grid size-8 place-items-center rounded-[9px] bg-gradient-to-b from-white to-neutral-100 text-neutral-900 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08),0_2px_4px_rgb(0_0_0/0.06)] dark:from-neutral-800 dark:to-neutral-900 dark:text-neutral-100 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),inset_0_1px_0_rgb(255_255_255/0.08)]">
          <NyxLogo className="size-5" />
        </div>
        <p className="mt-2 text-center text-base font-semibold tracking-[-0.02em] text-neutral-900 dark:text-neutral-50">
          Welcome back
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <span className={SECONDARY}>
            <GoogleMark />
            Google
          </span>
          <span className={SECONDARY}>
            <AppleMark />
            Apple
          </span>
        </div>

        {/* Divider: hairlines that fade out toward the edges. */}
        <div className="my-2.5 flex items-center gap-3 font-mono text-[9px] tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-neutral-200 dark:to-white/10" />
          OR
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-neutral-200 dark:to-white/10" />
        </div>

        <Label>Email</Label>
        <Input field={email} placeholder="you@company.com" />
        {/* Reserved slot: the error appears without moving anything. */}
        <div className="relative h-5">
          <AnimatePresence initial={false}>
            {email.invalid && (
              <motion.p
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-0.5 flex items-center gap-1 text-[11px] text-red-600 dark:text-red-400"
              >
                <CircleAlert className="size-3 shrink-0" />
                Add the domain, like maya@acme.com
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <Label
          aside={
            <span className="text-neutral-500 dark:text-neutral-400">
              Forgot?
            </span>
          }
        >
          Password
        </Label>
        <Input
          field={password}
          placeholder="••••••••"
          trailing={
            <Eye className="size-3.5 shrink-0 text-neutral-400 dark:text-neutral-500" />
          }
        />

        {/* Primary: solid, with light pooling at the bottom edge. */}
        <div
          aria-busy={pending}
          className={cn(
            "relative mt-3.5 grid h-8 place-items-center overflow-hidden rounded-lg bg-[linear-gradient(to_bottom,rgb(10_10_10)_55%,rgb(64_64_64))] text-xs font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_1px_2px_rgb(0_0_0/0.2)] transition-opacity duration-150 dark:bg-[linear-gradient(to_bottom,rgb(250_250_250)_55%,rgb(200_200_200))] dark:text-neutral-900 dark:shadow-[inset_0_-1px_0_rgb(0_0_0/0.1)]",
            pending && "opacity-80",
          )}
        >
          <span className={pending ? "invisible" : undefined}>Sign in</span>
          {pending && (
            <Loader2 className="absolute size-3.5 animate-spin motion-reduce:animate-none" />
          )}
        </div>
      </div>
    </Shell>
  );
}

export const formsAndInputsExample: SkillExample = {
  Before,
  After,
  caption:
    "One sign-in attempt, looping: type, blur with a typo, fix it, submit.",
  rules: [
    "Visible labels; placeholders only show the format",
    "Validate on blur; the error names the fix in a reserved slot",
    "Inputs edged with shadow, not border; a focus ring you can see",
    "One solid primary; providers are quiet secondary buttons",
    "Submit keeps its size while loading",
  ],
  controls: ["play"],
};
