"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import {
  anchorCount,
  CANVAS,
  deleteAnchor,
  moveAnchor,
  moveControl,
  reverseStroke,
  strokeToD,
  type Point,
  type Stroke,
} from "./geometry";
import {
  computeTiming,
  EASINGS,
  type AnimSettings,
  type Mode,
  type StrokeStyle,
} from "./settings";

/** Which edit handle: an anchor, or a control point of a segment. */
type Handle =
  | { stroke: number; kind: "anchor"; index: number }
  | { stroke: number; kind: "c1" | "c2"; index: number };

const handleKey = (h: Handle): string => `${h.stroke}:${h.kind}:${h.index}`;

interface CanvasProps {
  mode: Mode;
  strokes: readonly Stroke[];
  style: StrokeStyle;
  anim: AnimSettings;
  /** Bumped to replay the preview. */
  playKey: string;
  /** False shows the finished drawing (reduced motion). */
  animate: boolean;
  /** A freehand stroke was released. */
  onDrawn: (points: Point[]) => void;
  /** A drag starts: the parent snapshots history and materialises strokes. */
  onEditStart: () => void;
  /** Live update during a drag. */
  onEditUpdate: (next: Stroke[]) => void;
  /** A drag ends: the parent commits the snapshot. */
  onEditEnd: () => void;
  /** A one-shot edit (keyboard nudge or delete), committed immediately. */
  onEditOnce: (next: Stroke[]) => void;
}

