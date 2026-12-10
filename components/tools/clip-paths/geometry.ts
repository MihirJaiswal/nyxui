/**
 * Shape model and maths for the clip-path editor. Every shape lives in a
 * normalised 0–1 box: x = 0 is the element's left edge, x = 1 its right.
 */

export interface Pt {
  x: number;
  y: number;
}

/** A straight line or a cubic bézier to `to`, from the previous anchor. */
export type Seg = { kind: "L"; to: Pt } | { kind: "C"; c1: Pt; c2: Pt; to: Pt };

/** One closed sub-path: a start anchor plus the segments that follow it. */
export interface Contour {
  start: Pt;
  segs: Seg[];
}

export interface PolygonShape {
  kind: "polygon";
  points: Pt[];
}

export interface PathShape {
  kind: "path";
  contours: Contour[];
}

export type Shape = PolygonShape | PathShape;

/** Smallest point count a polygon may be reduced to. */
export const MIN_POINTS = 3;

const EPS = 1e-6;

export function samePt(a: Pt, b: Pt): boolean {
  return Math.abs(a.x - b.x) < EPS && Math.abs(a.y - b.y) < EPS;
}

export function clampNum(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Trims a number to `digits` decimals and drops trailing zeros. */
export function fmt(v: number, digits: number): string {
  const r = Number(v.toFixed(digits));
  return Object.is(r, -0) ? "0" : String(r);
}

function mapSeg(s: Seg, f: (p: Pt) => Pt): Seg {
  return s.kind === "L"
    ? { kind: "L", to: f(s.to) }
    : { kind: "C", c1: f(s.c1), c2: f(s.c2), to: f(s.to) };
}

/** Applies `f` to every point of a shape. */
export function mapShape(shape: Shape, f: (p: Pt) => Pt): Shape {
  if (shape.kind === "polygon") {
    return { kind: "polygon", points: shape.points.map(f) };
  }
  return {
    kind: "path",
    contours: shape.contours.map((c) => ({
      start: f(c.start),
      segs: c.segs.map((s) => mapSeg(s, f)),
    })),
  };
}

/* ------------------------------------------------------------------ */
/* Bounds                                                              */
/* ------------------------------------------------------------------ */

interface Box {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/** Parameter values in (0,1) where a 1-D cubic has a turning point. */
function cubicExtrema(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
): number[] {
  const a = -p0 + 3 * p1 - 3 * p2 + p3;
  const b = 2 * (p0 - 2 * p1 + p2);
  const c = p1 - p0;
  const out: number[] = [];
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) > 1e-12) out.push(-c / b);
  } else {
    const d = b * b - 4 * a * c;
    if (d >= 0) {
      const s = Math.sqrt(d);
      out.push((-b + s) / (2 * a), (-b - s) / (2 * a));
    }
  }
  return out.filter((t) => t > 0 && t < 1);
}

function cubicAt(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number,
): number {
  const u = 1 - t;
  return (
    u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
  );
}

/** Tight bounding box, including the true extent of bézier curves. */
export function bounds(shape: Shape): Box {
  const box: Box = {
    minX: Infinity,
    minY: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
  };
  const add = (x: number, y: number): void => {
    box.minX = Math.min(box.minX, x);
    box.minY = Math.min(box.minY, y);
    box.maxX = Math.max(box.maxX, x);
    box.maxY = Math.max(box.maxY, y);
  };
  if (shape.kind === "polygon") {
    for (const p of shape.points) add(p.x, p.y);
    return box;
  }
  for (const c of shape.contours) {
    let prev = c.start;
    add(prev.x, prev.y);
    for (const s of c.segs) {
      add(s.to.x, s.to.y);
      if (s.kind === "C") {
        for (const t of cubicExtrema(prev.x, s.c1.x, s.c2.x, s.to.x)) {
          add(
            cubicAt(prev.x, s.c1.x, s.c2.x, s.to.x, t),
            cubicAt(prev.y, s.c1.y, s.c2.y, s.to.y, t),
          );
        }
        for (const t of cubicExtrema(prev.y, s.c1.y, s.c2.y, s.to.y)) {
          add(
            cubicAt(prev.x, s.c1.x, s.c2.x, s.to.x, t),
            cubicAt(prev.y, s.c1.y, s.c2.y, s.to.y, t),
          );
        }
      }
      prev = s.to;
    }
  }
  return box;
}

