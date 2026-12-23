"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DropdownMenu } from "radix-ui";
import { cn } from "@/lib/utils";

export interface ConfidenceAlternative {
  text: string;
  /** How likely the model thinks this one is, from 0 to 1. */
  confidence: number;
}

export interface ConfidenceToken {
  /** The words as written, including the space before them. */
  text: string;
  /** How sure the model was, from 0 to 1. Leave out for plain text. */
  confidence?: number;
  /** Other readings the model considered. */
  alternatives?: ConfidenceAlternative[];
}

export interface ConfidenceTextProps {
  tokens: ConfidenceToken[];
  /** Mark anything the model was less sure of than this. Default `0.8`. */
  threshold?: number;
  /** Called with the full text and the token's index when a word is chosen. */
  onTextChange?: (text: string, index: number) => void;
  className?: string;
}

const percent = (value: number): string => `${Math.round(value * 100)}%`;

/**
 * Text that shows where an AI was guessing. The shakier the word, the heavier
 * its underline, and opening it offers the other readings to swap in.
 */
export function ConfidenceText({
  tokens,
  threshold = 0.8,
  onTextChange,
  className,
}: ConfidenceTextProps): React.JSX.Element {
  const [chosen, setChosen] = useState<Record<number, string>>({});
  const reduceMotion = useReducedMotion();

  const choose = (index: number, text: string): void => {
    const next = { ...chosen, [index]: text };
    setChosen(next);
    onTextChange?.(
      tokens
        .map((token, i) => {
          const space = token.text.match(/^\s*/)?.[0] ?? "";
          return i in next ? space + next[i] : token.text;
        })
        .join(""),
      index,
    );
  };

  return (
    <p className={cn("leading-relaxed whitespace-pre-wrap", className)}>
      {tokens.map((token, index) => {
        const { confidence } = token;
        if (confidence === undefined || confidence >= threshold) {
          return <span key={index}>{token.text}</span>;
        }

        const space = token.text.match(/^\s*/)?.[0] ?? "";
        const original = token.text.slice(space.length);
        const current = chosen[index] ?? original;
        const settled = index in chosen;
        // 0 just under the threshold, 1 when it was a pure guess.
        const doubt = 1 - confidence / Math.max(threshold, 0.01);
        const underline: React.CSSProperties = settled
          ? { textDecorationStyle: "dotted", textDecorationThickness: 1 }
          : {
              textDecorationStyle: "wavy",
              textDecorationThickness: 1 + doubt * 1.5,
            };
        const mark = cn(
          "underline underline-offset-4 transition-colors duration-300",
          settled ? "decoration-muted-foreground" : "decoration-amber-500",
        );

        if (!token.alternatives?.length) {
          return (
            <span key={index}>
              {space}
              <span
                className={mark}
                style={underline}
                title={`${percent(confidence)} sure`}
              >
                {original}
              </span>
              <span className="sr-only"> ({percent(confidence)} sure)</span>
            </span>
          );
        }

        const options = [
          { text: original, confidence },
          ...token.alternatives,
        ].sort((a, b) => b.confidence - a.confidence);

        return (
          <span key={index}>
            {space}
            <DropdownMenu.Root modal={false}>
              <DropdownMenu.Trigger
                aria-label={
                  settled
                    ? `${current}, chosen by you. Change it`
                    : `${current}, ${percent(confidence)} sure. See other readings`
                }
                className={cn(
                  mark,
                  "inline cursor-pointer rounded-sm outline-none hover:bg-amber-500/15 focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-amber-500/20",
                )}
                style={underline}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={current}
                    className="inline-block"
                    style={{ textDecoration: "inherit" }}
                    initial={reduceMotion ? false : { opacity: 0, y: "0.5em" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: reduceMotion ? 0 : "-0.5em",
                      transition: { duration: reduceMotion ? 0 : 0.12 },
                    }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 32 }
                    }
                  >
                    {current}
                  </motion.span>
                </AnimatePresence>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="start"
                  sideOffset={8}
                  collisionPadding={12}
                  className="z-50 min-w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground"
                >
                  <DropdownMenu.RadioGroup
                    value={current}
                    onValueChange={(text) => choose(index, text)}
                  >
                    {options.map((option) => (
                      <DropdownMenu.RadioItem
                        key={option.text}
                        value={option.text}
                        className="relative flex cursor-pointer items-center justify-between gap-6 overflow-hidden rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-muted data-[state=checked]:font-semibold"
                      >
                        {/* The bar is the likelihood, so the list reads at a glance. */}
                        <span
                          aria-hidden
                          className="absolute inset-y-1 left-1 rounded-md bg-amber-500/20"
                          style={{
                            width: `calc(${percent(option.confidence)} - 0.5rem)`,
                          }}
                        />
                        <span className="relative">{option.text}</span>
                        <span className="relative text-xs text-muted-foreground tabular-nums">
                          {percent(option.confidence)}
                        </span>
                      </DropdownMenu.RadioItem>
                    ))}
                  </DropdownMenu.RadioGroup>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </span>
        );
      })}
    </p>
  );
}

export default ConfidenceText;
