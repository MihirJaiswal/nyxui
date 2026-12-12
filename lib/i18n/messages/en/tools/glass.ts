/** English strings for the Liquid Glass Generator tool. See ./index.ts. */
export const glass = {
  meta: {
    title: "Liquid Glass Generator",
    h1: "Liquid Glass & Glassmorphism CSS Generator",
    summary:
      "Refracting liquid glass or frosted glass, as HTML, React or Tailwind.",
    seoTitle: "Liquid Glass CSS Generator: Glassmorphism, SVG Refraction",
    seoDescription:
      "Make liquid glass that bends what's behind it, or classic frosted glassmorphism. Tune refraction, blur and tint, then copy HTML and CSS, React or Tailwind.",
  },
  seo: {
    howTo: [
      "Pick a look: Deep dome, Prism warp, Clear crystal or Frost veil. Each one comes with a scene that shows it off.",
      "Drag the glass over the headline and switch scenes to see how it bends type, light and colour.",
      "Tune refraction, rim depth and dispersion, then the blur, saturation, tint, highlight and shadow of the surface.",
      "Copy the result as HTML with the SVG filter and CSS, a React component or a Tailwind class.",
    ],
    features: [
      "Real refraction: an SVG displacement filter bends the backdrop along the glass's rim.",
      "Chromatic dispersion that splits red, green and blue at the edges, like a real lens.",
      "Classic frosted glassmorphism with backdrop blur, saturation and a tint.",
      "Edge highlights and a soft drop shadow, in the same output.",
      "Four backdrops, an optional moving backdrop and a draggable preview to judge the effect.",
      "HTML and CSS, React and Tailwind output, with an automatic frosted fallback outside Chromium.",
    ],
    explainer: {
      title: "How does liquid glass work in CSS?",
      body: [
        "Glassmorphism is usually built from backdrop-filter: blur(), which blurs whatever sits behind an element, plus a translucent background and a thin light edge. It reads as frosted glass, but real glass does more than blur: its curved edge bends light, so what's behind it appears shifted and stretched near the rim.",
        "This generator recreates that bending with an SVG filter. A displacement map, a small image whose red and blue channels say how far to move each pixel horizontally and vertically, is neutral in the middle and grows towards the edges. feDisplacementMap applies it to the backdrop, so only the rim refracts. Running it three times at slightly different strengths, once per colour channel, adds the colour fringing of a real lens.",
        "Browsers differ here. Chromium-based browsers can apply an SVG filter through backdrop-filter: url(), while Safari and Firefox currently can't, so the generated code checks for Chromium and otherwise keeps the frosted blur. The filter and map are drawn for one element size, so regenerate them if the size changes.",
      ],
    },
    faq: [
      {
        q: "How do I make glassmorphism in CSS?",
        a: "Give the element a translucent background such as rgba(255, 255, 255, 0.1), add backdrop-filter: blur(12px) saturate(160%) with the -webkit- prefix for Safari, and finish with a faint inset highlight and a soft shadow. The Frosted mode writes all of this for you.",
      },
      {
        q: "What is the liquid glass effect?",
        a: "It is a glass style where the material appears to bend the content behind it, especially near the edges, instead of only blurring it. It became popular with Apple's Liquid Glass design. On the web it is made with an SVG displacement filter applied to the backdrop.",
      },
      {
        q: "Does liquid glass work in Safari and Firefox?",
        a: "Not yet. They don't render SVG filters inside backdrop-filter. The generated code detects Chromium-based browsers and applies the refraction there, and every other browser gets the frosted glass fallback.",
      },
      {
        q: "Why does the refraction look wrong after I resize the element?",
        a: "The displacement map is drawn for one width, height and corner radius. Set the size in the generator to match your element, or regenerate the filter for each size you use.",
      },
      {
        q: "Is backdrop-filter bad for performance?",
        a: "It is fine for a few elements, but it redraws whenever the content behind it changes. Avoid many large glass panels over scrolling or animated content, and keep the blur radius modest on lower-powered devices.",
      },
      {
        q: "Is this liquid glass generator free?",
        a: "Yes. It is free, needs no account and runs entirely in your browser. Your last settings are kept in your browser’s local storage.",
      },
    ],
  },
  mode: "Glass type",
  modes: {
    liquid: "Liquid",
    frosted: "Frosted",
  },
  refractionSection: "Refraction",
  refraction: "Refraction",
  depth: "Rim depth",
  dispersion: "Dispersion",
  surface: "Surface",
  blur: "Blur",
  saturation: "Saturation",
  tint: "Tint",
  highlight: "Edge highlight",
  shadow: "Shadow",
  shape: "Shape",
  width: "Width",
  height: "Height",
  radius: "Corner radius",
  backdrop: "Backdrop",
  backdrops: {
    abyss: "Deep sea",
    spectrum: "Prism",
    caustic: "Crystal",
    frost: "Frost",
  },
  moving: "Move backdrop",
  movingHint: "Slowly pan the backdrop behind the glass",
  dragHint: "Drag the glass",
  previewLabel: "Glass panel over the backdrop",
  fallbackNotice:
    "This browser can't render the refraction, so you're seeing the frosted fallback. Open the page in Chrome or Edge to see liquid glass.",
  presetHint: "Apply preset: {name}",
  presetApplied: "Applied {name}",
  resetToast: "Glass reset",
  looks: "Looks",
  presets: {
    deepDome: "Deep dome",
    prismWarp: "Prism warp",
    clearCrystal: "Clear crystal",
    frostVeil: "Frost veil",
  },
  lookHints: {
    deepDome:
      "Everything under it goes blurry, but the edges bend like a lens, so the glass looks thick.",
    prismWarp:
      "Splits the light at the edges into a rainbow, like a real prism.",
    clearCrystal:
      "The edges bend hard, but the middle stays sharp so you can still read through it.",
    frostVeil:
      "Only slightly blurs what's behind it, so text stays easy to read.",
  },
  customLook: "Custom settings. Pick a look to start again from one.",
  // Comments written into the generated code.
  notes: {
    chromiumNote:
      "Refraction: SVG filters in backdrop-filter render in Chromium only.",
    sizeNote:
      "The filter is drawn for this exact size. Regenerate it if the size changes.",
    detectNote: "Turn on refraction in Chromium-based browsers.",
    tailwindNote:
      "Tailwind covers the frosted look. Use the HTML or React tab for refraction.",
  },
  tabs: {
    html: "HTML + CSS",
    react: "React",
    tailwind: "Tailwind",
  },
};
