/** English strings for the Clip-Path Editor tool. See ./index.ts. */
export const clipPaths = {
  meta: {
    title: "Clip-Path Editor",
    h1: "CSS Clip-Path Generator",
    summary: "Pick or draw a shape, drag its points, clip any image.",
    seoTitle: "CSS Clip-Path Generator & Maker: Polygon & SVG Shapes",
    seoDescription:
      "Free CSS clip-path generator. Drag polygon points and curve handles, start from about 40 shapes, preview on an image, and copy CSS, SVG or Tailwind.",
  },
  seo: {
    howTo: [
      "Pick a shape from the library, or paste the d attribute of an SVG path.",
      "Drag points and curve handles on the canvas. Double-click an edge to add a point; select a point and press Delete to remove it.",
      "Preview the clip on a gradient, a solid color or your own image, and set the element's width and height.",
      "Copy the result as CSS, SVG or a Tailwind class, or save the shape to reuse later.",
    ],
    features: [
      "CSS clip-path output: polygon() for straight-edged shapes, path() for curves",
      "Responsive SVG clipPath using objectBoundingBox units",
      "Tailwind arbitrary-value class, ready to paste into markup",
      "A library of about 40 polygon and curve shapes, plus custom SVG path import",
      "Curve editing with draggable Bézier handles, grid snapping and keyboard nudging",
      "Undo and redo, a morph preview between polygons, and saved shapes kept in your browser",
    ],
    explainer: {
      title: "What is a CSS clip-path?",
      body: [
        "The CSS clip-path property clips an element to a shape: anything outside the shape is not painted and does not receive pointer events. It accepts the basic shapes polygon(), circle(), ellipse() and inset(), as well as path(), which takes SVG path data, and url(), which points at an SVG <clipPath> element.",
        "Coordinates in polygon() can be percentages, so the shape stretches with the element's box. path() takes unitless numbers that are read as pixels, so its size is fixed; for a responsive curved shape, an SVG clipPath with objectBoundingBox units is the usual approach. Basic shapes and path() work in all current major browsers.",
        "clip-path can be transitioned and animated. Between two polygon() values the browser interpolates point by point, which only works when both polygons have the same number of points; otherwise the shape switches without a smooth transition.",
      ],
    },
    faq: [
      {
        q: "How do I make a CSS clip-path polygon?",
        a: "List the corner points as x y pairs inside polygon(), for example clip-path: polygon(50% 0%, 100% 100%, 0% 100%) for a triangle. In this generator you drag the points on the canvas and the polygon() value is written for you.",
      },
      {
        q: "Can I animate clip-path?",
        a: "Yes. clip-path works with CSS transitions and keyframe animations. For a smooth morph between two polygons, both must have the same number of points; when they do, the morph preview here shows the result.",
      },
      {
        q: "How do I use clip-path in Tailwind?",
        a: "Tailwind has no built-in clip-path utilities, so use an arbitrary property such as [clip-path:polygon(50%_0%,100%_100%,0%_100%)], with underscores in place of spaces. The Tailwind tab copies that class for the current shape.",
      },
      {
        q: "What's the difference between clip-path and mask?",
        a: "clip-path cuts an element to a hard-edged geometric shape, so each pixel is either visible or hidden. mask uses an image or gradient, so it can create soft edges and partial transparency based on alpha or luminance.",
      },
      {
        q: "Can I use an SVG path as a clip-path?",
        a: "Yes. Paste the path's d attribute into the custom path field and the shape is stretched to fill the element. Arc commands are not supported, so convert arcs to curves first.",
      },
      {
        q: "Is this clip-path generator free?",
        a: "Yes. It is free, needs no account and runs in your browser. Images you load to preview the clip stay on your device and are never uploaded.",
      },
    ],
  },
  library: {
    title: "Shapes",
    filter: "Filter shapes",
    filters: {
      all: "All",
      polygons: "Polygons",
      curves: "Curves",
      saved: "Saved",
    },
    use: "Use shape: {name}",
    deleteSaved: "Delete saved shape: {name}",
    savedEmpty: "Save a shape from the panel and it shows up here.",
  },
  editor: {
    label: "Shape editor",
    point: "Point {n}, {x}% across, {y}% down",
    control: "Curve handle {n}, {x}% across, {y}% down",
    hintPolygon:
      "Drag a point to move it. Double-click an edge to add one; select a point and press Delete to remove it.",
    hintCurve:
      "Drag anchors and curve handles. Arrow keys nudge the focused handle, Shift for bigger steps.",
  },
  panel: {
    shape: "Shape",
    points: "{count} points",
    anchors: "{count} anchors",
    addPoint: "Add point",
    removePoint: "Remove point",
    minPoints: "A polygon needs at least 3 points.",
    morph: "Morph preview",
    morphHint:
      "Plays a morph from the previous shape to this one. Works when both are polygons with the same number of points.",
    grid: "Grid",
    snap: "Snap to grid",
    gridStep: "Grid step",
    fill: "Fill",
    fillModes: {
      preset: "Gradient",
      image: "Image",
      solid: "Color",
    },
    replaceImage: "Replace image",
    imageEmpty: "Pick an image to clip. Until then a gradient fills the shape.",
    imageHint: "Your image stays in this browser and is never uploaded.",
    ghost: "Ghost opacity",
    element: "Element",
    width: "Width",
    height: "Height",
    radius: "Corner radius",
    radiusHint:
      "Corner radius is only a preview aid and is not in the exported code.",
    custom: "Custom SVG path",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint:
      "Paste the d attribute of an SVG path. It is stretched to fill the element.",
    customName: "Custom path",
    applyPath: "Use path",
    errors: {
      empty: "Paste some path data first.",
      arc: "Arc commands (A) are not supported. Convert arcs to curves in your editor and try again.",
      invalid:
        "That doesn't look like valid path data. Check the commands and numbers.",
      flat: "That path has no area, so there is nothing to clip.",
    },
    saveTitle: "Save shape",
    namePlaceholder: "Shape name",
    savedToast: "Saved “{name}”",
    deletedToast: "Deleted “{name}”",
  },
  code: {
    pathNote:
      "path() uses px for a {width} × {height} element and does not scale with it. Use the SVG version for a responsive shape.",
    svgNote:
      "Place this SVG once on the page, then point clip-path at its id. The shape scales with the element.",
  },
};