/** Stretches a shape so its bounding box is exactly 0–1. Null if flat. */
export function normalize(shape: Shape): Shape | null {
  const b = bounds(shape);
  const w = b.maxX - b.minX;
  const h = b.maxY - b.minY;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < EPS || h < EPS)
    return null;
  return mapShape(shape, (p) => ({
    x: (p.x - b.minX) / w,
    y: (p.y - b.minY) / h,
  }));
}

/* ------------------------------------------------------------------ */
/* SVG path parsing                                                    */
/* ------------------------------------------------------------------ */

export const PARSE_ERRORS = ["empty", "arc", "invalid", "flat"] as const;
export type ParseError = (typeof PARSE_ERRORS)[number];

export type ParseResult =
  | { ok: true; shape: PathShape }
  | { ok: false; error: ParseError };

/** Number of arguments each path command consumes per repetition. */
const ARITY: Record<string, number> = {
  M: 2,
  L: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  T: 2,
  Z: 0,
  A: 7,
};

type Token = { type: "cmd"; value: string } | { type: "num"; value: number };

const TOKEN_RE =
  /([MmLlHhVvCcSsQqTtZzAa])|([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)|([\s,]+)|(.)/g;

function tokenize(d: string): Token[] | null {
  const out: Token[] = [];
  for (const m of d.matchAll(TOKEN_RE)) {
    if (m[1]) out.push({ type: "cmd", value: m[1] });
    else if (m[2]) out.push({ type: "num", value: Number(m[2]) });
    else if (m[4]) return null;
  }
  return out;
}

/**
 * Parses an SVG path `d` (M L H V C S Q T Z, absolute and relative) into
 * closed contours of lines and cubics. Arcs are rejected. The result is in
 * the path's own units; call `normalize` to fit it to 0–1.
 */
export function parsePath(d: string): ParseResult {
  const tokens = tokenize(d.trim());
  if (tokens === null) return { ok: false, error: "invalid" };
  if (tokens.length === 0) return { ok: false, error: "empty" };
  if (
    tokens.some((t) => t.type === "cmd" && (t.value === "A" || t.value === "a"))
  ) {
    return { ok: false, error: "arc" };
  }
  if (
    tokens[0].type !== "cmd" ||
    (tokens[0].value !== "M" && tokens[0].value !== "m")
  ) {
    return { ok: false, error: "invalid" };
  }

  const contours: Contour[] = [];
  let cur: Contour | null = null;
  let pos: Pt = { x: 0, y: 0 };
  let subStart: Pt = { x: 0, y: 0 };
  // Reflection sources for S and T.
  let lastCubicC2: Pt | null = null;
  let lastQuadC: Pt | null = null;

  const ensure = (): Contour => {
    if (!cur) {
      cur = { start: { ...pos }, segs: [] };
      contours.push(cur);
    }
    return cur;
  };

  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i];
    if (tok.type !== "cmd") return { ok: false, error: "invalid" };
    i++;
    const cmd = tok.value;
    const up = cmd.toUpperCase();
    const rel = cmd !== up;
    const arity = ARITY[up];

    const args: number[] = [];
    while (i < tokens.length && tokens[i].type === "num") {
      const t = tokens[i];
      if (t.type === "num") args.push(t.value);
      i++;
    }

    if (up === "Z") {
      if (args.length > 0) return { ok: false, error: "invalid" };
      pos = { ...subStart };
      cur = null;
      lastCubicC2 = null;
      lastQuadC = null;
      continue;
    }
    if (args.length === 0 || args.length % arity !== 0) {
      return { ok: false, error: "invalid" };
    }

    for (let k = 0; k < args.length; k += arity) {
      const a = args.slice(k, k + arity);
      const ox = rel ? pos.x : 0;
      const oy = rel ? pos.y : 0;
      let kind = up;
      // Extra pairs after M are implicit L.
      if (up === "M" && k > 0) kind = "L";

      if (kind === "M") {
        pos = { x: ox + a[0], y: oy + a[1] };
        subStart = { ...pos };
        cur = { start: { ...pos }, segs: [] };
        contours.push(cur);
        lastCubicC2 = null;
        lastQuadC = null;
        continue;
      }

      const c = ensure();
      let nextCubic: Pt | null = null;
      let nextQuad: Pt | null = null;

      if (kind === "L" || kind === "H" || kind === "V") {
        const to =
          kind === "L"
            ? { x: ox + a[0], y: oy + a[1] }
            : kind === "H"
              ? { x: (rel ? pos.x : 0) + a[0], y: pos.y }
              : { x: pos.x, y: (rel ? pos.y : 0) + a[0] };
        c.segs.push({ kind: "L", to });
        pos = to;
      } else if (kind === "C") {
        const c1 = { x: ox + a[0], y: oy + a[1] };
        const c2 = { x: ox + a[2], y: oy + a[3] };
        const to = { x: ox + a[4], y: oy + a[5] };
        c.segs.push({ kind: "C", c1, c2, to });
        nextCubic = c2;
        pos = to;
      } else if (kind === "S") {
        const c1 = lastCubicC2
          ? { x: 2 * pos.x - lastCubicC2.x, y: 2 * pos.y - lastCubicC2.y }
          : { ...pos };
        const c2 = { x: ox + a[0], y: oy + a[1] };
        const to = { x: ox + a[2], y: oy + a[3] };
        c.segs.push({ kind: "C", c1, c2, to });
        nextCubic = c2;
        pos = to;
      } else if (kind === "Q" || kind === "T") {
        const q: Pt =
          kind === "Q"
            ? { x: ox + a[0], y: oy + a[1] }
            : lastQuadC
              ? { x: 2 * pos.x - lastQuadC.x, y: 2 * pos.y - lastQuadC.y }
              : { ...pos };
        const to =
          kind === "Q"
            ? { x: ox + a[2], y: oy + a[3] }
            : { x: ox + a[0], y: oy + a[1] };
        // Degree elevation: quadratic to cubic.
        const c1 = {
          x: pos.x + (2 / 3) * (q.x - pos.x),
          y: pos.y + (2 / 3) * (q.y - pos.y),
        };
        const c2 = {
          x: to.x + (2 / 3) * (q.x - to.x),
          y: to.y + (2 / 3) * (q.y - to.y),
        };
        c.segs.push({ kind: "C", c1, c2, to });
        nextQuad = q;
        pos = to;
      } else {
        return { ok: false, error: "invalid" };
      }
      lastCubicC2 = nextCubic;
      lastQuadC = nextQuad;
    }
  }

  const cleaned = contours
    .map((c) => {
      const segs = [...c.segs];
      // A final straight line back to the start is what Z draws anyway.
      const last = segs[segs.length - 1];
      if (last && last.kind === "L" && samePt(last.to, c.start)) segs.pop();
      return { start: c.start, segs };
    })
    .filter((c) => c.segs.length > 0);

  if (cleaned.length === 0) return { ok: false, error: "flat" };
  const shape = normalize({ kind: "path", contours: cleaned });
  if (!shape || shape.kind !== "path") return { ok: false, error: "flat" };
  return { ok: true, shape };
}