/** The fixed-viewBox SVG canvas used by all three modes. */
export function Canvas({
  mode,
  strokes,
  style,
  anim,
  playKey,
  animate,
  onDrawn,
  onEditStart,
  onEditUpdate,
  onEditEnd,
  onEditOnce,
}: CanvasProps): React.ReactElement {
  const t = useT().tools.svgLineDraw;
  const svgRef = useRef<SVGSVGElement>(null);
  const [unit, setUnit] = useState(1);
  const [live, setLive] = useState<Point[] | null>(null);
  const liveRef = useRef<Point[] | null>(null);
  const [selected, setSelected] = useState<Handle | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const drag = useRef<{
    handle: Handle;
    origin: Point;
    base: readonly Stroke[];
    started: boolean;
  } | null>(null);

  // Viewbox units per CSS pixel, so handles keep a constant on-screen size.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const update = (): void => {
      // The viewBox is fitted into a stage of any shape, so read the
      // actual scale rather than assuming the width is the limit.
      const scale = svg.getScreenCTM()?.a ?? 0;
      if (scale > 0) setUnit(1 / scale);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  // Drop a selection that no longer exists (undo, delete, clear).
  useEffect(() => {
    if (!selected) return;
    const s = strokes[selected.stroke];
    if (
      !s ||
      (selected.kind === "anchor" && selected.index >= anchorCount(s))
    ) {
      setSelected(null);
    }
  }, [strokes, selected]);

  const toSvg = (clientX: number, clientY: number): Point => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return { x: 0, y: 0 };
    // Anywhere on the stage counts: the 800x500 viewBox sits centred in
    // it, and the space around it is drawable too (export crops to the
    // drawing's own bounds). Only clamp to the visible surface.
    const r = svg.getBoundingClientRect();
    const x = Math.min(r.right, Math.max(r.left, clientX));
    const y = Math.min(r.bottom, Math.max(r.top, clientY));
    const p = new DOMPoint(x, y).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };

  // --- Draw ---------------------------------------------------------------

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>): void => {
    if (mode === "edit" && e.target === e.currentTarget) setSelected(null);
    if (mode !== "draw" || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const first = [toSvg(e.clientX, e.clientY)];
    liveRef.current = first;
    setLive(first);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>): void => {
    const pts = liveRef.current;
    if (!pts) return;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    const samples = events.length ? events : [e.nativeEvent];
    let changed = false;
    for (const ev of samples) {
      const p = toSvg(ev.clientX, ev.clientY);
      const last = pts[pts.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) >= 1.5) {
        pts.push(p);
        changed = true;
      }
    }
    if (changed) setLive(pts.slice());
  };

  const finishDraw = (): void => {
    const pts = liveRef.current;
    liveRef.current = null;
    setLive(null);
    if (pts && pts.length >= 2) onDrawn(pts);
  };

  // --- Edit ---------------------------------------------------------------

  const apply = (
    base: readonly Stroke[],
    handle: Handle,
    delta: Point,
  ): Stroke[] =>
    base.map((s, i) => {
      if (i !== handle.stroke) return s;
      return handle.kind === "anchor"
        ? moveAnchor(s, handle.index, delta)
        : moveControl(s, handle.index, handle.kind, delta);
    });

  const startHandleDrag = (
    e: React.PointerEvent<SVGGElement>,
    handle: Handle,
  ): void => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus();
    setSelected(handle.kind === "anchor" ? handle : (selected ?? handle));
    drag.current = {
      handle,
      origin: toSvg(e.clientX, e.clientY),
      base: strokes,
      started: false,
    };
  };

  const moveHandleDrag = (e: React.PointerEvent<SVGGElement>): void => {
    const d = drag.current;
    if (!d) return;
    const p = toSvg(e.clientX, e.clientY);
    if (!d.started) {
      if (p.x === d.origin.x && p.y === d.origin.y) return;
      d.started = true;
      onEditStart();
    }
    onEditUpdate(
      apply(d.base, d.handle, { x: p.x - d.origin.x, y: p.y - d.origin.y }),
    );
  };

  const endHandleDrag = (): void => {
    const d = drag.current;
    drag.current = null;
    if (d?.started) onEditEnd();
  };

  const onHandleKey = (
    e: React.KeyboardEvent<SVGGElement>,
    handle: Handle,
  ): void => {
    const step = e.shiftKey ? 10 : 1;
    const moves: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    };
    const delta = moves[e.key];
    if (delta) {
      e.preventDefault();
      onEditOnce(apply(strokes, handle, delta));
      return;
    }
    if (
      (e.key === "Delete" || e.key === "Backspace") &&
      handle.kind === "anchor"
    ) {
      e.preventDefault();
      const next = deleteAnchor(strokes[handle.stroke], handle.index);
      onEditOnce(
        next
          ? strokes.map((s, i) => (i === handle.stroke ? next : s))
          : strokes.filter((_, i) => i !== handle.stroke),
      );
      setSelected(null);
      return;
    }
    if (e.key === "Escape") {
      e.currentTarget.blur();
      setSelected(null);
    }
  };

  // --- Render -------------------------------------------------------------

  const strokeProps = {
    stroke: style.color,
    strokeWidth: style.width,
    strokeLinecap: style.linecap,
    strokeLinejoin: style.linejoin,
    fill: "none",
  } as const;

  const staticDs = useMemo(
    () => strokes.map((s) => strokeToD(s, 2)),
    [strokes],
  );

  const empty = strokes.length === 0 && !live;
  const r = (px: number): number => px * unit;

  let emptyText: string | null = null;
  if (empty) {
    emptyText =
      mode === "draw"
        ? t.canvas.drawHint
        : mode === "edit"
          ? t.canvas.emptyEdit
          : t.canvas.emptyPreview;
  }

  return (
    <div className="absolute inset-0">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
        role={mode === "draw" ? "application" : "img"}
        aria-label={t.canvas.label}
        className={cn(
          "block size-full select-none",
          mode !== "preview" && "touch-none",
          mode === "draw" && "cursor-crosshair",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDraw}
        onPointerCancel={finishDraw}
      >
        {mode === "preview" && strokes.length ? (
          <AnimatedPaths
            key={playKey}
            strokes={strokes}
            style={style}
            anim={anim}
            animate={animate}
          />
        ) : (
          <g {...strokeProps}>
            {staticDs.map((d, i) => (
              <path
                key={strokes[i].id}
                d={d}
                strokeDasharray={
                  style.dashed ? `${style.dash} ${style.gap}` : undefined
                }
                opacity={mode === "edit" ? 0.85 : 1}
              />
            ))}
          </g>
        )}

        {live && live.length > 1 ? (
          <polyline
            points={live.map((p) => `${p.x},${p.y}`).join(" ")}
            {...strokeProps}
            opacity={0.7}
          />
        ) : null}

        {mode === "edit" ? (
          <g>
            {strokes.map((s, si) => {
              const count = anchorCount(s);
              const pts = [s.start, ...s.segs.map((g) => g.p)];
              const sel = selected && selected.stroke === si ? selected : null;
              // The anchor whose handles are shown.
              const activeRaw =
                sel === null
                  ? null
                  : sel.kind === "anchor"
                    ? sel.index
                    : sel.kind === "c1"
                      ? sel.index
                      : sel.index + 1;
              const active =
                activeRaw === null ? null : activeRaw % Math.max(1, count);
              const controls: { h: Handle; at: Point; from: Point }[] = [];
              if (active !== null) {
                const anchorIdx = active;
                const outSeg = s.segs[anchorIdx];
                if (outSeg) {
                  controls.push({
                    h: { stroke: si, kind: "c1", index: anchorIdx },
                    at: outSeg.c1,
                    from: pts[anchorIdx],
                  });
                }
                const inIdx =
                  anchorIdx === 0
                    ? s.closed
                      ? s.segs.length - 1
                      : -1
                    : anchorIdx - 1;
                const inSeg = inIdx >= 0 ? s.segs[inIdx] : undefined;
                if (inSeg) {
                  controls.push({
                    h: { stroke: si, kind: "c2", index: inIdx },
                    at: inSeg.c2,
                    from: inSeg.p,
                  });
                }
              }
              return (
                <g key={s.id}>
                  {controls.map(({ h, at, from }) => (
                    <line
                      key={`l-${handleKey(h)}`}
                      x1={from.x}
                      y1={from.y}
                      x2={at.x}
                      y2={at.y}
                      className="stroke-brand"
                      strokeWidth={r(1)}
                    />
                  ))}
                  {pts.slice(0, count).map((p, ai) => {
                    const h: Handle = { stroke: si, kind: "anchor", index: ai };
                    return (
                      <HandleDot
                        key={handleKey(h)}
                        at={p}
                        size={r(5.5)}
                        hit={r(13)}
                        ring={r(9)}
                        square
                        active={active === ai}
                        focused={focused === handleKey(h)}
                        label={format(t.canvas.anchor, {
                          index: ai + 1,
                          stroke: si + 1,
                        })}
                        onFocus={() => {
                          setFocused(handleKey(h));
                          setSelected(h);
                        }}
                        onBlur={() => setFocused(null)}
                        onPointerDown={(e) => startHandleDrag(e, h)}
                        onPointerMove={moveHandleDrag}
                        onPointerUp={endHandleDrag}
                        onKeyDown={(e) => onHandleKey(e, h)}
                      />
                    );
                  })}
                  {controls.map(({ h, at }) => {
                    const anchorNo =
                      ((h.kind === "c1" ? h.index : h.index + 1) %
                        Math.max(1, count)) +
                      1;
                    return (
                      <HandleDot
                        key={handleKey(h)}
                        at={at}
                        size={r(4.5)}
                        hit={r(12)}
                        ring={r(8)}
                        active={false}
                        focused={focused === handleKey(h)}
                        label={format(
                          h.kind === "c1"
                            ? t.canvas.handleOut
                            : t.canvas.handleIn,
                          { index: anchorNo, stroke: si + 1 },
                        )}
                        onFocus={() => setFocused(handleKey(h))}
                        onBlur={() => setFocused(null)}
                        onPointerDown={(e) => startHandleDrag(e, h)}
                        onPointerMove={moveHandleDrag}
                        onPointerUp={endHandleDrag}
                        onKeyDown={(e) => onHandleKey(e, h)}
                      />
                    );
                  })}
                </g>
              );
            })}
          </g>
        ) : null}
      </svg>
      {emptyText ? (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-sm opacity-60">
          {emptyText}
        </p>
      ) : null}
    </div>
  );
}

