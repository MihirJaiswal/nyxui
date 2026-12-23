import type { ComponentRegistry } from "@/types/playground";

/*
 * Plain data only. This file is imported by server components (the home
 * page lists the playground's components), and Next.js ships every client
 * component reachable from a server page, including ones behind a dynamic
 * import(). The component loaders used to live here, which put three.js,
 * postprocessing and every playground component into the home page's
 * JavaScript. They now live in ./loaders, imported only by the preview.
 */

interface PlaygroundComponentMeta {
  dependencies?: string[];
  importType?: "named" | "default";
  exportName?: string;
}

const componentMeta: Record<string, PlaygroundComponentMeta> = {
  "cyberpunk-card": {},
  "animated-code-block": {
    dependencies: ["motion", "lucide-react", "prismjs"],
  },
  keyboard: { dependencies: ["lucide-react"], importType: "default" },
  "3d-layered-card": { dependencies: ["motion"], importType: "default" },
  "lamp-heading": { dependencies: ["motion"] },
  "morphing-blob": {
    dependencies: [
      "three",
      "@react-three/fiber",
      "@react-three/postprocessing",
    ],
    exportName: "MorphingBlob",
  },
  "github-repo-card": { dependencies: ["lucide-react"] },
  "glow-card": {},
  "music-player": { dependencies: ["lucide-react"] },
  // Wrapper exports as default (see components/playground/wrappers/).
  "grainy-background": { dependencies: ["motion"], importType: "default" },
  "water-ripple-effect": { dependencies: ["three"], importType: "default" },
  "custom-cursor": { dependencies: ["motion"], exportName: "Cursor" },
  // Wrapper exports as default (see components/playground/wrappers/).
  "apple-glass-effect": { dependencies: [], importType: "default" },
  "bubble-background": {},
  // Wrapper exports as default; the real component (not loaded by the
  // playground) exports `AnimateText` as a named export.
  "animated-text": { dependencies: ["motion"], importType: "default" },
  "glitch-button": {},
  "dynamic-ripple": {},
  terminal: { dependencies: ["motion", "lucide-react"], importType: "default" },
  "matrix-code-rain": { exportName: "MatrixCodeRain" },
  "image-scanner": { dependencies: ["motion"], exportName: "ImageScanner" },
  marquee: { dependencies: ["motion"] },
  "image-comparison": { dependencies: ["motion"], exportName: "ImageSlider" },
  "ms-paint": { dependencies: ["lucide-react"], importType: "default" },
  "reveal-card": {
    dependencies: [],
    importType: "default",
    exportName: "RevealCard",
  },
  scribble: { dependencies: ["motion"], exportName: "ScribbleCircle" },
  "pop-text": { dependencies: ["motion"], exportName: "PopText" },
  "halo-ring": { dependencies: ["motion"], exportName: "HaloRing" },
  "flip-text": { dependencies: ["motion"], exportName: "FlipText" },
  "shuffle-loader": { dependencies: ["motion"], exportName: "ShuffleLoader" },
  "shining-card": { dependencies: ["motion"], exportName: "ShiningCard" },
  "typing-words": {
    dependencies: ["motion"],
    exportName: "TypingWords",
  },
  "logo-cycle": {
    dependencies: ["motion"],
    // Wrapper exports as default (see components/playground/wrappers/).
    importType: "default",
  },
  "liquid-metal-button": {
    dependencies: [],
    exportName: "LiquidMetalButton",
  },
  "ascii-text": { dependencies: [], exportName: "AsciiText" },
  // Wrappers export as default (see components/playground/wrappers/).
  "audio-waveform": { dependencies: ["lucide-react"], importType: "default" },
  "card-stack": { dependencies: ["motion"], importType: "default" },
  "ripple-pond": { dependencies: ["motion"], importType: "default" },
  "scroll-image-trail": { dependencies: ["motion"], importType: "default" },
  "encrypt-text": { dependencies: ["motion"], exportName: "EncryptText" },
  "magnetic-button": { dependencies: ["motion"], exportName: "MagneticButton" },
  "orbit-loader": { dependencies: [], exportName: "OrbitLoader" },
  "confidence-text": { dependencies: ["motion", "radix-ui"] },
  "contact-sheet": { dependencies: ["motion"] },
  "evidence-board": { dependencies: ["motion"] },
  "flip-dot-display": { dependencies: ["motion"] },
  "lenticular-card": { dependencies: ["motion"] },
  "radio-tuner": { dependencies: ["motion"] },
  "risograph-image": { dependencies: ["motion"] },
  "sand-garden": { dependencies: [] },
  "slide-projector": { dependencies: ["motion", "lucide-react"] },
  stitch: { dependencies: ["motion"] },
  "thermal-receipt": { dependencies: ["motion"] },
  "zipper-reveal": { dependencies: ["motion"] },
};

