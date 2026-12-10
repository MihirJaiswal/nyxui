"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  animate,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";
import {
  ImageUp,
  Minus,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Undo2,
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
  makeId,
  PreviewStage,
  Segmented,
  TextField,
  ToolButton,
  ToolWorkspace,
  useLocalStorage,
  type StageTone,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { buildCode } from "./code";
import { ShapeEditor } from "./editor";
import {
  DEFAULT_FILL_ID,
  FILL_MODES,
  FILL_PRESETS,
  type FillMode,
} from "./fills";
import {
  anchorCount,
  insertPoint,
  isShape,
  MIN_POINTS,
  parsePath,
  polygonCss,
  removePoint,
  type Handle,
  type ParseError,
  type Shape,
} from "./geometry";
import { ShapeLibrary, type LibraryFilter, type SavedShape } from "./library";
import { DEFAULT_SHAPE_ID, findLibraryShape, LIBRARY } from "./shapes";
import { useHistory } from "./use-history";

const SAVED_KEY = "clip-paths:saved";

function isSavedList(v: unknown): v is SavedShape[] {
  return (
    Array.isArray(v) &&
    v.every(
      (item: unknown) =>
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        "name" in item &&
        "shape" in item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        isShape(item.shape),
    )
  );
}

const INITIAL = findLibraryShape(DEFAULT_SHAPE_ID) ?? LIBRARY[0];

/** True when the keyboard event comes from a text-editing control. */
function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

/** Clip-Path Editor: shape library, point/curve editor and code export. */
export default function ClipPathTool(): React.ReactElement {
  const t = useT().tools.clipPaths;
  const s = useT().tools.shared;
  const reduce = useReducedMotion();

  const history = useHistory<Shape>(INITIAL.shape);
  const shape = history.present;
  const [source, setSource] = useState<{
    key: string | null;
    name: string;
    original: Shape;
  }>({ key: INITIAL.id, name: INITIAL.name, original: INITIAL.shape });
  const [previous, setPrevious] = useState<Shape | null>(null);
  const [selected, setSelected] = useState<Handle | null>(null);

  const [snap, setSnap] = useState(false);
  const [gridStep, setGridStep] = useState(5);
  const [tone, setTone] = useState<StageTone>("dark");

  const [fillMode, setFillMode] = useState<FillMode>("preset");
  const [presetId, setPresetId] = useState(DEFAULT_FILL_ID);
  const [solid, setSolid] = useState("#8b5cf6");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [ghost, setGhost] = useState(0.15);

  const [width, setWidth] = useState(320);
  const [height, setHeight] = useState(320);
  const [radius, setRadius] = useState(0);

  const [customD, setCustomD] = useState("");
  const [customError, setCustomError] = useState<ParseError | null>(null);
  const [saveName, setSaveName] = useState("");
  const [filter, setFilter] = useState<LibraryFilter>("all");
  const [saved, setSaved] = useLocalStorage<SavedShape[]>(
    SAVED_KEY,
    [],
    isSavedList,
  );

  const fileRef = useRef<HTMLInputElement>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const morphRef = useRef<AnimationPlaybackControls | null>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const clipId = `nyx-cp-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  /* Fit the element to the stage width on small screens. */
  useEffect(() => {
    const el = fitRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setAvailable(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scale = available > 0 ? Math.min(1, available / width) : 1;

  /* Uploaded images live as object URLs: revoke on change and unmount. */
  useEffect(() => {
    if (!imageUrl) return;
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  /* Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z and Ctrl+Y anywhere outside text fields. */
  const { undo, redo } = history;
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (!(e.metaKey || e.ctrlKey) || isTyping(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  const clipCss =
    shape.kind === "polygon" ? polygonCss(shape.points) : `url(#${clipId})`;

  /* A shape change cancels a running morph and restores the real clip. */
  useEffect(() => {
    morphRef.current?.stop();
    morphRef.current = null;
    if (clipRef.current) clipRef.current.style.clipPath = clipCss;
  }, [clipCss]);
  useEffect(() => () => morphRef.current?.stop(), []);

  const background = useMemo(() => {
    if (fillMode === "solid") return solid;
    if (fillMode === "image" && imageUrl) {
      return `url("${imageUrl}") center / cover no-repeat`;
    }
    return (FILL_PRESETS.find((f) => f.id === presetId) ?? FILL_PRESETS[0])
      .background;
  }, [fillMode, solid, imageUrl, presetId]);

  const code = useMemo(
    () =>
      buildCode(shape, width, height, {
        pathNote: format(t.code.pathNote, { width, height }),
        svgNote: t.code.svgNote,
      }),
    [shape, width, height, t.code.pathNote, t.code.svgNote],
  );

  /* ---------------- actions ---------------- */

  const applyShape = (key: string | null, name: string, next: Shape): void => {
    setPrevious(shape);
    history.commit(next);
    setSource({ key, name, original: next });
    setSelected(null);
  };

  const reset = (): void => {
    setPrevious(shape);
    history.commit(source.original);
    setSelected(null);
  };

  const selectedIndex =
    selected?.kind === "point" &&
    shape.kind === "polygon" &&
    selected.index < shape.points.length
      ? selected.index
      : null;

  const addPoint = (): void => {
    if (shape.kind !== "polygon") return;
    const n = shape.points.length;
    // After the selected point, otherwise on the longest edge.
    let i = selectedIndex ?? -1;
    if (i < 0) {
      let best = -1;
      shape.points.forEach((a, k) => {
        const b = shape.points[(k + 1) % n];
        const d = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
        if (d > best) {
          best = d;
          i = k;
        }
      });
    }
    const a = shape.points[i];
    const b = shape.points[(i + 1) % n];
    history.commit(
      insertPoint(shape, i, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }),
    );
    setSelected({ kind: "point", index: i + 1 });
  };

  const deletePoint = (): void => {
    if (shape.kind !== "polygon" || selectedIndex === null) return;
    if (shape.points.length <= MIN_POINTS) return;
    history.commit(removePoint(shape, selectedIndex));
    setSelected(null);
  };

  const canMorph =
    previous !== null &&
    previous.kind === "polygon" &&
    shape.kind === "polygon" &&
    previous.points.length === shape.points.length &&
    polygonCss(previous.points) !== polygonCss(shape.points);

  const playMorph = (): void => {
    const el = clipRef.current;
    if (!el || reduce || !previous || previous.kind !== "polygon") return;
    if (shape.kind !== "polygon") return;
    const from = polygonCss(previous.points);
    const to = polygonCss(shape.points);
    morphRef.current?.stop();
    morphRef.current = animate(
      el,
      { clipPath: [to, from, to] },
      { duration: 1.8, ease: "easeInOut" },
    );
  };

  const applyCustom = (): void => {
    const r = parsePath(customD);
    if (!r.ok) {
      setCustomError(r.error);
      return;
    }
    setCustomError(null);
    applyShape(null, t.panel.customName, r.shape);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setImageUrl(URL.createObjectURL(file));
    setFillMode("image");
  };

  const save = (): void => {
    const name = saveName.trim() || s.untitled;
    const item: SavedShape = { id: makeId(), name, shape };
    setSaved((list) => [...list, item]);
    setSource({ key: `saved:${item.id}`, name, original: shape });
    setSaveName("");
    toast.success(format(t.panel.savedToast, { name }));
  };

  const deleteSaved = (id: string): void => {
    const item = saved.find((x) => x.id === id);
    setSaved((list) => list.filter((x) => x.id !== id));
    if (item) toast(format(t.panel.deletedToast, { name: item.name }));
  };

  /* ---------------- render ---------------- */

  const count = anchorCount(shape);

  const preview = (
    <PreviewStage
      backdrop={snap ? "grid" : "dots"}
      tone={tone}
      onToneChange={setTone}
      className="flex-col gap-6 pb-14"
    >
      <div ref={fitRef} className="flex w-full justify-center">
        <ShapeEditor
          shape={shape}
          width={width * scale}
          height={height * scale}
          radius={radius * scale}
          background={background}
          ghostOpacity={ghost}
          clipCss={clipCss}
          clipId={clipId}
          snap={snap}
          gridStep={gridStep / 100}
          selected={selected}
          onSelect={setSelected}
          onPreview={history.preview}
          onCommit={history.commit}
          onCheckpoint={history.checkpoint}
          clipRef={clipRef}
        />
      </div>
      <p className="absolute inset-x-4 bottom-4 text-center text-xs opacity-60">
        {shape.kind === "polygon" ? t.editor.hintPolygon : t.editor.hintCurve}
      </p>
    </PreviewStage>
  );

  const controls = (
    <ControlPanel
      title={s.controls}
      actions={
        <>
          <IconButton
            label={s.undo}
            onClick={history.undo}
            disabled={!history.canUndo}
          >
            <Undo2 />
          </IconButton>
          <IconButton
            label={s.redo}
            onClick={history.redo}
            disabled={!history.canRedo}
          >
            <Redo2 />
          </IconButton>
          <IconButton label={s.reset} onClick={reset}>
            <RotateCcw />
          </IconButton>
        </>
      }
    >
      <ControlSection title={t.panel.shape}>
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="truncate text-foreground">{source.name}</span>
          <span className="shrink-0 font-mono tabular-nums text-muted-foreground">
            {format(
              shape.kind === "polygon" ? t.panel.points : t.panel.anchors,
              { count },
            )}
          </span>
        </div>
        {shape.kind === "polygon" ? (
          <div className="grid grid-cols-2 gap-2">
            <ToolButton onClick={addPoint}>
              <Plus />
              {t.panel.addPoint}
            </ToolButton>
            <ToolButton
              onClick={deletePoint}
              disabled={selectedIndex === null || count <= MIN_POINTS}
              title={count <= MIN_POINTS ? t.panel.minPoints : undefined}
            >
              <Minus />
              {t.panel.removePoint}
            </ToolButton>
          </div>
        ) : null}
        <ToolButton
          onClick={playMorph}
          disabled={!canMorph || !!reduce}
          className="w-full"
        >
          <Play />
          {t.panel.morph}
        </ToolButton>
        <p className="text-xs text-muted-foreground">
          {reduce ? s.reducedMotion : t.panel.morphHint}
        </p>
      </ControlSection>

      <ControlSection title={t.panel.grid}>
        <ControlSwitch label={t.panel.snap} checked={snap} onChange={setSnap} />
        <ControlSlider
          label={t.panel.gridStep}
          value={gridStep}
          onChange={setGridStep}
          min={1}
          max={25}
          unit="%"
          disabled={!snap}
        />
      </ControlSection>

      <ControlSection title={t.panel.fill}>
        <Segmented
          label={t.panel.fill}
          value={fillMode}
          onChange={setFillMode}
          options={FILL_MODES.map((m) => ({
            value: m,
            label: t.panel.fillModes[m],
          }))}
        />
        {fillMode === "preset" ? (
          <div className="grid grid-cols-8 gap-1.5">
            {FILL_PRESETS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-label={f.name}
                title={f.name}
                aria-pressed={presetId === f.id}
                onClick={() => setPresetId(f.id)}
                className="aspect-square rounded-md ring-offset-2 ring-offset-card transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand aria-pressed:ring-2 aria-pressed:ring-foreground"
                style={{ background: f.background }}
              />
            ))}
          </div>
        ) : null}
        {fillMode === "image" ? (
          <div className="flex flex-col gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
              onChange={onFile}
            />
            <ToolButton onClick={() => fileRef.current?.click()}>
              <ImageUp />
              {imageUrl ? t.panel.replaceImage : s.upload}
            </ToolButton>
            <p className="text-xs text-muted-foreground">
              {imageUrl ? t.panel.imageHint : t.panel.imageEmpty}
            </p>
          </div>
        ) : null}
        {fillMode === "solid" ? (
          <ColorField label={s.color} value={solid} onChange={setSolid} />
        ) : null}
        <ControlSlider
          label={t.panel.ghost}
          value={ghost}
          onChange={setGhost}
          min={0}
          max={0.5}
          step={0.01}
          format={(v) => `${Math.round(v * 100)}%`}
        />
      </ControlSection>

      <ControlSection title={t.panel.element}>
        <ControlSlider
          label={t.panel.width}
          value={width}
          onChange={setWidth}
          min={80}
          max={640}
          step={4}
          unit="px"
        />
        <ControlSlider
          label={t.panel.height}
          value={height}
          onChange={setHeight}
          min={80}
          max={480}
          step={4}
          unit="px"
        />
        <ControlSlider
          label={t.panel.radius}
          value={radius}
          onChange={setRadius}
          min={0}
          max={160}
          unit="px"
        />
        <p className="text-xs text-muted-foreground">{t.panel.radiusHint}</p>
      </ControlSection>

      <ControlSection title={t.panel.custom}>
        <textarea
          value={customD}
          onChange={(e) => {
            setCustomD(e.target.value);
            setCustomError(null);
          }}
          rows={3}
          spellCheck={false}
          aria-label={t.panel.custom}
          aria-invalid={customError !== null}
          placeholder={t.panel.customPlaceholder}
          className="w-full resize-y rounded-lg bg-muted px-2.5 py-2 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/70"
        />
        {customError ? (
          <p role="alert" className="text-xs text-destructive">
            {t.panel.errors[customError]}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">{t.panel.customHint}</p>
        )}
        <ToolButton onClick={applyCustom} disabled={customD.trim() === ""}>
          {t.panel.applyPath}
        </ToolButton>
      </ControlSection>

      <ControlSection title={t.panel.saveTitle}>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <TextField
            value={saveName}
            onChange={setSaveName}
            placeholder={t.panel.namePlaceholder}
            aria-label={s.name}
            maxLength={40}
          />
          <ToolButton type="submit" variant="primary">
            {s.save}
          </ToolButton>
        </form>
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      controls={controls}
      code={<CodePanel tabs={code} />}
    >
      <ShapeLibrary
        filter={filter}
        onFilterChange={setFilter}
        activeKey={source.key}
        saved={saved}
        onPick={applyShape}
        onDelete={deleteSaved}
      />
    </ToolWorkspace>
  );
}