interface HandleDotProps {
  at: Point;
  /** Visible radius (viewBox units). */
  size: number;
  /** Invisible hit radius. */
  hit: number;
  /** Focus ring radius. */
  ring: number;
  /** Anchors are squares, control points circles. */
  square?: boolean;
  active: boolean;
  focused: boolean;
  label: string;
  onFocus: () => void;
  onBlur: () => void;
  onPointerDown: (e: React.PointerEvent<SVGGElement>) => void;
  onPointerMove: (e: React.PointerEvent<SVGGElement>) => void;
  onPointerUp: () => void;
  onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => void;
}

/** A focusable, draggable edit handle. */
function HandleDot({
  at,
  size,
  hit,
  ring,
  square,
  active,
  focused,
  label,
  onFocus,
  onBlur,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onKeyDown,
}: HandleDotProps): React.ReactElement {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="cursor-grab outline-none active:cursor-grabbing"
      onFocus={onFocus}
      onBlur={onBlur}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <circle cx={at.x} cy={at.y} r={hit} fill="transparent" />
      {focused ? (
        <circle
          cx={at.x}
          cy={at.y}
          r={ring}
          fill="none"
          className="stroke-brand"
          strokeWidth={size * 0.4}
          opacity={0.6}
        />
      ) : null}
      {square ? (
        <rect
          x={at.x - size}
          y={at.y - size}
          width={size * 2}
          height={size * 2}
          rx={size * 0.35}
          className={active ? "fill-brand" : "fill-white"}
          stroke={active ? "#fff" : "var(--brand)"}
          strokeWidth={size * 0.35}
        />
      ) : (
        <circle
          cx={at.x}
          cy={at.y}
          r={size}
          className="fill-brand"
          stroke="#fff"
          strokeWidth={size * 0.3}
        />
      )}
    </g>
  );
}

