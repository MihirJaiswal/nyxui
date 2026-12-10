/** English strings for the Background Patterns tool. See ./index.ts. */
export const backgroundPatterns = {
  meta: {
    title: "Background Patterns",
    h1: "CSS Background Pattern Generator & Maker",
    summary:
      "Dots, grids and stripes with gradients and fade masks, as pure CSS.",
    seoTitle: "CSS Pattern Generator & Maker: Dots, Grids, Stripes",
    seoDescription:
      "Free CSS background pattern maker: dots, grids, stripes and checkerboards with gradients and edge fades. Copy CSS, a Tailwind class or JSX. No images.",
  },
  seo: {
    howTo: [
      "Pick a pattern type such as dots, grid, stripes or checkerboard, or start from a preset.",
      "Set the cell size, the line thickness or dot size, and the pattern and background colors.",
      "Optionally add a linear or radial gradient, painted above the pattern or used to tint it.",
      "Add a radial or linear fade mask, choose where the pattern stays visible, and adjust its size and softness.",
      "Copy the result from the CSS, Tailwind or JSX tab.",
    ],
    features: [
      "Eight pattern types: dots, dot grid, grid, dashed grid, stripes, checkerboard, plus and none",
      "Plain CSS built on background-image, background-size and mask-image",
      "Tailwind v4 classes with arbitrary values, ready to paste into className",
      "A JSX component that keeps the pattern on its own layer behind your content",
      "Radial or linear fade masks anchored to any edge, corner or the center",
      "Presets to start from, and no image files: every pattern is made of CSS gradients",
    ],
    explainer: {
      title: "How do you make a background pattern with pure CSS?",
      body: [
        "A CSS background pattern is a small tile drawn with gradients and repeated by the browser. A radial-gradient() with a hard color stop draws one dot; a linear-gradient() that switches from a color to transparent after a pixel or two draws one line. Setting background-size to the cell size, for example 24px 24px, makes that tile repeat across the element, so a single dot becomes a dot grid and two perpendicular lines become a grid. Stripes come from repeating-linear-gradient(), which repeats at any angle on its own, and a checkerboard can be drawn with conic-gradient().",
        "Several gradients can be stacked in one background-image list, each with its own size and position, which is how grids, plus signs and color overlays combine. To fade a pattern out toward an edge, add mask-image with a radial or linear gradient that runs from opaque to transparent: where the mask is opaque the pattern shows, where it is transparent the pattern disappears. A mask also hides the element's children, so place the pattern on a separate layer behind your content.",
      ],
    },
    faq: [
      {
        q: "Is there a free CSS pattern maker?",
        a: "Yes. This generator is free, needs no account and runs in your browser. It writes plain CSS, Tailwind classes or a JSX component that you copy into your project.",
      },
      {
        q: "How do I make a dot grid background in Tailwind?",
        a: "Choose Dots or Dot grid, set the cell and dot size, then open the Tailwind tab. It gives Tailwind v4 arbitrary-value classes, such as a bg-[radial-gradient(…)] class paired with a bg-size-[…] class, to add to the element's className.",
      },
      {
        q: "How do I fade a background pattern at the edges?",
        a: "Use mask-image with a gradient that runs from opaque to transparent, centered where the pattern should stay visible. Here, pick a radial or linear fade mask, set its anchor or direction, and adjust size and softness; the exported code includes the mask along with a -webkit-mask-image fallback.",
      },
      {
        q: "Do CSS patterns hurt performance?",
        a: "Usually not. Gradients are drawn by the browser without any network request, and a few layers on a section are cheap to paint. Very large masked areas, many stacked layers or animating the pattern add paint work, so keep decorative patterns static.",
      },
      {
        q: "Can I make a background pattern without images or SVG files?",
        a: "Yes. Every pattern in this tool is built only from CSS gradients, so there is nothing to download or host, and colors and sizes stay editable in the code.",
      },
      {
        q: "Why does the fade mask also fade my content?",
        a: "mask-image applies to the whole element, children included. Put the pattern on its own absolutely positioned layer behind the content, as the JSX output does.",
      },
    ],
  },
  pattern: {
    title: "Pattern",
    label: "Pattern type",
    types: {
      dots: "Dots",
      dotGrid: "Dot grid",
      grid: "Grid",
      dashedGrid: "Dashed grid",
      stripes: "Stripes",
      checker: "Checkerboard",
      plus: "Plus",
      none: "None",
    },
    cellSize: "Cell size",
    squareSize: "Square size",
    thickness: "Line thickness",
    dotSize: "Dot size",
    color: "Pattern color",
    background: "Background",
  },
  gradient: {
    title: "Gradient",
    type: "Gradient type",
    types: {
      none: "None",
      linear: "Linear",
      radial: "Radial",
    },
    blend: "Gradient placement",
    blends: {
      over: "Above pattern",
      tint: "Tint pattern",
    },
    tintHint:
      "The gradient now colors the pattern. Only the pattern color's opacity still counts.",
    tintNeedsPattern: "Pick a pattern to tint it with the gradient.",
    stops: "Color stops",
    stop: "Stop {n}",
    stopColor: "Stop {n} color",
    addStop: "Add stop",
    removeStop: "Remove stop {n}",
    shape: "Shape",
    shapes: {
      ellipse: "Ellipse",
      circle: "Circle",
    },
    center: "Center",
  },
  mask: {
    title: "Fade mask",
    type: "Fade type",
    types: {
      none: "None",
      radial: "Radial",
      linear: "Linear",
    },
    position: "Visible from",
    direction: "Fade toward",
    size: "Fade size",
    length: "Fade length",
    softness: "Softness",
  },
  // Names for the 3×3 position grid and the fade directions.
  anchors: {
    topLeft: "Top left",
    top: "Top",
    topRight: "Top right",
    left: "Left",
    center: "Center",
    right: "Right",
    bottomLeft: "Bottom left",
    bottom: "Bottom",
    bottomRight: "Bottom right",
  },
  sample: {
    show: "Show sample heading",
    hide: "Hide sample heading",
    eyebrow: "New release",
    title: "Ship interfaces that feel alive",
    body: "A sample heading so you can judge the pattern behind real content.",
  },
  presetLabel: "Apply preset {name}",
  codeNote:
    "Put the pattern on its own layer behind your content: a fade mask also fades the element's children.",
};
