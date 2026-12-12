import type { ToolSlug } from "@/lib/tools";
import BackgroundPatternsTool from "./background-patterns";
import ClipPathTool from "./clip-paths";
import ColorLab from "./color-lab";
import GlassTool from "./glass";
import MeshGradientTool from "./mesh-gradients";
import ShadowGenerator from "./shadows";
import SvgLineDraw from "./svg-line-draw";

/**
 * Each tool is a client component referenced from this server component, so
 * it is server-rendered (browser APIs are only touched in effects) and its
 * code is split per tool: the page ships only the chunk of the tool it
 * renders. Rendering on the server puts the whole workspace in the first
 * paint, so nothing below it shifts when the tool hydrates.
 *
 * Not `next/dynamic`: its server output wraps the component in an extra node
 * the client doesn't render, which shifts every `useId` and breaks hydration.
 */
const TOOLS: Record<ToolSlug, React.ComponentType> = {
  "box-shadow-generator": ShadowGenerator,
  "mesh-gradient-generator": MeshGradientTool,
  "css-pattern-generator": BackgroundPatternsTool,
  "clip-path-generator": ClipPathTool,
  "svg-line-drawing-animation": SvgLineDraw,
  "color-converter": ColorLab,
  "glassmorphism-generator": GlassTool,
};

/** Renders the interactive tool for `slug`. */
export function ToolLoader({ slug }: { slug: ToolSlug }): React.ReactElement {
  const Tool = TOOLS[slug];
  return <Tool />;
}
