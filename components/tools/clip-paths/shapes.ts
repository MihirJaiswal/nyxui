import {
  normalize,
  parsePath,
  type PathShape,
  type PolygonShape,
  type Pt,
  type Shape,
} from "./geometry";

export const SHAPE_CATEGORIES = ["polygon", "curve"] as const;
export type ShapeCategory = (typeof SHAPE_CATEGORIES)[number];

export interface LibraryShape {
  id: string;
  /** Display name (data, like the rest of the site's preset titles). */
  name: string;
  category: ShapeCategory;
  shape: Shape;
}

/** Polygon from points authored on a 0–100 grid, used as-is. */
function poly(coords: readonly (readonly [number, number])[]): PolygonShape {
  return {
    kind: "polygon",
    points: coords.map(([x, y]) => ({ x: x / 100, y: y / 100 })),
  };
}

/** Polygon stretched to fill the whole 0–1 box. */
function filled(points: readonly Pt[]): PolygonShape {
  const s = normalize({ kind: "polygon", points: [...points] });
  return s && s.kind === "polygon"
    ? s
    : { kind: "polygon", points: [...points] };
}

/** Regular n-gon, first vertex pointing up, stretched to the box. */
function regular(n: number): PolygonShape {
  const points: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    points.push({ x: Math.cos(a), y: Math.sin(a) });
  }
  return filled(points);
}

/** Star with `n` tips; `inner` is the inner radius as a share of the outer. */
function star(n: number, inner: number): PolygonShape {
  const points: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? 1 : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    points.push({ x: r * Math.cos(a), y: r * Math.sin(a) });
  }
  return filled(points);
}

/** Curve from SVG path data in any units, stretched to the box. */
function curve(d: string): PathShape {
  const r = parsePath(d);
  if (!r.ok) throw new Error(`Bad library path: ${d}`);
  return r.shape;
}

const POLYGONS: readonly Omit<LibraryShape, "category">[] = [
  {
    id: "triangle",
    name: "Triangle",
    shape: poly([
      [50, 0],
      [100, 100],
      [0, 100],
    ]),
  },
  {
    id: "triangle-down",
    name: "Triangle Down",
    shape: poly([
      [0, 0],
      [100, 0],
      [50, 100],
    ]),
  },
  {
    id: "triangle-corner",
    name: "Corner Triangle",
    shape: poly([
      [0, 0],
      [100, 100],
      [0, 100],
    ]),
  },
  {
    id: "triangle-lean",
    name: "Lean Triangle",
    shape: poly([
      [20, 0],
      [100, 100],
      [0, 82],
    ]),
  },
  {
    id: "rhombus",
    name: "Rhombus",
    shape: poly([
      [50, 0],
      [100, 50],
      [50, 100],
      [0, 50],
    ]),
  },
  {
    id: "trapezoid",
    name: "Trapezoid",
    shape: poly([
      [22, 0],
      [78, 0],
      [100, 100],
      [0, 100],
    ]),
  },
  {
    id: "parallelogram",
    name: "Parallelogram",
    shape: poly([
      [26, 0],
      [100, 0],
      [74, 100],
      [0, 100],
    ]),
  },
  { id: "pentagon", name: "Pentagon", shape: regular(5) },
  {
    id: "hexagon",
    name: "Hexagon",
    shape: poly([
      [0, 50],
      [25, 0],
      [75, 0],
      [100, 50],
      [75, 100],
      [25, 100],
    ]),
  },
  { id: "heptagon", name: "Heptagon", shape: regular(7) },
  {
    id: "octagon",
    name: "Octagon",
    shape: poly([
      [29, 0],
      [71, 0],
      [100, 29],
      [100, 71],
      [71, 100],
      [29, 100],
      [0, 71],
      [0, 29],
    ]),
  },
  { id: "star-5", name: "Star", shape: star(5, 0.42) },
  { id: "star-6", name: "Six Point Star", shape: star(6, 0.55) },
  { id: "spark", name: "Spark", shape: star(4, 0.32) },
  {
    id: "cross",
    name: "Cross",
    shape: poly([
      [34, 0],
      [66, 0],
      [66, 34],
      [100, 34],
      [100, 66],
      [66, 66],
      [66, 100],
      [34, 100],
      [34, 66],
      [0, 66],
      [0, 34],
      [34, 34],
    ]),
  },
  {
    id: "arrow-right",
    name: "Arrow Right",
    shape: poly([
      [0, 30],
      [58, 30],
      [58, 0],
      [100, 50],
      [58, 100],
      [58, 70],
      [0, 70],
    ]),
  },
  {
    id: "arrow-up",
    name: "Arrow Up",
    shape: poly([
      [50, 0],
      [100, 42],
      [70, 42],
      [70, 100],
      [30, 100],
      [30, 42],
      [0, 42],
    ]),
  },
  {
    id: "chevron-right",
    name: "Chevron Right",
    shape: poly([
      [0, 0],
      [72, 0],
      [100, 50],
      [72, 100],
      [0, 100],
      [28, 50],
    ]),
  },
  {
    id: "chevron-left",
    name: "Chevron Left",
    shape: poly([
      [28, 0],
      [100, 0],
      [72, 50],
      [100, 100],
      [28, 100],
      [0, 50],
    ]),
  },
  {
    id: "point-tab",
    name: "Point Tab",
    shape: poly([
      [0, 0],
      [78, 0],
      [100, 50],
      [78, 100],
      [0, 100],
    ]),
  },
  {
    id: "message",
    name: "Message",
    shape: poly([
      [0, 0],
      [100, 0],
      [100, 76],
      [42, 76],
      [18, 100],
      [22, 76],
      [0, 76],
    ]),
  },
  {
    id: "bevel",
    name: "Bevel",
    shape: poly([
      [14, 0],
      [86, 0],
      [100, 14],
      [100, 86],
      [86, 100],
      [14, 100],
      [0, 86],
      [0, 14],
    ]),
  },
  {
    id: "notched",
    name: "Notched",
    shape: poly([
      [0, 0],
      [40, 0],
      [44, 6],
      [56, 6],
      [60, 0],
      [100, 0],
      [100, 100],
      [60, 100],
      [56, 94],
      [44, 94],
      [40, 100],
      [0, 100],
    ]),
  },
  {
    id: "cut-corner",
    name: "Cut Corner",
    shape: poly([
      [0, 0],
      [80, 0],
      [100, 20],
      [100, 100],
      [20, 100],
      [0, 80],
    ]),
  },
  {
    id: "frame",
    name: "Frame",
    shape: poly([
      [0, 0],
      [0, 100],
      [16, 100],
      [16, 16],
      [84, 16],
      [84, 84],
      [16, 84],
      [16, 100],
      [100, 100],
      [100, 0],
    ]),
  },
  {
    id: "tag",
    name: "Tag",
    shape: poly([
      [26, 0],
      [100, 0],
      [100, 100],
      [26, 100],
      [0, 50],
    ]),
  },
  {
    id: "ribbon",
    name: "Ribbon",
    shape: poly([
      [0, 0],
      [100, 0],
      [100, 100],
      [50, 78],
      [0, 100],
    ]),
  },
  {
    id: "shield",
    name: "Shield",
    shape: poly([
      [50, 0],
      [100, 12],
      [100, 54],
      [78, 84],
      [50, 100],
      [22, 84],
      [0, 54],
      [0, 12],
    ]),
  },
  {
    id: "banner",
    name: "Banner",
    shape: poly([
      [0, 0],
      [100, 0],
      [86, 50],
      [100, 100],
      [0, 100],
      [14, 50],
    ]),
  },
];