/* ------------------------------------------------------------------ */
/* Serialising                                                         */
/* ------------------------------------------------------------------ */

/** `polygon(50% 0%, …)` */
export function polygonCss(
  points: readonly Pt[],
  sep = " ",
  join = ", ",
): string {
  return `polygon(${points
    .map((p) => `${fmt(p.x * 100, 2)}%${sep}${fmt(p.y * 100, 2)}%`)
    .join(join)})`;
}

/**
 * Path data for a shape scaled to `w` × `h`. `w = h = 1` gives the
 * objectBoundingBox form.
 */
export function pathData(
  shape: Shape,
  w: number,
  h: number,
  digits: number,
): string {
  const p = (pt: Pt): string =>
    `${fmt(pt.x * w, digits)} ${fmt(pt.y * h, digits)}`;
  if (shape.kind === "polygon") {
    return `M${shape.points.map(p).join(" L")} Z`;
  }
  return shape.contours
    .map((c) => {
      const parts = [`M${p(c.start)}`];
      for (const s of c.segs) {
        parts.push(
          s.kind === "L" ? `L${p(s.to)}` : `C${p(s.c1)} ${p(s.c2)} ${p(s.to)}`,
        );
      }
      parts.push("Z");
      return parts.join(" ");
    })
    .join(" ");
}

