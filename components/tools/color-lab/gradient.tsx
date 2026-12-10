"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Plus, RefreshCw, Trash2 } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import {
  CHECKER,
  type CodeTab,
  ColorField,
  ControlSlider,
  Field,
  IconButton,
  makeId,
  Segmented,
  ToolButton,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import {
  clamp,
  mix,
  normalizeColor,
  parseColor,
  type Rgba,
  toRgbString,
} from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import { harmony, type Rgb } from "./color-math";
import {
  CODE_LABELS,
  GRADIENT_TYPES,
  type GradientState,
  type GradientStop,
  INTERPOLATIONS,
  MAX_STOPS,
  MIN_STOPS,
} from "./data";
import { Caption } from "./swatch";

/**
 * Three stops from the base colour through its analogous neighbour to its
 * complement. Ids are fixed so a derived gradient is stable across renders.
 */
export function gradientFromBase(
  base: Rgb,
  previous?: GradientState,
): GradientState {
  const [, , to] = harmony(base, "analogous");
  const [from, comp] = harmony(base, "complementary");
  return {
    type: previous?.type ?? "linear",
    angle: previous?.angle ?? 135,
    interpolation: previous?.interpolation ?? "oklch",
    stops: [
      { id: "base", color: from, position: 0 },
      { id: "mid", color: to, position: 55 },
      { id: "end", color: comp, position: 100 },
    ],
  };
}

function sorted(stops: GradientStop[]): GradientStop[] {
  return [...stops].sort((a, b) => a.position - b.position);
}

function stopList(stops: GradientStop[]): string {
  return sorted(stops)
    .map((s) => `${normalizeColor(s.color)} ${Math.round(s.position)}%`)
    .join(", ");
}

/**
 * The gradient as CSS. `withInterpolation: false` gives the plain sRGB
 * version used as a fallback.
 */
export function gradientCss(
  g: GradientState,
  withInterpolation = true,
): string {
  const space =
    withInterpolation && g.interpolation !== "srgb"
      ? `in ${g.interpolation}`
      : "";
  const head =
    g.type === "linear"
      ? [`${Math.round(g.angle)}deg`, space]
      : g.type === "radial"
        ? ["circle", space]
        : [`from ${Math.round(g.angle)}deg`, space];
  return `${g.type}-gradient(${head.filter(Boolean).join(" ")}, ${stopList(g.stops)})`;
}

/** Colour at `pos` (0–100) between the neighbouring stops, mixed in sRGB. */
function colorAt(stops: GradientStop[], pos: number): string {
  const list = sorted(stops);
  const fallback: Rgba = { r: 0, g: 0, b: 0, a: 1 };
  const after = list.find((s) => s.position >= pos) ?? list[list.length - 1];
  const before = [...list].reverse().find((s) => s.position <= pos) ?? list[0];
  const a = parseColor(before.color) ?? fallback;
  const b = parseColor(after.color) ?? fallback;
  const span = after.position - before.position;
  const t = span === 0 ? 0 : (pos - before.position) / span;
  return normalizeColor(toRgbString(mix(a, b, t)));
}

interface GradientSectionProps {
  state: GradientState;
  onChange: (next: GradientState) => void;
  base: Rgb;
}

