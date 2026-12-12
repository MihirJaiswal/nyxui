"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

interface ToolWorkspaceProps {
  /** The big stage, top-left. */
  preview: React.ReactNode;
  /** The control panel: a sticky column on the right from lg up. */
  controls: React.ReactNode;
  /** Generated code, directly under the preview so output sits next to input. */
  code?: React.ReactNode;
  /** Further rows under the code: presets, saved items, examples. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * The studio layout shared by every tool. From lg up the preview and the
 * control panel sit side by side at the same height: the preview sets it
 * and the panel scrolls inside it, so every control is reachable without
 * scrolling the preview away. Code and the extra rows run full width
 * below. Below lg everything stacks in reading order: preview, controls,
 * code, extras.
 */
export function ToolWorkspace({
  preview,
  controls,
  code,
  children,
  className,
}: ToolWorkspaceProps): React.ReactElement {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_23rem] xl:grid-cols-[minmax(0,1fr)_25rem]",
        className,
      )}
    >
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">{preview}</div>
      <div className="relative min-w-0 lg:col-start-2 lg:row-start-1">
        <div className="lg:absolute lg:inset-0">{controls}</div>
      </div>
      {code ? (
        <div className="min-w-0 lg:col-span-2 lg:row-start-2">{code}</div>
      ) : null}
      {children ? (
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2 lg:row-start-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** Elevated card used for the control panel and the rows below the preview. */
export function ToolCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card text-card-foreground smooth-shadow-ring-sm dark:bg-neutral-900/60",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface ControlPanelProps {
  title: string;
  /** Buttons on the right of the title bar (reset, randomize…). */
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * The right-hand panel: a title bar and a stack of sections. From lg up it
 * is exactly as tall as the preview and its sections scroll inside it.
 */
export function ControlPanel({
  title,
  actions,
  children,
  className,
}: ControlPanelProps): React.ReactElement {
  return (
    <ToolCard
      className={cn("flex flex-col overflow-hidden lg:h-full", className)}
    >
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border/60 px-4">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {title}
        </h2>
        {actions ? (
          <div className="-mr-1.5 flex items-center gap-0.5">{actions}</div>
        ) : null}
      </div>
      <div className="flex min-h-0 flex-1 flex-col divide-y divide-border/60 overflow-y-auto scrollbar-no">
        {children}
      </div>
    </ToolCard>
  );
}

/**
 * Animated open/close of a section body; instant under reduced motion.
 * Clips only while the height animates, so focus rings and hover scales
 * inside an open section aren't cut off.
 */
function Collapse({
  open,
  id,
  children,
}: {
  open: boolean;
  id: string;
  children: React.ReactNode;
}): React.ReactElement {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={id}
          key="body"
          initial={
            reduce ? false : { height: 0, opacity: 0, overflow: "hidden" }
          }
          animate={{
            height: "auto",
            opacity: 1,
            transitionEnd: { overflow: "visible" },
          }}
          exit={
            reduce ? undefined : { height: 0, opacity: 0, overflow: "hidden" }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface SectionHeaderProps {
  title: string;
  open: boolean;
  onToggle: () => void;
  controls: string;
  actions?: React.ReactNode;
  /** Small count or hint after the title. */
  meta?: React.ReactNode;
  variant: "panel" | "row";
}

function SectionHeader({
  title,
  open,
  onToggle,
  controls,
  actions,
  meta,
  variant,
}: SectionHeaderProps): React.ReactElement {
  const t = useT().tools.shared;
  return (
    <div className="flex min-h-7 items-center justify-between gap-2">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={controls}
        title={open ? t.collapse : t.expand}
        className="group -ml-1 flex min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground motion-reduce:transition-none",
            !open && "-rotate-90",
          )}
        />
        <span
          className={cn(
            "truncate",
            variant === "panel"
              ? "text-xs font-medium text-foreground"
              : "font-mono text-[11px] uppercase tracking-widest text-muted-foreground group-hover:text-foreground",
          )}
        >
          {title}
        </span>
        {meta ? (
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
            {meta}
          </span>
        ) : null}
      </button>
      {actions && open ? (
        <div className="flex items-center gap-1">{actions}</div>
      ) : null}
    </div>
  );
}

interface ControlSectionProps {
  title?: string;
  actions?: React.ReactNode;
  /** Small count or hint after the title. */
  meta?: React.ReactNode;
  /** Start collapsed. Sections with a title can always be toggled. */
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

/** One labelled, collapsible group inside the control panel. */
export function ControlSection({
  title,
  actions,
  meta,
  defaultOpen = true,
  children,
  className,
}: ControlSectionProps): React.ReactElement {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  if (!title) {
    return (
      <section className={cn("flex flex-col gap-2.5 p-4", className)}>
        {actions ? (
          <div className="flex items-center justify-end gap-1">{actions}</div>
        ) : null}
        {children}
      </section>
    );
  }
  return (
    <section className="px-4 py-3">
      <SectionHeader
        title={title}
        open={open}
        onToggle={() => setOpen((o) => !o)}
        controls={id}
        actions={actions}
        meta={meta}
        variant="panel"
      />
      <Collapse open={open} id={id}>
        <div className={cn("flex flex-col gap-2.5 pt-3 pb-1", className)}>
          {children}
        </div>
      </Collapse>
    </section>
  );
}

interface ToolSectionProps {
  title: string;
  actions?: React.ReactNode;
  /** Small count or hint after the title. */
  meta?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

/** A collapsible row under the preview (presets, saved items, examples). */
export function ToolSection({
  title,
  actions,
  meta,
  defaultOpen = true,
  children,
  className,
}: ToolSectionProps): React.ReactElement {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <ToolCard className="px-4 py-3">
      <SectionHeader
        title={title}
        open={open}
        onToggle={() => setOpen((o) => !o)}
        controls={id}
        actions={actions}
        meta={meta}
        variant="row"
      />
      <Collapse open={open} id={id}>
        <div className={cn("pt-3 pb-1", className)}>{children}</div>
      </Collapse>
    </ToolCard>
  );
}

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name, also shown as the native tooltip. */
  label: string;
  active?: boolean;
}

/** Small square ghost button for toolbars. */
export function IconButton({
  label,
  active,
  className,
  children,
  ...props
}: IconButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5",
        active && "bg-muted text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface ToolButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "ghost";
}

/** Text button sized for the control panel. */
export function ToolButton({
  variant = "default",
  className,
  children,
  ...props
}: ToolButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5",
        variant === "default" &&
          "bg-muted text-foreground hover:bg-muted/70 dark:bg-neutral-800 dark:hover:bg-neutral-700",
        variant === "primary" &&
          "bg-foreground text-background hover:bg-foreground/90",
        variant === "ghost" &&
          "text-muted-foreground hover:bg-muted hover:text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