const CURVES: readonly Omit<LibraryShape, "category">[] = [
  {
    id: "circle",
    name: "Circle",
    shape: curve(
      "M50 0 C77.6 0 100 22.4 100 50 C100 77.6 77.6 100 50 100 C22.4 100 0 77.6 0 50 C0 22.4 22.4 0 50 0 Z",
    ),
  },
  {
    id: "squircle",
    name: "Squircle",
    shape: curve(
      "M50 0 C90 0 100 10 100 50 C100 90 90 100 50 100 C10 100 0 90 0 50 C0 10 10 0 50 0 Z",
    ),
  },
  {
    id: "blob",
    name: "Blob",
    shape: curve(
      "M52 2 C72 0 94 12 98 36 C102 58 90 82 68 94 C48 104 20 98 8 78 C-4 58 2 30 18 14 C28 4 40 3 52 2 Z",
    ),
  },
  {
    id: "blob-soft",
    name: "Soft Blob",
    shape: curve(
      "M40 4 C62 -4 84 8 94 26 C104 44 92 60 96 76 C100 94 78 102 58 96 C40 90 30 100 14 90 C-2 80 2 60 6 44 C10 26 20 12 40 4 Z",
    ),
  },
  {
    id: "heart",
    name: "Heart",
    shape: curve(
      "M50 92 C20 72 0 52 0 30 C0 12 14 0 28 0 C38 0 46 6 50 14 C54 6 62 0 72 0 C86 0 100 12 100 30 C100 52 80 72 50 92 Z",
    ),
  },
  {
    id: "drop",
    name: "Drop",
    shape: curve(
      "M50 0 C50 0 90 44 90 66 C90 88 72 100 50 100 C28 100 10 88 10 66 C10 44 50 0 50 0 Z",
    ),
  },
  {
    id: "leaf",
    name: "Leaf",
    shape: curve("M0 100 C0 40 40 0 100 0 C100 60 60 100 0 100 Z"),
  },
  {
    id: "arch",
    name: "Arch",
    shape: curve("M0 100 L0 50 C0 22 22 0 50 0 C78 0 100 22 100 50 L100 100 Z"),
  },
  {
    id: "ticket",
    name: "Ticket",
    shape: curve(
      "M0 0 L100 0 L100 38 C93 38 88 43.5 88 50 C88 56.5 93 62 100 62 L100 100 L0 100 L0 62 C7 62 12 56.5 12 50 C12 43.5 7 38 0 38 Z",
    ),
  },
  {
    id: "wave-card",
    name: "Wave Card",
    shape: curve(
      "M0 10 C17 0 33 0 50 10 C67 20 83 20 100 10 L100 90 C83 100 67 100 50 90 C33 80 17 80 0 90 Z",
    ),
  },
  {
    id: "bubble",
    name: "Bubble",
    shape: curve(
      "M12 0 L88 0 C94.6 0 100 5.4 100 12 L100 64 C100 70.6 94.6 76 88 76 L44 76 L24 96 L26 76 L12 76 C5.4 76 0 70.6 0 64 L0 12 C0 5.4 5.4 0 12 0 Z",
    ),
  },
  {
    id: "pebble",
    name: "Pebble",
    shape: curve(
      "M30 0 C70 -2 100 18 100 50 C100 82 74 100 46 100 C16 100 0 80 0 52 C0 22 8 1 30 0 Z",
    ),
  },
];

/** The built-in shape library: polygons, then curves. */
export const LIBRARY: readonly LibraryShape[] = [
  ...POLYGONS.map((s) => ({ ...s, category: "polygon" as const })),
  ...CURVES.map((s) => ({ ...s, category: "curve" as const })),
];

export const DEFAULT_SHAPE_ID = "hexagon";

export function findLibraryShape(id: string): LibraryShape | undefined {
  return LIBRARY.find((s) => s.id === id);
}
