"use client";

import { useMemo, useState } from "react";
import { Moon, Plus, RotateCcw, Sun } from "lucide-react";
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
  makeId,
  PreviewStage,
  Segmented,
  type StageTone,
  ToolButton,
  ToolWorkspace,
  useLocalStorage,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { PresetGrid, SavedList } from "./collections";
import { shadowValue, toCss, toCssVariables, toTailwind } from "./generate";
import { LayerList } from "./layer-list";
import { PRESETS, type ShadowPreset } from "./presets";
import {
  isSavedList,
  type LayerSpec,
  type SavedShadow,
  type ShadowLayer,
  type ShadowSets,
  type Target,
} from "./types";

const DEFAULT_TARGET: Target = {
  width: 240,
  height: 160,
  radius: 16,
  fill: { light: "#ffffff", dark: "#171717" },
};

const DEFAULT_PRESET_ID = "cashmere";

function fromSpecs(specs: readonly LayerSpec[]): ShadowLayer[] {
  return specs.map((s) => ({ ...s, id: makeId(), visible: true }));
}

function cloneLayers(layers: readonly ShadowLayer[]): ShadowLayer[] {
  return layers.map((l) => ({ ...l, id: makeId() }));
}

function presetSets(preset: ShadowPreset): ShadowSets {
  return {
    light: fromSpecs(preset.light),
    dark: fromSpecs(preset.dark ?? preset.light),
  };
}

function defaultSets(): ShadowSets {
  const preset = PRESETS.find((p) => p.id === DEFAULT_PRESET_ID) ?? PRESETS[0];
  return presetSets(preset);
}

function newLayer(tone: StageTone): ShadowLayer {
  return {
    id: makeId(),
    x: 0,
    y: 8,
    blur: 16,
    spread: -4,
    color: tone === "dark" ? "rgba(0, 0, 0, 0.5)" : "rgba(15, 23, 42, 0.12)",
    inset: false,
    visible: true,
  };
}

