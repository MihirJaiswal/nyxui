import type { StageTone } from "@/components/tools/shared";

/** One box-shadow layer as edited in the tool. */
export interface ShadowLayer {
  id: string;
  /** Horizontal offset in px. */
  x: number;
  /** Vertical offset in px. */
  y: number;
  /** Blur radius in px (never negative). */
  blur: number;
  /** Spread radius in px; negative values tuck the shadow under the element. */
  spread: number;
  /** Any CSS colour string, usually "rgba(…)" for translucency. */
  color: string;
  inset: boolean;
  /** Hidden layers stay in the stack but are left out of the output. */
  visible: boolean;
}

/** A layer without editor bookkeeping, as written in presets. */
export type LayerSpec = Omit<ShadowLayer, "id" | "visible">;

/** Separate shadow stacks for light and dark surfaces. */
export type ShadowSets = Record<StageTone, ShadowLayer[]>;

/** The element the shadow is previewed on. */
export interface Target {
  width: number;
  height: number;
  radius: number;
  fill: Record<StageTone, string>;
}

/** A shadow the user saved to localStorage. */
export interface SavedShadow {
  id: string;
  name: string;
  favorite: boolean;
  createdAt: number;
  light: ShadowLayer[];
  dark: ShadowLayer[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLayer(value: unknown): value is ShadowLayer {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.x === "number" &&
    typeof value.y === "number" &&
    typeof value.blur === "number" &&
    typeof value.spread === "number" &&
    typeof value.color === "string" &&
    typeof value.inset === "boolean" &&
    typeof value.visible === "boolean"
  );
}

function isLayerList(value: unknown): value is ShadowLayer[] {
  return Array.isArray(value) && value.every(isLayer);
}

function isSaved(value: unknown): value is SavedShadow {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.favorite === "boolean" &&
    typeof value.createdAt === "number" &&
    isLayerList(value.light) &&
    isLayerList(value.dark)
  );
}

/** Type guard for the saved-shadows localStorage entry. */
export function isSavedList(value: unknown): value is SavedShadow[] {
  return Array.isArray(value) && value.every(isSaved);
}
