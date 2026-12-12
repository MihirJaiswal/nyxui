"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  Download,
  Eraser,
  PenLine,
  Play,
  Redo2,
  RotateCcw,
  Spline,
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
  Field,
  IconButton,
  makeId,
  PreviewStage,
  Segmented,
  TextField,
  ToolButton,
  ToolSection,
  ToolWorkspace,
  useLocalStorage,
  type StageTone,
} from "@/components/tools/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "@/lib/i18n/messages";
import { Canvas } from "./canvas";
import { buildShape, cssCode, reactCode, svgCode } from "./codegen";
import { getExamples, type Example } from "./examples";
import {
  anchorCount,
  bounds,
  CANVAS,
  fitBox,
  fitStroke,
  mapPoints,
  parsePathData,
  parseViewBox,
  type DocStroke,
  type Point,
  type Stroke,
} from "./geometry";
import { ExampleGrid, SavedPaths } from "./panels";
import {
  DEFAULT_ANIM,
  DEFAULT_STYLE,
  EASING_IDS,
  LINECAPS,
  LINEJOINS,
  ORDERS,
  REPEATS,
  type AnimSettings,
  type EasingId,
  type Mode,
  type StrokeStyle,
} from "./settings";
import { isSavedList, SAVED_KEY, type SavedDrawing } from "./storage";
import { useHistory } from "./use-history";

const DEFAULT_SMOOTHING = 3;

/** Copies an example's strokes with fresh ids. */
const fresh = (strokes: readonly Stroke[]): DocStroke[] =>
  strokes.map((s) => ({
    id: makeId(),
    start: s.start,
    segs: s.segs,
    closed: s.closed,
  }));

const plain = (s: Stroke): Stroke => ({
  id: s.id,
  start: s.start,
  segs: s.segs,
  closed: s.closed,
});

const isEasing = (v: string): v is EasingId =>
  (EASING_IDS as readonly string[]).includes(v);

