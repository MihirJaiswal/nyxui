/** English strings for the Mesh Gradient tool. See ./index.ts. */
export const meshGradients = {
  meta: {
    title: "Mesh Gradient",
    h1: "Mesh Gradient Generator",
    summary: "Drag color points into a soft, animated mesh gradient.",
    seoTitle: "Mesh Gradient Generator: Animated, CSS & React",
    seoDescription:
      "Make animated mesh gradients by dragging color points. Add grain and warp, then export CSS, Tailwind, a PNG or a WebGL React component. Free.",
  },
  seo: {
    howTo: [
      "Pick a preset, or press Randomize for a fresh palette.",
      "Drag the color points on the preview to place them. Select a point to change its color and radius, or add up to six.",
      "Tune Motion (speed, warp, noise scale) and Texture (grain, softness).",
      "Copy the CSS, Tailwind or React code, or download a PNG.",
    ],
    features: [
      "A self-contained React component that animates the gradient with a WebGL shader and needs no extra packages",
      "Static CSS and Tailwind output built from layered radial-gradient backgrounds",
      "PNG download of the current frame",
      "Three to six draggable color points, each with its own color and radius",
      "Grain, warp and softness controls for a grainy, organic finish",
      "Twelve presets and a randomizer; animation stays still when reduced motion is preferred",
    ],
    explainer: {
      title: "What is a mesh gradient?",
      body: [
        "A mesh gradient blends several colors placed at points across a surface. A linear gradient changes color along one line and a radial gradient spreads out from one center, so neither can produce the soft, uneven color fields of a mesh. Here each point has a color and a radius, and the colors fade into each other and into a base color.",
        "CSS has no native mesh gradient, but you can approximate one by stacking several radial-gradient() layers over a background color, each centered on a point and fading to transparent. That is what the CSS and Tailwind exports contain, and the result is static.",
        "Smooth motion, noise-based warping and film grain are computed per pixel, which suits the GPU. The React export draws the gradient with a small WebGL fragment shader, pauses while off screen, and stays still for people who prefer reduced motion.",
      ],
    },
    faq: [
      {
        q: "How do I make a mesh gradient in CSS?",
        a: "Layer several radial-gradient() backgrounds over a background-color, each positioned with at x% y% and fading to transparent. Arrange the points here and copy the CSS tab to get that stack ready to paste.",
      },
      {
        q: "How do I add an animated gradient background in React?",
        a: "Copy the React tab into a component file and render <MeshGradient /> behind your content, sized with className or style. It draws to a canvas with WebGL, takes your colors and settings as default props, and needs no extra packages.",
      },
      {
        q: "Can the CSS version animate?",
        a: "No. The CSS and Tailwind output is a static approximation of the current layout. Motion, warp and grain need the React component; for a still image with grain, download the PNG.",
      },
      {
        q: "How do I make a grainy gradient?",
        a: "Raise the Grain slider under Texture. Grain is drawn by the shader, so it appears in the React component and the PNG but not in the CSS output.",
      },
      {
        q: "What happens if a browser can't run WebGL?",
        a: "The preview here falls back to the static CSS version. The exported component shows its base color instead, so choose a base color that works on its own.",
      },
      {
        q: "Is this mesh gradient generator free?",
        a: "Yes. It is free, needs no account and runs entirely in your browser. Your current gradient is kept in local storage on this device.",
      },
    ],
  },
  hint: "Drag the points to move colors. Select one to edit it; arrow keys nudge it.",
  base: "Base color",
  points: "Points",
  point: "Point {n}",
  selectPoint: "Select point {n}",
  handle:
    "Point {n}, {x}% across, {y}% down. Arrow keys move it, Delete removes it.",
  addPoint: "Add point",
  removePoint: "Remove point {n}",
  limits: "{min} to {max} points",
  selected: "Selected point",
  radius: "Radius",
  motion: "Motion",
  animate: "Animate",
  speed: "Speed",
  warp: "Warp",
  noiseScale: "Noise scale",
  texture: "Texture",
  grain: "Grain",
  softness: "Softness",
  play: "Play",
  pause: "Pause",
  downloadPng: "Download PNG",
  downloadFailed: "Couldn't create the PNG.",
  fallback: "WebGL isn't available, so this is the static CSS version.",
  applyPreset: "Apply preset {name}",
  codeNote:
    "The CSS and Tailwind output is a static approximation. Motion, warp and grain need the React component.",
  tabCss: "CSS",
  tabTailwind: "Tailwind",
  tabReact: "React",
};
