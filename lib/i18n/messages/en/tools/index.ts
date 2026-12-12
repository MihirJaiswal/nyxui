/** English strings for the /tools area. See ../../en.ts. */
import { backgroundPatterns } from "./background-patterns";
import { clipPaths } from "./clip-paths";
import { colorLab } from "./color-lab";
import { glass } from "./glass";
import { meshGradients } from "./mesh-gradients";
import { shadows } from "./shadows";
import { svgLineDraw } from "./svg-line-draw";

export const tools = {
  /** The /tools index page. */
  index: {
    meta: {
      title: "Free CSS Generators & Design Tools: Shadows, Gradients",
      description:
        "{count} free CSS generators: box shadow, mesh gradient, background pattern, clip-path, SVG line drawing and color converter. Copy CSS, Tailwind or React.",
    },
    // JSON-LD list item name, e.g. "Shadow Generator tool".
    listItemName: "{title} tool",
    hero: {
      h1: "Free CSS Generators & Design Tools",
      // Rendered as "{titleLead} {titleAccent}", the accent in a script face.
      titleLead: "Small tools for the details that",
      titleAccent: "make a UI.",
      intro:
        "{count} free, in-browser tools for shadows, gradients, patterns, shapes, lines and color. Tweak by eye, then copy production-ready CSS, Tailwind or React. Nothing to install and nothing leaves your browser.",
    },
    open: "Open tool",
    faqHeading: "Questions",
    faq: {
      free: {
        question: "Are these tools free?",
        answer:
          "Yes. Every tool on this page is free to use, needs no account and runs entirely in your browser. Images you load into a tool never leave your device.",
      },
      output: {
        question: "What code do the tools export?",
        answer:
          "Plain CSS for every tool, a Tailwind class where one fits, and a small React component for the animated ones. Paste it straight into your project; there is no runtime library to install.",
      },
      saved: {
        question: "Where are my saved shadows, shapes and paths kept?",
        answer:
          "In your browser's local storage. They stay on this device and in this browser until you delete them or clear site data.",
      },
      nyxui: {
        question: "How do the tools relate to Nyx UI components?",
        answer:
          "They produce the same building blocks the components use: layered shadows, gradients, masks and motion. Use them to tune a component's look, or on their own.",
      },
    },
    cta: {
      text: "Want finished, animated components instead of raw CSS?",
      button: "Browse components",
    },
  },
  /** The /tools/[slug] page chrome. */
  detail: {
    breadcrumb: "Tools",
    moreTools: "More tools",
    allTools: "All tools",
    notFoundTitle: "Tool not found",
    howToHeading: "How to use it",
    featuresHeading: "What you get",
    faqHeading: "Questions",
    relatedHeading: "Related components",
  },
  /** Strings reused by every tool. */
  shared: {
    collapse: "Collapse section",
    expand: "Expand section",
    showMore: "Show all",
    showLess: "Show less",
    lines: "{count} lines",
    controls: "Controls",
    preview: "Preview",
    presets: "Presets",
    code: "Code",
    copy: "Copy",
    copyCode: "Copy code",
    copied: "Copied to clipboard",
    copyFailed: "Couldn't copy. Select the code and copy it manually.",
    reset: "Reset",
    randomize: "Randomize",
    save: "Save",
    saved: "Saved",
    delete: "Delete",
    cancel: "Cancel",
    name: "Name",
    untitled: "Untitled",
    undo: "Undo",
    redo: "Redo",
    clear: "Clear",
    download: "Download",
    upload: "Upload image",
    color: "Color",
    colors: "Colors",
    opacity: "Opacity",
    size: "Size",
    angle: "Angle",
    add: "Add",
    remove: "Remove",
    stage: {
      label: "Stage background",
      light: "Light",
      dark: "Dark",
    },
    picker: {
      // Accessible names for the color picker's parts.
      saturation: "Saturation and brightness",
      hue: "Hue",
      alpha: "Alpha",
      hex: "Hex or CSS color",
      eyedropper: "Pick a color from the screen",
    },
    empty: "Nothing saved yet",
    reducedMotion:
      "Animation paused because your system asks for reduced motion.",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
