"use client";

import { useId, useState } from "react";
import Link from "@/components/i18n/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Star,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  LockIcon,
} from "lucide-react";
import { useProAccess } from "@/components/providers/pro-access-provider";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import type { SkillInstallOption } from "@/lib/skills";
import { cn } from "@/lib/utils";
import { PRO_URL } from "@/registry/Data";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { useProSkill } from "./use-pro-skill";

interface SkillInstallProps {
  slug: string;
  options: SkillInstallOption[];
  className?: string;
  /** The SKILL.md of a free skill: no sign-in, no token, ready immediately. */
  freeRaw?: string;
}

/** Small pill action under the install command. */
const NOTE_ACTION =
  "inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-foreground/[0.06] px-3 text-xs font-medium text-foreground transition-colors hover:bg-foreground/[0.1] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none";

const ICON_ACTION =
  "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40";

/**
 * Install: scope switch, one-line command, and two quiet file actions.
 * Pro-gated: the command carries a short-lived install token, so it only
 * exists for signed-in customers with an active plan.
 */
export function SkillInstall({
  slug,
  options,
  className,
  freeRaw,
}: SkillInstallProps): React.ReactElement {
  const copy = useT().skills.install;
  const free = freeRaw !== undefined;
  const [activeId, setActiveId] = useState(options[0]?.id);
  const active = options.find((o) => o.id === activeId) ?? options[0];
  const command = useCopyToClipboard();
  const file = useCopyToClipboard();
  const reduce = useReducedMotion();
  const pillId = useId();
  const { state, retry } = useProSkill(slug, !free);
  const { user } = useProAccess();
  const ready = free
    ? { raw: freeRaw, token: "" }
    : state.status === "ready"
      ? state.data
      : null;
  const locked =
    !free && (state.status === "locked" || state.status === "error");
  // A network or backend error is not a missing plan: don't send them to buy.
  const failed =
    state.status === "error" &&
    state.reason !== "no_plan" &&
    state.reason !== "signin";

  // Quoted, since `?` is a glob character in zsh. Free skills need no token.
  const tokenQuery = ready ? `?t=${ready.token}` : "?t=";
  const fullCommand = !active
    ? ""
    : free
      ? `${active.parts.tool} ${active.parts.url} ${active.parts.pipe}`
      : `${active.parts.tool} "${active.parts.url}${tokenQuery}" ${active.parts.pipe}`;

  const download = (): void => {
    if (!ready) return;
    const url = URL.createObjectURL(
      new Blob([ready.raw], { type: "text/markdown" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}-SKILL.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={cn("min-w-0", className)}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={copy.scopeAriaLabel}
          className="flex rounded-lg bg-foreground/5 p-0.5"
        >
          {options.map((option) => {
            const selected = option.id === active?.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={selected}
                title={`${format(copy.savesTo, { path: option.path })} ${option.hint}`}
                onClick={() => setActiveId(option.id)}
                className={cn(
                  "relative rounded-md px-2.5 py-1 text-xs transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={pillId}
                    className="absolute inset-0 rounded-md bg-foreground/10"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 36 }
                    }
                  />
                )}
                <span className="relative">{option.label}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => ready && file.copy(ready.raw)}
            disabled={!ready}
            aria-label={copy.copyFileAriaLabel}
            title={ready ? copy.copyFileTitle : copy.proOnly}
            className={ICON_ACTION}
          >
            {file.hasCopied ? (
              <CheckIcon className="size-4 text-brand" />
            ) : (
              <FileTextIcon className="size-4" />
            )}
          </button>
          <button
            type="button"
            onClick={download}
            disabled={!ready}
            aria-label={copy.downloadAriaLabel}
            title={ready ? copy.downloadTitle : copy.proOnly}
            className={ICON_ACTION}
          >
            <DownloadIcon className="size-4" />
          </button>
        </div>
      </div>

      {active && (
        <div className="flex h-11 items-stretch overflow-hidden rounded-lg bg-white smooth-shadow-ring-sm dark:bg-neutral-950">
          <div className="flex min-w-0 flex-1 items-center overflow-x-auto px-3.5 [mask-image:linear-gradient(to_right,black_82%,transparent)] [scrollbar-width:none] sm:[mask-image:none]">
            <code
              className={cn(
                "font-mono text-[13px] whitespace-nowrap transition-opacity",
                !ready && "opacity-60",
              )}
              title={format(copy.savesTo, { path: active.path })}
            >
              <span className="select-none text-neutral-400 dark:text-neutral-600">
                ${" "}
              </span>
              <span className="text-neutral-500 dark:text-neutral-500">
                {active.parts.tool}
              </span>{" "}
              <span className="text-neutral-900 dark:text-neutral-100">
                {active.parts.url}
              </span>
              {!free && (
                <span className="text-neutral-400 dark:text-neutral-600">
                  ?t={ready ? "••••••" : "pro"}
                </span>
              )}{" "}
              <span className="text-brand">{active.parts.pipe}</span>
            </code>
          </div>
          {ready ? (
            <button
              type="button"
              onClick={() => command.copy(fullCommand)}
              aria-label={copy.copyCommandAriaLabel}
              title={free ? copy.copyCommandTitle : copy.tokenExpiryTitle}
              className="flex w-11 shrink-0 items-center justify-center border-l border-black/5 text-neutral-500 transition-colors hover:bg-black/5 hover:text-neutral-900 focus-visible:bg-black/5 focus-visible:outline-none dark:border-white/5 dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-neutral-100 dark:focus-visible:bg-white/5"
            >
              {command.hasCopied ? (
                <CheckIcon className="size-4 text-brand" />
              ) : (
                <CopyIcon className="size-4" />
              )}
            </button>
          ) : (
            <Link
              href={PRO_URL}
              prefetch={false}
              aria-disabled={!locked}
              className={cn(
                "flex shrink-0 items-center gap-1.5 border-l border-black/5 px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-none dark:border-white/5 dark:hover:bg-white/5",
                !locked && "pointer-events-none text-muted-foreground",
              )}
            >
              <LockIcon className="size-3.5 text-brand" />
              {copy.proButton}
            </Link>
          )}
        </div>
      )}

      {locked && (
        <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="flex min-w-0 items-center gap-1.5">
            <Star
              aria-hidden
              className="size-3 shrink-0 fill-brand text-brand"
            />
            <span className="truncate">
              {user && failed
                ? copy.loadFailed
                : user
                  ? format(copy.noPlan, { email: user.email ?? "" })
                  : copy.includedWithPro}
            </span>
          </p>
          {user && failed ? (
            <button type="button" onClick={retry} className={NOTE_ACTION}>
              {copy.tryAgain}
            </button>
          ) : user ? (
            <Link href={PRO_URL} prefetch={false} className={NOTE_ACTION}>
              {copy.getPro}
              <ArrowRight aria-hidden className="size-3" />
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
