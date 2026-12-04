import type { ComponentType } from "react";

export interface ExamplePaneProps {
  /** Increments on every autoplay step; animated demos derive state from it. */
  tick: number;
  /** Magnifies the surface edge (only for examples with the zoom control). */
  zoomed: boolean;
}

export interface SkillExample {
  /**
   * What the agent produces with no guidance. Omit it for a showcase skill
   * (an effect rather than a fix): the frame then shows After alone.
   */
  Before?: ComponentType<ExamplePaneProps>;
  /** The same UI once the skill is loaded, or the effect on its own. */
  After: ComponentType<ExamplePaneProps>;
  /** One line describing the scene. */
  caption: string;
  /** The specific rules from the skill that produce the difference. */
  rules: string[];
  /** Extra controls the frame shows. */
  controls: ReadonlyArray<"play" | "zoom">;
}
