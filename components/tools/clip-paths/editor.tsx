"use client";

import { useRef } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import {
  clampNum,
  ctrlAnchor,
  getHandle,
  handleKey,
  insertPoint,
  listHandles,
  MIN_POINTS,
  moveHandle,
  pathData,
  projectOnSegment,
  removePoint,
  type Handle,
  type Pt,
  type Shape,
} from "./geometry";

interface ShapeEditorProps {
  shape: Shape;
  /** Displayed element size in px (already scaled to fit the stage). */
  width: number;
  height: number;
  /** Border radius for the corner preview, in displayed px. */
  radius: number;
  /** CSS `background` of the clipped content. */
  background: string;
  /** Opacity of the unclipped ghost copy, 0–1. */
  ghostOpacity: number;
  /** Value for the element's `clip-path`. */
  clipCss: string;
  /** Id for the objectBoundingBox clipPath used by curve shapes. */
  clipId: string;
  snap: boolean;
  /** Grid step as a share of the element, 0–1. */
  gridStep: number;
  selected: Handle | null;
  onSelect: (handle: Handle | null) => void;
  /** Live change while dragging; no undo step. */
  onPreview: (update: (prev: Shape) => Shape) => void;
  /** One discrete change; adds an undo step. */
  onCommit: (next: Shape) => void;
  /** Records `before` as the undo step for a finished drag. */
  onCheckpoint: (before: Shape) => void;
  /** The clipped element, for the morph animation. */
  clipRef: React.RefObject<HTMLDivElement | null>;
}

/** Anchors stay on the element; control handles may reach a bit outside. */
function constrain(p: Pt, h: Handle, snap: boolean, step: number): Pt {
  const s = (v: number): number => (snap ? Math.round(v / step) * step : v);
  const lim = h.kind === "ctrl" ? 0.5 : 0;
  return {
    x: clampNum(s(p.x), -lim, 1 + lim),
    y: clampNum(s(p.y), -lim, 1 + lim),
  };
}

const pct = (v: number): string => String(Math.round(v * 100));

/**
 * The clipped element over a ghosted copy, with draggable anchors and
 * bézier handles. All geometry is in the 0–1 box; the overlay SVG uses a
 * 0 0 1 1 viewBox stretched to the element.
 */
