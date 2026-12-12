/**
 * The site's card surfaces. Use these instead of hand-writing
 * a radius, border, background and shadow by hand, so every card reads the
 * same.
 */
export const SURFACE = {
  /** A static card: tool panels, playground panels, docs previews. */
  card: "rounded-card bg-panel text-card-foreground smooth-shadow-ring-sm",
  /**
   * A whole-card link in a gallery (components, tools, skills, categories).
   * Pair the link with a framed preview inside (`SURFACE.frame`).
   */
  cardLink:
    "group relative flex h-full flex-col overflow-hidden rounded-card bg-panel p-3 text-card-foreground smooth-shadow-ring-sm transition-colors duration-200 hover:bg-well focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand has-focus-visible:ring-2 has-focus-visible:ring-brand",
  /** The inset preview frame inside a cardLink. */
  frame:
    "inset-ring-shadow relative overflow-hidden rounded-2xl border border-background bg-background after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:shadow-[inset_0_0_0.1px_var(--preview-inset),inset_0_1px_1px_var(--preview-inset)]",
  /**
   * Blocks that sit inside a page's text: code blocks, install commands,
   * tables, the file viewer. Smaller radius than a card, same hairline edge.
   */
  block: "rounded-xl bg-card text-card-foreground smooth-shadow-ring-xs",
} as const;
