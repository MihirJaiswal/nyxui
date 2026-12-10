/**
 * Path geometry for the SVG Line Draw tool: stroke simplification
 * (Ramer–Douglas–Peucker), Catmull-Rom → cubic bézier fitting, path data
 * parsing and serialising, bounds and editing helpers.
 *
 * Every stroke is stored as a start point plus a list of cubic segments, so
 * drawn strokes, pasted paths and examples share one model.
 */

export interface Point {
  x: number;
  y: number;
}

/** One cubic bézier segment, starting where the previous one ended. */
export interface Segment {
  c1: Point;
  c2: Point;
  p: Point;
}

export interface Stroke {
  id: string;
  start: Point;
  segs: Segment[];
  /** Closed strokes end on their start point and serialise with `Z`. */
  closed: boolean;
}

/**
 * A stroke in the document. Freehand strokes keep their raw samples until
 * they are edited, so the smoothing slider can re-fit them.
 */
export interface DocStroke extends Stroke {
  raw?: Point[];
}

/** The fixed drawing space of the canvas. */
export const CANVAS = { width: 800, height: 500 } as const;

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const add = (a: Point, b: Point): Point => ({ x: a.x + b.x, y: a.y + b.y });
const sub = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y });
const scale = (a: Point, k: number): Point => ({ x: a.x * k, y: a.y * k });
const lerp = (a: Point, b: Point, t: number): Point => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});
const same = (a: Point, b: Point, eps = 1e-6): boolean =>
  Math.abs(a.x - b.x) < eps && Math.abs(a.y - b.y) < eps;

/** A straight segment expressed as a cubic. */
export function lineSegment(from: Point, to: Point): Segment {
  return { c1: lerp(from, to, 1 / 3), c2: lerp(from, to, 2 / 3), p: to };
}

/** Distance from `p` to the segment a–b. */
function distToSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(
    0,
    Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2),
  );
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

/**
 * Ramer–Douglas–Peucker: drops points closer than `tolerance` to the line
 * between the points that are kept. Iterative, so long strokes are safe.
 */
export function simplify(points: readonly Point[], tolerance: number): Point[] {
  if (points.length <= 2) return points.slice();
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop() ?? [0, 0];
    let maxDist = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const d = distToSegment(points[i], points[first], points[last]);
      if (d > maxDist) {
        maxDist = d;
        index = i;
      }
    }
    if (index !== -1 && maxDist > tolerance) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i] === 1);
}

/**
 * Fits a smooth curve through `points` with uniform Catmull-Rom splines,
 * converted to cubic béziers (control points at ±1/6 of the neighbour chord).
 */
export function catmullRom(
  points: readonly Point[],
  closed: boolean,
): { start: Point; segs: Segment[] } {
  const pts = points.slice();
  if (closed && pts.length > 2 && same(pts[0], pts[pts.length - 1], 0.5)) {
    pts.pop();
  }
  const n = pts.length;
  const segs: Segment[] = [];
  const count = closed ? n : n - 1;
  for (let i = 0; i < count; i++) {
    const p0 = closed ? pts[(i - 1 + n) % n] : pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = closed ? pts[(i + 1) % n] : pts[i + 1];
    const p3 = closed ? pts[(i + 2) % n] : pts[Math.min(i + 2, n - 1)];
    segs.push({
      c1: add(p1, scale(sub(p2, p0), 1 / 6)),
      c2: sub(p2, scale(sub(p3, p1), 1 / 6)),
      p: p2,
    });
  }
  return { start: pts[0], segs };
}

/** Simplify raw samples, then fit them. Used for freehand and examples. */
export function fitStroke(
  raw: readonly Point[],
  tolerance: number,
  id: string,
  closed = false,
): Stroke {
  const kept = simplify(raw, tolerance);
  const { start, segs } = catmullRom(kept, closed);
  return { id, start, segs, closed };
}

/** Straight segments through `points`. */
export function polyline(
  points: readonly Point[],
  id: string,
  closed = false,
): Stroke {
  const segs: Segment[] = [];
  for (let i = 1; i < points.length; i++) {
    segs.push(lineSegment(points[i - 1], points[i]));
  }
  if (closed && points.length > 2) {
    segs.push(lineSegment(points[points.length - 1], points[0]));
  }
  return { id, start: points[0], segs, closed };
}

