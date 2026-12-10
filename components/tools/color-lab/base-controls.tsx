"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { IconButton, TextField } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { parseAny, toCss } from "./color-math";
import { SwatchButton } from "./swatch";

interface ColorInputProps {
  value: string;
  onChange: (css: string) => void;
}

/**
 * Free-text colour input. Shows the base colour until the user types; any
 * parseable value is applied immediately, invalid text is flagged.
 */
export function ColorInput({
  value,
  onChange,
}: ColorInputProps): React.ReactElement {
  const t = useT().tools.colorLab.base;
  // `draft` is only set while the user is editing; otherwise mirror `value`.
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? value;
  const invalid = draft !== null && draft.trim() !== "" && !parseAny(draft);

  return (
    <div className="flex flex-col gap-1.5">
      <TextField
        value={text}
        mono
        aria-label={t.input}
        aria-invalid={invalid}
        aria-describedby="color-lab-input-hint"
        placeholder={t.inputHint}
        onFocus={() => setDraft(value)}
        onBlur={() => setDraft(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        onChange={(next) => {
          setDraft(next);
          const parsed = parseAny(next);
          if (parsed) onChange(toCss(parsed));
        }}
        className={cn(invalid && "ring-2 ring-red-500/60")}
      />
      <p
        id="color-lab-input-hint"
        className={cn(
          "text-[11px]",
          invalid ? "text-red-600 dark:text-red-400" : "text-muted-foreground",
        )}
        aria-live="polite"
      >
        {invalid ? t.invalid : t.inputHint}
      </p>
    </div>
  );
}

interface SwatchListProps {
  colors: string[];
  current: string;
  empty: string;
  onPick: (color: string) => void;
  /** When set, each swatch gets a remove button with this label template. */
  removeLabel?: string;
  onRemove?: (color: string) => void;
}

/** A wrap of colour chips for history and favourites. */
export function SwatchList({
  colors,
  current,
  empty,
  onPick,
  removeLabel,
  onRemove,
}: SwatchListProps): React.ReactElement {
  const t = useT().tools.colorLab.image;
  if (colors.length === 0) {
    return <p className="text-[11px] text-muted-foreground">{empty}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-1.5">
      {colors.map((c) => (
        <li key={c} className="group relative">
          <SwatchButton
            color={c}
            label={format(t.use, { color: c })}
            active={c === current}
            onClick={() => onPick(c)}
          />
          {onRemove && removeLabel ? (
            <IconButton
              label={format(removeLabel, { color: c })}
              onClick={() => onRemove(c)}
              className="absolute -right-1.5 -top-1.5 size-4 rounded-full bg-background p-0 pointer-fine:opacity-0 pointer-fine:focus-visible:opacity-100 pointer-fine:group-hover:opacity-100 [&_svg]:size-2.5"
            >
              <X />
            </IconButton>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