/** Gradient preview, a draggable stop track, and its controls. */
export function GradientSection({
  state,
  onChange,
  base,
}: GradientSectionProps): React.ReactElement {
  const t = useT().tools.colorLab.gradient;
  const shared = useT().tools.shared;
  const [selected, setSelected] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ordered = sorted(state.stops);
  const indexOf = (id: string): number =>
    ordered.findIndex((s) => s.id === id) + 1;

  const updateStop = (id: string, patch: Partial<GradientStop>): void =>
    onChange({
      ...state,
      stops: state.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });

  const removeStop = (id: string): void => {
    if (state.stops.length <= MIN_STOPS) return;
    onChange({ ...state, stops: state.stops.filter((s) => s.id !== id) });
    setSelected(null);
  };

  const addStop = (position: number): void => {
    if (state.stops.length >= MAX_STOPS) return;
    const stop: GradientStop = {
      id: makeId(),
      color: colorAt(state.stops, position),
      position: Math.round(position),
    };
    onChange({ ...state, stops: [...state.stops, stop] });
    setSelected(stop.id);
  };

  const addMiddle = (): void => {
    // Put the new stop in the widest gap.
    let best = { at: 50, gap: -1 };
    for (let i = 0; i < ordered.length - 1; i++) {
      const gap = ordered[i + 1].position - ordered[i].position;
      if (gap > best.gap) {
        best = { at: ordered[i].position + gap / 2, gap };
      }
    }
    addStop(best.at);
  };

  const positionFrom = (clientX: number): number => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return 0;
    return clamp(((clientX - r.left) / r.width) * 100, 0, 100);
  };

  const onHandleDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: string,
  ): void => {
    e.stopPropagation();
    setSelected(id);
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent): void =>
      updateStopLive(id, Math.round(positionFrom(ev.clientX)));
    const stop = (): void => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", stop);
      el.removeEventListener("pointercancel", stop);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", stop);
  };

  // Pointer listeners outlive this render, so read the latest state via ref.
  const latest = useRef(state);
  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => {
    latest.current = state;
    onChangeRef.current = onChange;
  });
  const updateStopLive = (id: string, position: number): void => {
    const s = latest.current;
    onChangeRef.current({
      ...s,
      stops: s.stops.map((x) => (x.id === id ? { ...x, position } : x)),
    });
  };

  const onHandleKey = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    stop: GradientStop,
  ): void => {
    const step = e.shiftKey ? 10 : 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      updateStop(stop.id, { position: clamp(stop.position - step, 0, 100) });
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      updateStop(stop.id, { position: clamp(stop.position + step, 0, 100) });
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      removeStop(stop.id);
    }
  };

  const trackGradient = `linear-gradient(to right${
    state.interpolation === "srgb" ? "" : ` in ${state.interpolation}`
  }, ${stopList(state.stops)})`;

  return (
    <div className="flex flex-col gap-5">
      <div
        className={cn("h-56 overflow-hidden rounded-xl sm:h-72", CHECKER)}
        aria-hidden
      >
        <div
          className="size-full"
          style={{ backgroundImage: gradientCss(state) }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Caption>{t.stops}</Caption>
          <div className="flex items-center gap-1">
            <ToolButton
              variant="ghost"
              onClick={() => onChange(gradientFromBase(base, state))}
            >
              <RefreshCw aria-hidden />
              <span className="hidden sm:inline">{t.fromBase}</span>
            </ToolButton>
            <IconButton
              label={t.addStop}
              onClick={addMiddle}
              disabled={state.stops.length >= MAX_STOPS}
            >
              <Plus />
            </IconButton>
          </div>
        </div>
        <div
          ref={trackRef}
          role="group"
          aria-label={t.track}
          onPointerDown={(e) => addStop(positionFrom(e.clientX))}
          className={cn(
            "relative mx-4 h-9 cursor-copy touch-none rounded-lg",
            CHECKER,
          )}
        >
          <div
            className="absolute inset-0 rounded-lg shadow-[inset_0_0_0_1px_rgba(128,128,128,0.3)]"
            style={{ backgroundImage: trackGradient }}
          />
          {state.stops.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={format(t.handle, {
                n: indexOf(s.id),
                color: normalizeColor(s.color),
                position: Math.round(s.position),
              })}
              onPointerDown={(e) => onHandleDown(e, s.id)}
              onKeyDown={(e) => onHandleKey(e, s)}
              onFocus={() => setSelected(s.id)}
              className={cn(
                "absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-2 border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand active:cursor-grabbing",
                selected === s.id &&
                  "ring-2 ring-foreground ring-offset-2 ring-offset-card",
              )}
              style={{ left: `${s.position}%`, backgroundColor: s.color }}
            />
          ))}
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {ordered.map((s, i) => (
          <li
            key={s.id}
            className={cn(
              "flex items-center gap-2 rounded-lg p-1.5 pr-2",
              selected === s.id ? "bg-muted dark:bg-neutral-800/60" : "",
            )}
          >
            <ColorField
              label={format(t.stop, { n: i + 1 })}
              value={s.color}
              onChange={(color) => updateStop(s.id, { color })}
              alpha
              className="w-32 shrink-0 sm:w-48"
            />
            <ControlSlider
              label={t.position}
              value={s.position}
              onChange={(position) => updateStop(s.id, { position })}
              unit="%"
              className="min-w-0 flex-1"
            />
            <IconButton
              label={format(t.removeStop, { n: i + 1 })}
              onClick={() => removeStop(s.id)}
              disabled={state.stops.length <= MIN_STOPS}
            >
              <Trash2 />
            </IconButton>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.type}>
          <Segmented
            label={t.type}
            value={state.type}
            onChange={(type) => onChange({ ...state, type })}
            options={GRADIENT_TYPES.map((v) => ({ value: v, label: t[v] }))}
          />
        </Field>
        <Field label={t.interpolation}>
          <Segmented
            label={t.interpolation}
            value={state.interpolation}
            onChange={(interpolation) => onChange({ ...state, interpolation })}
            options={INTERPOLATIONS.map((v) => ({
              value: v,
              label: v === "srgb" ? t.interpolationDefault : v,
            }))}
          />
        </Field>
        {state.type !== "radial" ? (
          <ControlSlider
            label={shared.angle}
            value={state.angle}
            onChange={(angle) => onChange({ ...state, angle })}
            max={360}
            unit="°"
            className="sm:col-span-2"
          />
        ) : null}
      </div>
    </div>
  );
}

/** CSS with an sRGB fallback, plus a Tailwind arbitrary class. */
export function gradientCode(g: GradientState): CodeTab[] {
  const css = gradientCss(g);
  const lines =
    g.interpolation === "srgb"
      ? [`  background: ${css};`]
      : [`  background: ${gradientCss(g, false)};`, `  background: ${css};`];
  const tw = `bg-[${css.replace(/\s*,\s*/g, ",").replace(/\s+/g, "_")}]`;
  return [
    {
      id: "css",
      label: CODE_LABELS.css,
      code: [".gradient {", ...lines, "}"].join("\n"),
    },
    { id: "tailwind", label: CODE_LABELS.tailwind, code: tw },
  ];
}
