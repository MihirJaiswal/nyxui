import {
  Blend,
  Droplet,
  Grid3x3,
  Layers,
  Palette,
  PenLine,
  Shapes,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ToolSlug } from "@/lib/tools";

/** One icon per tool, used by the switcher and the index cards. */
export const TOOL_ICONS: Record<ToolSlug, LucideIcon> = {
  "box-shadow-generator": Layers,
  "mesh-gradient-generator": Blend,
  "css-pattern-generator": Grid3x3,
  "clip-path-generator": Shapes,
  "svg-line-drawing-animation": PenLine,
  "color-converter": Palette,
  "glassmorphism-generator": Droplet,
};
