/**
 * Example drawings, generated procedurally in canvas space (800 × 500) and
 * fitted with the same simplify + Catmull-Rom pipeline as freehand strokes.
 * Names stay English, like the rest of the site's data titles.
 */
import { fitStroke, polyline, type Point, type Stroke } from "./geometry";

export interface Example {
  id: string;
  name: string;
  strokes: Stroke[];
}

const TAU = Math.PI * 2;

/** Samples `fn` at `count` evenly spaced t in [0, 1] (or [0, 1) when closed). */
function sample(
  count: number,
  fn: (t: number) => Point,
  closed = false,
): Point[] {
  const out: Point[] = [];
  const steps = closed ? count : count - 1;
  for (let i = 0; i < count; i++) out.push(fn(i / steps));
  return out;
}

const curve = (
  id: string,
  points: Point[],
  closed = false,
  tolerance = 1.5,
): Stroke => fitStroke(points, tolerance, id, closed);

const poly = (id: string, points: Point[], closed = false): Stroke =>
  polyline(points, id, closed);

const pts = (...xy: number[]): Point[] => {
  const out: Point[] = [];
  for (let i = 0; i + 1 < xy.length; i += 2)
    out.push({ x: xy[i], y: xy[i + 1] });
  return out;
};

function circle(cx: number, cy: number, r: number, from = 0): Point[] {
  return sample(
    48,
    (t) => ({
      x: cx + r * Math.cos(from + t * TAU),
      y: cy + r * Math.sin(from + t * TAU),
    }),
    true,
  );
}

function build(): Example[] {
  return [
    {
      id: "signature",
      name: "Signature",
      strokes: [
        curve(
          "signature-1",
          sample(260, (t) => {
            const theta = t * TAU * 5.25 - Math.PI / 2;
            const swell = 0.55 + 0.45 * Math.sin(Math.PI * t);
            return {
              x: 130 + 520 * t - 42 * swell * Math.sin(theta),
              y:
                250 -
                18 * t +
                70 * swell * Math.cos(theta) * (t < 0.2 ? 1.3 : 1),
            };
          }),
        ),
        curve(
          "signature-2",
          sample(60, (t) => ({
            x: 160 + 520 * t,
            y: 370 - 40 * Math.sin(Math.PI * t * 0.9) + 30 * t * t,
          })),
        ),
      ],
    },
    {
      id: "heart",
      name: "Heart",
      strokes: [
        curve(
          "heart-1",
          sample(
            120,
            (t) => {
              const a = t * TAU;
              return {
                x: 400 + 13 * 16 * Math.sin(a) ** 3,
                y:
                  240 -
                  13 *
                    (13 * Math.cos(a) -
                      5 * Math.cos(2 * a) -
                      2 * Math.cos(3 * a) -
                      Math.cos(4 * a)),
              };
            },
            true,
          ),
          true,
        ),
      ],
    },
    {
      id: "spiral",
      name: "Spiral",
      strokes: [
        curve(
          "spiral-1",
          sample(220, (t) => {
            const a = t * Math.PI * 7;
            const r = 6 + 9.2 * a;
            return { x: 400 + r * Math.cos(a), y: 250 + r * Math.sin(a) };
          }),
        ),
      ],
    },
    {
      id: "wave",
      name: "Wave",
      strokes: [
        curve(
          "wave-1",
          sample(160, (t) => ({
            x: 70 + 660 * t,
            y: 250 + 110 * Math.sin(t * TAU * 2.5) * (1 - 0.55 * t),
          })),
        ),
      ],
    },
    {
      id: "star",
      name: "Star",
      strokes: [
        poly(
          "star-1",
          sample(
            10,
            (t) => {
              const i = Math.round(t * 10);
              const r = i % 2 === 0 ? 210 : 86;
              const a = -Math.PI / 2 + (i * Math.PI) / 5;
              return { x: 400 + r * Math.cos(a), y: 268 + r * Math.sin(a) };
            },
            true,
          ),
          true,
        ),
      ],
    },
    {
      id: "arrow",
      name: "Arrow",
      strokes: [
        curve(
          "arrow-1",
          sample(80, (t) => ({
            x: 120 + 540 * t,
            y: 360 - 230 * Math.sin(t * Math.PI * 0.62) + 40 * t,
          })),
        ),
        poly("arrow-2", pts(570, 170, 660, 223, 600, 310)),
      ],
    },
    {
      id: "swoosh",
      name: "Underline swoosh",
      strokes: [
        curve(
          "swoosh-1",
          pts(
            90,
            300,
            220,
            336,
            380,
            340,
            540,
            318,
            680,
            268,
            720,
            240,
            690,
            250,
            600,
            292,
          ),
          false,
          0,
        ),
      ],
    },
    {
      id: "circle-scribble",
      name: "Circle scribble",
      strokes: [
        curve(
          "circle-scribble-1",
          sample(200, (t) => {
            const a = -0.4 + t * TAU * 2.35;
            const r = 170 + 14 * Math.sin(a * 1.7) + 26 * t;
            return {
              x: 400 + 1.35 * r * Math.cos(a) + 18 * t,
              y: 250 + 0.95 * r * Math.sin(a) - 10 * t,
            };
          }),
        ),
      ],
    },
    {
      id: "mountains",
      name: "Mountains",
      strokes: [
        poly(
          "mountains-1",
          pts(
            70,
            410,
            210,
            220,
            290,
            310,
            420,
            120,
            560,
            330,
            630,
            250,
            740,
            410,
          ),
        ),
        curve("mountains-2", circle(640, 120, 42, -Math.PI / 2), true),
      ],
    },
    {
      id: "infinity",
      name: "Infinity",
      strokes: [
        curve(
          "infinity-1",
          sample(
            140,
            (t) => {
              const a = t * TAU;
              const d = 1 + Math.sin(a) ** 2;
              return {
                x: 400 + (300 * Math.cos(a)) / d,
                y: 250 + (300 * Math.sin(a) * Math.cos(a)) / d,
              };
            },
            true,
          ),
          true,
        ),
      ],
    },
    {
      id: "lightning",
      name: "Lightning",
      strokes: [
        poly(
          "lightning-1",
          pts(
            450,
            40,
            280,
            280,
            390,
            280,
            330,
            460,
            530,
            200,
            415,
            200,
            480,
            40,
          ),
          true,
        ),
      ],
    },
    {
      id: "check",
      name: "Check badge",
      strokes: [
        curve("check-1", circle(400, 250, 180, -Math.PI / 2), true),
        poly("check-2", pts(310, 255, 375, 320, 500, 185)),
      ],
    },
    {
      id: "loops",
      name: "Loop row",
      strokes: [
        curve(
          "loops-1",
          sample(240, (t) => {
            const theta = t * TAU * 4 + Math.PI;
            return {
              x: 120 + 560 * t + 55 * Math.cos(theta),
              y: 260 + 80 * Math.sin(theta),
            };
          }),
        ),
      ],
    },
  ];
}

let cache: Example[] | null = null;

/** The examples, built once on first use. */
export function getExamples(): Example[] {
  cache ??= build();
  return cache;
}
