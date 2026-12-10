/** English strings for the SVG Line Draw tool. See ./index.ts. */
export const svgLineDraw = {
  meta: {
    title: "SVG Line Draw",
    h1: "SVG Line Drawing Animation Generator",
    summary:
      "Sketch a line by hand and watch it draw itself, then copy the code.",
    seoTitle: "SVG Line Drawing Animation Generator & Line Drawer",
    seoDescription:
      "Draw or paste an SVG path and animate it drawing itself. Export React with motion pathLength, CSS stroke-dashoffset keyframes or plain SVG. Free.",
  },
  seo: {
    howTo: [
      "Press and drag on the canvas to draw a line, or load an example or paste existing path data.",
      "Adjust smoothing, then switch to Edit to drag points and their handles into place.",
      "Set the stroke color, width, line cap and line join.",
      "Choose the duration, easing and repeat mode (once, loop or draw & erase), then check it in Preview.",
      "Copy the React, CSS or SVG code, or download the .svg file.",
    ],
    features: [
      "Freehand strokes simplified and fitted into smooth cubic Bézier SVG paths",
      "Edit mode for moving points and curve handles, with keyboard nudging",
      "React export: a motion/react component that animates pathLength",
      'CSS export: stroke-dasharray and stroke-dashoffset @keyframes with pathLength="1"',
      "Play once, loop or draw & erase, with duration, delay, easing and stagger for several strokes",
      "Ready-made examples, pasted path data and plain static SVG output",
    ],
    explainer: {
      title: "How does an SVG line drawing animation work?",
      body: [
        "A line drawing animation uses two stroke properties. stroke-dasharray splits a stroke into dashes and gaps; when a single dash is as long as the whole path, the line looks solid. stroke-dashoffset shifts where that dash pattern starts. Set the offset equal to the path length and the visible dash slides off the path, leaving a gap. Animate the offset from the length down to 0 and the stroke appears to draw itself from start to end.",
        'Measuring each path with getTotalLength() works, but setting pathLength="1" on the path is simpler: the browser treats the path as one unit long, so stroke-dasharray: 1 1 and an offset animated from 1 to 0 fit any shape. The CSS export uses this approach. In React, Motion\'s pathLength prop on motion.path does the same job, animating from 0 to 1 while Motion handles the dash values for you.',
      ],
    },
    faq: [
      {
        q: "How do I animate an SVG path drawing in React?",
        a: "Render the path as motion.path from motion/react and animate pathLength from 0 to 1. The React tab gives you a ready component with your timing baked in, and it shows the finished line when the user prefers reduced motion.",
      },
      {
        q: "How do I make a hand-drawn line animation in CSS?",
        a: 'Add pathLength="1" to the path, set stroke-dasharray: 1 1 and stroke-dashoffset: 1, then animate the offset to 0 with @keyframes. Draw your line here and the CSS tab writes this markup and stylesheet for you.',
      },
      {
        q: "Why does my stroke-dashoffset animation not work?",
        a: 'Usually the dash values do not match the path length, so the line is already visible or never appears. Set pathLength="1" or use the length from getTotalLength(). Also check that the path has a stroke and fill="none".',
      },
      {
        q: "Is this SVG line drawer free?",
        a: "Yes. It runs in your browser with no sign-up, and the exported code is yours to use in any project.",
      },
      {
        q: "Can I control the animation speed?",
        a: "Yes. Set the duration and delay, pick an easing curve, and choose how long to pause between repeats. With several strokes you can draw them one by one with a stagger or all together.",
      },
      {
        q: "Can I animate an existing SVG path?",
        a: "Yes. Paste the path's d attribute, and optionally its viewBox, into Paste a path, then style and export it like a drawing.",
      },
    ],
  },
  modes: {
    label: "Mode",
    draw: "Draw",
    edit: "Edit",
    preview: "Preview",
  },
  canvas: {
    label: "Drawing canvas. Press and drag to draw a stroke.",
    drawHint: "Press and drag anywhere to draw",
    editHint:
      "Drag a point or its handles. Arrow keys nudge the focused one (Shift for 10), Delete removes a point.",
    emptyEdit: "Nothing to edit yet. Draw a stroke or pick an example.",
    emptyPreview: "Nothing to play yet. Draw a stroke or pick an example.",
    // Accessible names for the edit handles.
    anchor: "Point {index} of stroke {stroke}",
    handleIn: "Incoming handle of point {index}, stroke {stroke}",
    handleOut: "Outgoing handle of point {index}, stroke {stroke}",
    replay: "Replay",
    play: "Play once",
    stats: "Strokes: {strokes} · Points: {points}",
  },
  drawing: {
    title: "Drawing",
    smoothing: "Smoothing",
    smoothingHint: "Re-fits freehand strokes until you edit them.",
    decimals: "Decimals in path data",
  },
  stroke: {
    title: "Stroke",
    width: "Width",
    linecap: "Line cap",
    linejoin: "Line join",
    caps: {
      butt: "Butt",
      round: "Round",
      square: "Square",
    },
    joins: {
      miter: "Miter",
      round: "Round",
      bevel: "Bevel",
    },
    dashed: "Dashed line",
    dash: "Dash",
    gap: "Gap",
  },
  animation: {
    title: "Animation",
    duration: "Duration",
    delay: "Delay",
    easing: "Easing",
    easings: {
      linear: "Linear",
      easeIn: "Ease in",
      easeOut: "Ease out",
      easeInOut: "Ease in-out",
      spring: "Springy overshoot",
      expo: "Expo out",
      sharp: "Sharp in-out",
    },
    repeat: "Repeat",
    repeats: {
      once: "Once",
      loop: "Loop",
      yoyo: "Draw & erase",
    },
    pause: "Pause between repeats",
    order: "Several strokes",
    orders: {
      sequential: "One by one",
      together: "Together",
    },
    stagger: "Stagger",
    reverse: "Reverse direction",
    reverseHint: "Draw each stroke from its end.",
  },
  paste: {
    title: "Paste a path",
    d: "Path data (d)",
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBox: "viewBox (optional)",
    viewBoxPlaceholder: "0 0 200 160",
    load: "Load path",
    loaded: "Path loaded",
    errors: {
      empty: "Paste some path data first.",
      invalid:
        "That isn't valid SVG path data. It should start with M and use commands like L, C, Q, A and Z.",
      noSegments: "The path has no drawable segments.",
      viewBox:
        "A viewBox needs four numbers, with a width and height above zero.",
    },
  },
  examples: {
    title: "Examples",
    load: "Load example: {name}",
    loaded: "Loaded {name}",
  },
  saved: {
    title: "Saved paths",
    placeholder: "Name this drawing",
    nameLabel: "Drawing name",
    nothingToSave: "Draw something before saving.",
    savedToast: "Saved “{name}”",
    loadedToast: "Loaded “{name}”",
    load: "Load {name}",
    delete: "Delete {name}",
    count: "{count} strokes",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: "Download .svg",
    empty: "<!-- Draw something to get code -->",
  },
  cleared: "Canvas cleared",
};