/** Layered box-shadow editor with separate light and dark stacks. */
export default function ShadowGenerator(): React.ReactElement {
  const t = useT().tools;
  const s = t.shadows;

  const [tone, setTone] = useState<StageTone>("light");
  const [sets, setSets] = useState<ShadowSets>(defaultSets);
  const [selected, setSelected] = useState<Record<StageTone, string | null>>({
    light: null,
    dark: null,
  });
  const [target, setTarget] = useState<Target>(DEFAULT_TARGET);
  const [saved, setSaved] = useLocalStorage<SavedShadow[]>(
    "shadows:saved",
    [],
    isSavedList,
  );

  const layers = sets[tone];
  const current =
    layers.find((l) => l.id === selected[tone]) ?? layers[0] ?? null;
  const currentIndex = current ? layers.indexOf(current) : -1;

  const setLayers = (fn: (prev: ShadowLayer[]) => ShadowLayer[]): void =>
    setSets((prev) => ({ ...prev, [tone]: fn(prev[tone]) }));

  const select = (id: string | null): void =>
    setSelected((prev) => ({ ...prev, [tone]: id }));

  const patchLayer = (id: string, patch: Partial<ShadowLayer>): void =>
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    );

  const addLayer = (): void => {
    const layer = newLayer(tone);
    setLayers((prev) => [...prev, layer]);
    select(layer.id);
  };

  const duplicateLayer = (id: string): void => {
    const copy = { ...(layers.find((l) => l.id === id) ?? newLayer(tone)) };
    copy.id = makeId();
    setLayers((prev) => {
      const i = prev.findIndex((l) => l.id === id);
      return [...prev.slice(0, i + 1), copy, ...prev.slice(i + 1)];
    });
    select(copy.id);
  };

  const removeLayer = (id: string): void => {
    const i = layers.findIndex((l) => l.id === id);
    const rest = layers.filter((l) => l.id !== id);
    setLayers(() => rest);
    if (current?.id === id) {
      select(rest[Math.min(i, rest.length - 1)]?.id ?? null);
    }
  };

  const moveLayer = (id: string, delta: -1 | 1): void =>
    setLayers((prev) => {
      const i = prev.findIndex((l) => l.id === id);
      const j = i + delta;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const applySets = (next: ShadowSets): void => {
    setSets(next);
    setSelected({
      light: next.light[0]?.id ?? null,
      dark: next.dark[0]?.id ?? null,
    });
  };

  const applyPreset = (preset: ShadowPreset): void => {
    applySets(presetSets(preset));
    toast.success(format(s.presetApplied, { name: preset.name }));
  };

  const copyLightToDark = (): void => {
    const dark = cloneLayers(sets.light);
    setSets((prev) => ({ ...prev, dark }));
    setSelected((prev) => ({ ...prev, dark: dark[0]?.id ?? null }));
    setTone("dark");
    toast.success(s.copiedLightToDark);
  };

  const reset = (): void => {
    applySets(defaultSets());
    setTarget(DEFAULT_TARGET);
    toast.success(s.resetToast);
  };

  const save = (name: string): void => {
    const item: SavedShadow = {
      id: makeId(),
      name,
      favorite: false,
      createdAt: Date.now(),
      light: cloneLayers(sets.light),
      dark: cloneLayers(sets.dark),
    };
    setSaved((prev) => [item, ...prev]);
    toast.success(format(s.savedToast, { name }));
  };

  const fill = target.fill[tone];

  const tabs = useMemo(
    () => [
      { id: "css", label: s.tabs.css, code: toCss(sets) },
      { id: "tailwind", label: s.tabs.tailwind, code: toTailwind(sets) },
      { id: "variables", label: s.tabs.variables, code: toCssVariables(sets) },
    ],
    [sets, s.tabs],
  );

  const toneOptions = [
    { value: "light", label: t.shared.stage.light, icon: <Sun /> },
    { value: "dark", label: t.shared.stage.dark, icon: <Moon /> },
  ] as const;

  const preview = (
    <PreviewStage tone={tone} onToneChange={setTone} backdrop="dots">
      <div
        className="max-w-full shrink-0"
        style={{
          width: target.width,
          height: target.height,
          borderRadius: target.radius,
          background: fill,
          boxShadow: shadowValue(layers),
        }}
      />
    </PreviewStage>
  );

  const controls = (
    <ControlPanel
      title={t.shared.controls}
      actions={
        <IconButton label={t.shared.reset} onClick={reset}>
          <RotateCcw />
        </IconButton>
      }
    >
      <ControlSection>
        <Segmented
          label={s.editing}
          value={tone}
          onChange={setTone}
          options={toneOptions}
        />
        <ToolButton onClick={copyLightToDark} className="w-full">
          {s.copyLightToDark}
        </ToolButton>
      </ControlSection>

      <ControlSection
        title={s.layers}
        actions={
          <ToolButton variant="ghost" onClick={addLayer} className="h-7 px-2">
            <Plus />
            {s.addLayer}
          </ToolButton>
        }
      >
        <LayerList
          layers={layers}
          selectedId={current?.id ?? null}
          onSelect={select}
          onToggle={(id) =>
            patchLayer(id, {
              visible: !(layers.find((l) => l.id === id)?.visible ?? true),
            })
          }
          onMove={moveLayer}
          onDuplicate={duplicateLayer}
          onRemove={removeLayer}
        />
      </ControlSection>

      {current ? (
        <ControlSection title={format(s.layer, { n: currentIndex + 1 })}>
          <ControlSlider
            label={s.offsetX}
            value={current.x}
            onChange={(x) => patchLayer(current.id, { x })}
            min={-100}
            max={100}
            unit="px"
          />
          <ControlSlider
            label={s.offsetY}
            value={current.y}
            onChange={(y) => patchLayer(current.id, { y })}
            min={-100}
            max={100}
            unit="px"
          />
          <ControlSlider
            label={s.blur}
            value={current.blur}
            onChange={(blur) => patchLayer(current.id, { blur })}
            min={0}
            max={160}
            unit="px"
          />
          <ControlSlider
            label={s.spread}
            value={current.spread}
            onChange={(spread) => patchLayer(current.id, { spread })}
            min={-60}
            max={60}
            unit="px"
          />
          <ColorField
            label={t.shared.color}
            value={current.color}
            onChange={(color) => patchLayer(current.id, { color })}
            alpha
          />
          <ControlSwitch
            label={s.inset}
            description={s.insetHint}
            checked={current.inset}
            onChange={(inset) => patchLayer(current.id, { inset })}
          />
        </ControlSection>
      ) : null}

      <ControlSection title={s.element}>
        <ControlSlider
          label={s.width}
          value={target.width}
          onChange={(width) => setTarget((p) => ({ ...p, width }))}
          min={40}
          max={400}
          unit="px"
        />
        <ControlSlider
          label={s.height}
          value={target.height}
          onChange={(height) => setTarget((p) => ({ ...p, height }))}
          min={40}
          max={400}
          unit="px"
        />
        <ControlSlider
          label={s.radius}
          value={target.radius}
          onChange={(radius) => setTarget((p) => ({ ...p, radius }))}
          min={0}
          max={200}
          unit="px"
        />
        <ColorField
          label={s.fill}
          value={fill}
          onChange={(color) =>
            setTarget((p) => ({ ...p, fill: { ...p.fill, [tone]: color } }))
          }
          alpha
        />
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      controls={controls}
      code={<CodePanel tabs={tabs} />}
    >
      <PresetGrid
        presets={PRESETS}
        tone={tone}
        fill={fill}
        onApply={applyPreset}
      />
      <SavedList
        saved={saved}
        tone={tone}
        fill={fill}
        onSave={save}
        onApply={(item) =>
          applySets({
            light: cloneLayers(item.light),
            dark: cloneLayers(item.dark),
          })
        }
        onToggleFavorite={(id) =>
          setSaved((prev) =>
            prev.map((x) =>
              x.id === id ? { ...x, favorite: !x.favorite } : x,
            ),
          )
        }
        onDelete={(item) => {
          setSaved((prev) => prev.filter((x) => x.id !== item.id));
          toast.success(format(s.deletedToast, { name: item.name }));
        }}
      />
    </ToolWorkspace>
  );
}
