/** English strings for the Color Lab tool. See ./index.ts. */
export const colorLab = {
  meta: {
    title: "Color Lab",
    h1: "Color Converter & Contrast Checker",
    summary: "Convert, mix and test colors: harmonies, contrast, themes.",
    seoTitle: "Color Converter & Contrast Checker: HEX, RGB, OKLCH",
    seoDescription:
      "Convert HEX to RGB, HSL, CMYK and OKLCH, check WCAG contrast, build palettes and harmonies, simulate color blindness and export shadcn theme tokens.",
  },
  seo: {
    howTo: [
      "Type or paste a color in any format (HEX, RGB, HSL, HSV, CMYK, OKLCH or a CSS color name), pick a random one, or sample it from an image.",
      "Open the Formats tab and copy the color as HEX, HEX8, RGB(A), HSL(A), HSV, CMYK, OKLCH or a CSS custom property.",
      "Use the Palette, Harmonies and Gradient tabs to build a tint and shade scale, related colors and a CSS gradient from the base color.",
      "In the Contrast tab, set a text and a background color to see the ratio and AA/AAA results, and ask for a passing color if the pair fails.",
      "Preview the colors in the Vision tab, then copy theme tokens from the Theme tab as CSS variables or a Tailwind v4 mapping.",
    ],
    features: [
      "Conversion between HEX, HEX8, RGB, RGBA, HSL, HSLA, HSV, CMYK and OKLCH, plus CSS custom property and JSON output",
      "Tint and shade palette scale computed in OKLCH, exported as Tailwind theme or CSS variables",
      "Complementary, analogous, triadic, split complementary, tetradic and monochromatic harmonies",
      "Linear, radial and conic gradient builder with sRGB, OKLCH, Oklab or HSL interpolation",
      "WCAG contrast checker for normal text, large text and UI components, with AA and AAA results",
      "Color-blindness preview and shadcn-style light and dark theme tokens as CSS variables",
    ],
    explainer: {
      title: "How do you convert HEX to RGB, HSL and OKLCH?",
      body: [
        "A HEX code is three pairs of hexadecimal digits, one each for red, green and blue. Each pair runs from 00 to FF, which is 0 to 255 in decimal, so #3B82F6 becomes rgb(59, 130, 246). An optional fourth pair (HEX8) stores alpha. HSL describes the same sRGB color as hue (an angle from 0 to 360 degrees), saturation and lightness, which is easier to adjust by hand.",
        "OKLCH is built on the Oklab color space and splits a color into perceptual lightness, chroma (colorfulness) and hue. Equal steps in lightness look like equal steps in brightness across hues, which HSL does not guarantee, so OKLCH is a good basis for palette scales and harmonies with a consistent visual weight. CSS accepts oklch() directly.",
        "Contrast is a ratio from 1:1 to 21:1 based on relative luminance. WCAG level AA asks for at least 4.5:1 for normal text and 3:1 for large text and UI components; level AAA asks for 7:1 for normal text.",
      ],
    },
    faq: [
      {
        q: "How do I convert HEX to OKLCH?",
        a: "Paste the HEX code into the base color field and open the Formats tab. The OKLCH row shows the value as oklch(L C H), with lightness from 0 to 1, ready to copy into CSS.",
      },
      {
        q: "What contrast ratio does WCAG AA require?",
        a: "WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text (24px, or about 18.66px bold) and for UI components. AAA raises this to 7:1 for normal text and 4.5:1 for large text.",
      },
      {
        q: "What is the difference between HSL and OKLCH?",
        a: "HSL is a simple transform of sRGB, so two colors with the same lightness value can look very different in brightness. OKLCH is perceptually uniform: its lightness matches what people see, which makes palettes and harmonies more even.",
      },
      {
        q: "How do I check colors for color blindness?",
        a: "Open the Vision tab to see the base color and its palette as they may appear with protanopia, deuteranopia, tritanopia, achromatopsia or blurred vision. The simulation uses Machado et al. (2009) matrices and is an approximation.",
      },
      {
        q: "Can I generate a shadcn theme from one color?",
        a: "Yes. The Theme tab derives light and dark tokens such as background, primary, muted and ring from the base hue, and gives you :root and .dark CSS variables in OKLCH plus a Tailwind v4 @theme mapping.",
      },
      {
        q: "Is this color converter free?",
        a: "Yes. It is free, needs no account and runs entirely in your browser. Images you pick colors from never leave your device.",
      },
    ],
  },
  base: {
    title: "Base color",
    input: "Any color format",
    inputHint: "HEX, RGB, HSL, HSV, CMYK, OKLCH or a CSS color name",
    invalid: "Couldn't read that color.",
    random: "Random color",
    favorite: "Add to favorites",
    unfavorite: "Remove from favorites",
    copyHex: "Copy hex",
    // e.g. "4.52:1 on white"
    onWhite: "{ratio}:1 on white",
    onBlack: "{ratio}:1 on black",
  },
  image: {
    title: "Pick from image",
    choose: "Choose an image",
    replace: "Choose another image",
    remove: "Remove image",
    privacy: "The image stays in your browser.",
    hint: "Click the image to sample a pixel.",
    canvas:
      "Uploaded image. Click, or use the arrow keys and Enter, to sample a color.",
    extracted: "Extracted palette",
    failed: "Couldn't read that image.",
    // e.g. "Use #3b82f6"
    use: "Use {color}",
  },
  history: {
    title: "Recent",
    empty: "Colors you use show up here.",
    clear: "Clear recent colors",
  },
  favorites: {
    title: "Favorites",
    empty: "Star a color to keep it here.",
    remove: "Remove {color} from favorites",
  },
  sections: {
    label: "Color Lab sections",
    formats: "Formats",
    palette: "Palette",
    harmonies: "Harmonies",
    gradient: "Gradient",
    contrast: "Contrast",
    vision: "Vision",
    theme: "Theme",
  },
  formats: {
    customProperty: "CSS custom property",
    // e.g. "Copy OKLCH"
    copy: "Copy {format}",
  },
  palette: {
    name: "Token name",
    base: "Base",
    // e.g. "Copy brand-500, #3b82f6"
    copy: "Copy {name}, {color}",
    hint: "Lightness steps in OKLCH with the hue held constant. The base lands on its nearest step.",
  },
  harmonies: {
    complementary: "Complementary",
    analogous: "Analogous",
    triadic: "Triadic",
    split: "Split complementary",
    tetradic: "Tetradic",
    monochromatic: "Monochromatic",
    hint: "Hues are rotated in OKLCH so every swatch keeps the base's lightness. Click a swatch to make it the base color.",
    use: "Make {color} the base color",
  },
  gradient: {
    type: "Type",
    linear: "Linear",
    radial: "Radial",
    conic: "Conic",
    interpolation: "Interpolation",
    interpolationDefault: "sRGB",
    stops: "Stops",
    // e.g. "Stop 2"
    stop: "Stop {n}",
    position: "Position",
    addStop: "Add stop",
    removeStop: "Remove stop {n}",
    fromBase: "Rebuild from base color",
    track:
      "Gradient stops. Click to add a stop; arrow keys move the focused stop, Delete removes it.",
    // e.g. "Stop 2, #3b82f6 at 40%"
    handle: "Stop {n}, {color} at {position}%",
  },
  contrast: {
    foreground: "Text",
    background: "Background",
    swap: "Swap text and background",
    reset: "Reset to base color",
    ratio: "Contrast ratio",
    normal: "Normal text",
    large: "Large text",
    ui: "UI components",
    pass: "Pass",
    fail: "Fail",
    sampleHeading: "Readable by everyone",
    sampleBody:
      "Good contrast helps people with low vision, on bright screens and in sunlight.",
    sampleButton: "Continue",
    suggest: "Suggest a passing color",
    suggested: "Text adjusted to {color} ({ratio}:1).",
    alreadyPasses: "This pair already passes AA.",
    noSuggestion:
      "No lightness change reaches AA on this background. Try another background.",
  },
  vision: {
    normal: "Typical vision",
    normalHint: "Unchanged",
    protanopia: "Protanopia",
    protanopiaHint: "No red cones",
    deuteranopia: "Deuteranopia",
    deuteranopiaHint: "No green cones",
    tritanopia: "Tritanopia",
    tritanopiaHint: "No blue cones",
    achromatopsia: "Achromatopsia",
    achromatopsiaHint: "No color vision",
    blurred: "Blurred vision",
    blurredHint: "Low visual acuity",
    note: "Simulated with Machado et al. (2009) matrices on linear RGB. Results are approximate.",
  },
  theme: {
    mode: "Preview mode",
    tokens: "Tokens",
    primaryAction: "Get started",
    secondaryAction: "Learn more",
    destructiveAction: "Delete",
    cardTitle: "Weekly report",
    cardBody: "Your team shipped 12 updates this week, 3 more than last week.",
    email: "Email",
    emailPlaceholder: "you@example.com",
    badge: "New",
    toggle: "Email notifications",
  },
};
