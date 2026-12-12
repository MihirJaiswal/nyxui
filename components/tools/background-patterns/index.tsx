"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Plus,
  RotateCcw,
  Shuffle,
  Type,
  X,
} from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import {
  CodePanel,
  ColorField,
  ControlPanel,
  ControlSection,
  ControlSlider,
  Field,
  IconButton,
  makeId,
  PreviewStage,
  Segmented,
  type StageTone,
  ToolButton,
  ToolSection,
  ToolWorkspace,
  useLocalStorage,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { parseColor, readableOn } from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import { AnchorPicker } from "./anchor-picker";
import { buildModel, toCss, toJsx, toTailwind, usesTint } from "./generate";
import { PatternPicker, PatternSurface } from "./pattern-surface";
import { PRESETS, randomState } from "./presets";
import {
  DEFAULT_STATE,
  type Direction,
  DIRECTIONS,
  type GradientSettings,
  type GradientStop,
  isPatternState,
  LIMITS,
  type MaskSettings,
  MAX_STOPS,
  MIN_STOPS,
  patternControls,
  type PatternState,
} from "./types";

const DIRECTION_ICONS: Record<Direction, React.ReactNode> = {
  top: <ArrowUp />,
  topRight: <ArrowUpRight />,
  right: <ArrowRight />,
  bottomRight: <ArrowDownRight />,
  bottom: <ArrowDown />,
  bottomLeft: <ArrowDownLeft />,
  left: <ArrowLeft />,
  topLeft: <ArrowUpLeft />,
};

/** A new stop in the middle of the widest gap between existing stops. */
function insertStop(stops: GradientStop[]): GradientStop[] {
  const sorted = [...stops].sort((a, b) => a.position - b.position);
  let at = 0;
  let gap = -1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const g = sorted[i + 1].position - sorted[i].position;
    if (g > gap) {
      gap = g;
      at = i;
    }
  }
  const from = sorted[at];
  const to = sorted[at + 1] ?? from;
  return [
    ...stops,
    {
      id: makeId(),
      color: from.color,
      position: Math.round((from.position + to.position) / 2),
    },
  ];
}