/* ------------------------------------------------------------------ */
/* Editing                                                             */
/* ------------------------------------------------------------------ */

/**
 * A draggable handle. Polygons have `point`s; paths have `anchor`s (seg -1
 * is the contour's start) and `ctrl` handles (control point 1 or 2 of a
 * cubic segment).
 */
export type Handle =
  | { kind: "point"; index: number }
  | { kind: "anchor"; contour: number; seg: number }
  | { kind: "ctrl"; contour: number; seg: number; which: 1 | 2 };

export function handleKey(h: Handle): string {
  if (h.kind === "point") return `p${h.index}`;
  if (h.kind === "anchor") return `a${h.contour}.${h.seg}`;
  return `k${h.contour}.${h.seg}.${h.which}`;
}

/** True when the contour's last segment lands on its start anchor. */
export function isLinked(c: Contour): boolean {
  const last = c.segs[c.segs.length - 1];
  return c.segs.length > 1 && !!last && samePt(last.to, c.start);
}

export interface HandleInfo {
  handle: Handle;
  key: string;
  at: Pt;
}

/** Every handle of a shape, anchors before control points. */
export function listHandles(shape: Shape): {
  anchors: HandleInfo[];
  ctrls: HandleInfo[];
} {
  const anchors: HandleInfo[] = [];
  const ctrls: HandleInfo[] = [];
  const push = (list: HandleInfo[], handle: Handle, at: Pt): void => {
    list.push({ handle, key: handleKey(handle), at });
  };
  if (shape.kind === "polygon") {
    shape.points.forEach((p, index) =>
      push(anchors, { kind: "point", index }, p),
    );
    return { anchors, ctrls };
  }
  shape.contours.forEach((c, ci) => {
    push(anchors, { kind: "anchor", contour: ci, seg: -1 }, c.start);
    const linked = isLinked(c);
    c.segs.forEach((s, si) => {
      const lastLinked = linked && si === c.segs.length - 1;
      if (!lastLinked)
        push(anchors, { kind: "anchor", contour: ci, seg: si }, s.to);
      if (s.kind === "C") {
        push(ctrls, { kind: "ctrl", contour: ci, seg: si, which: 1 }, s.c1);
        push(ctrls, { kind: "ctrl", contour: ci, seg: si, which: 2 }, s.c2);
      }
    });
  });
  return { anchors, ctrls };
}

/** The anchor a control handle hangs from, for drawing its arm. */
export function ctrlAnchor(c: Contour, seg: number, which: 1 | 2): Pt {
  if (which === 2) return c.segs[seg].to;
  return seg === 0 ? c.start : c.segs[seg - 1].to;
}

export function getHandle(shape: Shape, h: Handle): Pt | null {
  if (h.kind === "point") {
    return shape.kind === "polygon" ? (shape.points[h.index] ?? null) : null;
  }
  if (shape.kind !== "path") return null;
  const c = shape.contours[h.contour];
  if (!c) return null;
  if (h.kind === "anchor")
    return h.seg === -1 ? c.start : (c.segs[h.seg]?.to ?? null);
  const s = c.segs[h.seg];
  if (!s || s.kind !== "C") return null;
  return h.which === 1 ? s.c1 : s.c2;
}

const shift = (p: Pt, dx: number, dy: number): Pt => ({
  x: p.x + dx,
  y: p.y + dy,
});

/**
 * Moves one handle to `to`. Moving an anchor carries its neighbouring
 * control points with it so the curve keeps its shape around the anchor.
 */
