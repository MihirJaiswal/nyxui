/** English strings for the landing area. See ../en.ts. */
export const landing = {
  hero: {
    // Rendered as "{titleLine1}<br/>{titleLine2} {titleAccent}", the accent in a handwritten font.
    titleLine1: "Build interfaces",
    titleLine2: "that feel",
    titleAccent: "alive.",
    description:
      "An open-source React component library with animated, Tailwind-styled components for Next.js.",
    allComponents: "All components",
  },
  compass: {
    ariaLabel: "Curved component compass. Drag to rotate and browse.",
    // Image alt text; {name} is the component name.
    previewAlt: "{name} preview",
  },
  featureGrid: {
    openSource: "Open source and free to use",
    // Handwritten label above the install command.
    tryIt: "Give it a try",
    typeSafe: "Type-safe, customizable and easy to use",
    copyInstallCommand: "Copy install command",
  },
  sponsor: {
    // Small uppercase label before the sponsor logos.
    sponsoredBy: "Sponsored by",
    becomeSponsor: "Become a sponsor",
    // Placeholder in an empty sponsor slot.
    yourLogo: "Your logo",
  },
  bento: {
    ariaLabel: "Featured component showcase",
    eyebrow: "The component collection",
    // Rendered as "{titleLine1}<br/>{titleLine2} {titleAccent}".
    titleLine1: "Design basics.",
    titleLine2: "Defining",
    titleAccent: "details.",
    description:
      "From tactile controls to cinematic effects, every piece is built to be copied, tuned, and shipped without sanding off its personality.",
    // Demo text inside the animated button preview.
    glitchButton: "Ship it",
    // Demo text inside the custom cursor preview.
    pointerHeadline: "Build great UI.",
    terminal: {
      // Progress lines shown by the animated install terminal.
      steps: [
        "Connecting to the Nyx registry…",
        "Resolving keyboard component…",
        "Installing dependencies…",
        "Writing component files…",
        "Updating imports…",
      ],
      finalMessage: "Keyboard added. Ready to customize.",
    },
  },
  playground: {
    eyebrow: "The Nyx playground",
    // Rendered as "{titleLine1}<br/>{titleLine2} {titleAccent}".
    titleLine1: "A playground,",
    titleLine2: "not a",
    titleAccent: "showroom.",
    description:
      "Choose any component, tune its props, test every state, and copy production-ready code without leaving the canvas.",
    cta: "Open the playground",
  },
  blocks: {
    ariaLabel: "Blocks showcase",
    eyebrow: "Blocks",
    // Rendered as "{titleLine1}<br/>{titleLine2} {titleAccent}".
    titleLine1: "Awesome Sections",
    titleLine2: "already",
    titleAccent: "designed.",
    description:
      "Heroes, footers, bento grids, logo clouds and more — full-width sections tuned for production, exclusive to nyx ui pro.",
    showMore: "Show more blocks",
  },
  features: {
    ariaLabel: "Nyx UI features",
    eyebrow: "Design engineering",
    // Rendered as "{title}<br/>{titleAccent}", the accent in a handwritten font.
    title: "Make it useful and beautiful.",
    titleAccent: "in the same pass.",
    description:
      "Every component is designed and engineered together, spacing, motion, and states tuned by hand before it ships.",
    cta: "Read the full story",
    tiledImageAriaLabel:
      "Interactive preview grid of design-engineered components. Hover to blur, tap or click to invert a tile.",
    // Accessible name of one tile button; {number} is 1-based.
    tileLabel: "Tile {number}",
    deployVisualAriaLabel:
      "A canvas showing a component being precisely positioned with measurement guides.",
  },
  faq: {
    ariaLabel: "Frequently asked questions",
    // Rendered as "{titleLine1}<br/>{titleAccent}".
    titleLine1: "Frequently asked",
    titleAccent: "questions.",
    description: "Short answers to the questions people ask about Nyx UI.",
    whatIs: {
      q: "What is Nyx UI?",
      a: "Nyx UI is an open-source React component registry built for Next.js. It's a growing collection of customizable, animated, and accessible UI components, styled with Tailwind CSS and animated with Motion, that you copy into your project the same way you'd copy a shadcn/ui component.",
    },
    isFree: {
      q: "Is Nyx UI free?",
      a: "Yes. The core registry — currently 40+ components plus the playground, docs, and category pages — is open source and free to use. A separate Nyx UI Pro tier adds premium blocks, sections, and templates on top; the free library stands on its own without it.",
    },
    shadcn: {
      q: "Is Nyx UI compatible with shadcn/ui?",
      // Answer is "{aBefore} <install command> {aAfter}"; the command is not translated.
      aBefore: "Yes. Every component ships via the shadcn registry format, so",
      aAfter:
        "installs it into any project that already uses shadcn/ui — same conventions, same file layout, same CLI.",
    },
    install: {
      q: "How do I install a Nyx UI component?",
      a: "Pick a component in the docs, copy the one-line shadcn command, and run it in your project. The component source lands in your repo as plain React + Tailwind files you own and can edit, no runtime dependency on Nyx UI itself.",
    },
    frameworks: {
      q: "Does Nyx UI work with Next.js, React, and TypeScript?",
      a: "Yes to all three. Components are written in TypeScript against React 18+ and designed for the Next.js App Router, but they're plain React components, they work in Vite, Remix, or any other React setup that supports Tailwind CSS and client components.",
    },
    commercial: {
      q: "Can I use Nyx UI in commercial projects?",
      a: "Yes. The free components can be copy-pasted into personal or commercial projects. For Nyx UI Pro, one purchase covers unlimited personal and commercial projects — the only restriction is you can't repackage and resell the components as a competing library.",
    },
  },
  cta: {
    // Rendered as "{titleLine1}<br/>{titleLine2} {titleAccent}{titleEnd}"; "pro" is the product tier name in a handwritten font.
    titleLine1: "Unlock premium blocks",
    titleLine2: "with Nyx UI",
    titleAccent: "pro",
    titleEnd: ".",
    button: "Get All Access",
    // Lines of a mock terminal install log on the decorative card.
    card: {
      fetched: "Fetched glow-card from registry",
      added: "Added magnetic-button",
      upToDate: "Dependencies up to date",
      installedLabel: "Installed:",
      installedValue: "3 components in 2.1s",
    },
  },
} as const;
