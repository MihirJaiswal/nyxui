"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface ControlSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Appended to the shown value, e.g. "px", "%", "°". */
  unit?: string;
  /** Overrides how the value is shown. */
  format?: (value: number) => string;
  disabled?: boolean;
  className?: string;
}

/**
 * A one-row scrub field: the label sits on the left, the value on the
 * right, and a soft fill shows where the value is in its range. Drag or
 * click anywhere on it; arrow keys, Page Up/Down and Home/End work once
 * the handle has focus.
 */
export function ControlSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  format,
  disabled,
  className,
}: ControlSliderProps): React.ReactElement {
  const id = useId();
  const shown = format
    ? format(value)
    : `${Number.isInteger(step) ? Math.round(value) : value.toFixed(2)}${unit}`;
  return (
    <SliderPrimitive.Root
      value={[value]}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onValueChange={(v) => onChange(v[0] ?? value)}
      className={cn(
        "group/slider relative flex h-8 w-full min-w-0 cursor-ew-resize touch-none items-center select-none overflow-hidden rounded-lg bg-control transition-colors hover:bg-control-strong data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
    >
      <SliderPrimitive.Track className="absolute inset-0">
        <SliderPrimitive.Range className="absolute inset-y-0 bg-foreground/12 transition-colors group-hover/slider:bg-foreground/16 group-has-focus-visible/slider:bg-brand/25 dark:bg-white/14 dark:group-hover/slider:bg-white/20" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-labelledby={id}
        aria-valuetext={shown}
        className="block h-4 w-0.5 rounded-full bg-foreground/60 transition-colors outline-none group-hover/slider:bg-foreground focus-visible:bg-brand focus-visible:ring-0"
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between gap-2 px-2.5 text-xs">
        <span id={id} className="truncate text-muted-foreground">
          {label}
        </span>
        <span className="shrink-0 font-mono tabular-nums text-foreground">
          {shown}
        </span>
      </span>
    </SliderPrimitive.Root>
  );
}

interface ControlSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
}

/** A switch with its label on the left. */
export function ControlSwitch({
  label,
  checked,
  onChange,
  description,
  disabled,
}: ControlSwitchProps): React.ReactElement {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="flex flex-col gap-0.5 text-xs">
        <span className="text-foreground">{label}</span>
        {description ? (
          <span className="text-muted-foreground">{description}</span>
        ) : null}
      </label>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
      />
    </div>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** Optional icon shown before (or instead of, with `iconOnly`) the label. */
  icon?: React.ReactNode;
}

interface SegmentedProps<T extends string> {
  /** Accessible name for the group. */
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  iconOnly?: boolean;
  /** Size pills to their labels instead of sharing the width equally. */
  fit?: boolean;
  className?: string;
}

/**
 * Single-choice pill group (a radiogroup). The active pill slides between
 * options with a shared layout animation.
 */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  iconOnly,
  fit,
  className,
}: SegmentedProps<T>): React.ReactElement {
  const layoutId = useId();
  const reduce = useReducedMotion();

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    const i = options.findIndex((o) => o.value === value);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      select(e.currentTarget, (i + 1) % options.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      select(e.currentTarget, (i - 1 + options.length) % options.length);
    }
  };

  /** Selects option `next` and moves focus to it (roving radiogroup). */
  const select = (group: HTMLDivElement, next: number): void => {
    onChange(options[next].value);
    group.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "flex rounded-lg bg-control p-0.5",
        fit ? "w-auto" : "w-full",
        className,
      )}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={iconOnly ? o.label : undefined}
            title={iconOnly ? o.label : undefined}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              fit ? "flex-none" : "flex-1",
              "relative flex h-7 min-w-0 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&_svg]:size-3.5",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0.15, duration: 0.35 }
                }
                className="absolute inset-0 rounded-md bg-control-thumb smooth-shadow-ring-xs"
              />
            ) : null}
            <span className="relative flex min-w-0 items-center gap-1.5">
              {o.icon}
              {iconOnly ? null : <span className="truncate">{o.label}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface FieldProps {
  label: string;
  children: React.ReactNode;
  /** Render label and control side by side instead of stacked. */
  inline?: boolean;
  className?: string;
}

/** Generic label + control wrapper. */
export function Field({
  label,
  children,
  inline,
  className,
}: FieldProps): React.ReactElement {
  return (
    <div
      className={cn(
        inline
          ? "flex items-center justify-between gap-3"
          : "flex flex-col gap-2",
        className,
      )}
    >
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  mono?: boolean;
}

/** Compact text input matching the panel controls. */
export function TextField({
  value,
  onChange,
  mono,
  className,
  ...props
}: TextFieldProps): React.ReactElement {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
      className={cn(
        "h-8 w-full min-w-0 rounded-lg bg-control px-2.5 text-xs text-foreground outline-none ring-brand placeholder:text-muted-foreground/70 focus-visible:ring-2",
        mono && "font-mono",
        className,
      )}
      {...props}
    />
  );
}

interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  mono?: boolean;
}

/** Multi-line sibling of TextField, for pasted paths, CSS and the like. */
export function TextArea({
  value,
  onChange,
  mono,
  rows = 3,
  className,
  ...props
}: TextAreaProps): React.ReactElement {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
      rows={rows}
      className={cn(
        "w-full resize-y rounded-lg bg-control px-2.5 py-2 text-xs text-foreground outline-none ring-brand placeholder:text-muted-foreground/70 focus-visible:ring-2",
        mono && "font-mono",
        className,
      )}
      {...props}
    />
  );
}

interface ControlSelectOption<T extends string> {
  value: T;
  label: string;
}

interface ControlSelectProps<T extends string> {
  /** Accessible name; pair with Field to show it. */
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly ControlSelectOption<T>[];
  disabled?: boolean;
  className?: string;
}

/** Dropdown styled like the other panel controls. */
export function ControlSelect<T extends string>({
  label,
  value,
  onChange,
  options,
  disabled,
  className,
}: ControlSelectProps<T>): React.ReactElement {
  return (
    <Select
      value={value}
      disabled={disabled}
      onValueChange={(v) => {
        const hit = options.find((o) => o.value === v);
        if (hit) onChange(hit.value);
      }}
    >
      <SelectTrigger
        size="sm"
        aria-label={label}
        className={cn(
          "w-full rounded-lg border-0 bg-control text-xs shadow-none hover:bg-control-strong focus-visible:ring-2 focus-visible:ring-brand dark:bg-control dark:hover:bg-control-strong",
          className,
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className="text-xs">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