export function moveHandle(shape: Shape, h: Handle, to: Pt): Shape {
  if (h.kind === "point") {
    if (shape.kind !== "polygon") return shape;
    const points = shape.points.map((p, i) => (i === h.index ? to : p));
    return { kind: "polygon", points };
  }
  if (shape.kind !== "path") return shape;
  const contours = shape.contours.map((c, ci) => {
    if (ci !== h.contour) return c;
    const segs = c.segs.map((s) => ({ ...s }));
    if (h.kind === "ctrl") {
      const s = segs[h.seg];
      if (s && s.kind === "C") {
        segs[h.seg] = h.which === 1 ? { ...s, c1: to } : { ...s, c2: to };
      }
      return { start: c.start, segs };
    }
    const from = h.seg === -1 ? c.start : segs[h.seg]?.to;
    if (!from) return c;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const moveEnd = (si: number): void => {
      const s = segs[si];
      if (!s) return;
      segs[si] =
        s.kind === "C"
          ? { ...s, to: shift(s.to, dx, dy), c2: shift(s.c2, dx, dy) }
          : { ...s, to: shift(s.to, dx, dy) };
    };
    const moveOut = (si: number): void => {
      const s = segs[si];
      if (s && s.kind === "C") segs[si] = { ...s, c1: shift(s.c1, dx, dy) };
    };
    let start = c.start;
    if (h.seg === -1) {
      const linked = isLinked(c);
      start = to;
      moveOut(0);
      if (linked) moveEnd(segs.length - 1);
    } else {
      moveEnd(h.seg);
      moveOut(h.seg + 1);
    }
    return { start, segs };
  });
  return { kind: "path", contours };
}

/** Inserts a polygon point after `index`. */
export function insertPoint(
  shape: PolygonShape,
  index: number,
  p: Pt,
): PolygonShape {
  const points = [...shape.points];
  points.splice(index + 1, 0, p);
  return { kind: "polygon", points };
}

/** Removes a polygon point, never going below MIN_POINTS. */
export function removePoint(shape: PolygonShape, index: number): PolygonShape {
  if (shape.points.length <= MIN_POINTS) return shape;
  return {
    kind: "polygon",
    points: shape.points.filter((_, i) => i !== index),
  };
}

/** Closest point to `p` on segment a–b. */
export function projectOnSegment(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = dx * dx + dy * dy;
  const t =
    len === 0 ? 0 : clampNum(((p.x - a.x) * dx + (p.y - a.y) * dy) / len, 0, 1);
  return { x: a.x + t * dx, y: a.y + t * dy };
}

/** Index of the edge (i → i+1) of a polygon closest to `p`. */
export function nearestEdge(points: readonly Pt[], p: Pt): number {
  let best = 0;
  let bestD = Infinity;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const q = projectOnSegment(p, a, b);
    const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

/* ------------------------------------------------------------------ */
/* Validation (for localStorage)                                       */
/* ------------------------------------------------------------------ */

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export function isPt(v: unknown): v is Pt {
  return (
    isRecord(v) &&
    typeof v.x === "number" &&
    typeof v.y === "number" &&
    Number.isFinite(v.x) &&
    Number.isFinite(v.y)
  );
}

function isSeg(v: unknown): v is Seg {
  if (!isRecord(v)) return false;
  if (v.kind === "L") return isPt(v.to);
  if (v.kind === "C") return isPt(v.c1) && isPt(v.c2) && isPt(v.to);
  return false;
}

function isContour(v: unknown): v is Contour {
  return (
    isRecord(v) &&
    isPt(v.start) &&
    Array.isArray(v.segs) &&
    v.segs.length > 0 &&
    v.segs.every(isSeg)
  );
}

export function isShape(v: unknown): v is Shape {
  if (!isRecord(v)) return false;
  if (v.kind === "polygon") {
    return (
      Array.isArray(v.points) &&
      v.points.length >= MIN_POINTS &&
      v.points.every(isPt)
    );
  }
  if (v.kind === "path") {
    return (
      Array.isArray(v.contours) &&
      v.contours.length > 0 &&
      v.contours.every(isContour)
    );
  }
  return false;
}

/** Number of editable anchors (for the "N points" label). */
export function anchorCount(shape: Shape): number {
  return listHandles(shape).anchors.length;
}
