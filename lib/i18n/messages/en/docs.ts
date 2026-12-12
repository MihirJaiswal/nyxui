/** English strings for the docs area. See ../en.ts. */
export const docs = {
  // Page metadata (<title>, description, Open Graph, Twitter) and JSON-LD copy.
  meta: {
    components: {
      title: "Components",
      description:
        "Browse {count} premium React UI components. Built with TypeScript, Tailwind CSS & Motion. Copy, paste, and ship faster with Nyx UI component library.",
      jsonLdName: "Nyx UI Components",
      jsonLdDescription: "{count} React UI components for Next.js applications",
      jsonLdListName: "React Components",
    },
    blocks: {
      title: "Blocks",
      description:
        "Browse {count} modern React UI blocks. Complete sections like hero, footer, CTA, and more. Built with TypeScript, Tailwind CSS & Motion.",
      jsonLdName: "Nyx UI Blocks",
      jsonLdDescription:
        "{count} React UI section blocks for Next.js applications",
      jsonLdListName: "React Section Blocks",
    },
    componentPage: {
      notFoundTitle: "Component Not Found",
      notFoundDescription: "The requested component could not be found.",
      // {title} is the component name, e.g. "Marquee".
      title: "{title} Component - React & Next.js",
      fallbackDescription:
        "{title} component for React and Next.js applications.",
      // Appended after the component's own description.
      descriptionSuffix:
        "Built with Tailwind CSS, TypeScript, and Motion. Part of Nyx UI component library. Free to use, customizable, and accessible.",
      ogTitle: "{title} - React Component | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "Template Not Found",
      notFoundDescription: "The requested template could not be found.",
      title: "{title} Template - React & Next.js",
      fallbackDescription:
        "{title} template for React and Next.js applications.",
      descriptionSuffix:
        "Built with Tailwind CSS, TypeScript, and Motion. Professional template from Nyx UI library. Free to use, customizable, and production-ready.",
      ogTitle: "{title} - React Template | Nyx UI",
      ogSiteName: "Nyx UI Templates",
    },
    blockPage: {
      notFoundTitle: "Block Not Found",
      // {title} is the block name, e.g. "Hero Section 01".
      title: "{title} - Nyx UI Blocks",
    },
    category: {
      // Used when the URL has no category.
      fallbackCategory: "Category",
      // {category} is a tag such as "Text Animation".
      title: "{category} Components",
      description:
        "Explore {category} React UI components from Nyx UI. Built with TypeScript, Tailwind CSS, and Motion for Next.js applications.",
      fallbackDescription:
        "Browse React UI components by category from Nyx UI.",
    },
    blockCategory: {
      // {category} is a block bucket such as "Hero" or "Footer".
      title: "{category} Blocks",
      description:
        "Explore {category} React UI blocks from Nyx UI. Built with TypeScript, Tailwind CSS, and Motion for Next.js applications.",
    },
    docs: {
      title: "Docs",
      description:
        "Comprehensive documentation for Nyx UI - a premium collection of responsive, accessible React components built with Tailwind CSS, Motion, and TypeScript for modern Next.js applications.",
      ogSiteName: "Nyx UI Documentation",
      ogTitle: "Nyx UI - Beautiful React Components for Next.js",
      ogDescription:
        "Modern UI components for Next.js applications built with Tailwind CSS, Motion, and TypeScript. Create stunning user interfaces with ease.",
      ogImageAlt: "Nyx UI Component Library Preview",
      twitterTitle: "Nyx UI - Modern React Components Library",
      twitterDescription:
        "Discover beautiful UI components for Next.js applications built with Tailwind CSS, Motion, and TypeScript.",
    },
    playground: {
      title: "Component Playground",
      description:
        "Interactive playground to customize and edit React components. Live preview with real-time code generation.",
      ogTitle: "Nyx UI Component Playground",
      ogDescription:
        "Interactive playground to customize and edit React components with live preview.",
      ogImageAlt: "Nyx UI Component Playground",
      twitterDescription:
        "Interactive playground to customize React components with live preview.",
    },
    designEngineering: {
      title: "Design Engineering",
      description:
        "What design engineering is, why it matters, and how Nyx UI is built around it.",
      ogTitle: "Design Engineering at Nyx UI",
      ogDescription:
        "What design engineering is, why it matters, and how it's built into every Nyx UI component.",
    },
  },

  // Breadcrumb trail labels (visible row and JSON-LD BreadcrumbList).
  breadcrumbs: {
    ariaLabel: "Breadcrumb",
    components: "Components",
    blocks: "Blocks",
    templates: "Templates",
  },

  componentPage: {
    openInPlayground: "Open in Playground",
  },

  templatePage: {
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
    freeTag: "Free",
    download: "Download free",
    preview: "Live preview",
    pagesHeading: "Pages",
    featuresHeading: "What's inside",
    setupHeading: "Setup",
    stackHeading: "Built with",
    ctaText:
      "Make it yours with Nyx UI components: animated, copy-paste and free.",
    ctaButton: "Browse components",
  },

  category: {
    notFound: "Category not found.",
    // Card pill on /category, e.g. "1 component" / "12 components".
    countOne: "{count} component",
    countOther: "{count} components",
    noComponents: "No components found in this category.",
    // {category} is a lowercased block bucket, e.g. "No hero blocks found."
    noBlocks: "No {category} blocks found.",
  },

  docPageHeader: {
    // Byline: "By <author>".
    by: "By",
    // Byline: "Updated <date>".
    updated: "Updated",
    docs: "Docs",
    apiReference: "API Reference",
  },

  toc: {
    onThisPage: "On this page",
    feedback: "Feedback",
    reportIssue: "Report an Issue",
    requestComponent: "Request a Component",
  },

  related: {
    components: "Related components",
    blocks: "Related blocks",
  },

  sidebar: {
    gettingStarted: "Getting Started",
    expand: "Expand sidebar",
    collapse: "Collapse sidebar",
  },

  // Preview card above every component / block doc.
  preview: {
    preview: "Preview",
    code: "Code",
    replay: "Replay",
    fullScreen: "Full screen",
    openFullScreen: "Open in full screen",
    moreOptions: "More options",
    loading: "Loading...",
    // Accessible name for the lock icon on gated code tabs.
    pro: "Pro",
    openInV0: "Open in v0",
    // "Component <name> not found in registry."
    notFoundBefore: "Component",
    notFoundAfter: "not found in registry.",
  },

  code: {
    copy: "Copy",
    copied: "Copied",
    files: "Files",
    viewCode: "View Code",
    expand: "Expand",
    collapse: "Collapse",
    // Replaces the "CLI" tab label in installation tabs.
    command: "Command",
  },

  proBadge: {
    label: "Pro block",
    tooltip: "Pro Components",
  },

  // Paywall shown in the Code tab of Pro items.
  proGate: {
    title: "Unlock the full library",
    description:
      "Get all pro blocks, components & illustrations, and production-ready Next.js + Tailwind templates.",
    cta: "Get All Access",
    signIn: "Already purchased? Sign in",
    // {email} is the signed-in user's address.
    noPlan:
      "{email} doesn't have an active plan yet. Buy with this email and the code unlocks here instantly.",
    loadError: "Couldn't load the source.",
    tryAgain: "Try again",
  },

  repoDownload: {
    error: "Error occurred while downloading. Please try again.",
    downloading: "Downloading",
    freeDownload: "Free Download",
    buyNow: "Buy Now",
  },

  designEngineering: {
    eyebrow: "Design engineering",
    // Heading reads: "Design and code, / one discipline."
    titleLine1: "Design and code,",
    titleLead: "one",
    titleAccent: "discipline.",
    intro:
      "Why the most considered interfaces are built by people who can do both, and how that thinking shapes every component in Nyx UI.",
    sections: [
      {
        heading: "What is design engineering",
        body: [
          "Design engineering is what happens when one person owns both the mockup and the code that ships it. A design engineer thinks in systems, things like spacing scales, motion curves and state machines, and then writes the actual UI instead of handing a picture of it to someone else.",
          "The discipline sits where Figma ends and the browser begins. That territory used to belong to nobody. Designers shipped files, engineers shipped features, and everything in between, the hover states, the easing, the way a dialog settles into place, got decided by whoever happened to be holding the ticket.",
          "The title is new but the work is not. People have been doing it under names like UX engineering, creative development and prototyping for years, usually without getting noticed or paid for it. Calling it design engineering just made the job visible enough to hire for.",
        ],
      },
      {
        heading: "Why it matters",
        body: [
          "Most UI debt is translation debt. A design specifies 24px of space and a certain feel for how a menu should open. Somewhere in the handoff that becomes mt-4 and a default tween. One screen survives it. A whole product does not.",
          "The further a decision travels from the person who made it, the more of the decision gets lost. Design engineering shortens that distance to zero. The person who chose the easing curve is the person who writes the transition, so nothing gets approximated on the way to production.",
          "There is also a speed argument. A prototype built in real code answers questions a static mockup cannot: does this feel right at 60fps, does it hold up with real data, does the motion survive contact with actual content. Teams that prototype this way learn faster because they test the real thing.",
        ],
      },
      {
        heading: "How Nyx UI is built around it",
        body: [
          "Every component in this library is designed and built together. When you copy a component into your app, those decisions come with the code.",
          "That means you are not starting with a blank canvas full of defaults. You get a component that already has a point of view, with the small details figured out and the different states working together.",
          "Of course, you can change anything you want. The difference is that you are building on top of something intentional instead of having to make all those decisions yourself. You start with something that already feels good, then make it yours.",
          "That is really the idea behind the library. Design and engineering are not treated as separate layers. Every component is made with both in mind, so it looks right, behaves right and works well in a real product.",
        ],
      },
    ],
    footerCta: "See design engineering in practice",
    browseComponents: "Browse components",
  },

  playground: {
    // Big animated heading on the empty playground.
    heading: "Playground",
    loading: "Loading playground...",
    preview: "Preview",
    code: "Code",
    props: "Props",
    loadingComponent: "Loading component...",
    importMissingTitle: "Component Import Missing",
    // {name} is the component name.
    importMissingBody:
      "{name} is registered but does not have a playground loader.",
    refresh: "Refresh component",
    // Code tab variant: full file vs. JSX snippet.
    fullCode: "Full Code",
    codeVariant: "Code variant",
    copyCode: "Copy code",
    copied: "Copied",
    searchComponents: "Search components...",
    componentsHeading: "Components",
    noComponents: "No components found",
    copyLink: "Copy playground link",
    resetAll: "Reset all props",
    searchProps: "Search props...",
    clearSearch: "Clear search",
    // {label} is a prop label, e.g. "Reset Speed".
    resetProp: "Reset {label}",
    noPropsMatch: "No props match your search.",
    // Boolean switch state.
    enabled: "Enabled",
    disabled: "Disabled",
    classNamesPlaceholder: "e.g. text-rose-300 font-bold",
    // {label} is a lowercased prop label, e.g. "Enter children...".
    enterValue: "Enter {label}...",
    // {n} is a 1-based index.
    colorN: "Color {n}",
    colorValue: "Color value",
    codeEditor: "Code editor",
    itemN: "Item {n}",
    addItem: "Add item",
    nullHint: "null — edit in Advanced JSON",
    advancedJson: "Advanced JSON",
    // {label} is a field name, e.g. "Remove Title".
    remove: "Remove {label}",
    itemsOne: "{count} item",
    itemsOther: "{count} items",
    fieldsOne: "{count} field",
    fieldsOther: "{count} fields",
    jsonMustBeContainer: "JSON data must be an object or array.",
    invalidJson: "Invalid JSON",
  },
} as const;