/** Drops `raw` and keeps the fitted segments. */
export function materialize(stroke: DocStroke, tolerance: number): Stroke {
  if (!stroke.raw) {
    return {
      id: stroke.id,
      start: stroke.start,
      segs: stroke.segs,
      closed: stroke.closed,
    };
  }
  return fitStroke(stroke.raw, tolerance, stroke.id);
}

/** Points along a stroke: start plus every segment end. */
export function anchors(stroke: Stroke): Point[] {
  return [stroke.start, ...stroke.segs.map((s) => s.p)];
}

/** Number of user-facing anchors (a closed stroke's last point is its start). */
export function anchorCount(stroke: Stroke): number {
  return stroke.closed ? stroke.segs.length : stroke.segs.length + 1;
}

// ---------------------------------------------------------------------------
// Bounds and transforms

function cubicExtrema(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
): number[] {
  const a = -p0 + 3 * p1 - 3 * p2 + p3;
  const b = 2 * (p0 - 2 * p1 + p2);
  const c = p1 - p0;
  const roots: number[] = [];
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) > 1e-12) roots.push(-c / b);
  } else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      roots.push((-b + s) / (2 * a), (-b - s) / (2 * a));
    }
  }
  return roots
    .filter((t) => t > 0 && t < 1)
    .map((t) => {
      const mt = 1 - t;
      return (
        mt * mt * mt * p0 +
        3 * mt * mt * t * p1 +
        3 * mt * t * t * p2 +
        t * t * t * p3
      );
    });
}

/** Exact bounding box of the curves (not their control hull). */
export function bounds(strokes: readonly Stroke[]): Box | null {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const take = (x: number, y: number): void => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };
  for (const s of strokes) {
    let prev = s.start;
    take(prev.x, prev.y);
    for (const seg of s.segs) {
      take(seg.p.x, seg.p.y);
      for (const x of cubicExtrema(prev.x, seg.c1.x, seg.c2.x, seg.p.x)) {
        take(x, seg.p.y);
      }
      for (const y of cubicExtrema(prev.y, seg.c1.y, seg.c2.y, seg.p.y)) {
        take(seg.p.x, y);
      }
      prev = seg.p;
    }
  }
  if (!Number.isFinite(minX)) return null;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

/** Applies `fn` to every point of every stroke. */
export function mapPoints<T extends Stroke>(
  strokes: readonly T[],
  fn: (p: Point) => Point,
): T[] {
  return strokes.map((s) => ({
    ...s,
    start: fn(s.start),
    segs: s.segs.map((g) => ({ c1: fn(g.c1), c2: fn(g.c2), p: fn(g.p) })),
  }));
}

/**
 * Scales and centres `source` into `target` (contain), returning the mapper.
 * Degenerate (zero-size) axes fall back to the other axis' scale.
 */
export function fitBox(source: Box, target: Box): (p: Point) => Point {
  const sx = source.width > 0 ? target.width / source.width : Infinity;
  const sy = source.height > 0 ? target.height / source.height : Infinity;
  let k = Math.min(sx, sy);
  if (!Number.isFinite(k)) k = 1;
  const ox = target.x + (target.width - source.width * k) / 2;
  const oy = target.y + (target.height - source.height * k) / 2;
  return (p) => ({
    x: ox + (p.x - source.x) * k,
    y: oy + (p.y - source.y) * k,
  });
}

/** The same shape traced from its end to its start. */
export function reverseStroke(stroke: Stroke): Stroke {
  const pts = anchors(stroke);
  const segs: Segment[] = [];
  for (let i = stroke.segs.length - 1; i >= 0; i--) {
    const seg = stroke.segs[i];
    segs.push({ c1: seg.c2, c2: seg.c1, p: pts[i] });
  }
  return { ...stroke, start: pts[pts.length - 1], segs };
}

// ---------------------------------------------------------------------------
// Editing

