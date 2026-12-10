"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Pipette } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useT } from "@/components/i18n/I18nProvider";
import {
  clamp,
  hsvToRgb,
  type Hsv,
  normalizeColor,
  parseColor,
  rgbToHsv,
  toHex,
  toRgbString,
} from "@/lib/tools/color";
import { cn } from "@/lib/utils";

interface EyeDropperResult {
  sRGBHex: string;
}
interface EyeDropperApi {
  open: () => Promise<EyeDropperResult>;
}
type EyeDropperCtor = new () => EyeDropperApi;

function getEyeDropper(): EyeDropperCtor | null {
  if (typeof window === "undefined") return null;
  const ctor = (window as unknown as { EyeDropper?: EyeDropperCtor })
    .EyeDropper;
  return ctor ?? null;
}

/** A checkerboard behind translucent swatches. */
export const CHECKER =
  "bg-[conic-gradient(#8884_25%,transparent_0_50%,#8884_0_75%,transparent_0)] bg-size-[10px_10px]";

interface HsvaState extends Hsv {
  a: number;
}

function toState(value: string, previous?: HsvaState): HsvaState {
  const c = parseColor(value) ?? { r: 0, g: 0, b: 0, a: 1 };
  const hsv = rgbToHsv(c);
  // Keep the hue (and saturation) when the colour is grey/black, where
  // they're undefined, so the handles don't jump.
  return {
    h: hsv.s === 0 || hsv.v === 0 ? (previous?.h ?? hsv.h) : hsv.h,
    s: hsv.v === 0 ? (previous?.s ?? hsv.s) : hsv.s,
    v: hsv.v,
    a: c.a,
  };
}

function toCss(state: HsvaState, alpha: boolean): string {
  const rgb = hsvToRgb(state);
  const c = { ...rgb, a: alpha ? state.a : 1 };
  return c.a < 1 ? toRgbString(c) : toHex(c);
}

/**
 * Calls `onMove` with the pointer's 0–1 position inside `el` while dragging.
 * `inset` (px) shrinks the travel on every side so a thumb of `2 * inset`
 * stays fully inside the element at 0 and 1.
 */
function useDrag(
  onMove: (x: number, y: number) => void,
  inset = 0,
): (e: React.PointerEvent<HTMLElement>) => void {
  const move = useRef(onMove);
  useLayoutEffect(() => {
    move.current = onMove;
  });
  return useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget;
      el.setPointerCapture(e.pointerId);
      const update = (ev: PointerEvent | React.PointerEvent): void => {
        const r = el.getBoundingClientRect();
        move.current(
          clamp((ev.clientX - r.left - inset) / (r.width - 2 * inset), 0, 1),
          clamp((ev.clientY - r.top - inset) / (r.height - 2 * inset), 0, 1),
        );
      };
      update(e);
      const onPointerMove = (ev: PointerEvent): void => update(ev);
      const stop = (): void => {
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", stop);
        el.removeEventListener("pointercancel", stop);
      };
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointercancel", stop);
    },
    [inset],
  );
}

/** `left`/`top` for a thumb of `2 * inset` px travelling 0–1 inside its track. */
function thumbPos(fraction: number, px: number): string {
  return `calc(${px}px + (100% - ${2 * px}px) * ${fraction})`;
}

/** Half the thumb sizes below (size-3.5 square thumb, size-4 track thumb). */
const SV_INSET = 7;
const TRACK_INSET = 8;

interface ColorPickerProps {
  /** Any CSS colour the tools understand (hex, rgb(a), hsl(a)). */
  value: string;
  /** Receives "#rrggbb", or "rgba(…)" when translucent. */
  onChange: (value: string) => void;
  /** Show the alpha track. */
  alpha?: boolean;
  /** Hide the built-in text field (when the host has its own input). */
  hideInput?: boolean;
  className?: string;
}

