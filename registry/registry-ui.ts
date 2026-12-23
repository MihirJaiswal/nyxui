import { type Registry } from "shadcn/registry";

export const ui: Registry["items"] = [
  {
    name: "motion-theme",
    type: "registry:ui",
    title: "Motion Theme",
    description:
      "A provider that gives every Nyx UI component inside it the same way of moving: calm, snappy, playful, cinematic, or your own numbers.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/motion-theme.tsx",
        type: "registry:ui",
        target: "components/ui/motion-theme.tsx",
      },
    ],
  },
  {
    name: "flip-text",
    type: "registry:ui",
    title: "Flip Text",
    description:
      "Splits text into characters that roll up and away on hover while a duplicate layer flips in from below, staggered letter by letter.",
    dependencies: ["motion"],
    registryDependencies: ["https://nyxui.com/r/motion-theme.json"],
    files: [
      {
        path: "registry/ui/flip-text.tsx",
        type: "registry:ui",
        target: "components/ui/flip-text.tsx",
      },
    ],
  },
  {
    name: "pop-text",
    type: "registry:ui",
    title: "Pop Text",
    description:
      "A heading whose letters swell around the pointer, growing and thickening smoothly and settling back when it leaves.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/pop-text.tsx",
        type: "registry:ui",
        target: "components/ui/pop-text.tsx",
      },
    ],
  },
  {
    name: "scribble",
    type: "registry:ui",
    title: "Scribble",
    description:
      "Hand-drawn scribble that draws itself around a word — circle, underline, box, or highlight.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/scribble.tsx",
        type: "registry:ui",
        target: "components/ui/scribble.tsx",
      },
    ],
  },
  {
    name: "accordion",
    type: "registry:ui",
    title: "Accordion",
    description:
      "A motion-powered accordion with smooth height and opacity animations for expanding and collapsing content.",
    dependencies: ["motion"],
    registryDependencies: ["https://nyxui.com/r/motion-theme.json"],
    files: [
      {
        path: "registry/ui/accordion.tsx",
        type: "registry:ui",
        target: "components/ui/accordion.tsx",
      },
    ],
  },
  {
    name: "animated-code-block",
    type: "registry:ui",
    title: "Animated Code Block",
    description:
      "A code display component with real-time typing effects. Supports syntax highlighting and customizable themes.",
    dependencies: ["motion", "lucide-react", "prismjs"],
    files: [
      {
        path: "registry/ui/animated-code-block.tsx",
        type: "registry:ui",
        target: "components/ui/animated-code-block.tsx",
      },
    ],
  },
  {
    name: "grainy-background",
    type: "registry:ui",
    title: "Grainy Background",
    description:
      "A dynamic animated gradient background component that supports various gradient patterns and animations.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/grainy-background.tsx",
        type: "registry:ui",
        target: "components/ui/grainy-background.tsx",
      },
    ],
  },
  {
    name: "animated-text",
    type: "registry:ui",
    title: "Animated Text",
    description:
      "A versatile text animation component that offers multiple animation types. Perfect for adding dynamic text effects to your UI.",
    dependencies: ["motion"],
    registryDependencies: ["https://nyxui.com/r/motion-theme.json"],
    files: [
      {
        path: "registry/ui/animated-text.tsx",
        type: "registry:ui",
        target: "components/ui/animated-text.tsx",
      },
    ],
  },
  {
    name: "bubble-background",
    type: "registry:ui",
    title: "Bubble Background",
    description:
      "An interactive fluid bubble background component with animated colorful blobs that respond to user interaction.",
    files: [
      {
        path: "registry/ui/bubble-background.tsx",
        type: "registry:ui",
        target: "components/ui/bubble-background.tsx",
      },
    ],
    cssVars: {
      theme: {
        "animate-bounce-vertical": "bounceV 20s infinite ease-in-out",
        "animate-bounce-horizontal": "bounceH 30s infinite ease-in-out",
        "animate-move-in-circle": "moveInCircle 30s linear infinite",
      },
    },
    css: {
      "@keyframes bounceV": {
        "0%, 100%": {
          transform: "translateY(-50%)",
        },
        "50%": {
          transform: "translateY(50%)",
        },
      },
      "@keyframes bounceH": {
        "0%, 100%": {
          transform: "translateX(-50%) translateY(-10%)",
        },
        "50%": {
          transform: "translateX(50%) translateY(10%)",
        },
      },
      "@keyframes moveInCircle": {
        "0%": {
          transform: "rotate(0deg)",
        },
        "100%": {
          transform: "rotate(360deg)",
        },
      },
    },
  },
  {
    name: "cyberpunk-card",
    type: "registry:ui",
    title: "Cyberpunk Card",
    description:
      "A card component with a cyberpunk aesthetic. Features neon colors and a futuristic design.",
    files: [
      {
        path: "registry/ui/cyberpunk-card.tsx",
        type: "registry:ui",
        target: "components/ui/cyberpunk-card.tsx",
      },
    ],
  },
  {
    name: "dynamic-ripple",
    type: "registry:ui",
    title: "Dynamic Ripple",
    description:
      "A ripple effect component that follows the cursor and can be customized with various options.",
    files: [
      {
        path: "registry/ui/dynamic-ripple.tsx",
        type: "registry:ui",
        target: "components/ui/dynamic-ripple.tsx",
      },
    ],
  },
  {
    name: "github-repo-card",
    type: "registry:ui",
    title: "Github Repo Card",
    description:
      "A card component that displays information about a GitHub repository. It includes the repository name, description, stars, forks, and a link to the repository.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/github-repo-card.tsx",
        type: "registry:ui",
        target: "components/ui/github-repo-card.tsx",
      },
    ],
  },
  {
    name: "glitch-button",
    type: "registry:ui",
    title: "Glitch Button",
    description:
      "Cyberpunk-inspired button with dynamic glitch effects that can be triggered on hover or click.",
    files: [
      {
        path: "registry/ui/glitch-button.tsx",
        type: "registry:ui",
        target: "components/ui/glitch-button.tsx",
      },
    ],
    css: {
      ".glitch-layer-1": {
        animation: "glitchFx1 800ms infinite step-end",
      },
      ".glitch-layer-2": {
        animation: "glitchFx2 900ms infinite step-end",
      },
      ".glitch-layer-3": {
        animation: "glitchFx3 1000ms infinite step-end",
      },
      ".glitch-skew": {
        animation: "glitchSkew 1200ms infinite step-end",
      },
      ".flicker-animation": {
        animation: "flickerAnimation 2s infinite",
      },
      ".click-glitch": {
        animation: "clickGlitch 500ms step-end forwards",
      },
      "@keyframes glitchFx1": {
        "0%, 100%": { transform: "translateX(0)" },
        "10%": { transform: "translateX(0)" },
        "20%": { transform: "translateX(-4px)" },
        "30%": { transform: "translateX(0)" },
        "40%": { transform: "translateX(12px)" },
        "50%": { transform: "translateX(8px)" },
        "60%": { transform: "translateX(24px)" },
        "70%": { transform: "translateX(2px)" },
        "80%": { transform: "translateX(-4px)" },
        "90%": { transform: "translateX(0)" },
      },
      "@keyframes glitchFx2": {
        "0%": { transform: "translateX(4px)" },
        "10%": { transform: "translateX(-12px)" },
        "20%": { transform: "translateX(-2px)" },
        "30%": { transform: "translateX(1px)" },
        "40%, 50%, 60%, 70%": { transform: "translateX(0)" },
        "80%": { transform: "translateX(4px)" },
        "90%": { transform: "translateX(-2px)" },
        "100%": { transform: "translateX(-15px)" },
      },
      "@keyframes glitchFx3": {
        "0%": { transform: "translateX(4px)" },
        "10%": { transform: "translateX(0)" },
        "20%": { transform: "translateX(4px)" },
        "30%": { transform: "translateX(0)" },
        "40%": { transform: "translateX(-4px)" },
        "50%": { transform: "translateX(0)" },
        "60%": { transform: "translateX(-4px)" },
        "70%": { transform: "translateX(0)" },
        "80%": { transform: "translateX(12px)" },
        "90%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(-12px)" },
      },
      "@keyframes glitchSkew": {
        "0%": { transform: "skew(0deg)" },
        "10%": { transform: "skew(1deg)" },
        "20%": { transform: "skew(-2deg)" },
        "30%": { transform: "skew(1.5deg)" },
        "40%": { transform: "skew(-1deg)" },
        "50%": { transform: "skew(2deg)" },
        "60%": { transform: "skew(-1.5deg)" },
        "70%": { transform: "skew(1.5deg)" },
        "80%": { transform: "skew(-2deg)" },
        "90%": { transform: "skew(1deg)" },
        "100%": { transform: "skew(0deg)" },
      },
      "@keyframes flickerAnimation": {
        "0%": { opacity: "1" },
        "19%": { opacity: "1" },
        "20%": { opacity: "0" },
        "21%": { opacity: "1" },
        "49%": { opacity: "1" },
        "50%": { opacity: "0.7" },
        "51%": { opacity: "1" },
        "79%": { opacity: "1" },
        "80%": { opacity: "0.8" },
        "81%": { opacity: "1" },
        "100%": { opacity: "1" },
      },
      "@keyframes clickGlitch": {
        "0%, 100%": { clipPath: "inset(0 0 0 0)" },
        "20%": { clipPath: "inset(20% 0 40% 0)" },
        "40%": { clipPath: "inset(50% 0 20% 0)" },
        "60%": { clipPath: "inset(30% 0 60% 0)" },
        "80%": { clipPath: "inset(10% 0 70% 0)" },
      },
    },
  },
  {
    name: "keyboard",
    type: "registry:ui",
    title: "Keyboard",
    description: "A keyboard component that simulates a physical keyboard.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/keyboard.tsx",
        type: "registry:ui",
        target: "components/ui/keyboard.tsx",
      },
    ],
  },
  {
    name: "ms-paint",
    type: "registry:ui",
    title: "MS Paint",
    description:
      "A customizable drawing canvas component with paint-like interface.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/ms-paint.tsx",
        type: "registry:ui",
        target: "components/ui/ms-paint.tsx",
      },
    ],
  },
  {
    name: "lamp-heading",
    type: "registry:ui",
    title: "Lamp Heading",
    description: "A heading component with a lamp effect.",
    files: [
      {
        path: "registry/ui/lamp-heading.tsx",
        type: "registry:ui",
        target: "components/ui/lamp-heading.tsx",
      },
    ],
  },
  {
    name: "image-comparison",
    type: "registry:ui",
    title: "Image Comparison",
    description:
      "A image comparison component that allows users to compare images.",
    files: [
      {
        path: "registry/ui/image-comparison.tsx",
        type: "registry:ui",
        target: "components/ui/image-comparison.tsx",
      },
    ],
  },
  {
    name: "image-scanner",
    type: "registry:ui",
    title: "Image Scanner",
    description: "A image scanner component that allows users to scan images.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/image-scanner.tsx",
        type: "registry:ui",
        target: "components/ui/image-scanner.tsx",
      },
    ],
  },
  {
    name: "glow-card",
    type: "registry:ui",
    title: "Glow Card",
    description: "A glow card that that provide several effects.",
    files: [
      {
        path: "registry/ui/glow-card.tsx",
        type: "registry:ui",
        target: "components/ui/glow-card.tsx",
      },
    ],
    css: {
      "@keyframes laser-pulse": {
        "0%, 100%": {
          transform: "translate(-50%, -50%) scale(1)",
          opacity: "1",
        },
        "50%": {
          transform: "translate(-50%, -50%) scale(1.4)",
          opacity: "0.7",
        },
      },
      "@keyframes laser-reticle": {
        "0%": { transform: "translate(-50%, -50%) rotate(0deg)" },
        "100%": { transform: "translate(-50%, -50%) rotate(360deg)" },
      },
      "@keyframes cosmic-pulse": {
        "0%, 100%": { opacity: "1", transform: "scale(1)" },
        "50%": { opacity: "0.7", transform: "scale(1.05)" },
      },
      "@keyframes twinkle": {
        "0%, 100%": { opacity: "1" },
        "50%": { opacity: "0.3" },
      },
      "@keyframes glitch-lines": {
        "0%": { transform: "translateY(0)" },
        "20%": { transform: "translateY(-2px)" },
        "40%": { transform: "translateY(1px)" },
        "60%": { transform: "translateY(-1px)" },
        "80%": { transform: "translateY(2px)" },
        "100%": { transform: "translateY(0)" },
      },
      "@keyframes glitch-noise": {
        "0%": { transform: "translate(0, 0)" },
        "25%": { transform: "translate(-2px, 1px)" },
        "50%": { transform: "translate(1px, -2px)" },
        "75%": { transform: "translate(-1px, 2px)" },
        "100%": { transform: "translate(2px, -1px)" },
      },
    },
  },
  {
    name: "marquee",
    type: "registry:ui",
    title: "Marquee",
    description: "A customizable, interactive scrolling marquee component.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/marquee.tsx",
        type: "registry:ui",
        target: "components/ui/marquee.tsx",
      },
    ],
  },
  {
    name: "matrix-code-rain",
    type: "registry:ui",
    title: "Matrix Code Rain",
    description: "A matrix code rain that that provide several effects.",
    files: [
      {
        path: "registry/ui/matrix-code-rain.tsx",
        type: "registry:ui",
        target: "components/ui/matrix-code-rain.tsx",
      },
    ],
  },
  {
    name: "morphing-blob",
    type: "registry:ui",
    title: "Morphing Blob",
    description: "A morphing blob that that provide several effects.",
    dependencies: [
      "three",
      "@react-three/fiber",
      "@react-three/postprocessing",
    ],
    files: [
      {
        path: "registry/ui/morphing-blob.tsx",
        type: "registry:ui",
        target: "components/ui/morphing-blob.tsx",
      },
    ],
  },
  {
    name: "music-player",
    type: "registry:ui",
    title: "Music Player",
    description: "A music player that that provide several effects.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/music-player.tsx",
        type: "registry:ui",
        target: "components/ui/music-player.tsx",
      },
    ],
  },
  {
    name: "reveal-card",
    type: "registry:ui",
    title: "Reveal Card",
    description: "A reveal card that that provide several effects.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/reveal-card.tsx",
        type: "registry:ui",
        target: "components/ui/reveal-card.tsx",
      },
    ],
  },
  {
    name: "terminal",
    type: "registry:ui",
    title: "Terminal",
    description: "A terminal that that provide several effects.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/terminal.tsx",
        type: "registry:ui",
        target: "components/ui/terminal.tsx",
      },
    ],
    cssVars: {},
    css: {
      "@keyframes terminal-blink": {
        "0%, 100%": { opacity: "0" },
        "50%": { opacity: "1" },
      },
      "@keyframes terminal-fade-in": {
        from: {
          opacity: "0",
          transform: "translateY(2px)",
        },
        to: {
          opacity: "1",
          transform: "translateY(0)",
        },
      },
      ".terminal-cursor::after": {
        content: '"|"',
        "margin-left": "2px",
        animation: "terminal-blink 1s infinite",
      },
      ".terminal-line": {
        animation: "terminal-fade-in 0.3s ease-in-out",
      },
    },
  },
  {
    name: "water-ripple-effect",
    type: "registry:ui",
    title: "Water Ripple Effect",
    description: "A water ripple effect that that provide several effects.",
    dependencies: ["three"],
    files: [
      {
        path: "registry/ui/water-ripple-effect.tsx",
        type: "registry:ui",
        target: "components/ui/water-ripple-effect.tsx",
      },
    ],
  },
  {
    name: "custom-cursor",
    type: "registry:ui",
    title: "Custom Cursor",
    description: "A custom cursor that that provide several effects.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/custom-cursor.tsx",
        type: "registry:ui",
        target: "components/ui/custom-cursor.tsx",
      },
    ],
  },
  {
    name: "apple-glass-effect",
    type: "registry:ui",
    title: "Apple Glass Effect",
    description:
      "A pane of liquid glass that bends, splits and magnifies whatever is behind its edges, with four ready-made looks.",
    files: [
      {
        path: "registry/ui/apple-glass-effect.tsx",
        type: "registry:ui",
        target: "components/ui/apple-glass-effect.tsx",
      },
    ],
  },
  {
    name: "3d-layered-card",
    type: "registry:ui",
    title: "3D Layered Card",
    description: "A 3D layered card that that provide several effects.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/3d-layered-card.tsx",
        type: "registry:ui",
        target: "components/ui/3d-layered-card.tsx",
      },
    ],
  },
  {
    name: "halo-ring",
    type: "registry:ui",
    title: "Halo Ring",
    description:
      "Rotating conic-gradient border with a soft inner glow halo, for AI-brand card treatments.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/halo-ring.tsx",
        type: "registry:ui",
        target: "components/ui/halo-ring.tsx",
      },
    ],
  },
  {
    name: "shining-card",
    type: "registry:ui",
    title: "Shining Card",
    description:
      "A 3D mouse-tilt card with a sheen overlay that follows the cursor.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/shining-card.tsx",
        type: "registry:ui",
        target: "components/ui/shining-card.tsx",
      },
    ],
  },
  {
    name: "typing-words",
    type: "registry:ui",
    title: "Typing Words",
    description:
      "A typing headline that cycles words letter-by-letter with a 3D blur flip and a color-shifting caret.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/typing-words.tsx",
        type: "registry:ui",
        target: "components/ui/typing-words.tsx",
      },
    ],
  },
  {
    name: "logo-cycle",
    type: "registry:ui",
    title: "Logo Cycle",
    description:
      "A grid of logo cells where two pill-mounted logos counter-rotate past each other, swapping top and bottom.",
    dependencies: ["motion", "react-icons"],
    files: [
      {
        path: "registry/ui/logo-cycle.tsx",
        type: "registry:ui",
        target: "components/ui/logo-cycle.tsx",
      },
    ],
  },
  {
    name: "shuffle-loader",
    type: "registry:ui",
    title: "Shuffle Loader",
    description:
      "A row of white blocks that continuously swap places with a lift-drop animation.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/shuffle-loader.tsx",
        type: "registry:ui",
        target: "components/ui/shuffle-loader.tsx",
      },
    ],
  },
  {
    name: "ascii-text",
    type: "registry:ui",
    title: "Ascii Text",
    description:
      "Renders text as animated ASCII block letters, with wave, scan, glitch, typewriter and pulse modes.",
    dependencies: [],
    files: [
      {
        path: "registry/ui/ascii-text.tsx",
        type: "registry:ui",
        target: "components/ui/ascii-text.tsx",
      },
    ],
  },
  {
    name: "liquid-metal-button",
    type: "registry:ui",
    title: "Liquid Metal Button",
    description:
      "A pill button ringed by a flowing liquid-metal shader, with a click ripple and a CSS fallback when WebGL is unavailable.",
    cssVars: {
      theme: {
        "animate-liquid-metal-ripple":
          "liquidMetalRipple 600ms ease-out forwards",
      },
    },
    css: {
      "@keyframes liquidMetalRipple": {
        "0%": {
          transform: "translate(-50%, -50%) scale(0)",
          opacity: "0.6",
        },
        "100%": {
          transform: "translate(-50%, -50%) scale(4)",
          opacity: "0",
        },
      },
    },
    files: [
      {
        path: "registry/ui/liquid-metal-button.tsx",
        type: "registry:ui",
        target: "components/ui/liquid-metal-button.tsx",
      },
    ],
  },
  {
    name: "magnetic-button",
    type: "registry:ui",
    title: "Magnetic Button",
    description:
      "A button whose surface is pulled toward the cursor while hovering, with a secondary parallax on its inner label/icon.",
    dependencies: ["motion"],
    registryDependencies: ["https://nyxui.com/r/motion-theme.json"],
    files: [
      {
        path: "registry/ui/magnetic-button.tsx",
        type: "registry:ui",
        target: "components/ui/magnetic-button.tsx",
      },
    ],
  },
  {
    name: "encrypt-text",
    type: "registry:ui",
    title: "Encrypt Text",
    description:
      "Letters scramble through a pool of random characters before settling on the target text, one character at a time. Triggers on mount, hover, scroll into view, or manually.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/encrypt-text.tsx",
        type: "registry:ui",
        target: "components/ui/encrypt-text.tsx",
      },
    ],
  },
  {
    name: "orbit-loader",
    type: "registry:ui",
    title: "Orbit Loader",
    description:
      "A compact loader made of nested orbit rings; each spins at a different speed and starting phase so the dots never align. Pure CSS, zero JS runtime.",
    dependencies: [],
    files: [
      {
        path: "registry/ui/orbit-loader.tsx",
        type: "registry:ui",
        target: "components/ui/orbit-loader.tsx",
      },
    ],
  },
  {
    name: "scroll-image-trail",
    type: "registry:ui",
    title: "Scroll Image Trail",
    description:
      "Drops a trail of image clones behind the cursor as it moves across the wrapped area. Each image fades out after a short lifetime; a cap keeps the total count bounded.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/scroll-image-trail.tsx",
        type: "registry:ui",
        target: "components/ui/scroll-image-trail.tsx",
      },
    ],
  },
  {
    name: "ripple-pond",
    type: "registry:ui",
    title: "Ripple Pond",
    description:
      "A procedural 2-D wave canvas. Clicks and optional hover inject amplitude at the cursor; waves propagate and interfere until they decay.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/ripple-pond.tsx",
        type: "registry:ui",
        target: "components/ui/ripple-pond.tsx",
      },
    ],
  },
  {
    name: "audio-waveform",
    type: "registry:ui",
    title: "Audio Waveform",
    description:
      "A live visualiser for an HTML audio source. Uses WebAudio's AnalyserNode to drive canvas bars or a continuous waveform line; exposes a ref handle with play/pause/seek.",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "registry/ui/audio-waveform.tsx",
        type: "registry:ui",
        target: "components/ui/audio-waveform.tsx",
      },
    ],
  },
  {
    name: "card-stack",
    type: "registry:ui",
    title: "Card Stack",
    description:
      "A Tinder-style stack of draggable cards. The top card flicks left or right past a threshold and fires onSwipe; below it, two more are shown scaled and offset for depth.",
    dependencies: ["motion"],
    registryDependencies: ["https://nyxui.com/r/motion-theme.json"],
    files: [
      {
        path: "registry/ui/card-stack.tsx",
        type: "registry:ui",
        target: "components/ui/card-stack.tsx",
      },
    ],
  },
  {
    name: "lenticular-card",
    type: "registry:ui",
    title: "Lenticular Card",
    description:
      "A ribbed plastic card holding two pictures. Tilt it with the pointer, a finger or the arrow keys and one picture turns into the other, rib by rib.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/lenticular-card.tsx",
        type: "registry:ui",
        target: "components/ui/lenticular-card.tsx",
      },
    ],
  },
  {
    name: "stitch",
    type: "registry:ui",
    title: "Stitch",
    description:
      "Embroiders any SVG path onto the page one thread at a time, with fills, satin borders and a working needle.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/stitch.tsx",
        type: "registry:ui",
        target: "components/ui/stitch.tsx",
      },
    ],
  },
  {
    name: "flip-dot-display",
    type: "registry:ui",
    title: "Flip-Dot Display",
    description:
      "An old bus sign made of discs that physically flip between dark and bright to spell text, draw pictures or tell the time.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/flip-dot-display.tsx",
        type: "registry:ui",
        target: "components/ui/flip-dot-display.tsx",
      },
    ],
  },
  {
    name: "confidence-text",
    type: "registry:ui",
    title: "Confidence Text",
    description:
      "Text that shows where an AI was guessing. Shaky words get a heavier underline, and opening one offers other readings to swap in.",
    dependencies: ["motion", "radix-ui"],
    files: [
      {
        path: "registry/ui/confidence-text.tsx",
        type: "registry:ui",
        target: "components/ui/confidence-text.tsx",
      },
    ],
  },
  {
    name: "contact-sheet",
    type: "registry:ui",
    title: "Contact Sheet",
    description:
      "A gallery of film negatives on a light table. The loupe turns whatever is under it into a finished colour photo.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/contact-sheet.tsx",
        type: "registry:ui",
        target: "components/ui/contact-sheet.tsx",
      },
    ],
  },
  {
    name: "radio-tuner",
    type: "registry:ui",
    title: "Radio Tuner",
    description:
      "A picker built like an old wooden radio. Turn the knob through the static until an option comes in clearly.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/radio-tuner.tsx",
        type: "registry:ui",
        target: "components/ui/radio-tuner.tsx",
      },
    ],
  },
  {
    name: "zipper-reveal",
    type: "registry:ui",
    title: "Zipper Reveal",
    description:
      "A panel closed by a working zip. Drag the pull and the teeth part behind it until the cover falls open.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/zipper-reveal.tsx",
        type: "registry:ui",
        target: "components/ui/zipper-reveal.tsx",
      },
    ],
  },
  {
    name: "thermal-receipt",
    type: "registry:ui",
    title: "Thermal Receipt",
    description:
      "Prints an order out of a slot one line at a time. Pull the paper down to tear it off.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/thermal-receipt.tsx",
        type: "registry:ui",
        target: "components/ui/thermal-receipt.tsx",
      },
    ],
  },
  {
    name: "risograph-image",
    type: "registry:ui",
    title: "Risograph Image",
    description:
      "Reprints any photo as a risograph, with a few spot-colour inks laid slightly out of line. Move across it to push the layers apart.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/risograph-image.tsx",
        type: "registry:ui",
        target: "components/ui/risograph-image.tsx",
      },
    ],
  },
  {
    name: "evidence-board",
    type: "registry:ui",
    title: "Evidence Board",
    description:
      "A corkboard of pinned notes and photos tied together with string. Drag anything and the string swings along behind it.",
    dependencies: ["motion"],
    files: [
      {
        path: "registry/ui/evidence-board.tsx",
        type: "registry:ui",
        target: "components/ui/evidence-board.tsx",
      },
    ],
  },
  {
    name: "sand-garden",
    type: "registry:ui",
    title: "Sand Garden",
    description:
      "A tray of real-looking sand to rake. Grooves are carved and lit as you move over it, cutting through the ones already there.",
    files: [
      {
        path: "registry/ui/sand-garden.tsx",
        type: "registry:ui",
        target: "components/ui/sand-garden.tsx",
      },
    ],
  },
  {
    name: "slide-projector",
    type: "registry:ui",
    title: "Slide Projector",
    description:
      "A slideshow in a dark room. The tray turns, the next slide drops in, and the picture hunts for focus on the screen.",
    dependencies: ["motion", "lucide-react"],
    files: [
      {
        path: "registry/ui/slide-projector.tsx",
        type: "registry:ui",
        target: "components/ui/slide-projector.tsx",
      },
    ],
  },
];