/** Moves anchor `index` (0 = start) and the handles attached to it. */
export function moveAnchor(
  stroke: Stroke,
  index: number,
  delta: Point,
): Stroke {
  const segs = stroke.segs.map((s) => ({ ...s }));
  let start = stroke.start;
  const last = segs.length - 1;
  if (index === 0) {
    start = add(start, delta);
    if (segs[0]) segs[0].c1 = add(segs[0].c1, delta);
    if (stroke.closed && segs[last]) {
      segs[last].p = add(segs[last].p, delta);
      segs[last].c2 = add(segs[last].c2, delta);
    }
  } else {
    const inSeg = segs[index - 1];
    if (inSeg) {
      inSeg.p = add(inSeg.p, delta);
      inSeg.c2 = add(inSeg.c2, delta);
    }
    const outSeg = segs[index];
    if (outSeg) outSeg.c1 = add(outSeg.c1, delta);
  }
  return { ...stroke, start, segs };
}

/** Moves one control point of segment `seg`. */
export function moveControl(
  stroke: Stroke,
  seg: number,
  which: "c1" | "c2",
  delta: Point,
): Stroke {
  const segs = stroke.segs.map((s, i) =>
    i === seg ? { ...s, [which]: add(s[which], delta) } : s,
  );
  return { ...stroke, segs };
}

/**
 * Removes anchor `index`, merging the two segments around it. Returns null
 * when the stroke would have fewer than two (open) or three (closed) points.
 */
export function deleteAnchor(stroke: Stroke, index: number): Stroke | null {
  const { segs } = stroke;
  if (stroke.closed) {
    if (segs.length <= 3) return null;
    if (index === 0) {
      const first = segs[0];
      const last = segs[segs.length - 1];
      const merged: Segment = { c1: last.c1, c2: first.c2, p: first.p };
      return {
        ...stroke,
        start: first.p,
        segs: [...segs.slice(1, -1), merged],
      };
    }
  } else if (segs.length <= 1) {
    return null;
  }
  if (index === 0) {
    return { ...stroke, start: segs[0].p, segs: segs.slice(1) };
  }
  if (index === segs.length) {
    return { ...stroke, segs: segs.slice(0, -1) };
  }
  const a = segs[index - 1];
  const b = segs[index];
  const merged: Segment = { c1: a.c1, c2: b.c2, p: b.p };
  return {
    ...stroke,
    segs: [...segs.slice(0, index - 1), merged, ...segs.slice(index + 1)],
  };
}

// ---------------------------------------------------------------------------
// Serialising

/** Rounds to `decimals` and prints without trailing zeros or "-0". */
export function num(value: number, decimals: number): string {
  const f = 10 ** decimals;
  const v = Math.round(value * f) / f;
  return String(Object.is(v, -0) ? 0 : v);
}

function isStraight(from: Point, seg: Segment): boolean {
  const len = Math.hypot(seg.p.x - from.x, seg.p.y - from.y);
  const tol = Math.max(0.01, len * 1e-4);
  return (
    distToSegment(seg.c1, from, seg.p) < tol &&
    distToSegment(seg.c2, from, seg.p) < tol
  );
}

/** Path data for one stroke; straight segments become `L`. */
export function strokeToD(stroke: Stroke, decimals: number): string {
  const n = (v: number): string => num(v, decimals);
  const pt = (p: Point): string => `${n(p.x)} ${n(p.y)}`;
  const parts = [`M${pt(stroke.start)}`];
  let prev = stroke.start;
  stroke.segs.forEach((seg, i) => {
    const isLast = i === stroke.segs.length - 1;
    const straight = isStraight(prev, seg);
    if (
      !(isLast && stroke.closed && straight && same(seg.p, stroke.start, 1e-3))
    ) {
      parts.push(
        straight
          ? `L${pt(seg.p)}`
          : `C${pt(seg.c1)} ${pt(seg.c2)} ${pt(seg.p)}`,
      );
    }
    prev = seg.p;
  });
  if (stroke.closed) parts.push("Z");
  return parts.join(" ");
}

// ---------------------------------------------------------------------------
// Parsing