interface AnimatedPathsProps {
  strokes: readonly Stroke[];
  style: StrokeStyle;
  anim: AnimSettings;
  animate: boolean;
}

/** The preview animation; mirrors the exported React component. */
function AnimatedPaths({
  strokes,
  style,
  anim,
  animate,
}: AnimatedPathsProps): React.ReactElement {
  const maskId = `sld-${useId().replace(/[^\w-]/g, "")}`;
  const ds = strokes.map((s) =>
    strokeToD(anim.reverse ? reverseStroke(s) : s, 2),
  );
  const { delays, repeatDelay } = computeTiming(ds.length, anim);
  const fade = style.linecap !== "butt";
  const timing =
    anim.repeat === "once"
      ? { duration: anim.duration }
      : {
          duration: anim.duration,
          repeat: Infinity,
          repeatType:
            anim.repeat === "yoyo" ? ("reverse" as const) : ("loop" as const),
          repeatDelay,
        };
  const ease = anim.easing === "linear" ? "linear" : EASINGS[anim.easing];

  const drawn = (
    d: string,
    i: number,
    props: React.SVGProps<SVGPathElement>,
  ): React.ReactElement => {
    if (!animate) return <path key={i} d={d} {...props} />;
    return (
      <motion.path
        key={i}
        d={d}
        stroke={props.stroke}
        strokeWidth={props.strokeWidth}
        strokeLinecap={props.strokeLinecap}
        strokeLinejoin={props.strokeLinejoin}
        initial={fade ? { pathLength: 0, opacity: 0 } : { pathLength: 0 }}
        animate={
          fade
            ? { pathLength: [0, 1], opacity: [0, 1, 1] }
            : { pathLength: [0, 1] }
        }
        transition={{
          ...timing,
          ease,
          delay: delays[i],
          opacity: {
            ...timing,
            ease: "linear",
            delay: delays[i],
            times: [0, 0.01, 1],
          },
        }}
      />
    );
  };

  const look = {
    strokeLinecap: style.linecap,
    strokeLinejoin: style.linejoin,
  } as const;

  if (style.dashed) {
    return (
      <g fill="none">
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            // Strokes may sit outside the viewBox, so the mask covers
            // well past it on every side.
            x={-CANVAS.width}
            y={-CANVAS.height}
            width={CANVAS.width * 3}
            height={CANVAS.height * 3}
          >
            {ds.map((d, i) =>
              drawn(d, i, {
                ...look,
                stroke: "#fff",
                strokeWidth: style.width + 2,
              }),
            )}
          </mask>
        </defs>
        <g
          mask={`url(#${maskId})`}
          stroke={style.color}
          strokeWidth={style.width}
          strokeDasharray={`${style.dash} ${style.gap}`}
          {...look}
        >
          {ds.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </g>
    );
  }
  return (
    <g fill="none">
      {ds.map((d, i) =>
        drawn(d, i, {
          ...look,
          stroke: style.color,
          strokeWidth: style.width,
        }),
      )}
    </g>
  );
}
