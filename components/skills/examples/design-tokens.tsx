"use client";

import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const VARIANTS = ["primary", "secondary", "danger"] as const;
const STATES = ["default", "hover", "pressed", "disabled"] as const;
type Variant = (typeof VARIANTS)[number];
type State = (typeof STATES)[number];
type Theme = "light" | "dark";

const LABELS: Record<Variant, string> = {
  primary: "Save",
  secondary: "Cancel",
  danger: "Delete",
};

type Swatch = Readonly<{
  bg: string;
  fg: string;
  border?: string;
  opacity?: number;
}>;
type Matrix = Record<Variant, Record<State, Swatch>>;

/* ------------------------------------------------------------------ */
/* Before: values hand-picked per button, never designed for dark mode */
/* ------------------------------------------------------------------ */

const HANDPICKED: Matrix = {
  primary: {
    default: { bg: "#2563eb", fg: "#ffffff" },
    hover: { bg: "#3b82f6", fg: "#ffffff" }, // lighter on hover
    pressed: { bg: "#1e40af", fg: "#ffffff" },
    disabled: { bg: "#2563eb", fg: "#ffffff", opacity: 0.5 },
  },
  secondary: {
    default: { bg: "#ffffff", fg: "#374151", border: "#d1d5db" },
    hover: { bg: "#f3f4f6", fg: "#374151", border: "#d1d5db" },
    pressed: { bg: "#ffffff", fg: "#374151", border: "#9ca3af" },
    disabled: { bg: "#ffffff", fg: "#374151", border: "#d1d5db" }, // forgotten
  },
  danger: {
    default: { bg: "#ef4444", fg: "#ffffff" },
    hover: { bg: "#b91c1c", fg: "#ffffff" }, // darker on hover, unlike primary
    pressed: { bg: "#7f1d1d", fg: "#ffffff" },
    disabled: { bg: "#fca5a5", fg: "#ffffff" },
  },
};

/* ------------------------------------------------------------------ */
/* After: semantic tokens per theme, one typed component matrix        */
/* ------------------------------------------------------------------ */

type Semantic = Readonly<{
  surface: string;
  fg: string;
  muted: string;
  border: string;
  subtle: string;
  accent: string;
  accentHover: string;
  accentPressed: string;
  accentFg: string;
  danger: string;
  dangerHover: string;
  dangerPressed: string;
  hoverTint: string;
  pressTint: string;
}>;

const SEMANTIC: Record<Theme, Semantic> = {
  light: {
    surface: "oklch(0.985 0.002 260)",
    fg: "oklch(0.21 0.006 260)",
    muted: "oklch(0.55 0.01 260)",
    border: "oklch(0.9 0.004 260)",
    subtle: "oklch(0.94 0.003 260)",
    accent: "oklch(0.55 0.2 255)",
    accentHover: "oklch(0.5 0.2 255)",
    accentPressed: "oklch(0.46 0.19 255)",
    accentFg: "oklch(0.99 0 0)",
    danger: "oklch(0.56 0.22 25)",
    dangerHover: "oklch(0.51 0.21 25)",
    dangerPressed: "oklch(0.47 0.2 25)",
    hoverTint: "oklch(0.21 0.006 260 / 0.05)",
    pressTint: "oklch(0.21 0.006 260 / 0.09)",
  },
  dark: {
    surface: "oklch(0.17 0.005 260)",
    fg: "oklch(0.96 0.003 260)",
    muted: "oklch(0.62 0.01 260)",
    border: "oklch(1 0 0 / 0.12)",
    subtle: "oklch(1 0 0 / 0.07)",
    accent: "oklch(0.68 0.16 255)",
    accentHover: "oklch(0.73 0.14 255)",
    accentPressed: "oklch(0.64 0.16 255)",
    accentFg: "oklch(0.17 0.005 260)",
    danger: "oklch(0.66 0.19 25)",
    dangerHover: "oklch(0.71 0.17 25)",
    dangerPressed: "oklch(0.62 0.19 25)",
    hoverTint: "oklch(1 0 0 / 0.06)",
    pressTint: "oklch(1 0 0 / 0.1)",
  },
};