function arcToSegments(
  p0: Point,
  rxIn: number,
  ryIn: number,
  angleDeg: number,
  large: boolean,
  sweep: boolean,
  p: Point,
): Segment[] {
  if (same(p0, p)) return [];
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (rx === 0 || ry === 0) return [lineSegment(p0, p)];
  const phi = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (p0.x - p.x) / 2;
  const dy = (p0.y - p.y) / 2;
  const x1 = cos * dx + sin * dy;
  const y1 = -sin * dx + cos * dy;
  const lambda = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (lambda > 1) {
    rx *= Math.sqrt(lambda);
    ry *= Math.sqrt(lambda);
  }
  const num2 = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
  let coef = den === 0 ? 0 : Math.sqrt(Math.max(0, num2 / den));
  if (large === sweep) coef = -coef;
  const cxp = (coef * rx * y1) / ry;
  const cyp = (-coef * ry * x1) / rx;
  const cx = cos * cxp - sin * cyp + (p0.x + p.x) / 2;
  const cy = sin * cxp + cos * cyp + (p0.y + p.y) / 2;
  const angle = (ux: number, uy: number, vx: number, vy: number): number =>
    Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const theta1 = angle(1, 0, (x1 - cxp) / rx, (y1 - cyp) / ry);
  let delta = angle(
    (x1 - cxp) / rx,
    (y1 - cyp) / ry,
    (-x1 - cxp) / rx,
    (-y1 - cyp) / ry,
  );
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  const count = Math.max(1, Math.ceil(Math.abs(delta) / (Math.PI / 2)));
  const step = delta / count;
  const k = (4 / 3) * Math.tan(step / 4);
  const map = (ux: number, uy: number): Point => ({
    x: cx + rx * ux * cos - ry * uy * sin,
    y: cy + rx * ux * sin + ry * uy * cos,
  });
  const segs: Segment[] = [];
  for (let j = 0; j < count; j++) {
    const t1 = theta1 + j * step;
    const t2 = t1 + step;
    segs.push({
      c1: map(Math.cos(t1) - k * Math.sin(t1), Math.sin(t1) + k * Math.cos(t1)),
      c2: map(Math.cos(t2) + k * Math.sin(t2), Math.sin(t2) - k * Math.cos(t2)),
      p: j === count - 1 ? p : map(Math.cos(t2), Math.sin(t2)),
    });
  }
  return segs;
}

