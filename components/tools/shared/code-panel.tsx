"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { Segmented } from "./controls";
import { ToolCard } from "./layout";

/** Copies text, toasts the result, and reports `copied` for ~1.5s. */
export function useCopy(): {
  copy: (text: string) => Promise<void>;
  copied: boolean;
} {
  const t = useT().tools.shared;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success(t.copied);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1500);
      } catch {
        toast.error(t.copyFailed);
      }
    },
    [t.copied, t.copyFailed],
  );

  return { copy, copied };
}

interface CopyButtonProps {
  text: string;
  /** Accessible name; defaults to "Copy". */
  label?: string;
  /** Show the label next to the icon. */
  showLabel?: boolean;
  className?: string;
}

/** Icon button that copies `text` and morphs into a check mark. */
export function CopyButton({
  text,
  label,
  showLabel,
  className,
}: CopyButtonProps): React.ReactElement {
  const t = useT().tools.shared;
  const { copy, copied } = useCopy();
  const reduce = useReducedMotion();
  const name = label ?? t.copy;
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={name}
      title={name}
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        !showLabel && "w-7 px-0",
        className,
      )}
    >
      <span className="relative inline-flex size-3.5">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "check" : "copy"}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0"
          >
            {copied ? (
              <Check className="size-3.5 text-emerald-500" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel ? <span>{name}</span> : null}
    </button>
  );
}

export interface CodeTab {
  id: string;
  /** Tab label, e.g. "CSS", "Tailwind", "React". */
  label: string;
  code: string;
}

interface CodePanelProps {
  tabs: readonly CodeTab[];
  className?: string;
  /** Extra controls in the header, left of the copy button. */
  actions?: React.ReactNode;
  /** Text under the code, e.g. a caveat about the export. */
  note?: React.ReactNode;
}

/** Lines shown before the panel offers "Show all". */
const CLAMP_LINES = 16;

/** Tabbed, highlighted, copyable code output used by every tool. */
export function CodePanel({
  tabs,
  className,
  actions,
  note,
}: CodePanelProps): React.ReactElement {
  const t = useT().tools.shared;
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const [expanded, setExpanded] = useState(false);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];
  const code = current?.code ?? "";
  const lineCount = code.split("\n").length;
  const clamped = lineCount > CLAMP_LINES && !expanded;

  return (
    <ToolCard className={cn("flex flex-col overflow-hidden", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-2 py-1.5">
        <div className="flex min-w-0 items-center gap-2 pl-2">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {t.code}
          </h2>
          {tabs.length > 1 ? (
            <Segmented
              label={t.code}
              value={current?.id ?? ""}
              onChange={setActive}
              options={tabs.map((tab) => ({ value: tab.id, label: tab.label }))}
              fit
            />
          ) : null}
        </div>
        <div className="flex items-center gap-1">
          <span className="hidden px-1 font-mono text-[10px] tabular-nums text-muted-foreground sm:inline">
            {format(t.lines, { count: lineCount })}
          </span>
          {actions}
          {current ? (
            <CopyButton text={code} label={t.copyCode} showLabel />
          ) : null}
        </div>
      </div>
      <div className="relative">
        <pre
          className={cn(
            "overflow-auto p-4 font-mono text-xs leading-relaxed text-foreground/85 selection:bg-brand/30 scrollbar-no",
            clamped ? "max-h-80 overflow-y-hidden" : "max-h-[70vh]",
          )}
        >
          <code>
            <Highlighted code={code} />
          </code>
        </pre>
        {lineCount > CLAMP_LINES ? (
          <div
            className={cn(
              "flex justify-center pb-3",
              clamped &&
                "absolute inset-x-0 bottom-0 bg-linear-to-t from-card via-card/90 to-transparent pt-12 dark:from-neutral-900 dark:via-neutral-900/90",
            )}
          >
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-muted px-3 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800"
            >
              <ChevronDown
                aria-hidden
                className={cn(
                  "size-3.5 transition-transform motion-reduce:transition-none",
                  expanded && "rotate-180",
                )}
              />
              {expanded ? t.showLess : t.showMore}
            </button>
          </div>
        ) : null}
      </div>
      {note ? (
        <p className="border-t border-border/60 px-4 py-2.5 text-xs leading-5 text-muted-foreground">
          {note}
        </p>
      ) : null}
    </ToolCard>
  );
}

type TokenKind =
  | "comment"
  | "string"
  | "hex"
  | "number"
  | "keyword"
  | "property"
  | "tag"
  | "fn"
  | "plain";

const TOKEN_CLASS: Record<Exclude<TokenKind, "plain" | "hex">, string> = {
  comment: "text-muted-foreground/70 italic",
  string: "text-emerald-700 dark:text-emerald-300",
  number: "text-orange-700 dark:text-orange-300",
  keyword: "text-violet-700 dark:text-violet-300",
  property: "text-sky-700 dark:text-sky-300",
  tag: "text-rose-700 dark:text-rose-300",
  fn: "text-amber-700 dark:text-amber-200",
};

/**
 * One pass over CSS, JSX/TS, SVG and Tailwind output. Order matters: the
 * first alternative that matches at a position wins.
 */
const TOKEN_RE = new RegExp(
  [
    "(?<comment>\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|<!--[\\s\\S]*?-->)",
    "(?<string>\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)",
    "(?<hex>#[0-9a-fA-F]{8}\\b|#[0-9a-fA-F]{6}\\b|#[0-9a-fA-F]{3,4}\\b)",
    "(?<tag><\\/?[A-Za-z][\\w.:-]*|\\/?>)",
    "(?<keyword>\\b(?:import|export|from|const|let|var|function|return|default|if|else|new|type|interface|extends|as|useEffect|useRef|useState)\\b|@[a-z-]+)",
    "(?<property>--[\\w-]+|\\b[a-z-]+(?=\\s*:(?!:)))",
    "(?<fn>\\b[a-zA-Z-]+(?=\\())",
    "(?<number>-?\\b\\d*\\.?\\d+(?:px|%|deg|rem|em|ms|s|vh|vw|fr|turn)?(?![\\w.]))",
  ].join("|"),
  "g",
);

interface Token {
  kind: TokenKind;
  text: string;
}

function tokenize(code: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN_RE)) {
    const index = m.index ?? 0;
    if (index > last)
      out.push({ kind: "plain", text: code.slice(last, index) });
    const groups = m.groups ?? {};
    const kind = (Object.keys(groups).find((k) => groups[k] !== undefined) ??
      "plain") as TokenKind;
    out.push({ kind, text: m[0] });
    last = index + m[0].length;
  }
  if (last < code.length) out.push({ kind: "plain", text: code.slice(last) });
  return out;
}

/** Syntax-tinted code with a tiny swatch before every hex colour. */
function Highlighted({ code }: { code: string }): React.ReactElement {
  const tokens = useMemo(() => tokenize(code), [code]);
  return (
    <>
      {tokens.map((token, i) => {
        if (token.kind === "plain") return token.text;
        if (token.kind === "hex") {
          return (
            <span key={i} className="text-orange-700 dark:text-orange-300">
              <span
                aria-hidden
                className="mr-1 inline-block size-2.5 translate-y-px rounded-[3px] shadow-[inset_0_0_0_1px_rgba(128,128,128,0.4)]"
                style={{ backgroundColor: token.text }}
              />
              {token.text}
            </span>
          );
        }
        return (
          <span key={i} className={TOKEN_CLASS[token.kind]}>
            {token.text}
          </span>
        );
      })}
    </>
  );
}