/** Saturation/brightness square, hue and alpha tracks, and a text input. */
export function ColorPicker({
  value,
  onChange,
  alpha = false,
  hideInput = false,
  className,
}: ColorPickerProps): React.ReactElement {
  const t = useT().tools.shared.picker;
  const [state, setState] = useState<HsvaState>(() => toState(value));
  const emitted = useRef(value);
  const [text, setText] = useState(value);
  const [eyeDropper, setEyeDropper] = useState<EyeDropperCtor | null>(null);

  useEffect(() => setEyeDropper(() => getEyeDropper()), []);

  // Follow outside changes (presets, undo) without fighting our own output.
  useEffect(() => {
    if (value !== emitted.current) {
      emitted.current = value;
      setState((prev) => toState(value, prev));
      setText(value);
    }
  }, [value]);

  const commit = (next: HsvaState): void => {
    setState(next);
    const css = toCss(next, alpha);
    emitted.current = css;
    setText(css);
    onChange(css);
  };

  const dragSv = useDrag(
    (x, y) => commit({ ...state, s: x * 100, v: (1 - y) * 100 }),
    SV_INSET,
  );
  const dragHue = useDrag((x) => commit({ ...state, h: x * 360 }), TRACK_INSET);
  const dragAlpha = useDrag((x) => commit({ ...state, a: x }), TRACK_INSET);

  const keyStep = (e: React.KeyboardEvent, apply: (d: number) => void) => {
    const big = e.shiftKey ? 10 : 1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") apply(big);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") apply(-big);
    else return;
    e.preventDefault();
  };

  const opaque = toHex({ ...hsvToRgb(state), a: 1 });
  const hueColor = toHex({ ...hsvToRgb({ h: state.h, s: 100, v: 100 }), a: 1 });

  const onText = (next: string): void => {
    setText(next);
    const c = parseColor(next);
    if (c) {
      const s = toState(next, state);
      setState(s);
      const css = toCss(s, alpha);
      emitted.current = css;
      onChange(css);
    }
  };

  const pick = async (): Promise<void> => {
    if (!eyeDropper) return;
    try {
      const result = await new eyeDropper().open();
      commit({ ...toState(result.sRGBHex, state), a: state.a });
    } catch {
      // Cancelled with Escape.
    }
  };

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <div
        role="slider"
        tabIndex={0}
        aria-label={t.saturation}
        // One 2D control: arrows left/right move saturation (the value), up/down
        // brightness; the text names both.
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(state.s)}
        aria-valuetext={`${Math.round(state.s)}%, ${Math.round(state.v)}%`}
        onPointerDown={dragSv}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            const d = (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1);
            commit({ ...state, v: clamp(state.v + d, 0, 100) });
            e.preventDefault();
          } else {
            keyStep(e, (d) =>
              commit({ ...state, s: clamp(state.s + d, 0, 100) }),
            );
          }
        }}
        className="relative h-36 w-full cursor-crosshair touch-none rounded-lg outline-none ring-brand focus-visible:ring-2"
        style={{
          backgroundColor: hueColor,
          backgroundImage:
            "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.3)]"
          style={{
            left: thumbPos(state.s / 100, SV_INSET),
            top: thumbPos(1 - state.v / 100, SV_INSET),
            backgroundColor: opaque,
          }}
        />
      </div>

      <Track
        label={t.hue}
        value={state.h / 360}
        valueText={`${Math.round(state.h)}°`}
        onPointerDown={dragHue}
        onKeyDown={(e) =>
          keyStep(e, (d) => commit({ ...state, h: (state.h + d + 360) % 360 }))
        }
        background="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
        thumb={hueColor}
      />

      {alpha ? (
        <Track
          label={t.alpha}
          value={state.a}
          valueText={`${Math.round(state.a * 100)}%`}
          onPointerDown={dragAlpha}
          onKeyDown={(e) =>
            keyStep(e, (d) =>
              commit({ ...state, a: clamp(state.a + d / 100, 0, 1) }),
            )
          }
          background={`linear-gradient(to right, transparent, ${opaque})`}
          checker
          thumb={toRgbString({ ...hsvToRgb(state), a: state.a })}
        />
      ) : null}

      <div className={cn("flex items-center gap-1.5", hideInput && "hidden")}>
        <input
          aria-label={t.hex}
          value={text}
          onChange={(e) => onText(e.target.value)}
          onBlur={() => setText(normalizeColor(emitted.current))}
          spellCheck={false}
          className="h-8 w-full min-w-0 rounded-lg bg-muted px-2.5 font-mono text-xs text-foreground outline-none ring-brand focus-visible:ring-2 dark:bg-neutral-800/70"
        />
        {eyeDropper ? (
          <button
            type="button"
            onClick={pick}
            aria-label={t.eyedropper}
            title={t.eyedropper}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/70"
          >
            <Pipette className="size-3.5" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

interface TrackProps {
  label: string;
  value: number;
  valueText: string;
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  background: string;
  thumb: string;
  checker?: boolean;
}

function Track({
  label,
  value,
  valueText,
  onPointerDown,
  onKeyDown,
  background,
  thumb,
  checker,
}: TrackProps): React.ReactElement {
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      aria-valuetext={valueText}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      className={cn(
        "relative h-3 w-full cursor-pointer touch-none rounded-full outline-none ring-brand ring-offset-2 ring-offset-popover focus-visible:ring-2",
        checker && CHECKER,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{ backgroundImage: background }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.3)]"
        style={{ left: thumbPos(value, TRACK_INSET), backgroundColor: thumb }}
      />
    </div>
  );
}

interface ColorFieldProps {
  /** Visible label; also the trigger's accessible name. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  alpha?: boolean;
  /** Hide the label and show only the swatch button. */
  compact?: boolean;
  className?: string;
}

/** Swatch + value that opens a ColorPicker in a popover. */
export function ColorField({
  label,
  value,
  onChange,
  alpha,
  compact,
  className,
}: ColorFieldProps): React.ReactElement {
  const swatch = (
    <span
      className={cn(
        "relative size-5 shrink-0 overflow-hidden rounded-md",
        CHECKER,
      )}
    >
      <span
        className="absolute inset-0 rounded-md shadow-[inset_0_0_0_1px_rgba(128,128,128,0.35)]"
        style={{ backgroundColor: value }}
      />
    </span>
  );
  return (
    <Popover>
      <PopoverTrigger asChild>
        {compact ? (
          <button
            type="button"
            aria-label={`${label}: ${value}`}
            title={label}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/70",
              className,
            )}
          >
            {swatch}
          </button>
        ) : (
          <button
            type="button"
            aria-label={`${label}: ${value}`}
            className={cn(
              "flex h-8 w-full min-w-0 items-center gap-2 rounded-lg bg-muted pl-1.5 pr-2.5 text-left text-xs transition-colors hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/70",
              className,
            )}
          >
            {swatch}
            <span className="truncate text-muted-foreground">{label}</span>
            <span className="ml-auto truncate font-mono text-foreground">
              {value}
            </span>
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 p-3">
        <ColorPicker value={value} onChange={onChange} alpha={alpha} />
      </PopoverContent>
    </Popover>
  );
}