const NUMBER = /[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/y;
const COMMAND = /[MmLlHhVvCcSsQqTtAaZz]/;
const PARAMS: Record<string, number> = {
  M: 2,
  L: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  T: 2,
  A: 7,
  Z: 0,
};

/**
 * Parses SVG path data into strokes (one per subpath). Supports every
 * command, absolute and relative; arcs and quadratics become cubics.
 * Returns null when the data is malformed.
 */
export function parsePathData(
  d: string,
  makeId: () => string,
): Stroke[] | null {
  let i = 0;
  const len = d.length;
  const skip = (): void => {
    while (i < len && /[\s,]/.test(d[i])) i++;
  };
  const readNumber = (): number | null => {
    skip();
    NUMBER.lastIndex = i;
    const m = NUMBER.exec(d);
    if (!m) return null;
    i += m[0].length;
    const v = Number(m[0]);
    return Number.isFinite(v) ? v : null;
  };
  const readFlag = (): boolean | null => {
    skip();
    const c = d[i];
    if (c === "0" || c === "1") {
      i++;
      return c === "1";
    }
    return null;
  };
  const startsNumber = (): boolean => {
    skip();
    return i < len && /[-+.\d]/.test(d[i]);
  };

  const strokes: Stroke[] = [];
  // Held in an object so the closures below can replace it.
  const open = { current: null as Stroke | null };
  let cur: Point = { x: 0, y: 0 };
  let subStart: Point = { x: 0, y: 0 };
  let lastCubic: Point | null = null;
  let lastQuad: Point | null = null;
  let cmd = "";

  const flush = (): void => {
    if (open.current && open.current.segs.length) strokes.push(open.current);
    open.current = null;
  };
  const push = (seg: Segment): void => {
    if (!open.current) {
      open.current = { id: makeId(), start: cur, segs: [], closed: false };
    }
    open.current.segs.push(seg);
    cur = seg.p;
  };

  skip();
  if (i < len && !/[Mm]/.test(d[i])) return null;
  while (true) {
    skip();
    if (i >= len) break;
    if (COMMAND.test(d[i])) {
      cmd = d[i];
      i++;
    } else if (!cmd || cmd === "Z" || cmd === "z") {
      return null;
    }
    const upper = cmd.toUpperCase();
    const rel = cmd !== upper;
    const params = PARAMS[upper];
    if (params === 0) {
      if (open.current && !same(cur, subStart)) {
        push(lineSegment(cur, subStart));
      }
      if (open.current) {
        open.current.closed = true;
        flush();
      }
      cur = subStart;
      lastCubic = null;
      lastQuad = null;
      continue;
    }
    // One set of parameters per loop; repeated sets reuse the command.
    let first = true;
    do {
      const vals: number[] = [];
      let large = false;
      let sweep = false;
      for (let k = 0; k < params; k++) {
        if (upper === "A" && (k === 3 || k === 4)) {
          const f = readFlag();
          if (f === null) return null;
          if (k === 3) large = f;
          else sweep = f;
          vals.push(0);
          continue;
        }
        const v = readNumber();
        if (v === null) return null;
        vals.push(v);
      }
      const ox = rel ? cur.x : 0;
      const oy = rel ? cur.y : 0;
      const at = (x: number, y: number): Point => ({ x: x + ox, y: y + oy });
      let nextCubic: Point | null = null;
      let nextQuad: Point | null = null;
      switch (upper) {
        case "M": {
          const p = at(vals[0], vals[1]);
          if (first) {
            flush();
            cur = p;
            subStart = p;
          } else {
            push(lineSegment(cur, p));
          }
          break;
        }
        case "L":
          push(lineSegment(cur, at(vals[0], vals[1])));
          break;
        case "H":
          push(lineSegment(cur, { x: vals[0] + ox, y: cur.y }));
          break;
        case "V":
          push(lineSegment(cur, { x: cur.x, y: vals[0] + oy }));
          break;
        case "C": {
          const seg: Segment = {
            c1: at(vals[0], vals[1]),
            c2: at(vals[2], vals[3]),
            p: at(vals[4], vals[5]),
          };
          push(seg);
          nextCubic = seg.c2;
          break;
        }
        case "S": {
          const c1: Point = lastCubic ? sub(scale(cur, 2), lastCubic) : cur;
          const seg: Segment = {
            c1,
            c2: at(vals[0], vals[1]),
            p: at(vals[2], vals[3]),
          };
          push(seg);
          nextCubic = seg.c2;
          break;
        }
        case "Q":
        case "T": {
          const q: Point =
            upper === "Q"
              ? at(vals[0], vals[1])
              : lastQuad
                ? sub(scale(cur, 2), lastQuad)
                : cur;
          const p = upper === "Q" ? at(vals[2], vals[3]) : at(vals[0], vals[1]);
          push({ c1: lerp(cur, q, 2 / 3), c2: lerp(p, q, 2 / 3), p });
          nextQuad = q;
          break;
        }
        case "A": {
          const p = at(vals[5], vals[6]);
          const segs = arcToSegments(
            cur,
            vals[0],
            vals[1],
            vals[2],
            large,
            sweep,
            p,
          );
          for (const s of segs) push(s);
          break;
        }
        default:
          return null;
      }
      lastCubic = nextCubic;
      lastQuad = nextQuad;
      first = false;
    } while (startsNumber());
  }
  flush();
  return strokes;
}

/** Parses "minX minY width height"; null unless four numbers with w, h > 0. */
export function parseViewBox(input: string): Box | null {
  const parts = input
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)
    .map(Number);
  if (parts.length !== 4 || parts.some((v) => !Number.isFinite(v))) return null;
  const [x, y, width, height] = parts;
  if (width <= 0 || height <= 0) return null;
  return { x, y, width, height };
}