export default function BackgroundPatternsTool(): React.ReactElement {
  const messages = useT().tools;
  const t = messages.backgroundPatterns;
  const shared = messages.shared;

  const [state, setState] = useLocalStorage<PatternState>(
    "background-patterns",
    DEFAULT_STATE,
    isPatternState,
  );
  const [tone, setTone] = useState<StageTone>("dark");
  const [showSample, setShowSample] = useState(true);

  const model = useMemo(() => buildModel(state), [state]);
  const tabs = useMemo(
    () => [
      { id: "css", label: "CSS", code: toCss(model) },
      { id: "tailwind", label: "Tailwind", code: toTailwind(model) },
      { id: "jsx", label: "JSX", code: toJsx(model) },
    ],
    [model],
  );
  const presetModels = useMemo(
    () => PRESETS.map((preset) => buildModel(preset.state)),
    [],
  );

  const update = (patch: Partial<PatternState>): void =>
    setState((prev) => ({ ...prev, ...patch }));
  const updateGradient = (patch: Partial<GradientSettings>): void =>
    setState((prev) => ({ ...prev, gradient: { ...prev.gradient, ...patch } }));
  const updateMask = (patch: Partial<MaskSettings>): void =>
    setState((prev) => ({ ...prev, mask: { ...prev.mask, ...patch } }));
  const updateStop = (id: string, patch: Partial<GradientStop>): void =>
    setState((prev) => ({
      ...prev,
      gradient: {
        ...prev.gradient,
        stops: prev.gradient.stops.map((s) =>
          s.id === id ? { ...s, ...patch } : s,
        ),
      },
    }));

  const controls = patternControls(state.pattern);
  const tinting = usesTint(state);
  const sizeMax =
    state.mask.type === "linear"
      ? LIMITS.linearMaskSize.max
      : LIMITS.maskSize.max;
  const backgroundRgb = parseColor(state.background);
  // The output caps lines and dots at half a cell (see patternLayers).
  const thicknessMax = Math.min(
    LIMITS.thickness.max,
    Math.max(1, Math.round(state.size) / 2),
  );
  const ink = backgroundRgb ? readableOn(backgroundRgb) : "#ffffff";

  const anchorOptions = t.anchors;

  const preview = (
    <PreviewStage
      bleed
      backdrop="plain"
      tone={tone}
      // The stage only shows through a translucent background colour, so
      // the light/dark toggle is offered only then.
      onToneChange={backgroundRgb && backgroundRgb.a < 1 ? setTone : undefined}
      className="flex items-center justify-center"
      toolbar={
        <IconButton
          label={showSample ? t.sample.hide : t.sample.show}
          active={showSample}
          aria-pressed={showSample}
          onClick={() => setShowSample((v) => !v)}
          className="bg-background/80 backdrop-blur dark:bg-neutral-900/80"
        >
          <Type />
        </IconButton>
      }
    >
      <PatternSurface model={model} />
      {showSample ? (
        <div
          className="relative flex max-w-xl flex-col items-center gap-4 px-6 py-16 text-center"
          style={{ color: ink }}
        >
          <span className="rounded-full bg-current/10 px-3 py-1 text-xs font-medium">
            {t.sample.eyebrow}
          </span>
          <p className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            {t.sample.title}
          </p>
          <p className="max-w-md text-balance text-sm opacity-70 sm:text-base">
            {t.sample.body}
          </p>
        </div>
      ) : null}
    </PreviewStage>
  );

  const panel = (
    <ControlPanel
      title={shared.controls}
      actions={
        <>
          <IconButton
            label={shared.randomize}
            onClick={() => setState(randomState())}
          >
            <Shuffle />
          </IconButton>
          <IconButton
            label={shared.reset}
            onClick={() => setState(DEFAULT_STATE)}
          >
            <RotateCcw />
          </IconButton>
        </>
      }
    >
      <ControlSection title={t.pattern.title}>
        <PatternPicker
          label={t.pattern.label}
          value={state.pattern}
          onChange={(pattern) => update({ pattern })}
          names={t.pattern.types}
        />
        {controls.size ? (
          <ControlSlider
            label={
              state.pattern === "checker"
                ? t.pattern.squareSize
                : t.pattern.cellSize
            }
            value={state.size}
            onChange={(size) => update({ size })}
            min={LIMITS.size.min}
            max={LIMITS.size.max}
            unit="px"
          />
        ) : null}
        {controls.thickness ? (
          <ControlSlider
            label={
              state.pattern === "dots" || state.pattern === "dotGrid"
                ? t.pattern.dotSize
                : t.pattern.thickness
            }
            value={Math.min(state.thickness, thicknessMax)}
            onChange={(thickness) => update({ thickness })}
            min={LIMITS.thickness.min}
            max={thicknessMax}
            step={0.5}
            format={(v) => `${v}px`}
          />
        ) : null}
        {controls.angle ? (
          <ControlSlider
            label={shared.angle}
            value={state.angle}
            onChange={(angle) => update({ angle })}
            min={0}
            max={180}
            unit="°"
          />
        ) : null}
        {controls.color ? (
          <ColorField
            label={t.pattern.color}
            value={state.color}
            onChange={(color) => update({ color })}
            alpha
          />
        ) : null}
        <ColorField
          label={t.pattern.background}
          value={state.background}
          onChange={(background) => update({ background })}
          alpha
        />
      </ControlSection>

      <ControlSection title={t.gradient.title}>
        <Segmented
          label={t.gradient.type}
          value={state.gradient.type}
          onChange={(type) => updateGradient({ type })}
          options={[
            { value: "none", label: t.gradient.types.none },
            { value: "linear", label: t.gradient.types.linear },
            { value: "radial", label: t.gradient.types.radial },
          ]}
        />
        {state.gradient.type !== "none" ? (
          <>
            <Segmented
              label={t.gradient.blend}
              value={state.gradient.blend}
              onChange={(blend) => updateGradient({ blend })}
              options={[
                { value: "over", label: t.gradient.blends.over },
                { value: "tint", label: t.gradient.blends.tint },
              ]}
            />
            {state.gradient.blend === "tint" ? (
              <p className="text-xs text-muted-foreground">
                {tinting ? t.gradient.tintHint : t.gradient.tintNeedsPattern}
              </p>
            ) : null}
            <Field label={t.gradient.stops}>
              <div className="flex flex-col gap-2">
                {state.gradient.stops.map((stop, i) => {
                  const n = i + 1;
                  return (
                    <div key={stop.id} className="flex items-center gap-2">
                      <ColorField
                        compact
                        alpha
                        label={format(t.gradient.stopColor, { n })}
                        value={stop.color}
                        onChange={(color) => updateStop(stop.id, { color })}
                      />
                      <ControlSlider
                        className="min-w-0 flex-1"
                        label={format(t.gradient.stop, { n })}
                        value={stop.position}
                        onChange={(position) =>
                          updateStop(stop.id, { position })
                        }
                        min={0}
                        max={100}
                        unit="%"
                      />
                      <IconButton
                        label={format(t.gradient.removeStop, { n })}
                        disabled={state.gradient.stops.length <= MIN_STOPS}
                        onClick={() =>
                          updateGradient({
                            stops: state.gradient.stops.filter(
                              (s) => s.id !== stop.id,
                            ),
                          })
                        }
                      >
                        <X />
                      </IconButton>
                    </div>
                  );
                })}
                {state.gradient.stops.length < MAX_STOPS ? (
                  <ToolButton
                    variant="ghost"
                    className="self-start"
                    onClick={() =>
                      updateGradient({
                        stops: insertStop(state.gradient.stops),
                      })
                    }
                  >
                    <Plus />
                    {t.gradient.addStop}
                  </ToolButton>
                ) : null}
              </div>
            </Field>
            {state.gradient.type === "linear" ? (
              <ControlSlider
                label={shared.angle}
                value={state.gradient.angle}
                onChange={(angle) => updateGradient({ angle })}
                min={0}
                max={360}
                unit="°"
              />
            ) : (
              <div className="flex items-start gap-4">
                <Field label={t.gradient.center}>
                  <AnchorPicker
                    label={t.gradient.center}
                    value={state.gradient.anchor}
                    onChange={(anchor) => updateGradient({ anchor })}
                    labels={anchorOptions}
                  />
                </Field>
                <Field label={t.gradient.shape} className="min-w-0 flex-1">
                  <Segmented
                    label={t.gradient.shape}
                    value={state.gradient.shape}
                    onChange={(shape) => updateGradient({ shape })}
                    options={[
                      { value: "ellipse", label: t.gradient.shapes.ellipse },
                      { value: "circle", label: t.gradient.shapes.circle },
                    ]}
                  />
                </Field>
              </div>
            )}
          </>
        ) : null}
      </ControlSection>

      <ControlSection title={t.mask.title}>
        <Segmented
          label={t.mask.type}
          value={state.mask.type}
          onChange={(type) => updateMask({ type })}
          options={[
            { value: "none", label: t.mask.types.none },
            { value: "radial", label: t.mask.types.radial },
            { value: "linear", label: t.mask.types.linear },
          ]}
        />
        {state.mask.type === "radial" ? (
          <Field label={t.mask.position}>
            <AnchorPicker
              label={t.mask.position}
              value={state.mask.anchor}
              onChange={(anchor) => updateMask({ anchor })}
              labels={anchorOptions}
            />
          </Field>
        ) : null}
        {state.mask.type === "linear" ? (
          <Field label={t.mask.direction}>
            <Segmented
              label={t.mask.direction}
              iconOnly
              value={state.mask.direction}
              onChange={(direction) => updateMask({ direction })}
              options={DIRECTIONS.map((d) => ({
                value: d,
                label: anchorOptions[d],
                icon: DIRECTION_ICONS[d],
              }))}
            />
          </Field>
        ) : null}
        {state.mask.type !== "none" ? (
          <>
            <ControlSlider
              label={state.mask.type === "linear" ? t.mask.length : t.mask.size}
              value={Math.min(state.mask.size, sizeMax)}
              onChange={(size) => updateMask({ size })}
              min={LIMITS.maskSize.min}
              max={sizeMax}
              unit="%"
            />
            <ControlSlider
              label={t.mask.softness}
              value={state.mask.softness}
              onChange={(softness) => updateMask({ softness })}
              min={0}
              max={100}
              unit="%"
            />
          </>
        ) : null}
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      code={<CodePanel tabs={tabs} note={t.codeNote} />}
      controls={panel}
    >
      <ToolSection title={shared.presets}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRESETS.map((preset, i) => (
            <button
              key={preset.id}
              type="button"
              aria-label={format(t.presetLabel, { name: preset.name })}
              onClick={() => setState(preset.state)}
              className="group flex min-w-0 flex-col gap-1.5 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span
                className={cn(
                  "relative block aspect-video w-full overflow-hidden rounded-lg transition duration-200 group-hover:brightness-125",
                  tone === "dark" ? "bg-neutral-950" : "bg-neutral-100",
                )}
              >
                <PatternSurface model={presetModels[i]} />
              </span>
              <span className="truncate px-0.5 text-xs text-muted-foreground group-hover:text-foreground">
                {preset.name}
              </span>
            </button>
          ))}
        </div>
      </ToolSection>
    </ToolWorkspace>
  );
}
