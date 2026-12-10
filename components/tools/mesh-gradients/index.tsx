"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  Download,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/components/i18n/I18nProvider";
import {
  CodePanel,
  ColorField,
  ControlPanel,
  ControlSection,
  ControlSlider,
  ControlSwitch,
  IconButton,
  PreviewStage,
  ToolSection,
  ToolWorkspace,
  makeId,
  useLocalStorage,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { cssStyle, toCss, toReact, toTailwind } from "./export";
import type { MeshSettings } from "./model";
import { MeshCanvas, type MeshCanvasApi } from "./mesh-canvas";
import {
  DEFAULT_STATE,
  LIMITS,
  MAX_POINTS,
  MIN_POINTS,
  type MeshPoint,
  type MeshState,
  isMeshState,
  newPoint,
  randomState,
} from "./model";
import { PointHandles } from "./point-handles";
import { PRESETS, type MeshPreset } from "./presets";

function two(value: number): string {
  return value.toFixed(2);
}

/** Mesh Gradient tool: draggable colour points blended by a WebGL shader. */
export default function MeshGradientTool(): React.ReactElement {
  const t = useT().tools.meshGradients;
  const shared = useT().tools.shared;
  const reduce = useReducedMotion() ?? false;
  const [state, setState] = useLocalStorage<MeshState>(
    "mesh-gradients",
    DEFAULT_STATE,
    isMeshState,
  );
  const [selectedId, setSelectedId] = useState(DEFAULT_STATE.points[0].id);
  const [unsupported, setUnsupported] = useState(false);
  const canvasApi = useRef<MeshCanvasApi | null>(null);
  const onUnsupported = useCallback(() => setUnsupported(true), []);

  const selected =
    state.points.find((p) => p.id === selectedId) ?? state.points[0];
  const selectedIndex = state.points.indexOf(selected);
  const playing = state.animate && !reduce;
  const canAdd = state.points.length < MAX_POINTS;
  const canRemove = state.points.length > MIN_POINTS;

  const patch = (next: Partial<MeshState>): void =>
    setState((prev) => ({ ...prev, ...next }));

  const updatePoint = useCallback(
    (id: string, next: Partial<Omit<MeshPoint, "id">>): void =>
      setState((prev) => ({
        ...prev,
        points: prev.points.map((p) => (p.id === id ? { ...p, ...next } : p)),
      })),
    [setState],
  );

  const movePoint = useCallback(
    (id: string, x: number, y: number) => updatePoint(id, { x, y }),
    [updatePoint],
  );

  const removePoint = useCallback(
    (id: string): void =>
      setState((prev) =>
        prev.points.length > MIN_POINTS
          ? { ...prev, points: prev.points.filter((p) => p.id !== id) }
          : prev,
      ),
    [setState],
  );

  const addPoint = (): void => {
    if (!canAdd) return;
    const point = newPoint(state.points);
    setState((prev) =>
      prev.points.length < MAX_POINTS
        ? { ...prev, points: [...prev.points, point] }
        : prev,
    );
    setSelectedId(point.id);
  };

  const applyPreset = (preset: MeshPreset): void => {
    const points = preset.points.map((p) => ({ ...p, id: makeId() }));
    setState((prev) => ({
      base: preset.base,
      points,
      speed: preset.speed,
      warp: preset.warp,
      noiseScale: preset.noiseScale,
      grain: preset.grain,
      softness: preset.softness,
      animate: prev.animate,
    }));
    setSelectedId(points[0].id);
  };

  const randomize = (): void => {
    const next = randomState(state.animate);
    setState(next);
    setSelectedId(next.points[0].id);
  };

  const reset = (): void => {
    setState(DEFAULT_STATE);
    setSelectedId(DEFAULT_STATE.points[0].id);
  };

  const download = (): void => {
    const url = canvasApi.current?.snapshot();
    if (!url) {
      toast.error(t.downloadFailed);
      return;
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = "mesh-gradient.png";
    a.click();
  };

  const tabs = useMemo(
    () => [
      { id: "css", label: t.tabCss, code: toCss(state) },
      { id: "tailwind", label: t.tabTailwind, code: toTailwind(state) },
      { id: "react", label: t.tabReact, code: toReact(state, state.animate) },
    ],
    [state, t.tabCss, t.tabTailwind, t.tabReact],
  );

  const preview = (
    <PreviewStage
      bleed
      backdrop="plain"
      toolbar={
        <>
          <IconButton
            label={playing ? t.pause : t.play}
            onClick={() => patch({ animate: !state.animate })}
            disabled={reduce || unsupported}
            className="bg-neutral-900/70 text-neutral-100 backdrop-blur hover:bg-neutral-800 hover:text-white"
          >
            {playing ? <Pause /> : <Play />}
          </IconButton>
          <IconButton
            label={t.downloadPng}
            onClick={download}
            disabled={unsupported}
            className="bg-neutral-900/70 text-neutral-100 backdrop-blur hover:bg-neutral-800 hover:text-white"
          >
            <Download />
          </IconButton>
        </>
      }
    >
      {unsupported ? (
        <StaticMesh settings={state} />
      ) : (
        <MeshCanvas
          settings={state}
          playing={playing}
          onUnsupported={onUnsupported}
          apiRef={canvasApi}
        />
      )}
      <PointHandles
        points={state.points}
        selectedId={selected.id}
        onSelect={setSelectedId}
        onMove={movePoint}
        onRemove={removePoint}
        canRemove={canRemove}
      />
      <p className="pointer-events-none absolute inset-x-3 bottom-3 w-fit rounded-md bg-neutral-950/60 px-2 py-1 text-xs text-neutral-200 backdrop-blur">
        {unsupported ? t.fallback : t.hint}
      </p>
    </PreviewStage>
  );

  const controls = (
    <ControlPanel
      title={shared.controls}
      actions={
        <>
          <IconButton label={shared.randomize} onClick={randomize}>
            <Shuffle />
          </IconButton>
          <IconButton label={shared.reset} onClick={reset}>
            <RotateCcw />
          </IconButton>
        </>
      }
    >
      <ControlSection
        title={t.points}
        actions={
          <IconButton label={t.addPoint} onClick={addPoint} disabled={!canAdd}>
            <Plus />
          </IconButton>
        }
      >
        <ColorField
          label={t.base}
          value={state.base}
          onChange={(base) => patch({ base })}
        />
        <ul className="flex flex-col gap-1">
          {state.points.map((p, i) => {
            const active = p.id === selected.id;
            const name = format(t.point, { n: i + 1 });
            return (
              <li key={p.id} className="flex items-center gap-1">
                <button
                  type="button"
                  aria-pressed={active}
                  aria-label={format(t.selectPoint, { n: i + 1 })}
                  onClick={() => setSelectedId(p.id)}
                  className={cn(
                    "flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                    active
                      ? "bg-muted text-foreground dark:bg-neutral-800"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground dark:hover:bg-neutral-800/60",
                  )}
                >
                  <span
                    aria-hidden
                    className="size-3 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(128,128,128,0.35)]"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="truncate">{name}</span>
                  <span className="ml-auto font-mono tabular-nums text-muted-foreground">
                    {Math.round(p.x * 100)},{Math.round(p.y * 100)}
                  </span>
                </button>
                <ColorField
                  compact
                  label={name}
                  value={p.color}
                  onChange={(color) => updatePoint(p.id, { color })}
                />
                <IconButton
                  label={format(t.removePoint, { n: i + 1 })}
                  onClick={() => removePoint(p.id)}
                  disabled={!canRemove}
                >
                  <X />
                </IconButton>
              </li>
            );
          })}
        </ul>
        <ControlSlider
          label={`${format(t.point, { n: selectedIndex + 1 })} · ${t.radius}`}
          value={selected.radius}
          onChange={(radius) => updatePoint(selected.id, { radius })}
          {...LIMITS.radius}
          format={two}
        />
        <p className="text-xs text-muted-foreground">
          {format(t.limits, { min: MIN_POINTS, max: MAX_POINTS })}
        </p>
      </ControlSection>

      <ControlSection title={t.motion}>
        <ControlSwitch
          label={t.animate}
          checked={playing}
          onChange={(animate) => patch({ animate })}
          disabled={reduce}
          description={reduce ? shared.reducedMotion : undefined}
        />
        <ControlSlider
          label={t.speed}
          value={state.speed}
          onChange={(speed) => patch({ speed })}
          {...LIMITS.speed}
          format={two}
        />
        <ControlSlider
          label={t.warp}
          value={state.warp}
          onChange={(warp) => patch({ warp })}
          {...LIMITS.warp}
          format={two}
        />
        <ControlSlider
          label={t.noiseScale}
          value={state.noiseScale}
          onChange={(noiseScale) => patch({ noiseScale })}
          {...LIMITS.noiseScale}
          format={two}
        />
      </ControlSection>

      <ControlSection title={t.texture}>
        <ControlSlider
          label={t.grain}
          value={state.grain}
          onChange={(grain) => patch({ grain })}
          {...LIMITS.grain}
          format={two}
        />
        <ControlSlider
          label={t.softness}
          value={state.softness}
          onChange={(softness) => patch({ softness })}
          {...LIMITS.softness}
          format={two}
        />
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      code={<CodePanel tabs={tabs} note={t.codeNote} />}
      controls={controls}
    >
      <ToolSection title={shared.presets}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-label={format(t.applyPreset, { name: preset.name })}
              className="group flex flex-col gap-1.5 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span
                aria-hidden
                className="block aspect-video w-full rounded-xl shadow-[inset_0_0_0_1px_rgba(128,128,128,0.2)] transition-transform group-hover:scale-102 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                style={cssStyle(preset)}
              />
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

/** No-WebGL fallback: the static CSS, sized to the stage's real aspect. */
function StaticMesh({
  settings,
}: {
  settings: MeshSettings;
}): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const [aspect, setAspect] = useState<number | undefined>(undefined);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setAspect(width / height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-0"
      style={cssStyle(settings, aspect)}
    />
  );
}