const isTyping = (el: EventTarget | null): boolean =>
  el instanceof HTMLElement &&
  (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** SVG Line Draw: sketch, smooth, edit and animate a hand-drawn line. */
export default function SvgLineDraw(): React.ReactElement {
  const t = useT().tools;
  const tt = t.svgLineDraw;
  const reduce = useReducedMotion() ?? false;
  const examples = useMemo(getExamples, []);
  const history = useHistory<DocStroke[]>(() =>
    fresh(examples[0]?.strokes ?? []),
  );
  const doc = history.present;

  const [mode, setModeState] = useState<Mode>("preview");
  const [smoothing, setSmoothing] = useState(DEFAULT_SMOOTHING);
  const [decimals, setDecimals] = useState<"1" | "2">("1");
  const [style, setStyle] = useState<StrokeStyle>(DEFAULT_STYLE);
  const [anim, setAnim] = useState<AnimSettings>(DEFAULT_ANIM);
  const [tone, setTone] = useState<StageTone>("dark");
  const [replays, setReplays] = useState(0);
  const [manualPlay, setManualPlay] = useState(false);
  const [saved, setSaved] = useLocalStorage<SavedDrawing[]>(
    SAVED_KEY,
    [],
    isSavedList,
  );
  const [pasteD, setPasteD] = useState("");
  const [pasteBox, setPasteBox] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);
  const pasteId = useId();

  const setMode = (next: Mode): void => {
    setModeState(next);
    setManualPlay(false);
    if (next === "preview") setReplays((n) => n + 1);
  };

  const patchStyle = (p: Partial<StrokeStyle>): void =>
    setStyle((s) => ({ ...s, ...p }));
  const patchAnim = (p: Partial<AnimSettings>): void =>
    setAnim((a) => ({ ...a, ...p }));

  // Freehand strokes are re-fitted from their raw samples with the current
  // smoothing until they are edited.
  const strokes = useMemo<Stroke[]>(
    () =>
      doc.map((s) => (s.raw ? fitStroke(s.raw, smoothing, s.id) : plain(s))),
    [doc, smoothing],
  );
  const pointCount = strokes.reduce((n, s) => n + anchorCount(s), 0);

  // --- History-backed edits ----------------------------------------------

  const { commit, begin, replace, end, undo, redo } = history;

  const onDrawn = useCallback(
    (raw: Point[]) => {
      const id = makeId();
      commit([...doc, { ...fitStroke(raw, smoothing, id), raw }]);
    },
    [commit, doc, smoothing],
  );

  const onEditStart = useCallback(() => {
    begin(doc);
    replace(strokes);
  }, [begin, replace, doc, strokes]);

  const onEditOnce = useCallback((next: Stroke[]) => commit(next), [commit]);

  const clear = (): void => {
    if (!doc.length) return;
    commit([]);
    toast(tt.cleared);
  };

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

  // --- Loading -------------------------------------------------------------

  const pickExample = (ex: Example): void => {
    commit(fresh(ex.strokes));
    toast(format(tt.examples.loaded, { name: ex.name }));
  };

  const loadPasted = (): void => {
    const d = pasteD.trim();
    if (!d) {
      setPasteError(tt.paste.errors.empty);
      return;
    }
    let viewBox = null;
    if (pasteBox.trim()) {
      viewBox = parseViewBox(pasteBox);
      if (!viewBox) {
        setPasteError(tt.paste.errors.viewBox);
        return;
      }
    }
    const parsed = parsePathData(d, makeId);
    if (parsed === null) {
      setPasteError(tt.paste.errors.invalid);
      return;
    }
    const source = viewBox ?? bounds(parsed);
    if (!parsed.length || !source) {
      setPasteError(tt.paste.errors.noSegments);
      return;
    }
    const pad = viewBox ? 16 : 48;
    const map = fitBox(source, {
      x: pad,
      y: pad,
      width: CANVAS.width - pad * 2,
      height: CANVAS.height - pad * 2,
    });
    commit(mapPoints(parsed, map));
    setPasteError(null);
    toast.success(tt.paste.loaded);
  };

  const save = (name: string): void => {
    if (!strokes.length) {
      toast.error(tt.saved.nothingToSave);
      return;
    }
    const item: SavedDrawing = {
      id: makeId(),
      name: name || t.shared.untitled,
      strokes: strokes.map(plain),
      style,
      anim,
    };
    setSaved((list) => [item, ...list]);
    toast.success(format(tt.saved.savedToast, { name: item.name }));
  };

  const loadSaved = (item: SavedDrawing): void => {
    commit(fresh(item.strokes));
    setStyle(item.style);
    setAnim(item.anim);
    toast(format(tt.saved.loadedToast, { name: item.name }));
  };

  const deleteSaved = (item: SavedDrawing): void =>
    setSaved((list) => list.filter((x) => x.id !== item.id));

  const resetSettings = (): void => {
    setStyle(DEFAULT_STYLE);
    setAnim(DEFAULT_ANIM);
    setSmoothing(DEFAULT_SMOOTHING);
  };

  // --- Output --------------------------------------------------------------

  const shape = useMemo(
    () => buildShape(strokes, style, anim.reverse, Number(decimals)),
    [strokes, style, anim.reverse, decimals],
  );
  const tabs = useMemo(() => {
    const has = shape.paths.length > 0;
    return [
      {
        id: "react",
        label: tt.code.react,
        code: has ? reactCode(shape, style, anim) : tt.code.empty,
      },
      {
        id: "css",
        label: tt.code.css,
        code: has ? cssCode(shape, style, anim) : tt.code.empty,
      },
      {
        id: "svg",
        label: tt.code.svg,
        code: has ? svgCode(shape, style) : tt.code.empty,
      },
    ];
  }, [shape, style, anim, tt.code]);

  const download = (): void => {
    if (!shape.paths.length) return;
    const blob = new Blob([`${svgCode(shape, style)}\n`], {
      type: "image/svg+xml",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "line-drawing.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // --- Preview -------------------------------------------------------------

  const animate = !reduce || manualPlay;
  const previewAnim: AnimSettings =
    reduce && manualPlay ? { ...anim, repeat: "once" } : anim;
  // Remount the animation when anything that shapes its timeline changes.
  const playKey = `${replays}|${JSON.stringify(previewAnim)}|${style.linecap}|${style.dashed}|${strokes.length}`;

  const replay = (): void => {
    if (reduce) setManualPlay(true);
    setReplays((n) => n + 1);
  };

  const modeOptions = [
    { value: "draw", label: tt.modes.draw, icon: <PenLine /> },
    { value: "edit", label: tt.modes.edit, icon: <Spline /> },
    { value: "preview", label: tt.modes.preview, icon: <Play /> },
  ] as const;

  const preview = (
    <PreviewStage
      backdrop="grid"
      tone={tone}
      onToneChange={setTone}
      bleed
      className="flex flex-col pt-14"
      toolbar={
        <Segmented
          label={tt.modes.label}
          value={mode}
          onChange={setMode}
          options={modeOptions}
          fit
          className="bg-background/80 backdrop-blur dark:bg-neutral-900/80"
        />
      }
    >
      <div className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-2xl">
          <Canvas
            mode={mode}
            strokes={strokes}
            style={style}
            anim={previewAnim}
            playKey={playKey}
            animate={animate}
            onDrawn={onDrawn}
            onEditStart={onEditStart}
            onEditUpdate={replace}
            onEditEnd={end}
            onEditOnce={onEditOnce}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 pb-3">
        <div className="flex items-center gap-0.5">
          <IconButton
            label={t.shared.undo}
            onClick={undo}
            disabled={!history.canUndo}
          >
            <Undo2 />
          </IconButton>
          <IconButton
            label={t.shared.redo}
            onClick={redo}
            disabled={!history.canRedo}
          >
            <Redo2 />
          </IconButton>
          <IconButton
            label={t.shared.clear}
            onClick={clear}
            disabled={!doc.length}
          >
            <Eraser />
          </IconButton>
        </div>
        <p className="min-w-0 flex-1 text-xs opacity-60">
          {mode === "edit" && strokes.length
            ? tt.canvas.editHint
            : mode === "preview" && reduce && !manualPlay
              ? t.shared.reducedMotion
              : // Each "label: n" segment stays on one line (CJK would
                // otherwise break between the label and its number).
                format(tt.canvas.stats, {
                  strokes: strokes.length,
                  points: pointCount,
                })
                  .split(/(\s*[·・]\s*)/)
                  .map((part, i) =>
                    i % 2 ? (
                      part
                    ) : (
                      <span key={i} className="whitespace-nowrap">
                        {part}
                      </span>
                    ),
                  )}
        </p>
        {mode === "preview" ? (
          <ToolButton
            variant="ghost"
            onClick={replay}
            disabled={!strokes.length}
          >
            {reduce ? <Play /> : <RotateCcw />}
            {reduce ? tt.canvas.play : tt.canvas.replay}
          </ToolButton>
        ) : null}
      </div>
    </PreviewStage>
  );

  const controls = (
    <ControlPanel
      title={t.shared.controls}
      actions={
        <IconButton label={t.shared.reset} onClick={resetSettings}>
          <RotateCcw />
        </IconButton>
      }
    >
      <ControlSection title={tt.drawing.title}>
        <div className="flex flex-col gap-1.5">
          <ControlSlider
            label={tt.drawing.smoothing}
            value={smoothing}
            onChange={setSmoothing}
            min={0.5}
            max={20}
            step={0.5}
            format={(v) => v.toFixed(1)}
          />
          <p className="text-xs text-muted-foreground">
            {tt.drawing.smoothingHint}
          </p>
        </div>
        <Field label={tt.drawing.decimals}>
          <Segmented
            label={tt.drawing.decimals}
            value={decimals}
            onChange={setDecimals}
            options={[
              { value: "1", label: "0.0" },
              { value: "2", label: "0.00" },
            ]}
          />
        </Field>
      </ControlSection>

      <ControlSection title={tt.stroke.title}>
        <ColorField
          label={t.shared.color}
          value={style.color}
          onChange={(color) => patchStyle({ color })}
          alpha
        />
        <ControlSlider
          label={tt.stroke.width}
          value={style.width}
          onChange={(width) => patchStyle({ width })}
          min={1}
          max={40}
          step={0.5}
          format={(v) => `${v}`}
        />
        <Field label={tt.stroke.linecap}>
          <Segmented
            label={tt.stroke.linecap}
            value={style.linecap}
            onChange={(linecap) => patchStyle({ linecap })}
            options={LINECAPS.map((v) => ({
              value: v,
              label: tt.stroke.caps[v],
            }))}
          />
        </Field>
        <Field label={tt.stroke.linejoin}>
          <Segmented
            label={tt.stroke.linejoin}
            value={style.linejoin}
            onChange={(linejoin) => patchStyle({ linejoin })}
            options={LINEJOINS.map((v) => ({
              value: v,
              label: tt.stroke.joins[v],
            }))}
          />
        </Field>
        <ControlSwitch
          label={tt.stroke.dashed}
          checked={style.dashed}
          onChange={(dashed) => patchStyle({ dashed })}
        />
        {style.dashed ? (
          <>
            <ControlSlider
              label={tt.stroke.dash}
              value={style.dash}
              onChange={(dash) => patchStyle({ dash })}
              min={1}
              max={60}
            />
            <ControlSlider
              label={tt.stroke.gap}
              value={style.gap}
              onChange={(gap) => patchStyle({ gap })}
              min={1}
              max={60}
            />
          </>
        ) : null}
      </ControlSection>

      <ControlSection title={tt.animation.title}>
        <ControlSlider
          label={tt.animation.duration}
          value={anim.duration}
          onChange={(duration) => patchAnim({ duration })}
          min={0.2}
          max={8}
          step={0.1}
          format={(v) => `${v.toFixed(1)}s`}
        />
        <ControlSlider
          label={tt.animation.delay}
          value={anim.delay}
          onChange={(delay) => patchAnim({ delay })}
          min={0}
          max={4}
          step={0.1}
          format={(v) => `${v.toFixed(1)}s`}
        />
        <Field label={tt.animation.easing}>
          <Select
            value={anim.easing}
            onValueChange={(v) => {
              if (isEasing(v)) patchAnim({ easing: v });
            }}
          >
            <SelectTrigger
              size="sm"
              aria-label={tt.animation.easing}
              className="w-full border-0 bg-muted text-xs focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/70"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {EASING_IDS.map((id) => (
                <SelectItem key={id} value={id} className="text-xs">
                  {tt.animation.easings[id]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label={tt.animation.repeat}>
          <Segmented
            label={tt.animation.repeat}
            value={anim.repeat}
            onChange={(repeat) => patchAnim({ repeat })}
            options={REPEATS.map((v) => ({
              value: v,
              label: tt.animation.repeats[v],
            }))}
          />
        </Field>
        {anim.repeat !== "once" ? (
          <ControlSlider
            label={tt.animation.pause}
            value={anim.pause}
            onChange={(pause) => patchAnim({ pause })}
            min={0}
            max={4}
            step={0.1}
            format={(v) => `${v.toFixed(1)}s`}
          />
        ) : null}
        <Field label={tt.animation.order}>
          <Segmented
            label={tt.animation.order}
            value={anim.order}
            onChange={(order) => patchAnim({ order })}
            options={ORDERS.map((v) => ({
              value: v,
              label: tt.animation.orders[v],
            }))}
          />
        </Field>
        <ControlSlider
          label={tt.animation.stagger}
          value={anim.stagger}
          onChange={(stagger) => patchAnim({ stagger })}
          min={0}
          max={2}
          step={0.05}
          format={(v) => `${v.toFixed(2)}s`}
          disabled={strokes.length < 2}
        />
        <ControlSwitch
          label={tt.animation.reverse}
          description={tt.animation.reverseHint}
          checked={anim.reverse}
          onChange={(reverse) => patchAnim({ reverse })}
        />
      </ControlSection>

      <ControlSection title={tt.paste.title}>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            loadPasted();
          }}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor={`${pasteId}-d`}
              className="text-xs text-muted-foreground"
            >
              {tt.paste.d}
            </label>
            <textarea
              id={`${pasteId}-d`}
              value={pasteD}
              onChange={(e) => {
                setPasteD(e.target.value);
                setPasteError(null);
              }}
              placeholder={tt.paste.dPlaceholder}
              spellCheck={false}
              rows={3}
              aria-invalid={pasteError ? true : undefined}
              aria-describedby={pasteError ? `${pasteId}-err` : undefined}
              className="min-h-20 w-full resize-y rounded-lg bg-muted px-2.5 py-2 font-mono text-xs text-foreground outline-none ring-brand placeholder:text-muted-foreground/70 focus-visible:ring-2 dark:bg-neutral-800/70"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor={`${pasteId}-vb`}
              className="text-xs text-muted-foreground"
            >
              {tt.paste.viewBox}
            </label>
            <TextField
              id={`${pasteId}-vb`}
              value={pasteBox}
              onChange={(v) => {
                setPasteBox(v);
                setPasteError(null);
              }}
              placeholder={tt.paste.viewBoxPlaceholder}
              mono
            />
          </div>
          {pasteError ? (
            <p
              id={`${pasteId}-err`}
              role="alert"
              className="text-xs text-destructive"
            >
              {pasteError}
            </p>
          ) : null}
          <ToolButton type="submit">{tt.paste.load}</ToolButton>
        </form>
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      controls={controls}
      code={
        <CodePanel
          tabs={tabs}
          actions={
            <ToolButton
              variant="ghost"
              onClick={download}
              disabled={!shape.paths.length}
            >
              <Download />
              <span className="hidden sm:inline">{tt.code.download}</span>
              <span className="sr-only sm:hidden">{tt.code.download}</span>
            </ToolButton>
          }
        />
      }
    >
      <ToolSection title={tt.examples.title}>
        <ExampleGrid examples={examples} onPick={pickExample} />
      </ToolSection>
      <ToolSection title={tt.saved.title}>
        <SavedPaths
          items={saved}
          onSave={save}
          onLoad={loadSaved}
          onDelete={deleteSaved}
          canSave={strokes.length > 0}
        />
      </ToolSection>
    </ToolWorkspace>
  );
}