export function ShapeEditor({
  shape,
  width,
  height,
  radius,
  background,
  ghostOpacity,
  clipCss,
  clipId,
  snap,
  gridStep,
  selected,
  onSelect,
  onPreview,
  onCommit,
  onCheckpoint,
  clipRef,
}: ShapeEditorProps): React.ReactElement {
  const t = useT().tools.clipPaths.editor;
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ handle: Handle; before: Shape } | null>(null);

  const { anchors, ctrls } = listHandles(shape);
  const selectedKey = selected ? handleKey(selected) : null;
  const outline = pathData(shape, 1, 1, 5);

  const toLocal = (clientX: number, clientY: number): Pt | null => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    return {
      x: (clientX - rect.left) / rect.width,
      y: (clientY - rect.top) / rect.height,
    };
  };

  const onPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    handle: Handle,
  ): void => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus();
    drag.current = { handle, before: shape };
    onSelect(handle);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>): void => {
    const d = drag.current;
    if (!d) return;
    const p = toLocal(e.clientX, e.clientY);
    if (!p) return;
    const to = constrain(p, d.handle, snap, gridStep);
    onPreview((prev) => moveHandle(prev, d.handle, to));
  };

  const endDrag = (): void => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    onCheckpoint(d.before);
  };

  const onKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    handle: Handle,
  ): void => {
    const dirs: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const dir = dirs[e.key];
    if (dir) {
      e.preventDefault();
      const at = getHandle(shape, handle);
      if (!at) return;
      const base = snap ? gridStep : 0.01;
      const step = e.shiftKey ? base * (snap ? 2 : 10) : base;
      const to = constrain(
        { x: at.x + dir[0] * step, y: at.y + dir[1] * step },
        handle,
        snap,
        gridStep,
      );
      onCommit(moveHandle(shape, handle, to));
      return;
    }
    if (
      (e.key === "Delete" || e.key === "Backspace") &&
      handle.kind === "point" &&
      shape.kind === "polygon"
    ) {
      e.preventDefault();
      if (shape.points.length <= MIN_POINTS) return;
      onCommit(removePoint(shape, handle.index));
      const next = Math.min(handle.index, shape.points.length - 2);
      onSelect({ kind: "point", index: next });
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      onSelect(null);
      e.currentTarget.blur();
    }
  };

  const onEdgeDoubleClick = (
    e: React.MouseEvent<SVGLineElement>,
    index: number,
  ): void => {
    if (shape.kind !== "polygon") return;
    const p = toLocal(e.clientX, e.clientY);
    if (!p) return;
    const a = shape.points[index];
    const b = shape.points[(index + 1) % shape.points.length];
    onCommit(insertPoint(shape, index, projectOnSegment(p, a, b)));
    onSelect({ kind: "point", index: index + 1 });
  };

  const gridLines: number[] = [];
  if (snap && gridStep > 0) {
    for (let v = gridStep; v < 1 - 1e-6; v += gridStep) gridLines.push(v);
  }

  const renderHandle = (
    info: { handle: Handle; key: string; at: Pt },
    n: number,
    isCtrl: boolean,
  ): React.ReactElement => {
    const active = info.key === selectedKey;
    const label = format(isCtrl ? t.control : t.point, {
      n,
      x: pct(info.at.x),
      y: pct(info.at.y),
    });
    return (
      <button
        key={info.key}
        type="button"
        aria-label={label}
        title={label}
        aria-pressed={active}
        onPointerDown={(e) => onPointerDown(e, info.handle)}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onFocus={() => onSelect(info.handle)}
        onKeyDown={(e) => onKeyDown(e, info.handle)}
        className={cn(
          "absolute flex size-7 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand active:cursor-grabbing",
          isCtrl ? "z-10" : "z-20",
        )}
        style={{ left: `${info.at.x * 100}%`, top: `${info.at.y * 100}%` }}
      >
        {isCtrl ? (
          <span
            className={cn(
              "size-2.5 rotate-45 rounded-xs border border-brand",
              active ? "bg-brand" : "bg-white",
            )}
          />
        ) : (
          <span
            className={cn(
              "size-3.5 rounded-full border-2 transition-transform",
              active
                ? "scale-125 border-white bg-brand"
                : "border-brand bg-white",
            )}
          />
        )}
      </button>
    );
  };

  return (
    <div
      ref={boxRef}
      role="group"
      aria-label={t.label}
      className="relative shrink-0 touch-none select-none"
      style={{ width, height }}
      onPointerDown={() => onSelect(null)}
    >
      {shape.kind === "path" ? (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          className="absolute"
        >
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={outline} />
          </clipPath>
        </svg>
      ) : null}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background, opacity: ghostOpacity, borderRadius: radius }}
      />
      <div
        ref={clipRef}
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background, clipPath: clipCss, borderRadius: radius }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        {gridLines.map((v) => (
          <g key={v} className="stroke-current opacity-15">
            <line
              x1={v}
              x2={v}
              y1={0}
              y2={1}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={0}
              x2={1}
              y1={v}
              y2={v}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
        <path
          d={outline}
          fill="none"
          className="stroke-brand"
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {shape.kind === "path"
          ? ctrls.map(({ key, handle, at }) => {
              if (handle.kind !== "ctrl") return null;
              const c = shape.contours[handle.contour];
              const from = ctrlAnchor(c, handle.seg, handle.which);
              return (
                <line
                  key={key}
                  x1={from.x}
                  y1={from.y}
                  x2={at.x}
                  y2={at.y}
                  className="stroke-brand opacity-70"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })
          : null}
        {shape.kind === "polygon"
          ? shape.points.map((a, i) => {
              const b = shape.points[(i + 1) % shape.points.length];
              return (
                <line
                  key={`edge-${i}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="transparent"
                  strokeWidth={14}
                  vectorEffect="non-scaling-stroke"
                  className="cursor-copy"
                  style={{ pointerEvents: "stroke" }}
                  onPointerDown={(e) => e.stopPropagation()}
                  onDoubleClick={(e) => onEdgeDoubleClick(e, i)}
                />
              );
            })
          : null}
      </svg>

      {ctrls.map((info, i) => renderHandle(info, i + 1, true))}
      {anchors.map((info, i) => renderHandle(info, i + 1, false))}
    </div>
  );
}