/** Every variant must define every state, or this fails to compile. */
function buttonTokens(s: Semantic): Matrix {
  return {
    primary: {
      default: { bg: s.accent, fg: s.accentFg },
      hover: { bg: s.accentHover, fg: s.accentFg },
      pressed: { bg: s.accentPressed, fg: s.accentFg },
      disabled: { bg: s.subtle, fg: s.muted },
    },
    secondary: {
      default: { bg: "transparent", fg: s.fg, border: s.border },
      hover: { bg: s.hoverTint, fg: s.fg, border: s.border },
      pressed: { bg: s.pressTint, fg: s.fg, border: s.border },
      disabled: { bg: "transparent", fg: s.muted, border: s.border },
    },
    danger: {
      default: { bg: s.danger, fg: "oklch(0.99 0 0)" },
      hover: { bg: s.dangerHover, fg: "oklch(0.99 0 0)" },
      pressed: { bg: s.dangerPressed, fg: "oklch(0.99 0 0)" },
      disabled: { bg: s.subtle, fg: s.muted },
    },
  } satisfies Matrix;
}

/* ------------------------------------------------------------------ */
/* Shared scene                                                        */
/* ------------------------------------------------------------------ */

function StateGrid({
  theme,
  matrix,
  surface,
  fg,
  muted,
  tokenized,
}: {
  theme: Theme;
  matrix: Matrix;
  surface: string;
  fg: string;
  muted: string;
  tokenized: boolean;
}): React.ReactElement {
  const reduce = useReducedMotion();
  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.div
      animate={{ backgroundColor: surface }}
      transition={transition}
      className="relative flex size-full flex-col items-center justify-center gap-4 px-4"
    >
      <motion.div
        animate={{ color: muted }}
        transition={transition}
        className="absolute top-3 right-3 inline-flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase"
      >
        {theme === "dark" ? (
          <Moon className="size-3" />
        ) : (
          <Sun className="size-3" />
        )}
        {theme}
      </motion.div>

      <div className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-2 gap-y-2.5">
        <span />
        {STATES.map((state) => (
          <motion.span
            key={state}
            animate={{ color: muted }}
            transition={transition}
            className="text-center font-mono text-[9px] tracking-wider uppercase"
          >
            {state}
          </motion.span>
        ))}
        {VARIANTS.map((variant) => (
          <div key={variant} className="contents">
            <motion.span
              animate={{ color: muted }}
              transition={transition}
              className="pr-1 text-right font-mono text-[9px] tracking-wider uppercase"
            >
              {variant}
            </motion.span>
            {STATES.map((state) => {
              const sw = matrix[variant][state];
              return (
                <motion.span
                  key={state}
                  animate={{
                    backgroundColor:
                      sw.bg === "transparent" ? "rgba(0,0,0,0)" : sw.bg,
                    color: sw.fg,
                    borderColor: sw.border ?? "rgba(0,0,0,0)",
                    opacity: sw.opacity ?? 1,
                  }}
                  transition={transition}
                  className={cn(
                    "flex h-8 min-w-14 items-center justify-center border px-2 text-[11px] font-medium",
                    tokenized ? "rounded-lg" : "rounded",
                  )}
                >
                  {LABELS[variant]}
                </motion.span>
              );
            })}
          </div>
        ))}
      </div>

      <motion.p
        animate={{ color: fg }}
        transition={transition}
        className="max-w-xs text-center text-[11px] leading-4 opacity-70"
      >
        {tokenized
          ? "Same matrix, theme swapped at the semantic layer."
          : "Hand-picked hex per button. Dark mode only changed the page."}
      </motion.p>
    </motion.div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const theme: Theme = tick % 2 === 1 ? "dark" : "light";
  return (
    <StateGrid
      theme={theme}
      matrix={HANDPICKED}
      surface={theme === "dark" ? "#111827" : "#f9fafb"}
      fg={theme === "dark" ? "#f9fafb" : "#111827"}
      muted="#9ca3af"
      tokenized={false}
    />
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const theme: Theme = tick % 2 === 1 ? "dark" : "light";
  const semantic = SEMANTIC[theme];
  return (
    <StateGrid
      theme={theme}
      matrix={buttonTokens(semantic)}
      surface={semantic.surface}
      fg={semantic.fg}
      muted={semantic.muted}
      tokenized
    />
  );
}

export const designTokensExample: SkillExample = {
  Before,
  After,
  caption:
    "Three button variants across four states, flipping between light and dark.",
  rules: [
    "Every variant defines every state, checked by the type system",
    "Hover and pressed states are tokens per variant and per theme",
    "Disabled is designed, not faded with opacity",
    "Dark mode swaps the semantic layer, so components follow",
  ],
  controls: ["play"],
};
