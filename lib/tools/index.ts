/**
 * The design tools at /tools. Slugs are the URL segment and the key of each
 * tool's copy in `lib/i18n/messages/<lc>/tools/`.
 */
export const TOOL_SLUGS = [
  "box-shadow-generator",
  "mesh-gradient-generator",
  "css-pattern-generator",
  "clip-path-generator",
  "svg-line-drawing-animation",
  "color-converter",
  "glassmorphism-generator",
] as const;

export type ToolSlug = (typeof TOOL_SLUGS)[number];

export function isToolSlug(value: string): value is ToolSlug {
  return (TOOL_SLUGS as readonly string[]).includes(value);
}

export function toolHref(slug: ToolSlug): string {
  return `/tools/${slug}`;
}

/** Copy key for a slug: "mesh-gradient-generator" -> "meshGradients". */
export const TOOL_COPY_KEY = {
  "box-shadow-generator": "shadows",
  "mesh-gradient-generator": "meshGradients",
  "css-pattern-generator": "backgroundPatterns",
  "clip-path-generator": "clipPaths",
  "svg-line-drawing-animation": "svgLineDraw",
  "color-converter": "colorLab",
  "glassmorphism-generator": "glass",
} as const satisfies Record<ToolSlug, string>;

export type ToolCopyKey = (typeof TOOL_COPY_KEY)[ToolSlug];

/** What each tool exports (code names, never translated). */
export const TOOL_OUTPUTS: Record<ToolSlug, readonly string[]> = {
  "box-shadow-generator": ["CSS", "Tailwind", "Variables"],
  "mesh-gradient-generator": ["WebGL", "React", "CSS", "PNG"],
  "css-pattern-generator": ["CSS", "Tailwind", "JSX"],
  "clip-path-generator": ["CSS", "SVG", "Tailwind"],
  "svg-line-drawing-animation": ["React", "CSS", "SVG"],
  "color-converter": ["CSS", "Tailwind", "OKLCH"],
  "glassmorphism-generator": ["HTML", "React", "Tailwind"],
};

/** Nyx UI components a tool's output pairs with (component slug + name). */
export const TOOL_RELATED: Record<
  ToolSlug,
  readonly { slug: string; title: string }[]
> = {
  "box-shadow-generator": [
    { slug: "glow-card", title: "Glow Card" },
    { slug: "3d-layered-card", title: "3D Layered Card" },
    { slug: "shining-card", title: "Shining Card" },
    { slug: "card-stack", title: "Card Stack" },
  ],
  "mesh-gradient-generator": [
    { slug: "bubble-background", title: "Bubbles Background" },
    { slug: "grainy-background", title: "Grainy Background" },
    { slug: "morphing-blob", title: "Morphing Blob" },
    { slug: "halo-ring", title: "Halo Ring" },
  ],
  "css-pattern-generator": [
    { slug: "grainy-background", title: "Grainy Background" },
    { slug: "lamp-heading", title: "Lamp Heading" },
    { slug: "matrix-code-rain", title: "Matrix Code Rain" },
    { slug: "bubble-background", title: "Bubbles Background" },
  ],
  "clip-path-generator": [
    { slug: "image-comparison", title: "Image Comparison" },
    { slug: "reveal-card", title: "Reveal Card" },
    { slug: "image-scanner", title: "Image Scanner" },
    { slug: "morphing-blob", title: "Morphing Blob" },
  ],
  "svg-line-drawing-animation": [
    { slug: "scribble", title: "Scribble" },
    { slug: "animated-text", title: "Animated Text" },
    { slug: "typing-words", title: "Typing Words" },
    { slug: "orbit-loader", title: "Orbit Loader" },
  ],
  "color-converter": [
    { slug: "glow-card", title: "Glow Card" },
    { slug: "halo-ring", title: "Halo Ring" },
    { slug: "apple-glass-effect", title: "Apple Glass Effect" },
    { slug: "liquid-metal-button", title: "Liquid Metal Button" },
  ],
  "glassmorphism-generator": [
    { slug: "apple-glass-effect", title: "Apple Glass Effect" },
    { slug: "water-ripple-effect", title: "Water Ripple Effect" },
    { slug: "glow-card", title: "Glow Card" },
    { slug: "music-player", title: "Music Player" },
  ],
};
