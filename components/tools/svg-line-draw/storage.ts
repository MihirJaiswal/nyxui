/** Saved drawings in localStorage and their runtime validation. */
import type { Point, Segment, Stroke } from "./geometry";
import {
  isAnimSettings,
  isNum,
  isObject,
  isStrokeStyle,
  type AnimSettings,
  type StrokeStyle,
} from "./settings";

export interface SavedDrawing {
  id: string;
  name: string;
  strokes: Stroke[];
  style: StrokeStyle;
  anim: AnimSettings;
}

export const SAVED_KEY = "svg-line-draw:saved";

const isPoint = (v: unknown): v is Point =>
  isObject(v) && isNum(v.x) && isNum(v.y);

const isSegment = (v: unknown): v is Segment =>
  isObject(v) && isPoint(v.c1) && isPoint(v.c2) && isPoint(v.p);

export function isStroke(v: unknown): v is Stroke {
  return (
    isObject(v) &&
    typeof v.id === "string" &&
    isPoint(v.start) &&
    Array.isArray(v.segs) &&
    v.segs.every(isSegment) &&
    typeof v.closed === "boolean"
  );
}

function isSavedDrawing(v: unknown): v is SavedDrawing {
  return (
    isObject(v) &&
    typeof v.id === "string" &&
    typeof v.name === "string" &&
    Array.isArray(v.strokes) &&
    v.strokes.every(isStroke) &&
    isStrokeStyle(v.style) &&
    isAnimSettings(v.anim)
  );
}

/** Type guard for the whole saved list. */
export function isSavedList(v: unknown): v is SavedDrawing[] {
  return Array.isArray(v) && v.every(isSavedDrawing);
}