export const componentRegistry: ComponentRegistry = {
  "water-ripple-effect": {
    name: "Water Ripple Effect",
    component: "WaterRippleEffect",
    props: {
      // Image
      imageSrc: {
        type: "string",
        default: "/assets/images/water-ripple-effect/art.jpg",
        label: "Image Source",
        description: "URL of the image to apply ripple effect to",
        category: "Image",
      },

      // Dimensions
      width: {
        type: "number",
        default: 920,
        min: 200,
        max: 1200,
        step: 50,
        label: "Width",
        description: "Width of the effect container",
        category: "Dimensions",
      },
      height: {
        type: "number",
        default: 955,
        min: 200,
        max: 1200,
        step: 50,
        label: "Height",
        description: "Height of the effect container",
        category: "Dimensions",
      },
      containerClassName: {
        type: "string",
        default: "",
        label: "Container Class",
        description: "Additional CSS classes for the outer container wrapper",
        category: "Dimensions",
      },
      scale: {
        type: "number",
        default: 1.0,
        min: 0.5,
        max: 2.0,
        step: 0.1,
        label: "Scale",
        description: "Scale factor for the entire effect",
        category: "Dimensions",
      },

      // Wave Effects
      waveIntensity: {
        type: "number",
        default: 0.006,
        min: 0,
        max: 0.02,
        step: 0.001,
        label: "Wave Intensity",
        description: "Intensity of the base wave distortion",
        category: "Wave Effects",
      },
      waveFrequency: {
        type: "number",
        default: 10.0,
        min: 5.0,
        max: 20.0,
        step: 0.5,
        label: "Wave Frequency",
        description: "Frequency of the wave patterns",
        category: "Wave Effects",
      },

      // Ripple Effects
      rippleIntensity: {
        type: "number",
        default: 0.012,
        min: 0,
        max: 0.03,
        step: 0.001,
        label: "Ripple Intensity",
        description: "Intensity of mouse-interactive ripples",
        category: "Ripple Effects",
      },
      rippleFrequency: {
        type: "number",
        default: 20.0,
        min: 10.0,
        max: 40.0,
        step: 1.0,
        label: "Ripple Frequency",
        description: "Frequency of the ripple patterns",
        category: "Ripple Effects",
      },
      hoverRippleMultiplier: {
        type: "number",
        default: 4.0,
        min: 1.0,
        max: 8.0,
        step: 0.5,
        label: "Hover Multiplier",
        description: "Multiplier for ripple intensity on hover",
        category: "Ripple Effects",
      },

      // Animation
      animationSpeed: {
        type: "number",
        default: 1.0,
        min: 0.1,
        max: 3.0,
        step: 0.1,
        label: "Animation Speed",
        description: "Speed of all animations",
        category: "Animation",
      },
      transitionSpeed: {
        type: "number",
        default: 0.08,
        min: 0.01,
        max: 0.2,
        step: 0.01,
        label: "Transition Speed",
        description: "Speed of hover transitions",
        category: "Animation",
      },

      // Distortion
      distortionAmount: {
        type: "number",
        default: 0.008,
        min: 0,
        max: 0.02,
        step: 0.001,
        label: "Distortion Amount",
        description: "Amount of overall distortion effect",
        category: "Distortion",
      },
    },
  },
  "image-scanner": {
    name: "Image Scanner",
    component: "ImageScanner",
    props: {
      image: {
        type: "string",
        default: "/assets/images/image-scanner/img.jpg",
        label: "Image URL",
        description: "Source image to scan",
      },
      alt: {
        type: "string",
        default: "Scanning image",
        label: "Alt Text",
        description: "Alternative text for accessibility",
      },
      scanSpeed: {
        type: "number",
        default: 2,
        label: "Scan Speed",
        description: "Animation speed (0.5-5)",
      },
      scanColor: {
        type: "select",
        default: "emerald",
        options: ["emerald", "blue", "purple", "amber", "red", "cyan", "pink"],
        label: "Scan Color",
        description: "Color theme for scan effects",
      },
      scanType: {
        type: "select",
        default: "default",
        options: ["default", "grid", "radar", "pulse", "wave", "matrix"],
        label: "Scan Type",
        description: "Type of scanning animation",
      },
      autoScan: {
        type: "boolean",
        default: false,
        label: "Auto Scan",
        description: "Start scanning automatically",
      },
      scanDelay: {
        type: "number",
        default: 0,
        min: 0,
        max: 10,
        step: 0.5,
        label: "Scan Delay",
        description: "Delay before auto scan starts (seconds)",
      },
      triggerScan: {
        type: "boolean",
        default: false,
        label: "Trigger Scan",
        description: "Externally trigger the scanning effect",
      },
      scanAtScroll: {
        type: "boolean",
        default: false,
        label: "Scan at Scroll",
        description: "Trigger scan when scrolled into view",
      },
      showDataOverlay: {
        type: "boolean",
        default: true,
        label: "Show Data Overlay",
        description: "Display scanning data overlay",
      },
      showProgress: {
        type: "boolean",
        default: true,
        label: "Show Progress",
        description: "Display scan progress indicator",
      },
      scanIntensity: {
        type: "select",
        default: "medium",
        options: ["low", "medium", "high", "extreme"],
        label: "Scan Intensity",
        description: "Intensity of scan effects",
      },
      showScanResults: {
        type: "boolean",
        default: true,
        label: "Show Scan Results",
        description: "Display detected objects/anomalies",
      },
      scanResults: {
        type: "textarea",
        default: [
          {
            id: "target-1",
            type: "object",
            confidence: 95,
            position: { x: 25, y: 30 },
            label: "Target Alpha",
          },
          {
            id: "anomaly-1",
            type: "anomaly",
            confidence: 78,
            position: { x: 65, y: 45 },
            label: "Anomaly Beta",
          },
          {
            id: "data-1",
            type: "data",
            confidence: 89,
            position: { x: 40, y: 70 },
            label: "Data Node",
          },
          {
            id: "threat-1",
            type: "threat",
            confidence: 85,
            position: { x: 80, y: 20 },
            label: "Security Risk",
          },
        ],
        label: "Scan Results (JSON)",
        description:
          "Custom scan results as JSON string. Leave empty to use auto-generated results.",
        conditional: {
          property: "showScanResults",
          value: true,
        },
      },
      loop: {
        type: "boolean",
        default: false,
        label: "Loop",
        description: "Continuously repeat scan animation",
      },
      disableClickToScan: {
        type: "boolean",
        default: false,
        label: "Disable Click to Scan",
        description: "Prevent manual scan triggering",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Custom Class",
        description: "Additional CSS classes",
      },
    },
  },

  "3d-layered-card": {
    name: "3D Layered Card",
    component: "ThreeDLayeredCard",
    props: {
      // Content
      logo: {
        type: "string",
        default: "/assets/images/3d-layered-card/snaplogo.svg",
        label: "Logo Image",
        description: "URL for the logo image",
        category: "Content",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional Tailwind CSS classes for styling",
        category: "Appearance",
      },
      mainImage: {
        type: "string",
        default: "/assets/images/3d-layered-card/snap.png",
        label: "Main Image",
        description: "URL for the main character/content image",
        category: "Content",
      },
      title: {
        type: "string",
        default: "3D Card Title",
        label: "Title",
        description: "Title text displayed on the card",
        category: "Content",
      },
      children: {
        type: "textarea",
        default: `<div className="text-center space-y-2">
  <h3 className="text-lg font-bold">Expanded Content</h3>
  <p className="text-sm opacity-90">
    This content appears when the card is expanded.
  </p>
</div>`,
        label: "Expanded Content",
        description: "JSX content shown when card is expanded",
        category: "Content",
        placeholder: "Enter expanded content...",
      },
      height: {
        type: "object",
        default: { collapsed: 130, expanded: 300 },
        label: "Height",
        description: "Height for collapsed and expanded states",
        category: "Dimensions",
      },
      logoPosition: {
        type: "object",
        default: { expanded: 15 },
        label: "Logo Position",
        description: "Top position of logo when expanded",
        category: "Dimensions",
      },
      // Dimensions
      width: {
        type: "number",
        default: 288,
        min: 200,
        max: 500,
        step: 10,
        label: "Width (px)",
        description: "Card width in pixels",
        category: "Dimensions",
      },
      logoSize: {
        type: "number",
        default: 64,
        min: 32,
        max: 128,
        step: 8,
        label: "Logo Size (px)",
        description: "Size of the logo in pixels",
        category: "Dimensions",
      },
      titlePosition: {
        type: "number",
        default: 90,
        min: 60,
        max: 120,
        step: 5,
        label: "Title Position",
        description: "Vertical position of title from top",
        category: "Dimensions",
      },

      // Heights (deprecated - use height object instead)
      // Note: collapsedHeight and expandedHeight are legacy props
      // The component uses height={ collapsed: number, expanded: number }

      // Styling
      backgroundColor: {
        type: "string",
        default: "bg-gradient-to-b from-[#FF9901] via-[#DF911A] to-[#724f13]",
        label: "Background",
        description: "Background gradient or color class",
        category: "Styling",
      },
      textColor: {
        type: "color",
        default: "#ffffff",
        label: "Text Color",
        description: "Color of text elements",
        category: "Styling",
      },
      borderColor: {
        type: "color",
        default: "",
        label: "Border Color",
        description: "Optional border color",
        category: "Styling",
      },
      borderWidth: {
        type: "string",
        default: "0",
        label: "Border Width",
        description: "Border width (e.g., '2px')",
        category: "Styling",
      },

      // Effects
      shineIntensity: {
        type: "number",
        default: 0.3,
        min: 0,
        max: 1,
        step: 0.1,
        label: "Shine Intensity",
        description: "Intensity of the shine effect",
        category: "Effects",
      },
      glowColor: {
        type: "color",
        default: "rgba(255, 165, 0, 0.1)",
        label: "Glow Color",
        description: "Color of the glow effect",
        category: "Effects",
      },
      glowGradient: {
        type: "color",
        default: "#fde047",
        label: "Glow Gradient",
        description: "Gradient color for glow effects",
        category: "Effects",
      },
    },
  },
  "cyberpunk-card": {
    name: "Cyberpunk Card",
    component: "CyberpunkCard",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<div className="space-y-4">
  <h3 className="text-xl font-bold">Cyberpunk Card</h3>
  <p className="text-sm opacity-90">
    A futuristic card component with neon effects, animations, and cyberpunk aesthetics.
  </p>
  <div className="flex gap-2">
    <button className="px-4 py-2 bg-current/20 rounded text-sm hover:bg-current/30 transition-colors">
      Action
    </button>
    <button className="px-4 py-2 border border-current/30 rounded text-sm hover:border-current/50 transition-colors">
      Secondary
    </button>
  </div>
</div>`,
        label: "Children Content",
        description: "JSX content to display inside the card",
        category: "Content",
        placeholder: "Enter JSX content...",
      },

      // Theme & Colors
      theme: {
        type: "select",
        default: "neon-blue",
        options: [
          "neon-blue",
          "neon-pink",
          "neon-green",
          "neon-orange",
          "neon-purple",
          "neon-cyan",
          "neon-red",
          "matrix-green",
          "hologram",
          "custom",
        ],
        label: "Color Theme",
        description:
          "Pre-built color schemes for different cyberpunk aesthetics",
        category: "Appearance",
      },
      customColors: {
        type: "object",
        default: {
          primary: "#3b82f6",
          secondary: "#1e40af",
          accent: "#60a5fa",
        },
        label: "Custom Colors",
        description: "Define custom color scheme when theme is set to 'custom'",
        category: "Appearance",
        conditional: {
          property: "theme",
          value: "custom",
        },
      },

      // Visual Styling
      borderStyle: {
        type: "select",
        default: "solid",
        options: [
          "solid",
          "dashed",
          "glitch",
          "corners",
          "animated",
          "circuit",
        ],
        label: "Border Style",
        description: "Different border appearances and animations",
        category: "Appearance",
      },
      rounded: {
        type: "select",
        default: "md",
        options: ["none", "sm", "md", "lg"],
        label: "Border Radius",
        description: "Corner rounding amount",
        category: "Appearance",
      },

      // Glow Effects
      glow: {
        type: "boolean",
        default: true,
        label: "Enable Glow",
        description: "Enable glowing shadow effect around the card",
        category: "Effects",
      },
      glowIntensity: {
        type: "select",
        default: 3,
        options: [1, 2, 3, 4, 5],
        label: "Glow Intensity",
        description: "Intensity of the glow effect (1=subtle, 5=intense)",
        category: "Effects",
        conditional: {
          property: "glow",
          value: true,
        },
      },

      // Background Effects
      backgroundEffect: {
        type: "select",
        default: "none",
        options: [
          "none",
          "circuit",
          "matrix",
          "scanlines",
          "particles",
          "waves",
        ],
        label: "Background Effect",
        description: "Animated background patterns and textures",
        category: "Effects",
      },

      // Interactive Effects
      colorShift: {
        type: "boolean",
        default: true,
        label: "Color Shift on Hover",
        description: "Enable rainbow color shifting when hovering",
        category: "Interactions",
      },
      lightTrail: {
        type: "boolean",
        default: true,
        label: "Mouse Light Trail",
        description: "Enable light trail that follows mouse movement",
        category: "Interactions",
      },

      // Animation Effects
      pulseAnimation: {
        type: "boolean",
        default: false,
        label: "Pulse Animation",
        description: "Enable continuous pulsing animation",
        category: "Animations",
      },
      glitchEffect: {
        type: "boolean",
        default: false,
        label: "Glitch Effect",
        description: "Enable glitch distortion on hover",
        category: "Animations",
      },
      hologramFlicker: {
        type: "boolean",
        default: false,
        label: "Hologram Flicker",
        description: "Enable hologram-like flickering effect",
        category: "Animations",
      },
      dataStream: {
        type: "boolean",
        default: false,
        label: "Data Stream Line",
        description: "Show animated data stream line at top",
        category: "Animations",
      },
      animationSpeed: {
        type: "select",
        default: "normal",
        options: ["slow", "normal", "fast"],
        label: "Animation Speed",
        description: "Overall speed of all animations",
        category: "Animations",
      },

      // State
      loading: {
        type: "boolean",
        default: false,
        label: "Loading State",
        description: "Show loading animation overlay",
        category: "State",
      },
    },
  },

  "animated-code-block": {
    name: "Animated Code Block",
    component: "AnimatedCodeBlock",
    props: {
      // Content
      code: {
        type: "textarea",
        default: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(\`The 10th Fibonacci number is: \${result}\`);`,
        label: "Code Content",
        description: "The code to display and animate",
        category: "Content",
        placeholder: "Enter your code here...",
      },
      language: {
        type: "select",
        default: "javascript",
        options: [
          "javascript",
          "typescript",
          "jsx",
          "tsx",
          "css",
          "scss",
          "json",
          "python",
          "bash",
          "sql",
          "yaml",
          "markdown",
        ],
        label: "Programming Language",
        description: "Language for syntax highlighting",
        category: "Content",
      },
      title: {
        type: "string",
        default: "Code Example",
        label: "Title",
        description: "Title displayed in the header",
        category: "Content",
      },

      // Appearance
      theme: {
        type: "select",
        default: "dark",
        options: ["dark", "terminal", "minimal", "parchment"],
        label: "Theme",
        description: "Visual theme for the code block",
        category: "Appearance",
      },
      showLineNumbers: {
        type: "boolean",
        default: true,
        label: "Show Line Numbers",
        description: "Display line numbers on the left side",
        category: "Appearance",
      },

      // Animation
      autoPlay: {
        type: "boolean",
        default: false,
        label: "Auto Play",
        description: "Start typing animation automatically",
        category: "Animation",
      },
      typingSpeed: {
        type: "number",
        default: 50,
        min: 10,
        max: 200,
        step: 10,
        label: "Typing Speed (ms)",
        description: "Speed of the typing animation in milliseconds",
        category: "Animation",
      },
      loop: {
        type: "boolean",
        default: false,
        label: "Loop Animation",
        description: "Restart animation when it completes",
        category: "Animation",
      },

      // Features
      showControls: {
        type: "boolean",
        default: true,
        label: "Show Controls",
        description: "Display play/pause and other control buttons",
        category: "Features",
      },
      highlightLines: {
        type: "object",
        default: [],
        label: "Highlight Lines",
        description: "Array of line numbers to highlight",
        category: "Features",
      },
    },
  },

  "lamp-heading": {
    name: "Lamp Heading",
    component: "LampHeading",
    props: {
      // Content
      text: {
        type: "string",
        default: "Lamp Heading",
        label: "Heading Text",
        description: "The text to display with lamp effect",
        category: "Content",
      },
      textSize: {
        type: "select",
        default: "4xl",
        options: ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"],
        label: "Text Size",
        description: "Size of the heading text",
        category: "Content",
      },

      // Lamp Properties
      direction: {
        type: "select",
        default: "below",
        options: ["above", "below"],
        label: "Light Direction",
        description: "Direction of the lamp light effect",
        category: "Lamp",
      },
      lampHeight: {
        type: "number",
        default: 80,
        min: 40,
        max: 150,
        step: 10,
        label: "Lamp Height",
        description: "Height of the lamp light cone",
        category: "Lamp",
      },
      lineHeight: {
        type: "number",
        default: 4,
        min: 2,
        max: 10,
        step: 1,
        label: "Line Height",
        description: "Height of the underline",
        category: "Lamp",
      },

      // Colors
      gradientColors: {
        type: "object",
        default: { from: "#FF33C7", via: "#CD35FF", to: "#4533F7" },
        label: "Gradient Colors",
        description: "Colors for the gradient effect (from, via, to)",
        category: "Colors",
      },

      // Effects
      glowIntensity: {
        type: "number",
        default: 1.0,
        min: 0.1,
        max: 2.0,
        step: 0.1,
        label: "Glow Intensity",
        description: "Intensity of the glow effect",
        category: "Effects",
      },
      glowSize: {
        type: "number",
        default: 30,
        min: 10,
        max: 60,
        step: 5,
        label: "Glow Size",
        description: "Size of the glow effect",
        category: "Effects",
      },
      showParticles: {
        type: "boolean",
        default: true,
        label: "Show Particles",
        description: "Display floating particles",
        category: "Effects",
      },
      showLightRays: {
        type: "boolean",
        default: false,
        label: "Show Light Rays",
        description: "Display light ray effects",
        category: "Effects",
      },
      pulseEffect: {
        type: "boolean",
        default: true,
        label: "Pulse Effect",
        description: "Enable pulsing animation",
        category: "Effects",
      },

      // Animation
      animationSpeed: {
        type: "number",
        default: 4,
        min: 1,
        max: 10,
        step: 1,
        label: "Animation Speed",
        description: "Speed of animations",
        category: "Animation",
      },
      particleCount: {
        type: "number",
        default: 8,
        min: 0,
        max: 20,
        step: 1,
        label: "Particle Count",
        description: "Number of floating particles",
        category: "Animation",
      },

      // Interaction
      interactive: {
        type: "boolean",
        default: true,
        label: "Interactive",
        description: "Enable hover interactions",
        category: "Interaction",
      },
    },
  },

  "morphing-blob": {
    name: "Morphing Blob",
    component: "MorphingBlob",
    props: {
      // Dimensions
      size: {
        type: "number",
        default: 400,
        min: 200,
        max: 800,
        step: 50,
        label: "Size (px)",
        description: "Size of the blob container",
        category: "Dimensions",
      },

      // Appearance
      theme: {
        type: "select",
        default: "aurora",
        options: ["primary", "aurora", "cosmic", "liquid", "danger"],
        label: "Color Theme",
        description: "Color scheme for the blob",
        category: "Appearance",
      },

      // Animation
      complexity: {
        type: "number",
        default: 3,
        min: 1,
        max: 10,
        step: 1,
        label: "Complexity",
        description: "Complexity of the morphing animation",
        category: "Animation",
      },
      speed: {
        type: "number",
        default: 3,
        min: 1,
        max: 10,
        step: 1,
        label: "Speed",
        description: "Speed of the morphing animation",
        category: "Animation",
      },

      // Particles
      particleCount: {
        type: "number",
        default: 150,
        min: 50,
        max: 300,
        step: 25,
        label: "Particle Count",
        description: "Number of floating particles",
        category: "Particles",
      },

      // Effects
      enableEffects: {
        type: "boolean",
        default: true,
        label: "Enable Effects",
        description:
          "Enable post-processing effects (bloom, chromatic aberration)",
        category: "Effects",
      },

      // Content
      children: {
        type: "textarea",
        default: `<div className="text-center text-white z-10 relative">
  <h2 className="text-2xl font-bold mb-2">NYX UI</h2>
</div>`,
        label: "Content",
        description: "Content to display over the blob",
        category: "Content",
        placeholder: "Enter content to overlay...",
      },
    },
  },

  "github-repo-card": {
    name: "GitHub Repo Card",
    component: "GitHubRepoCard",
    props: {
      // Repository Data
      repo: {
        type: "object",
        default: {
          name: "freeCodeCamp",
          owner: "freeCodeCamp",
          ownerAvatar:
            "https://avatars.githubusercontent.com/u/9892522?s=48&v=4",
          description:
            "An awesome open source project with modern features and clean architecture.",
          stars: 426,
          forks: 412,
          watchers: 85,
          issues: 23,
          language: "TypeScript",
          updatedAt: "2024-01-15T10:30:00Z",
          topics: ["react", "typescript", "nextjs", "tailwind"],
          activityData: [
            0.2, 0.5, 0.8, 0.3, 0.9, 0.6, 0.4, 0.7, 0.1, 0.8, 0.5, 0.9,
          ],
          isPrivate: false,
        },
        label: "Repository Data",
        description: "Complete repository information object",
        category: "Data",
      },

      // Appearance
      theme: {
        type: "select",
        default: "modern-light",
        options: ["modern-dark", "modern-light", "cyberpunk", "neo-brutalist"],
        label: "Theme",
        description: "Visual theme for the repository card",
        category: "Appearance",
      },
    },
  },

  "glow-card": {
    name: "Glow Card",
    component: "GlowCard",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<div className="text-center space-y-4">
  <h3 className="text-2xl font-bold">Glow Card</h3>
  <p className="text-sm opacity-90">
    Interactive card with stunning visual effects and mouse tracking.
  </p>
  <button className="px-6 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
    Interact with me
  </button>
</div>`,
        label: "Children Content",
        description: "JSX content to display inside the card",
        category: "Content",
        placeholder: "Enter JSX content...",
      },

      // Visual Effects
      variant: {
        type: "select",
        default: "liquid",
        options: ["liquid", "laser", "cosmic", "glitch"],
        label: "Effect Variant",
        description: "Type of visual effect to display",
        category: "Effects",
      },
      intensity: {
        type: "number",
        default: 0.8,
        min: 0.1,
        max: 2.0,
        step: 0.1,
        label: "Effect Intensity",
        description: "Intensity of the visual effects",
        category: "Effects",
      },

      // Colors
      liquidColor: {
        type: "color",
        default: "#3b82f6",
        label: "Liquid Color",
        description: "Primary color for liquid effect",
        category: "Colors",
        conditional: {
          property: "variant",
          value: "liquid",
        },
      },
      laserColor: {
        type: "color",
        default: "#ff0000",
        label: "Laser Color",
        description: "Color for laser crosshairs",
        category: "Colors",
        conditional: {
          property: "variant",
          value: "laser",
        },
      },
      glitchColor1: {
        type: "color",
        default: "#ff0064",
        label: "Glitch Color 1",
        description: "First color for glitch effect",
        category: "Colors",
        conditional: {
          property: "variant",
          value: "glitch",
        },
      },
      glitchColor2: {
        type: "color",
        default: "#00ff64",
        label: "Glitch Color 2",
        description: "Second color for glitch effect",
        category: "Colors",
        conditional: {
          property: "variant",
          value: "glitch",
        },
      },

      // Behavior
      disabled: {
        type: "boolean",
        default: false,
        label: "Disabled",
        description: "Disable all interactive effects",
        category: "Behavior",
      },
      allowCustomBackground: {
        type: "boolean",
        default: false,
        label: "Custom Background",
        description: "Allow custom background instead of default",
        category: "Behavior",
      },
    },
  },

  "music-player": {
    name: "Music Player",
    component: "MusicPlayer",
    props: {
      queue: {
        type: "object",
        default: [
          {
            id: "track-1",
            title: "Blinding Lights",
            artist: "The Weeknd",
            album: "After Hours",
            artwork: "/assets/images/music-player/cover.jpg",
            duration: 240,
          },
          {
            id: "track-2",
            title: "Digital Horizon",
            artist: "Cyber Musician",
            album: "Virtual Reality",
            artwork: "/assets/images/music-player/cover2.jpg",
            duration: 195,
          },
        ],
        label: "Queue",
        description: "Array of tracks in the playlist",
        category: "Track Data",
      },
      currentIndex: {
        type: "number",
        default: 0,
        min: 0,
        max: 10,
        step: 1,
        label: "Current Index",
        description: "Index of current track in queue",
        category: "Track Data",
      },

      // Appearance
      accentColor: {
        type: "color",
        default: "var(--foreground)",
        label: "Accent Color",
        description:
          "Accent color for active playing waveform, toggle indicators, and active queue row",
        category: "Appearance",
      },

      // Playback
      autoPlay: {
        type: "boolean",
        default: false,
        label: "Auto Play",
        description: "Start playing automatically",
        category: "Playback",
      },

      // Features
      showEqualizer: {
        type: "boolean",
        default: true,
        label: "Show Equalizer",
        description: "Display animated equalizer bars",
        category: "Features",
      },
    },
  },

  "grainy-background": {
    name: "Grainy Background",
    component: "GrainyBackground",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<div className="flex items-center justify-center h-100 w-150 text-center space-y-4">
  <div className="flex flex-col items-center justify-center gap-2">
    <h2 className="text-4xl font-bold mb-4">Animated Background</h2>
    <p className="text-lg opacity-90">
      Dynamic gradient background with grain texture effects
    </p>
  </div>
</div>`,
        label: "Children Content",
        description: "Content to display over the background",
        category: "Content",
        placeholder: "Enter content...",
      },

      // Colors
      colors: {
        type: "object",
        default: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
        label: "Colors",
        description: "Array of colors for the gradient animation",
        category: "Colors",
      },

      // Animation
      animationType: {
        type: "select",
        default: "mesh",
        options: ["flow", "mesh", "waves", "aurora", "spiral", "pulse"],
        label: "Animation Type",
        description: "Type of gradient animation pattern",
        category: "Animation",
      },
      speed: {
        type: "number",
        default: 1,
        min: 0.1,
        max: 5,
        step: 0.1,
        label: "Animation Speed",
        description: "Speed of the animation (1 = normal)",
        category: "Animation",
      },
      animate: {
        type: "boolean",
        default: true,
        label: "Enable Animation",
        description: "Enable or disable animation",
        category: "Animation",
      },

      // Grain Effects
      grainType: {
        type: "select",
        default: "digital",
        options: ["digital", "plasma", "scratches", "paper", "noise", "dust"],
        label: "Grain Type",
        description: "Type of grain texture overlay",
        category: "Grain",
      },
      grainIntensity: {
        type: "number",
        default: 60,
        min: 0,
        max: 100,
        step: 5,
        label: "Grain Intensity",
        description: "Intensity of the grain effect (0-100)",
        category: "Grain",
      },
      grainSize: {
        type: "number",
        default: 100,
        min: 50,
        max: 200,
        step: 10,
        label: "Grain Size",
        description: "Size of the grain texture",
        category: "Grain",
      },
      grainBlendMode: {
        type: "select",
        default: "soft-light",
        options: [
          "multiply",
          "overlay",
          "soft-light",
          "hard-light",
          "screen",
          "color-burn",
          "normal",
        ],
        label: "Grain Blend Mode",
        description: "How grain texture blends with background",
        category: "Grain",
      },
    },
  },

  "custom-cursor": {
    name: "Custom Cursor",
    component: "Cursor",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<div className="h-96 w-100 bg-linear-to-br from-blue-800 to-purple-900 rounded-lg flex items-center justify-center">
  <div className="text-center space-y-4">
    <h3 className="text-2xl font-bold text-white">Custom Cursor Area</h3>
    <p className="text-gray-200">Move your mouse around to see the custom cursor</p>
  </div>
</div>`,
        label: "Children Content",
        description: "Content area where custom cursor will be active",
        category: "Content",
        placeholder: "Enter content...",
      },

      // Cursor Settings
      name: {
        type: "string",
        default: "User",
        label: "Cursor Name",
        description: "Name displayed next to the cursor",
        category: "Cursor",
      },
      cursorColor: {
        type: "select",
        default: "sky",
        options: [
          "sky",
          "red",
          "green",
          "blue",
          "purple",
          "pink",
          "yellow",
          "indigo",
        ],
        label: "Cursor Color",
        description:
          "Named preset (sky, red, ...) or any CSS color (rose, #e11d48)",
        category: "Cursor",
      },

      // Custom SVG
      customSVG: {
        type: "textarea",
        default: "",
        label: "Custom SVG",
        description: "Custom SVG icon for the cursor (optional)",
        category: "Customization",
        placeholder: "Enter SVG code...",
      },
      svgClassName: {
        type: "string",
        default: "",
        label: "SVG Class Name",
        description: "Additional CSS classes for the cursor SVG",
        category: "Customization",
      },
    },
  },

  "apple-glass-effect": {
    name: "Apple Glass Effect",
    component: "GlassContainer",
    // The same looks, limits and scenes as the glass tool.
    previewOnly: ["look", "backdrop"],
    codeProps: { style: "{ width: %width%, height: %height% }" },
    presets: {
      property: "look",
      values: {
        dome: {
          mode: "liquid",
          blur: 7,
          refraction: 110,
          depth: 56,
          dispersion: 3,
          saturation: 150,
          tint: "rgba(255, 255, 255, 0.06)",
          highlight: 85,
          shadow: 50,
          backdrop: "abyss",
        },
        prism: {
          mode: "liquid",
          blur: 0,
          refraction: 70,
          depth: 34,
          dispersion: 24,
          saturation: 160,
          tint: "rgba(255, 255, 255, 0.02)",
          highlight: 70,
          shadow: 35,
          backdrop: "spectrum",
        },
        crystal: {
          mode: "liquid",
          blur: 0,
          refraction: 100,
          depth: 26,
          dispersion: 4,
          saturation: 110,
          tint: "rgba(255, 255, 255, 0.03)",
          highlight: 90,
          shadow: 30,
          backdrop: "caustic",
        },
        frost: {
          mode: "liquid",
          blur: 3,
          refraction: 34,
          depth: 20,
          dispersion: 0,
          saturation: 120,
          tint: "rgba(255, 255, 255, 0.12)",
          highlight: 60,
          shadow: 35,
          backdrop: "frost",
        },
      },
    },
    props: {
      look: {
        type: "select",
        default: "dome",
        options: ["dome", "prism", "crystal", "frost"],
        label: "Look",
        description: "Sets every option below to a ready-made look",
        category: "Look",
      },
      backdrop: {
        type: "select",
        default: "abyss",
        options: ["abyss", "spectrum", "caustic", "frost"],
        label: "Backdrop",
        description: "Scene behind the glass, in this preview only",
        category: "Look",
      },
      mode: {
        type: "select",
        default: "liquid",
        options: ["liquid", "frosted"],
        label: "Mode",
        description: "Liquid bends the edges, frosted only blurs",
        category: "Look",
      },
      refraction: {
        type: "number",
        default: 110,
        min: 0,
        max: 160,
        step: 1,
        label: "Refraction",
        description: "How far the edges bend what is behind them, in px",
        category: "Refraction",
        conditional: { property: "mode", value: "liquid" },
      },
      depth: {
        type: "number",
        default: 56,
        min: 2,
        max: 99,
        step: 1,
        label: "Depth",
        description: "Width of the bending rim in px",
        category: "Refraction",
        conditional: { property: "mode", value: "liquid" },
      },
      dispersion: {
        type: "number",
        default: 3,
        min: 0,
        max: 24,
        step: 1,
        label: "Dispersion",
        description: "Rainbow split at the edges in px",
        category: "Refraction",
        conditional: { property: "mode", value: "liquid" },
      },
      blur: {
        type: "number",
        default: 7,
        min: 0,
        max: 40,
        step: 1,
        label: "Blur",
        description: "Backdrop blur in px",
        category: "Surface",
      },
      saturation: {
        type: "number",
        default: 150,
        min: 0,
        max: 250,
        step: 1,
        label: "Saturation",
        description: "Backdrop saturation in percent",
        category: "Surface",
      },
      tint: {
        type: "color",
        default: "rgba(255, 255, 255, 0.06)",
        label: "Tint",
        description: "Fill on top of the backdrop",
        category: "Surface",
      },
      highlight: {
        type: "number",
        default: 85,
        min: 0,
        max: 100,
        step: 1,
        label: "Highlight",
        description: "Edge highlight strength in percent",
        category: "Surface",
      },
      shadow: {
        type: "number",
        default: 50,
        min: 0,
        max: 100,
        step: 1,
        label: "Shadow",
        description: "Drop shadow strength in percent",
        category: "Surface",
      },
      width: {
        type: "number",
        default: 220,
        min: 80,
        max: 480,
        step: 1,
        label: "Width",
        description: "Width in px",
        category: "Shape",
      },
      height: {
        type: "number",
        default: 200,
        min: 48,
        max: 400,
        step: 1,
        label: "Height",
        description: "Height in px",
        category: "Shape",
      },
      radius: {
        type: "number",
        default: 52,
        min: 0,
        max: 200,
        step: 1,
        label: "Radius",
        description: "Corner radius in px",
        category: "Shape",
      },
      children: {
        type: "textarea",
        default: "",
        label: "Children Content",
        description: "Content on the glass",
        category: "Content",
      },
      className: {
        type: "classnames",
        default: "flex items-center justify-center",
        label: "Class Name",
        description: "Extra Tailwind classes",
        category: "Content",
      },
    },
  },

  "bubble-background": {
    name: "Bubble Background",
    component: "BubbleBackground",
    props: {
      bgColorA: {
        type: "color",
        default: "rgb(108, 0, 162)",
        label: "Background Color A",
        description: "First gradient color for background",
        category: "Colors",
      },
      bgColorB: {
        type: "color",
        default: "rgb(0, 17, 82)",
        label: "Background Color B",
        description: "Second gradient color for background",
        category: "Colors",
      },
      "bubbleColors.colorA": {
        type: "color",
        default: "18, 113, 255",
        colorFormat: "rgb-triplet",
        label: "Bubble Color A",
        description: "First bubble color (RGB values)",
        category: "Colors",
      },
      "bubbleColors.colorB": {
        type: "color",
        default: "221, 74, 255",
        colorFormat: "rgb-triplet",
        label: "Bubble Color B",
        description: "Second bubble color (RGB values)",
        category: "Colors",
      },
      "bubbleColors.colorC": {
        type: "color",
        default: "100, 220, 255",
        colorFormat: "rgb-triplet",
        label: "Bubble Color C",
        description: "Third bubble color (RGB values)",
        category: "Colors",
      },
      "bubbleColors.colorD": {
        type: "color",
        default: "200, 50, 50",
        colorFormat: "rgb-triplet",
        label: "Bubble Color D",
        description: "Fourth bubble color (RGB values)",
        category: "Colors",
      },
      "bubbleColors.colorE": {
        type: "color",
        default: "180, 180, 50",
        colorFormat: "rgb-triplet",
        label: "Bubble Color E",
        description: "Fifth bubble color (RGB values)",
        category: "Colors",
      },
      "bubbleColors.interactive": {
        type: "color",
        default: "148, 100, 255",
        colorFormat: "rgb-triplet",
        label: "Interactive Bubble Color",
        description: "Mouse-following bubble color (RGB values)",
        category: "Colors",
      },
      blendMode: {
        type: "select",
        options: [
          "normal",
          "multiply",
          "screen",
          "overlay",
          "soft-light",
          "hard-light",
          "color-dodge",
          "color-burn",
        ],
        default: "hard-light",
        label: "Blend Mode",
        description: "CSS mix-blend-mode for bubbles",
        category: "Effects",
      },
      bubbleSize: {
        type: "string",
        default: "80%",
        label: "Bubble Size",
        description: "Size of the bubbles (CSS value)",
        category: "Layout",
      },
    },
  },
  "animated-text": {
    name: "Animate Text",
    component: "AnimateText",
    props: {
      text: {
        type: "string",
        default: "Animated Text",
        label: "Text Content",
        description: "The text to animate",
        category: "Content",
      },
      type: {
        type: "select",
        options: [
          "blink",
          "rise",
          "expand",
          "glide",
          "cascade",
          "flicker",
          "elastic",
          "float",
        ],
        default: "elastic",
        label: "Animation Type",
        description: "Type of text animation",
        category: "Animation",
      },
      delay: {
        type: "number",
        default: 0,
        min: 0,
        max: 5,
        step: 0.1,
        label: "Delay",
        description: "Animation delay in seconds",
        category: "Animation",
      },
      duration: {
        type: "number",
        default: 0.5,
        min: 0.1,
        max: 3,
        step: 0.1,
        label: "Duration",
        description: "Animation duration in seconds",
        category: "Animation",
      },
      custom: {
        type: "number",
        default: 1,
        min: 1,
        max: 5,
        step: 1,
        label: "Custom Multiplier",
        description: "Custom animation multiplier",
        category: "Animation",
      },
    },
  },
  "glitch-button": {
    name: "Glitch Button",
    component: "GlitchButton",
    props: {
      children: {
        type: "string",
        default: "GLITCH",
        label: "Button Text",
        description: "Text content of the button",
        category: "Content",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional Tailwind CSS classes for styling",
        category: "Appearance",
      },
      glitchOnHover: {
        type: "boolean",
        default: true,
        label: "Glitch on Hover",
        description: "Enable glitch effect on hover",
        category: "Behavior",
      },
      glitchAlways: {
        type: "boolean",
        default: false,
        label: "Always Glitch",
        description: "Keep glitch effect always active",
        category: "Behavior",
      },
      glitchColors: {
        type: "object",
        default: {
          primary: "#ef00ef",
          secondary: "#00ffff",
        },
        label: "Glitch Colors",
        description: "Colors for the glitch effect",
        category: "Colors",
      },
      borderColor: {
        type: "color",
        default: "#ffffff",
        label: "Border Color",
        description: "Color of the button border",
        category: "Colors",
      },
      bgClassName: {
        type: "classnames",
        default: "bg-gray-900",
        label: "Glitch Layer Background",
        description:
          "Background class for the glitch slice layers (e.g. bg-black)",
        category: "Appearance",
      },
      textClassName: {
        type: "classnames",
        default: "text-white",
        label: "Glitch Layer Text",
        description:
          "Text color class for the glitch slice layers (e.g. text-green-400)",
        category: "Appearance",
      },
    },
  },
  "dynamic-ripple": {
    name: "Dynamic Ripple",
    component: "DynamicRipple",
    props: {
      children: {
        type: "textarea",
        default: `<div className="text-center flex items-center justify-center  h-100 w-full p-12 border space-y-4">
        <div className='py-12'>
        <h3 className="text-2xl font-bold">Dynamic Ripple Effect</h3>
        <p className="text-sm opacity-90">
          Click on the button below to see the ripple effect
        </p>
        </div>
      </div>`,
        label: "Content",
        description: "Content inside the ripple container",
        category: "Content",
      },
      theme: {
        type: "select",
        options: ["blue", "purple", "green", "amber", "rose", "custom"],
        default: "blue",
        label: "Theme",
        description: "Color theme for ripples",
        category: "Colors",
      },
      customColors: {
        type: "object",
        default: {
          primary: "rgba(59, 130, 246, 0.7)",
          secondary: "rgba(6, 182, 212, 0.7)",
        },
        label: "Custom Colors",
        description: "Custom colors when theme is set to custom",
        category: "Colors",
        conditional: { property: "theme", value: "custom" },
      },
      intensity: {
        type: "select",
        options: [1, 2, 3, 4, 5],
        default: 3,
        label: "Intensity",
        description: "Intensity of ripple effects",
        category: "Effects",
      },
      speed: {
        type: "select",
        options: [1, 2, 3, 4, 5],
        default: 3,
        label: "Speed",
        description: "Speed of ripple animations",
        category: "Effects",
      },
      reactToCursor: {
        type: "boolean",
        default: true,
        label: "React to Cursor",
        description: "Create ripples on mouse movement",
        category: "Behavior",
      },
      autoAnimate: {
        type: "boolean",
        default: true,
        label: "Auto Animate",
        description: "Automatically generate ripples",
        category: "Behavior",
      },
      rounded: {
        type: "select",
        options: ["none", "sm", "md", "lg", "xl", "full"],
        default: "lg",
        label: "Border Radius",
        description: "Border radius of the container",
        category: "Layout",
      },
      gradientOverlay: {
        type: "boolean",
        default: true,
        label: "Gradient Overlay",
        description: "Add gradient overlay effect",
        category: "Effects",
      },
    },
  },
  terminal: {
    name: "Interactive Terminal",
    component: "InteractiveTerminal",
    props: {
      command: {
        type: "string",
        default: "help",
        label: "Command",
        description: "Command to execute in the terminal",
      },
      steps: {
        type: "object",
        default: ["Processing command..."],
        label: "Execution Steps",
        description: "Steps shown during command execution",
      },
      finalMessage: {
        type: "string",
        default: "Command executed successfully!",
        label: "Final Message",
        description: "Message shown when command completes",
      },
      stepDelay: {
        type: "number",
        default: 1000,
        min: 100,
        max: 5000,
        step: 100,
        label: "Step Delay (ms)",
        description: "Delay between execution steps",
      },
      typingDelay: {
        type: "number",
        default: 100,
        min: 50,
        max: 500,
        step: 10,
        label: "Typing Delay (ms)",
        description: "Delay between typed characters",
      },
      promptSymbol: {
        type: "string",
        default: "$",
        label: "Prompt Symbol",
        description: "Terminal prompt symbol",
      },
      inputPlaceholder: {
        type: "string",
        default: "Type a command…",
        label: "Input Placeholder",
        description: "Placeholder text for input field",
      },
      autoExecute: {
        type: "boolean",
        default: false,
        label: "Auto Execute",
        description: "Automatically execute command on mount",
      },
      repeat: {
        type: "boolean",
        default: false,
        label: "Repeat",
        description: "Repeat command execution continuously",
      },
      repeatDelay: {
        type: "number",
        default: 3000,
        min: 1000,
        max: 10000,
        step: 500,
        label: "Repeat Delay (ms)",
        description: "Delay between repetitions when repeat is enabled",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional Tailwind CSS classes for styling",
      },
      title: {
        type: "string",
        default: "zsh — 80×24",
        label: "Window Title",
        description: "Title shown in the terminal title bar",
      },
      variant: {
        type: "select",
        default: "default",
        options: ["default", "sky", "synthwave", "retro"],
        label: "Variant",
        description: "Terminal color theme",
      },
    },
  },
  "matrix-code-rain": {
    name: "Matrix Code Rain",
    component: "MatrixCodeRain",
    props: {
      color: {
        type: "color",
        default: "#00ff00",
        label: "Rain Color",
        description: "Color of the falling characters",
      },
      charset: {
        type: "string",
        default: "0123#!$^&456789ABCDEFRLY",
        label: "Character Set",
        description: "Characters used in the rain effect",
      },
      fontSize: {
        type: "number",
        default: 16,
        min: 10,
        max: 32,
        label: "Font Size",
        description: "Size of the falling characters",
      },
      fps: {
        type: "number",
        default: 20,
        min: 5,
        max: 60,
        label: "Frame Rate",
        description: "Animation frame rate",
      },
      opacity: {
        type: "number",
        default: 0.05,
        min: 0.01,
        max: 0.2,
        step: 0.01,
        label: "Trail Opacity",
        description: "Opacity of character trails",
      },
      fullScreen: {
        type: "boolean",
        default: false,
        label: "Full Screen",
        description: "Cover the entire viewport",
      },
      width: {
        type: "string",
        default: "100%",
        label: "Width",
        description: "Container width (CSS value)",
      },
      height: {
        type: "string",
        default: "400px",
        label: "Height",
        description: "Container height (CSS value)",
      },
    },
  },

  marquee: {
    name: "Marquee",
    component: "Marquee",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<div className="flex gap-4">
  <div className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-white">
    <span className="text-lg font-bold">Item 1</span>
  </div>
  <div className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-white">
    <span className="text-lg font-bold">Item 2</span>
  </div>
  <div className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-white">
    <span className="text-lg font-bold">Item 3</span>
  </div>
  <div className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-white">
    <span className="text-lg font-bold">Item 4</span>
  </div>
</div>`,
        label: "Children Content",
        description: "Content to scroll in the marquee",
        category: "Content",
        placeholder: "Enter content...",
      },

      // Layout
      gap: {
        type: "number",
        default: 16,
        min: 0,
        max: 100,
        step: 4,
        label: "Gap",
        description: "Gap between repeated content in pixels",
        category: "Layout",
      },
      direction: {
        type: "select",
        default: "horizontal",
        options: ["horizontal", "vertical"],
        label: "Direction",
        description: "Scroll direction",
        category: "Layout",
      },
      reverse: {
        type: "boolean",
        default: false,
        label: "Reverse",
        description: "Reverse the scroll direction",
        category: "Layout",
      },
      className: {
        type: "classnames",
        default: "max-h-80",
        label: "CSS Classes",
        description: "Additional CSS classes. Vertical marquees need a height.",
        category: "Layout",
      },

      // Animation
      speed: {
        type: "number",
        default: 100,
        min: 10,
        max: 500,
        step: 10,
        label: "Speed",
        description: "Scroll speed in pixels per second",
        category: "Animation",
      },
      speedOnHover: {
        type: "number",
        default: 0,
        min: 0,
        max: 500,
        step: 10,
        label: "Speed on Hover",
        description: "Scroll speed when hovered (0 means no change)",
        category: "Animation",
      },

      // Edge Effects
      fadeEdges: {
        type: "boolean",
        default: false,
        label: "Fade Edges",
        description: "Fade the edges of the marquee",
        category: "Edge Effects",
      },
      fadeWidth: {
        type: "number",
        default: 64,
        min: 0,
        max: 300,
        step: 8,
        label: "Fade Width",
        description: "Width of the fade effect in pixels",
        category: "Edge Effects",
        conditional: {
          property: "fadeEdges",
          value: true,
        },
      },

      // Interaction
      pauseOnTap: {
        type: "boolean",
        default: true,
        label: "Pause on Tap",
        description: "Pause animation when tapped",
        category: "Interaction",
      },
      draggable: {
        type: "boolean",
        default: true,
        label: "Draggable",
        description: "Allow drag to scroll",
        category: "Interaction",
      },
    },
  },

  "ms-paint": {
    name: "MS Paint",
    component: "MSpaint",
    props: {
      // Dimensions
      width: {
        type: "number",
        default: 800,
        min: 400,
        max: 1200,
        step: 50,
        label: "Width",
        description: "Width of the drawing canvas container in pixels",
        category: "Dimensions",
      },
      height: {
        type: "number",
        default: 500,
        min: 300,
        max: 800,
        step: 50,
        label: "Height",
        description: "Height of the drawing canvas area in pixels",
        category: "Dimensions",
      },
      canvasWidth: {
        type: "number",
        default: 2000,
        min: 500,
        max: 5000,
        step: 100,
        label: "Canvas Width",
        description: "Width of the actual canvas element",
        category: "Dimensions",
      },
      canvasHeight: {
        type: "number",
        default: 2000,
        min: 500,
        max: 5000,
        step: 100,
        label: "Canvas Height",
        description: "Height of the actual canvas element",
        category: "Dimensions",
      },

      // Appearance
      title: {
        type: "string",
        default: "untitled - Paint",
        label: "Title",
        description: "Title text displayed in the window header",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional CSS classes for the container",
        category: "Appearance",
      },

      // Tools
      brushSize: {
        type: "number",
        default: 2,
        min: 1,
        max: 50,
        step: 1,
        label: "Brush Size",
        description: "Size of the brush used for drawing",
        category: "Tools",
      },
      eraserSize: {
        type: "number",
        default: 20,
        min: 1,
        max: 100,
        step: 1,
        label: "Eraser Size",
        description: "Size of the eraser",
        category: "Tools",
      },
      colorPalette: {
        type: "object",
        default: [
          "#000000",
          "#7f7f7f",
          "#880015",
          "#ed1c24",
          "#ff7f27",
          "#fff200",
          "#22b14c",
          "#00a2e8",
          "#3f48cc",
          "#a349a4",
          "#ffffff",
          "#c3c3c3",
          "#b97a57",
          "#ffaec9",
          "#ffc90e",
          "#efe4b0",
          "#b5e61d",
          "#99d9ea",
          "#7092be",
          "#c8bfe7",
        ],
        label: "Color Palette",
        description: "Array of hex color codes for the color palette",
        category: "Tools",
      },
    },
  },

  scribble: {
    name: "Scribble",
    component: "ScribbleCircle",
    props: {
      word: {
        type: "string",
        default: "Episode",
        label: "Word",
        description: "The word to circle",
      },
      variant: {
        type: "select",
        options: ["circle", "underline", "box", "highlight"],
        default: "circle",
        label: "Variant",
        description: "Scribble shape",
      },
      stroke: {
        type: "color",
        default: "#FACC15",
        label: "Stroke Color",
        description: "Pen color of the circle",
      },
      strokeWidth: {
        type: "number",
        default: 3,
        min: 1,
        max: 12,
        step: 1,
        label: "Stroke Width",
        description: "Pen width in pixels",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra classes on the wrapping span",
      },
    },
  },

  "halo-ring": {
    name: "Halo Ring",
    component: "HaloRing",
    props: {
      speed: {
        type: "number",
        default: 3,
        min: 1,
        max: 12,
        step: 0.5,
        label: "Speed",
        description: "Seconds per full rotation",
        category: "Animation",
      },
      colors: {
        type: "object",
        default: [
          "#f472b6",
          "#c084fc",
          "#818cf8",
          "#38bdf8",
          "#2dd4bf",
          "#fbbf24",
        ],
        label: "Colors",
        description: "Colors of the rotating sweep",
        category: "Appearance",
      },
      haloRange: {
        type: "object",
        default: [62, 96],
        label: "Halo Range",
        description: "Mask fade [innerStart, outerEnd] %",
        category: "Appearance",
      },
      haloBlur: {
        type: "number",
        default: 24,
        min: 4,
        max: 64,
        step: 2,
        label: "Halo Blur",
        description: "Blur radius in px",
        category: "Appearance",
      },
      haloOpacity: {
        type: "number",
        default: 0.6,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Halo Opacity",
        description: "Halo opacity (0–1)",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "w-96 max-w-full rounded-3xl",
        label: "Class Name",
        description: "Wrapper classes (radius, max width)",
        category: "Appearance",
      },
      innerClassName: {
        type: "classnames",
        default: "rounded-3xl bg-neutral-950 p-7 text-white",
        label: "Inner Class",
        description: "Classes for the card surface inside the halo",
        category: "Appearance",
      },
      children: {
        type: "textarea",
        default: `<div>
  <p className="text-sm text-neutral-400">Is my flight on time?</p>
  <p className="mt-3 text-xl font-medium leading-snug">
    It is. NX 204 leaves at 14:05 from gate 22, and boarding starts at 13:25.
  </p>
</div>`,
        label: "Children Content",
        description: "Content rendered inside the bordered card",
        category: "Content",
      },
    },
  },

  "flip-text": {
    name: "Flip Text",
    component: "FlipText",
    props: {
      text: {
        type: "string",
        default: "Instagram",
        label: "Text",
        description: "String whose characters flip on hover",
        category: "Content",
      },
      duration: {
        type: "number",
        default: 0.25,
        min: 0.05,
        max: 1,
        step: 0.05,
        label: "Duration",
        description: "Per-character animation length (seconds)",
        category: "Animation",
      },
      stagger: {
        type: "number",
        default: 0.025,
        min: 0,
        max: 0.2,
        step: 0.005,
        label: "Stagger",
        description: "Delay between each character (seconds)",
        category: "Animation",
      },
      href: {
        type: "string",
        default: "",
        label: "Href",
        description: "Render an anchor when set",
        category: "Content",
      },
      className: {
        type: "classnames",
        default:
          "text-4xl font-black uppercase text-foreground sm:text-5xl md:text-6xl",
        label: "Class Name",
        description: "Extra Tailwind classes",
        category: "Appearance",
      },
      overlayClassName: {
        type: "classnames",
        default: "",
        label: "Overlay Class Name",
        description: "Classes on the duplicate hover layer",
        category: "Appearance",
      },
    },
  },

  "pop-text": {
    name: "Pop Text",
    component: "PopText",
    props: {
      text: {
        type: "string",
        default: "Bingethewholeseason",
        label: "Text",
        description: "The string to render",
      },
      color: {
        type: "color",
        default: "#a5b4fc",
        label: "Text Color",
        description: "Base text color",
      },
      hoverColor: {
        type: "color",
        default: "#e0e7ff",
        label: "Hover Color",
        description: "Color of the hovered letter",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra Tailwind classes",
      },
    },
  },

  "ascii-text": {
    name: "Ascii Text",
    component: "AsciiText",
    props: {
      text: {
        type: "string",
        default: "NYX UI",
        label: "Text",
        description: "A-Z, 0-9 and common punctuation. Others are skipped",
        category: "Content",
      },
      animation: {
        type: "select",
        default: "wave",
        options: ["none", "wave", "scan", "glitch", "typewriter", "pulse"],
        label: "Animation",
        description: "How the glyphs animate",
        category: "Animation",
      },
      speed: {
        type: "number",
        default: 1,
        min: 0.1,
        max: 5,
        step: 0.1,
        label: "Speed",
        description: "Animation rate multiplier",
        category: "Animation",
      },
      autoFit: {
        type: "boolean",
        default: true,
        label: "Auto Fit",
        description: "Scale glyphs to fill the container width",
        category: "Layout",
      },
      fontSize: {
        type: "number",
        default: 14,
        min: 4,
        max: 48,
        step: 1,
        label: "Font Size",
        description: "Glyph size in px, used when Auto Fit is off",
        category: "Layout",
      },
      letterSpacing: {
        type: "number",
        default: 2,
        min: 0,
        max: 8,
        step: 1,
        label: "Letter Spacing",
        description: "Blank columns between letters",
        category: "Layout",
      },
      color: {
        type: "color",
        default: "#e5e5e5",
        label: "Color",
        description: "Glyph colour",
        category: "Appearance",
      },
      glow: {
        type: "boolean",
        default: false,
        label: "Glow",
        description: "Soft glow behind the glyphs",
        category: "Appearance",
      },
      ramp: {
        type: "string",
        default: "░▒▓█",
        label: "Ramp",
        description: "Density characters, darkest to lightest",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Classes for the wrapper",
        category: "Styling",
      },
    },
  },
  "liquid-metal-button": {
    name: "Liquid Metal Button",
    component: "LiquidMetalButton",
    props: {
      children: {
        type: "string",
        default: "Get Started",
        label: "Label",
        description: "Button content",
        category: "Content",
      },
      rimWidth: {
        type: "number",
        default: 2,
        min: 1,
        max: 10,
        step: 1,
        label: "Rim Width",
        description: "Thickness of the visible metal rim, in px",
        category: "Layout",
      },
      repetition: {
        type: "number",
        default: 4,
        min: 1,
        max: 10,
        step: 1,
        label: "Stripes",
        description: "How many stripes of light fit across the metal",
        category: "Metal",
      },
      softness: {
        type: "number",
        default: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Softness",
        description:
          "0 is a hard edge between light and dark, 1 a smooth gradient",
        category: "Metal",
      },
      scale: {
        type: "number",
        default: 8,
        min: 1,
        max: 16,
        step: 0.5,
        label: "Scale",
        description: "How far zoomed in. Higher gives broader bands",
        category: "Metal",
      },
      angle: {
        type: "number",
        default: 45,
        min: 0,
        max: 360,
        step: 5,
        label: "Angle",
        description: "Direction the stripes run and flow, in degrees",
        category: "Metal",
      },
      distortion: {
        type: "number",
        default: 0,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Distortion",
        description: "Noise bending the stripes",
        category: "Metal",
      },
      shiftRed: {
        type: "number",
        default: 0.3,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Red Shift",
        description: "How far red is pulled ahead: the warm side of the fringe",
        category: "Colour",
      },
      shiftBlue: {
        type: "number",
        default: 0.3,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Blue Shift",
        description:
          "How far blue is pulled behind: the cool side of the fringe",
        category: "Colour",
      },
      speed: {
        type: "number",
        default: 0.6,
        min: 0,
        max: 3,
        step: 0.1,
        label: "Speed",
        description: "Base flow speed. Hover and press scale this up",
        category: "Animation",
      },
      disableRipple: {
        type: "boolean",
        default: false,
        label: "Disable Ripple",
        description: "Suppress the ripple on click",
        category: "Animation",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Classes for the button itself",
        category: "Styling",
      },
      surfaceClassName: {
        type: "classnames",
        default: "",
        label: "Surface Class",
        description: "Classes for the inner pill over the metal rim",
        category: "Styling",
      },
    },
  },
  "shuffle-loader": {
    name: "Shuffle Loader",
    component: "ShuffleLoader",
    props: {
      count: {
        type: "number",
        default: 5,
        min: 2,
        max: 12,
        step: 1,
        label: "Count",
        description: "Number of blocks in the row",
        category: "Layout",
      },
      size: {
        type: "number",
        default: 32,
        min: 12,
        max: 96,
        step: 2,
        label: "Size",
        description: "Block size in px (square)",
        category: "Layout",
      },
      rounded: {
        type: "number",
        default: 0,
        min: 0,
        max: 48,
        step: 1,
        label: "Rounded",
        description: "Corner radius of each block, in px",
        category: "Layout",
      },
      color: {
        type: "color",
        default: "#ffffff",
        label: "Color",
        description: "Fill color of each block",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra classes on the wrapper",
        category: "Appearance",
      },
    },
  },

  "shining-card": {
    name: "Shining Card",
    component: "ShiningCard",
    props: {
      imageUrl: {
        type: "string",
        default: "/assets/images/shining-card/pokemon-card.avif",
        label: "Image URL",
        description: "Background image shown on the card face",
        category: "Content",
      },
      width: {
        type: "number",
        default: 320,
        min: 160,
        max: 640,
        step: 8,
        label: "Width",
        description: "Card width in px",
        category: "Layout",
      },
      aspectRatio: {
        type: "select",
        default: "9/13",
        options: ["9/13", "3/4", "1/1", "4/3", "16/9"],
        label: "Aspect ratio",
        description: "CSS aspect-ratio of the card",
        category: "Layout",
      },
      tiltStrength: {
        type: "number",
        default: 17.5,
        min: 0,
        max: 45,
        step: 0.5,
        label: "Tilt strength",
        description: "Max tilt in degrees on both axes",
        category: "Animation",
      },
      shineStrength: {
        type: "number",
        default: 0.6,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Shine",
        description: "Overall shine / glint intensity",
        category: "Animation",
      },
      shineColor: {
        type: "color",
        default: "#d4d4d8",
        label: "Shine color",
        description: "Tint of the glare highlight core",
        category: "Appearance",
      },
      imageOverlayOpacity: {
        type: "number",
        default: 0,
        min: 0,
        max: 0.8,
        step: 0.05,
        label: "Image overlay",
        description: "Opacity of the dark scrim over the image",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra classes on the positioning wrapper",
        category: "Appearance",
      },
      cardClassName: {
        type: "classnames",
        default: "",
        label: "Card class",
        description: "Extra classes on the tilted card face",
        category: "Appearance",
      },
    },
  },

  "typing-words": {
    name: "Typing Words",
    component: "TypingWords",
    props: {
      words: {
        type: "textarea",
        default: ["less code", "clean design", "pure motion", "zero config"],
        label: "Words",
        description:
          "Array of words the headline cycles through (one per line)",
        category: "Content",
      },
      startIndex: {
        type: "number",
        default: 0,
        min: 0,
        max: 3,
        step: 1,
        label: "Start index",
        description: "Index of the word the cycle starts at",
        category: "Content",
      },
      typingSpeed: {
        type: "number",
        default: 50,
        min: 10,
        max: 200,
        step: 5,
        label: "Typing speed",
        description: "Time between typed characters, in ms",
        category: "Animation",
      },
      deletingSpeed: {
        type: "number",
        default: 50,
        min: 10,
        max: 200,
        step: 5,
        label: "Deleting speed",
        description: "Time between deleted characters, in ms",
        category: "Animation",
      },
      pauseAtEnd: {
        type: "number",
        default: 1000,
        min: 0,
        max: 4000,
        step: 100,
        label: "Pause",
        description: "How long the full word holds before deleting, in ms",
        category: "Animation",
      },
      characterDuration: {
        type: "number",
        default: 0.3,
        min: 0.05,
        max: 1,
        step: 0.05,
        label: "Character duration",
        description: "Per-character reveal duration, in seconds",
        category: "Animation",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra classes on the animated span",
        category: "Appearance",
      },
    },
  },
  "logo-cycle": {
    name: "Logo Cycle",
    component: "LogoCycle",
    props: {
      // Content
      pairs: {
        type: "object",
        default: [
          { top: "React", bottom: "TS" },
          { top: "Next", bottom: "Vercel" },
          { top: "Tailwind", bottom: "CSS" },
          { top: "Figma", bottom: "Framer" },
          { top: "GitHub", bottom: "Linear" },
          { top: "Stripe", bottom: "Supabase" },
        ],
        label: "Pairs",
        description: "Array of { top, bottom } items to swap in each cell",
        category: "Content",
      },

      // Layout
      columns: {
        type: "number",
        default: 3,
        min: 1,
        max: 8,
        step: 1,
        label: "Columns",
        description: "Number of pills per row",
        category: "Layout",
      },
      iconSize: {
        type: "number",
        default: 24,
        min: 12,
        max: 64,
        step: 1,
        label: "Icon Size",
        description: "Size of the icon inside each pill, in px",
        category: "Layout",
      },

      // Animation
      duration: {
        type: "number",
        default: 10,
        min: 2,
        max: 30,
        step: 0.5,
        label: "Duration",
        description: "Time for a full swap cycle, in seconds",
        category: "Animation",
      },

      // Appearance
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        description: "Extra classes on the outer container",
        category: "Appearance",
      },
    },
  },

  "reveal-card": {
    name: "Reveal Card",
    component: "RevealCard",
    props: {
      // Images
      coverImage: {
        type: "string",
        default:
          "https://raw.githubusercontent.com/MihirJaiswal/hero-hq/main/public/spidermanposter.jpg",
        label: "Cover Image",
        description: "URL for the cover image",
        category: "Images",
      },
      titleImage: {
        type: "string",
        default:
          "https://raw.githubusercontent.com/MihirJaiswal/hero-hq/main/public/pngwing1.png",
        label: "Title Image",
        description: "URL for the title image",
        category: "Images",
      },
      characterImage: {
        type: "string",
        default:
          "https://raw.githubusercontent.com/MihirJaiswal/hero-hq/main/public/spidermanpng.png",
        label: "Character Image",
        description: "URL for the character image",
        category: "Images",
      },

      // Dimensions
      width: {
        type: "number",
        default: 266,
        min: 150,
        max: 500,
        step: 10,
        label: "Width",
        description: "Width of the card in pixels",
        category: "Dimensions",
      },
      height: {
        type: "number",
        default: 400,
        min: 200,
        max: 700,
        step: 10,
        label: "Height",
        description: "Height of the card in pixels",
        category: "Dimensions",
      },

      // Animation
      hoverRotation: {
        type: "number",
        default: 25,
        min: 0,
        max: 45,
        step: 1,
        label: "Hover Rotation",
        description: "Rotation angle on hover in degrees",
        category: "Animation",
      },
      titleTranslateY: {
        type: "number",
        default: -50,
        min: -200,
        max: 0,
        step: 5,
        label: "Title Translate Y",
        description: "Y-axis translation for title image on hover",
        category: "Animation",
      },
      characterTranslateY: {
        type: "number",
        default: -15,
        min: -200,
        max: 0,
        step: 5,
        label: "Character Translate Y",
        description: "Y-axis translation for character image on hover",
        category: "Animation",
      },
      titleTranslateZ: {
        type: "number",
        default: 100,
        min: 0,
        max: 300,
        step: 10,
        label: "Title Translate Z",
        description: "Z-axis translation for title image on hover",
        category: "Animation",
      },
      characterTranslateZ: {
        type: "number",
        default: 100,
        min: 0,
        max: 300,
        step: 10,
        label: "Character Translate Z",
        description: "Z-axis translation for character image on hover",
        category: "Animation",
      },

      // Options
      priority: {
        type: "boolean",
        default: false,
        label: "Priority Loading",
        description:
          "If true, images are prioritized for loading (eager loading)",
        category: "Options",
      },
      threshold: {
        type: "number",
        default: 0.3,
        min: 0,
        max: 1,
        step: 0.1,
        label: "Threshold",
        description: "The threshold for triggering the animation (0-1)",
        category: "Options",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional CSS classes for the card",
        category: "Options",
      },
    },
  },

  keyboard: {
    name: "Interactive Keyboard",
    component: "InteractiveKeyboard",
    props: {
      // Layout
      layout: {
        type: "select",
        default: "standard",
        options: ["standard", "compact"],
        label: "Layout",
        description: "Keyboard layout type",
        category: "Layout",
      },
      showFunctionKeys: {
        type: "boolean",
        default: true,
        label: "Show Function Keys",
        description: "Display F1-F12 function keys row",
        category: "Layout",
      },
      showNavigationCluster: {
        type: "boolean",
        default: true,
        label: "Show Navigation Cluster",
        description: "Display navigation keys (Insert, Delete, etc.)",
        category: "Layout",
      },

      // Appearance
      theme: {
        type: "select",
        default: "cyberpunk",
        options: ["cyberpunk", "retro", "neon", "pastel"],
        label: "Theme",
        description: "Visual theme for the keyboard",
        category: "Appearance",
      },
      keyColor: {
        type: "color",
        default: "#2a2a2a",
        label: "Key Color",
        description: "Base color for keyboard keys",
        category: "Appearance",
      },
      keyTextColor: {
        type: "color",
        default: "#ffffff",
        label: "Key Text Color",
        description: "Color of text on keys",
        category: "Appearance",
      },
      accentColor: {
        type: "color",
        default: "#F57644",
        label: "Accent Color",
        description: "Color for highlights and special elements",
        category: "Appearance",
      },
      keyPressedColor: {
        type: "color",
        default: "#333333",
        label: "Pressed Key Color",
        description: "Color when keys are pressed",
        category: "Appearance",
      },

      // 3D Effects
      perspective: {
        type: "number",
        default: 1000,
        min: 500,
        max: 2000,
        step: 100,
        label: "Perspective",
        description:
          "Camera depth for the 3D tilt. It is most visible when Rotation X is above 0.",
        category: "3D Effects",
      },
      rotateX: {
        type: "number",
        default: 0,
        min: 0,
        max: 45,
        step: 5,
        label: "Rotation X",
        description:
          "Keyboard tilt in degrees. Keep it at 0 for a flat physical keyboard.",
        category: "3D Effects",
      },

      // Interaction
      allowPhysicalKeyboard: {
        type: "boolean",
        default: true,
        label: "Physical Keyboard",
        description: "Respond to physical keyboard input",
        category: "Interaction",
      },
      keyPressAnimationDuration: {
        type: "number",
        default: 150,
        min: 50,
        max: 500,
        step: 50,
        label: "Animation Duration (ms)",
        description: "Duration of key press animation",
        category: "Interaction",
      },

      // Active Keys
      activeKeys: {
        type: "object",
        default: ["KeyW", "KeyA", "KeyS", "KeyD"],
        label: "Active Keys",
        description: "Array of key codes to highlight as active",
        category: "Active Keys",
      },
      activeKeyGlowColor: {
        type: "color",
        default: "#F57644",
        label: "Active Key Glow Color",
        description: "Color for active key glow effect",
        category: "Active Keys",
      },
      activeKeyGlowIntensity: {
        type: "number",
        default: 0.8,
        min: 0.1,
        max: 1.0,
        step: 0.1,
        label: "Glow Intensity",
        description: "Intensity of the active key glow effect",
        category: "Active Keys",
      },
      className: {
        type: "classnames",
        default: "",
        label: "CSS Classes",
        description: "Additional Tailwind CSS classes for styling",
        category: "Appearance",
      },
    },
  },

  "image-comparison": {
    name: "Image Comparison",
    component: "ImageSlider",
    props: {
      // Content
      children: {
        type: "textarea",
        default: `<ImageLayer
  src="/assets/images/image-comparison/2.jpg"
  alt="Before"
  layer="first"
/>
<ImageLayer
  src="/assets/images/image-comparison/1.jpg"
  alt="After"
  layer="second"
/>
<Divider />`,
        label: "Children Content",
        description: "ImageLayer and Divider components",
        category: "Content",
        placeholder: "Enter content...",
      },
      className: {
        type: "classnames",
        default: "h-96 w-full overflow-hidden rounded-xl",
        label: "CSS Classes",
        description: "Additional CSS classes for the container",
        category: "Layout",
      },

      // Behavior
      hoverControl: {
        type: "boolean",
        default: false,
        label: "Hover Control",
        description: "Control the slider by hovering instead of dragging",
        category: "Behavior",
      },
      orientation: {
        type: "select",
        default: "horizontal",
        options: ["horizontal", "vertical"],
        label: "Orientation",
        description: "Slider orientation",
        category: "Behavior",
      },
      defaultPosition: {
        type: "number",
        default: 50,
        min: 0,
        max: 100,
        step: 1,
        label: "Default Position",
        description: "Initial divider position as a percentage (0-100)",
        category: "Behavior",
      },
      constrainToContent: {
        type: "boolean",
        default: false,
        label: "Constrain to Content",
        description: "Constrain the slider drag to the content area",
        category: "Behavior",
      },

      // Appearance
      dividerColor: {
        type: "color",
        default: "#ffffff",
        label: "Divider Color",
        description: "Color of the divider line",
        category: "Appearance",
      },
    },
  },
  "audio-waveform": {
    name: "Audio Waveform",
    component: "AudioWaveform",
    props: {
      src: {
        type: "string",
        default: "/assets/audio/song.mp3",
        label: "Audio Source",
        description: "URL of the audio file",
        category: "Content",
      },
      mode: {
        type: "select",
        default: "bars",
        options: ["bars", "wave"],
        label: "Mode",
        description: "Mirrored bars or a continuous line",
        category: "Appearance",
      },
      barCount: {
        type: "number",
        default: 56,
        min: 8,
        max: 128,
        step: 1,
        label: "Bar Count",
        category: "Appearance",
      },
      gap: {
        type: "number",
        default: 2,
        min: 0,
        max: 8,
        step: 1,
        label: "Gap",
        description: "Pixels between bars",
        category: "Appearance",
      },
      minHeight: {
        type: "number",
        default: 3,
        min: 1,
        max: 12,
        step: 1,
        label: "Min Height",
        category: "Appearance",
      },
      sensitivity: {
        type: "number",
        default: 1,
        min: 0.2,
        max: 3,
        step: 0.1,
        label: "Sensitivity",
        category: "Behavior",
      },
      showProgress: {
        type: "boolean",
        default: true,
        label: "Show Progress",
        description: "Played bars solid, the rest dimmed",
        category: "Behavior",
      },
      seekable: {
        type: "boolean",
        default: true,
        label: "Seekable",
        description: "Click or drag to seek",
        category: "Behavior",
      },
    },
  },

  "card-stack": {
    name: "Card Stack",
    component: "CardStack",
    props: {
      threshold: {
        type: "number",
        default: 120,
        min: 40,
        max: 300,
        step: 10,
        label: "Swipe Threshold",
        description: "Drag distance in px that triggers a swipe",
        category: "Behavior",
      },
      stackSize: {
        type: "number",
        default: 3,
        min: 1,
        max: 4,
        step: 1,
        label: "Stack Size",
        description: "Cards visible at once",
        category: "Layout",
      },
      stackOffset: {
        type: "number",
        default: 14,
        min: 0,
        max: 40,
        step: 1,
        label: "Stack Offset",
        description: "Vertical px between stacked cards",
        category: "Layout",
      },
      stackScale: {
        type: "number",
        default: 0.06,
        min: 0,
        max: 0.2,
        step: 0.01,
        label: "Stack Scale",
        description: "Scale step per level back",
        category: "Layout",
      },
    },
  },

  "encrypt-text": {
    name: "Encrypt Text",
    component: "EncryptText",
    props: {
      text: {
        type: "string",
        default: "DESIGN SHARP · SHIP FAST",
        label: "Text",
        category: "Content",
      },
      trigger: {
        type: "select",
        default: "hover",
        options: ["mount", "hover", "inView"],
        label: "Trigger",
        description: "When the scramble plays",
        category: "Behavior",
      },
      revealSeconds: {
        type: "number",
        default: 0.9,
        min: 0.2,
        max: 4,
        step: 0.1,
        label: "Reveal Seconds",
        category: "Behavior",
      },
      tickMs: {
        type: "number",
        default: 55,
        min: 15,
        max: 200,
        step: 5,
        label: "Tick (ms)",
        description: "Time between scramble frames",
        category: "Behavior",
      },
      chars: {
        type: "string",
        default: "!@#$%^&*()_+-={}[]<>?/|ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        label: "Character Pool",
        category: "Content",
      },
      scrambleClassName: {
        type: "classnames",
        default: "opacity-40",
        label: "Scramble Classes",
        description: "Classes for characters still scrambling",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "font-mono text-xl tracking-[0.18em]",
        label: "Class Name",
        category: "Appearance",
      },
    },
  },

  "magnetic-button": {
    name: "Magnetic Button",
    component: "MagneticButton",
    props: {
      children: {
        type: "string",
        default: "Say hello",
        label: "Label",
        category: "Content",
      },
      strength: {
        type: "number",
        default: 18,
        min: 0,
        max: 60,
        step: 1,
        label: "Strength",
        description: "How far the button travels toward the cursor",
        category: "Behavior",
      },
      innerStrength: {
        type: "number",
        default: 1.4,
        min: 0,
        max: 3,
        step: 0.1,
        label: "Inner Strength",
        description: "1 moves with the button, >1 leads it",
        category: "Behavior",
      },
      stiffness: {
        type: "number",
        default: 200,
        min: 50,
        max: 600,
        step: 10,
        label: "Stiffness",
        category: "Behavior",
      },
      damping: {
        type: "number",
        default: 15,
        min: 5,
        max: 50,
        step: 1,
        label: "Damping",
        category: "Behavior",
      },
      className: {
        type: "classnames",
        default: "",
        label: "Class Name",
        category: "Appearance",
      },
    },
  },

  "orbit-loader": {
    name: "Orbit Loader",
    component: "OrbitLoader",
    props: {
      size: {
        type: "number",
        default: 72,
        min: 16,
        max: 200,
        step: 4,
        label: "Size",
        category: "Layout",
      },
      rings: {
        type: "number",
        default: 3,
        min: 1,
        max: 4,
        step: 1,
        label: "Rings",
        category: "Layout",
      },
      speed: {
        type: "number",
        default: 1.2,
        min: 0.3,
        max: 5,
        step: 0.1,
        label: "Speed",
        description: "Seconds per turn for the inner ring",
        category: "Animation",
      },
      tail: {
        type: "number",
        default: 120,
        min: 0,
        max: 340,
        step: 10,
        label: "Tail",
        description: "Comet tail length in degrees",
        category: "Animation",
      },
      showRings: {
        type: "boolean",
        default: true,
        label: "Show Rings",
        category: "Appearance",
      },
      color: {
        type: "color",
        default: "#ff6a2a",
        label: "Color",
        category: "Appearance",
      },
      label: {
        type: "string",
        default: "Loading",
        label: "Accessible Label",
        category: "Content",
      },
    },
  },

  "ripple-pond": {
    name: "Ripple Pond",
    component: "RipplePond",
    props: {
      color: {
        type: "color",
        default: "#38bdf8",
        label: "Crest Color",
        category: "Appearance",
      },
      background: {
        type: "color",
        default: "#141416",
        label: "Surface",
        category: "Appearance",
      },
      cellSize: {
        type: "number",
        default: 4,
        min: 2,
        max: 12,
        step: 1,
        label: "Cell Size",
        description: "Lower is finer and costs more CPU",
        category: "Simulation",
      },
      strength: {
        type: "number",
        default: 18,
        min: 2,
        max: 60,
        step: 1,
        label: "Strength",
        category: "Simulation",
      },
      damping: {
        type: "number",
        default: 0.985,
        min: 0.9,
        max: 0.999,
        step: 0.001,
        label: "Damping",
        description: "Energy kept each frame",
        category: "Simulation",
      },
      ripplesOnHover: {
        type: "boolean",
        default: true,
        label: "Ripples On Hover",
        category: "Behavior",
      },
      rain: {
        type: "boolean",
        default: true,
        label: "Rain",
        description: "Ambient droplets",
        category: "Behavior",
      },
    },
  },

  "scroll-image-trail": {
    name: "Scroll Image Trail",
    component: "ScrollImageTrail",
    props: {
      label: {
        type: "string",
        default: "Move your cursor here",
        label: "Label",
        category: "Content",
      },
      imageWidth: {
        type: "number",
        default: 180,
        min: 60,
        max: 400,
        step: 10,
        label: "Image Width",
        category: "Layout",
      },
      distance: {
        type: "number",
        default: 80,
        min: 10,
        max: 300,
        step: 5,
        label: "Distance",
        description: "Pixels moved between drops",
        category: "Behavior",
      },
      maxTrail: {
        type: "number",
        default: 6,
        min: 1,
        max: 15,
        step: 1,
        label: "Max Trail",
        category: "Behavior",
      },
      lifetimeMs: {
        type: "number",
        default: 900,
        min: 200,
        max: 3000,
        step: 50,
        label: "Lifetime (ms)",
        category: "Behavior",
      },
      imageClassName: {
        type: "classnames",
        default: "aspect-3/4",
        label: "Image Classes",
        category: "Appearance",
      },
    },
  },
  "confidence-text": {
    name: "Confidence Text",
    component: "ConfidenceText",
    restartOn: ["tokens"],
    props: {
      tokens: {
        type: "object",
        default: [
          { text: "Dear Margaret, we reached the" },
          {
            text: " harbour",
            confidence: 0.52,
            alternatives: [
              { text: "harvest", confidence: 0.31 },
              { text: "hamlet", confidence: 0.12 },
            ],
          },
          { text: " at dusk. The room is small but" },
          {
            text: " warm",
            confidence: 0.38,
            alternatives: [
              { text: "worn", confidence: 0.35 },
              { text: "wormy", confidence: 0.14 },
            ],
          },
          { text: ". Send my" },
          {
            text: " boots",
            confidence: 0.7,
            alternatives: [
              { text: "books", confidence: 0.42 },
              { text: "best", confidence: 0.08 },
            ],
          },
          { text: " when you can." },
        ],
        label: "Words",
        description:
          "Words with how sure the model was and what else it considered",
        category: "Content",
      },
      threshold: {
        type: "number",
        default: 0.8,
        min: 0,
        max: 1,
        step: 0.01,
        label: "Threshold",
        description: "Marks words the model was less sure of than this",
        category: "Behavior",
      },
      className: {
        type: "classnames",
        default: "max-w-xl font-serif text-2xl leading-loose text-pretty",
        label: "Class Name",
        category: "Appearance",
      },
    },
  },
  "contact-sheet": {
    name: "Contact Sheet",
    component: "ContactSheet",
    props: {
      frames: {
        type: "object",
        default: [
          {
            src: "/assets/images/apple-glass-effect/img.jpg",
            alt: "Snowy mountain ridge",
          },
          {
            src: "/assets/images/water-ripple-effect/art.jpg",
            alt: "Tokyo Tower above a wet street",
          },
          {
            src: "/assets/images/image-scanner/entrance.jpg",
            alt: "Carved double front door",
          },
          {
            src: "/assets/images/image-scanner/parking.png",
            alt: "Empty car park",
          },
          {
            src: "/assets/images/glass-generator/frost.avif",
            alt: "Ice crystals on a window",
          },
          {
            src: "/assets/images/image-scanner/reception.png",
            alt: "Bright office reception",
          },
        ],
        label: "Photos",
        category: "Content",
      },
      film: {
        type: "string",
        default: "NYX 400",
        label: "Film Name",
        description: "Printed along the edge of the film",
        category: "Content",
      },
      columns: {
        type: "number",
        default: 3,
        min: 1,
        max: 6,
        step: 1,
        label: "Columns",
        description: "Frames on each strip",
        category: "Layout",
      },
      loupeSize: {
        type: "number",
        default: 190,
        min: 80,
        max: 320,
        step: 10,
        label: "Loupe Size",
        category: "Loupe",
      },
      zoom: {
        type: "number",
        default: 1.7,
        min: 1,
        max: 4,
        step: 0.1,
        label: "Zoom",
        category: "Loupe",
      },
    },
  },
  "evidence-board": {
    name: "Evidence Board",
    component: "EvidenceBoard",
    restartOn: ["notes"],
    codeProps: {
      items: `%notes%.map(({ text, color, ...note }) => ({
    ...note,
    label: text,
    content: (
      <p
        className="w-36 p-4 text-sm font-medium text-stone-900"
        style={{ backgroundColor: color }}
      >
        {text}
      </p>
    ),
  }))`,
    },
    props: {
      notes: {
        type: "object",
        default: [
          {
            id: "cake",
            text: "Half the cake is gone",
            color: "#FFB3C1",
            x: 48,
            y: 10,
            rotate: -3,
          },
          {
            id: "cat",
            text: "Biscuit was seen licking her paws",
            color: "#FFE66D",
            x: 18,
            y: 30,
            rotate: 4,
          },
          {
            id: "dad",
            text: "Dad near the kitchen. Twice.",
            color: "#BDE0FE",
            x: 80,
            y: 28,
            rotate: 5,
          },
          {
            id: "fork",
            text: "One fork missing",
            color: "#FFE66D",
            x: 66,
            y: 64,
            rotate: -4,
          },
        ],
        label: "Notes",
        description: "Text, colour and starting position of each note",
        category: "Content",
      },
      strings: {
        type: "object",
        default: [
          ["cake", "cat"],
          ["cake", "dad"],
          ["dad", "fork"],
        ],
        label: "Strings",
        description: "Pairs of note ids to tie together",
        category: "Content",
      },
      label: {
        type: "string",
        default: "Who ate the cake?",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      stringColor: {
        type: "color",
        default: "#D32F2F",
        label: "String Color",
        category: "Appearance",
      },
      slack: {
        type: "number",
        default: 0.35,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Slack",
        description: "How far the string hangs",
        category: "Appearance",
      },
      className: {
        type: "classnames",
        default: "max-w-xl",
        label: "Class Name",
        description: "Sets the width, among other things",
        category: "Appearance",
      },
    },
  },
  "flip-dot-display": {
    name: "Flip-Dot Display",
    component: "FlipDotDisplay",
    props: {
      frames: {
        type: "object",
        default: ["42 Harbour", "Via Market", "Mill Lane", "Mind step"],
        label: "Messages",
        description: "Shown one after another",
        category: "Content",
      },
      columns: {
        type: "number",
        default: 64,
        min: 16,
        max: 120,
        step: 1,
        label: "Columns",
        description: "Discs across; each letter needs 6",
        category: "Layout",
      },
      rows: {
        type: "number",
        default: 11,
        min: 7,
        max: 40,
        step: 1,
        label: "Rows",
        description: "Discs down; one line of text needs 7",
        category: "Layout",
      },
      interval: {
        type: "number",
        default: 3500,
        min: 1000,
        max: 10000,
        step: 250,
        label: "Interval (ms)",
        description: "How long each message stays up",
        category: "Animation",
      },
      sweep: {
        type: "number",
        default: 14,
        min: 0,
        max: 60,
        step: 1,
        label: "Sweep (ms)",
        description: "Delay between one column and the next",
        category: "Animation",
      },
      onColor: {
        type: "color",
        default: "#F4E04D",
        label: "Lit Color",
        category: "Appearance",
      },
      offColor: {
        type: "color",
        default: "#24262B",
        label: "Unlit Color",
        category: "Appearance",
      },
      interactive: {
        type: "boolean",
        default: true,
        label: "Interactive",
        description: "Let the pointer flip discs",
        category: "Behavior",
      },
    },
  },
  "lenticular-card": {
    name: "Lenticular Card",
    component: "LenticularCard",
    codeProps: {
      front: `<img src={%frontImage%} alt="" className="size-full object-cover" />`,
      back: `<img src={%backImage%} alt="" className="size-full object-cover" />`,
    },
    props: {
      frontImage: {
        type: "string",
        default: "/assets/images/water-ripple-effect/art.jpg",
        label: "Front Image",
        description: "Seen at rest and when tilted left",
        category: "Content",
      },
      backImage: {
        type: "string",
        default: "/assets/images/apple-glass-effect/img.jpg",
        label: "Back Image",
        description: "Seen when tilted right",
        category: "Content",
      },
      label: {
        type: "string",
        default: "A card that changes from a city to a mountain",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      ribs: {
        type: "number",
        default: 44,
        min: 4,
        max: 100,
        step: 1,
        label: "Ribs",
        description: "Plastic ribs across the card",
        category: "Appearance",
      },
      spread: {
        type: "number",
        default: 0.6,
        min: 0,
        max: 2,
        step: 0.1,
        label: "Spread",
        description: "How unevenly the ribs turn over",
        category: "Appearance",
      },
      maxTilt: {
        type: "number",
        default: 16,
        min: 0,
        max: 40,
        step: 1,
        label: "Max Tilt",
        description: "Furthest rotation in degrees",
        category: "Behavior",
      },
      sway: {
        type: "boolean",
        default: true,
        label: "Sway",
        description: "Rock gently while nobody is touching it",
        category: "Behavior",
      },
    },
  },
  "radio-tuner": {
    name: "Radio Tuner",
    component: "RadioTuner",
    restartOn: ["defaultStation"],
    props: {
      stations: {
        type: "object",
        default: [
          {
            id: "tide",
            name: "Tide Tables",
            frequency: 90.3,
            detail: "Shipping forecasts and slow piano",
          },
          {
            id: "corner",
            name: "Corner Shop Soul",
            frequency: 94.7,
            detail: "Deep cuts until the milk arrives",
          },
          {
            id: "static",
            name: "Radio Nowhere",
            frequency: 99.1,
            detail: "Somebody is reading out numbers",
          },
          {
            id: "bus",
            name: "Night Bus",
            frequency: 104.5,
            detail: "Garage and house, last stop first",
          },
        ],
        label: "Stations",
        category: "Content",
      },
      defaultStation: {
        type: "string",
        default: "corner",
        label: "Default Station",
        description: "Id of the station tuned in at the start",
        category: "Content",
      },
      unit: {
        type: "string",
        default: "FM",
        label: "Unit",
        category: "Content",
      },
      label: {
        type: "string",
        default: "Choose a station",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      min: {
        type: "number",
        default: 88,
        min: 80,
        max: 90,
        step: 1,
        label: "Dial Start",
        category: "Dial",
      },
      max: {
        type: "number",
        default: 108,
        min: 105,
        max: 120,
        step: 1,
        label: "Dial End",
        category: "Dial",
      },
      reach: {
        type: "number",
        default: 1.1,
        min: 0.2,
        max: 4,
        step: 0.1,
        label: "Reach",
        description: "How far a station carries before it is all static",
        category: "Dial",
      },
      presets: {
        type: "boolean",
        default: true,
        label: "Push Buttons",
        description: "A button for every station",
        category: "Appearance",
      },
    },
  },
  "risograph-image": {
    name: "Risograph Image",
    component: "RisographImage",
    props: {
      src: {
        type: "string",
        default: "/assets/images/water-ripple-effect/art.jpg",
        label: "Image Source",
        description: "Other sites must allow the image to be read (CORS)",
        category: "Content",
      },
      alt: {
        type: "string",
        default: "Tokyo Tower at sunset",
        label: "Alt Text",
        category: "Content",
      },
      inks: {
        type: "object",
        default: ["#FFD400", "#FF4C8B", "#0067B1"],
        label: "Inks",
        description: "Printed in order",
        category: "Appearance",
      },
      paper: {
        type: "color",
        default: "#F6F1E4",
        label: "Paper",
        category: "Appearance",
      },
      misregister: {
        type: "number",
        default: 3,
        min: 0,
        max: 16,
        step: 0.5,
        label: "Misregister",
        description: "How far the layers sit out of line, in pixels",
        category: "Appearance",
      },
      grain: {
        type: "number",
        default: 0.6,
        min: 0,
        max: 1,
        step: 0.05,
        label: "Grain",
        description: "Speckle in the ink",
        category: "Appearance",
      },
      interactive: {
        type: "boolean",
        default: true,
        label: "Interactive",
        description: "Let the pointer push the layers around",
        category: "Behavior",
      },
    },
  },
  "sand-garden": {
    name: "Sand Garden",
    component: "SandGarden",
    props: {
      sand: {
        type: "color",
        default: "#DCC9A3",
        label: "Sand Color",
        category: "Appearance",
      },
      frame: {
        type: "boolean",
        default: true,
        label: "Wooden Tray",
        category: "Appearance",
      },
      tines: {
        type: "number",
        default: 7,
        min: 2,
        max: 16,
        step: 1,
        label: "Rake Prongs",
        category: "Rake",
      },
      spacing: {
        type: "number",
        default: 9,
        min: 5,
        max: 20,
        step: 1,
        label: "Groove Spacing",
        description: "Pixels between grooves",
        category: "Rake",
      },
      stones: {
        type: "object",
        default: [
          { x: 27, y: 60, size: 104 },
          { x: 37, y: 38, size: 52 },
          { x: 75, y: 34, size: 76 },
        ],
        label: "Stones",
        description: "Position in percent, size in pixels",
        category: "Content",
      },
      label: {
        type: "string",
        default: "Raked sand garden with smooth stones",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
    },
  },
  "slide-projector": {
    name: "Slide Projector",
    component: "SlideProjector",
    restartOn: ["defaultIndex"],
    props: {
      slides: {
        type: "object",
        default: [
          {
            src: "/assets/images/water-ripple-effect/art.jpg",
            alt: "Tokyo Tower above a wet street at sunset",
            caption: "First night in Tokyo, after the rain",
          },
          {
            src: "/assets/images/apple-glass-effect/img.jpg",
            alt: "Snowy mountain ridge in evening sun",
            caption: "The ridge we did not climb",
          },
          {
            src: "/assets/images/glass-generator/frost.avif",
            alt: "Ice crystals covering a window",
            caption: "Why we did not climb it",
          },
          {
            src: "/assets/images/image-scanner/entrance.jpg",
            alt: "Carved double front door",
            caption: "Home again",
          },
        ],
        label: "Slides",
        category: "Content",
      },
      label: {
        type: "string",
        default: "Holiday slides",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      defaultIndex: {
        type: "number",
        default: 0,
        min: 0,
        max: 3,
        step: 1,
        label: "Starting Slide",
        description: "Counted from 0",
        category: "Behavior",
      },
      className: {
        type: "classnames",
        default: "max-w-lg",
        label: "Class Name",
        description: "Sets the width, among other things",
        category: "Appearance",
      },
    },
  },
  stitch: {
    name: "Stitch",
    component: "Stitch",
    props: {
      duration: {
        type: "number",
        default: 5,
        min: 1,
        max: 15,
        step: 0.5,
        label: "Duration (s)",
        description: "Time to sew the whole piece",
        category: "Animation",
      },
      needle: {
        type: "boolean",
        default: true,
        label: "Needle",
        description: "Show the needle while sewing",
        category: "Animation",
      },
      thread: {
        type: "number",
        default: 1.6,
        min: 0.6,
        max: 4,
        step: 0.1,
        label: "Thread Thickness",
        category: "Appearance",
      },
      stitchLength: {
        type: "number",
        default: 9,
        min: 3,
        max: 24,
        step: 1,
        label: "Stitch Length",
        category: "Appearance",
      },
      label: {
        type: "string",
        default: "Embroidered camp patch with a red tent below mountains",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      shapes: {
        type: "object",
        default: [
          { d: "M100 8A92 92 0 1 1 99.9 8Z", color: "#F2A65A", angle: 0 },
          { d: "M132 44A21 21 0 1 1 131.9 44Z", color: "#FFF1CF", angle: 45 },
          {
            d: "M12 128L62 62L92 102L118 74L188 130A92 92 0 0 1 12 128Z",
            color: "#2F5D73",
            angle: 62,
          },
          {
            d: "M10 122Q58 112 100 132T190 122A92 92 0 0 1 10 122Z",
            color: "#1F7A54",
            angle: -18,
          },
          { d: "M100 112L136 168H64Z", color: "#E2452F", angle: 78 },
          {
            d: "M100 8A92 92 0 1 1 99.9 8Z",
            color: "#4A1420",
            type: "satin",
            width: 11,
          },
        ],
        label: "Shapes",
        description: "SVG paths, sewn in order",
        category: "Content",
      },
    },
  },
  "thermal-receipt": {
    name: "Thermal Receipt",
    component: "ThermalReceipt",
    restartOn: ["speed"],
    props: {
      title: {
        type: "string",
        default: "Early Bird",
        label: "Title",
        category: "Content",
      },
      subtitle: {
        type: "string",
        default: "14 Mill Lane",
        label: "Subtitle",
        category: "Content",
      },
      lines: {
        type: "object",
        default: [
          { label: "2 Flat white", value: "8.40" },
          { label: "1 Cardamom bun", value: "4.20" },
          "rule",
          { label: "Tax", value: "1.01" },
          { label: "TOTAL", value: "$13.61", strong: true },
        ],
        label: "Lines",
        description: 'Use "rule" for a dashed line',
        category: "Content",
      },
      footer: {
        type: "string",
        default: "See you tomorrow",
        label: "Footer",
        category: "Content",
      },
      code: {
        type: "string",
        default: "EB-00118",
        label: "Barcode Text",
        category: "Content",
      },
      speed: {
        type: "number",
        default: 130,
        min: 0,
        max: 600,
        step: 10,
        label: "Print Speed (ms)",
        description: "Time between one line and the next",
        category: "Animation",
      },
    },
  },
  "zipper-reveal": {
    name: "Zipper Reveal",
    component: "ZipperReveal",
    codeProps: {
      cover: `<div className="size-full" style={{ backgroundColor: %coverColor% }} />`,
    },
    props: {
      children: {
        type: "textarea",
        default:
          '<div className="flex h-96 flex-col justify-between bg-amber-100 p-8 pb-14 text-stone-900">\n  <p className="text-4xl font-semibold">Come camping with us</p>\n  <p className="font-medium">Friday 14 August, from 5 pm</p>\n</div>',
        label: "Content",
        description: "What is inside",
        category: "Content",
      },
      label: {
        type: "string",
        default: "Unzip the invitation",
        label: "Label",
        description: "Read out by screen readers",
        category: "Content",
      },
      coverColor: {
        type: "color",
        default: "#D9431F",
        label: "Cover Color",
        description: "The fabric; any element works in your own code",
        category: "Appearance",
      },
      metal: {
        type: "color",
        default: "#D8B45A",
        label: "Metal",
        description: "Teeth and pull",
        category: "Appearance",
      },
      tape: {
        type: "color",
        default: "#23262E",
        label: "Tape",
        description: "Fabric tape beside the teeth",
        category: "Appearance",
      },
      thread: {
        type: "color",
        default: "#F4E7D3",
        label: "Thread",
        description: "Stitching along the zip",
        category: "Appearance",
      },
    },
  },
};

for (const [slug, component] of Object.entries(componentRegistry)) {
  const meta = componentMeta[slug] ?? {};

  component.slug = slug;
  component.importPath = `@/components/ui/${slug}`;
  component.importType = meta.importType ?? "named";
  component.exportName = meta.exportName;
  component.dependencies = meta.dependencies ?? [];
  component.registryDependencies = [`https://nyxui.com/r/${slug}`];
}
