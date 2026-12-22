/** English strings for the global area. See ../en.ts. */
export const global = {
  // Primary site navigation (navbar, mobile menu).
  nav: {
    components: "Components",
    playground: "Playground",
    blocks: "Blocks",
    templates: "Templates",
    skills: "Skills",
    tools: "Tools",
    // Links to the Pro pricing page.
    pricing: "Pricing",
  },
  // Score my site: used by the menu, footer, search and Tools page.
  score: {
    title: "Score my site",
    description: "Get a design score for any website, with specific fixes.",
    button: "Get my score",
  },
  navbar: {
    search: "Search",
    toggleTheme: "Toggle theme",
    // Button label; the annual price is rendered right after it.
    getPro: "Get Pro",
  },
  mobileNav: {
    openMenu: "Open Menu",
    // Section heading above the main site links.
    navigation: "Navigation",
    // Section heading above the list of all components.
    components: "Components",
  },
  account: {
    login: "Login",
    accountMenu: "Account menu",
    lifetimePro: "Lifetime Pro",
    annualPro: "Annual Pro",
    // Short badge next to the avatar for paying users.
    proBadge: "Pro",
    // Fallback when the Google account has no display name.
    signedIn: "Signed in",
    freePlan: "Free plan",
    manageBilling: "Manage billing",
    getProAccess: "Get Pro access",
    signOut: "Sign out",
  },
  banner: {
    introducing: "Introducing",
    tagline: "- Modern components to craft stunning websites effortlessly.",
  },
  commandPalette: {
    dialogTitle: "Search Nyx UI",
    placeholder: "Search pages, components, blocks...",
    noResults: "No results found",
    noResultsHint: "Try a component name, tag, or page.",
    // Group headings in the search results.
    sections: {
      pages: "Pages",
      components: "Components",
      blocks: "Blocks",
      templates: "Templates",
    },
    pages: {
      home: { title: "Home", description: "Go to the landing page" },
      components: {
        title: "Components",
        description: "Browse all components",
      },
      blocks: {
        title: "Blocks",
        description: "Browse page sections and blocks",
      },
      templates: { title: "Templates", description: "Browse templates" },
      tools: {
        title: "Tools",
        description: "Shadow, gradient, pattern and color tools",
      },
      skills: { title: "Skills", description: "Agent skills for frontend UI" },
      playground: {
        title: "Playground",
        description: "Customize components and copy code",
      },
      docs: { title: "Docs", description: "Read the documentation" },
    },
  },
  footer: {
    siteFooter: "Site footer",
    homeLink: "nyxui — home",
    tagline:
      "Modern components, blocks and templates for developers. Copy, paste, ship.",
    // Followed by the author's name as a link.
    builtBy: "Built by",
    // Followed by links to the author's other sites.
    alsoBy: "Also by Mihir:",
    socialLinks: "Social media links",
    // Accessible name of a footer link column, e.g. "Blocks links".
    groupLinks: "{title} links",
    copyright: "© {year} nyxui — Mihir Jaiswal. All rights reserved.",
    motto: "Copy · Paste · Ship",
    // Last link in a column; goes to the full listing.
    viewAll: "View all",
    groups: {
      components: "Components",
      blocks: "Blocks",
      library: "Library",
      categories: "Categories",
    },
    blocks: {
      hero: "Hero Sections",
      navigation: "Navigation",
      feature: "Feature Sections",
      bento: "Bento Grids",
      interactions: "Interactions",
      logoCloud: "Logo Clouds",
      mockups: "Mockups",
      pricing: "Pricing",
      footer: "Footers",
    },
    library: {
      components: "Components",
      blocks: "Blocks",
      templates: "Templates",
      playground: "Playground",
      skills: "Agent Skills",
      tools: "Design Tools",
      categories: "Categories",
      docs: "Documentation",
      pro: "Pro",
      designEngineering: "Design Engineering",
      sponsor: "Sponsor",
    },
    categories: {
      cards: "Cards",
      animation: "Animation",
      typography: "Typography",
      interactive: "Interactive",
      effects: "Effects",
      loaders: "Loaders",
      logos: "Logos",
      backgrounds: "Backgrounds",
      media: "Media",
    },
  },
  proUpsell: {
    close: "Close",
    title: "Build faster with Nyx UI Pro",
    description: "Premium blocks, templates, and patterns. Copy, paste, ship.",
    explore: "Explore Pro",
  },
  proCta: {
    title: "Ship faster with nyxui Pro",
    description:
      "Premium blocks, page templates, and production-ready sections — copy, paste, ship.",
    button: "Get lifetime access",
    note: "One-time purchase · No subscriptions",
  },
  errorBoundary: {
    title: "Something went wrong",
    fallbackMessage: "An unexpected error occurred",
    reset: "Reset",
  },
  notFound: {
    metaTitle: "Page not found",
    title: "Page not found",
    description:
      "The link you followed is broken or the page has moved. Try one of these instead.",
    backHome: "Back to home",
    destinations: {
      components: {
        label: "Browse components",
        hint: "40+ animated React components",
      },
      blocks: {
        label: "Browse blocks",
        hint: "Hero sections, bentos, navigation",
      },
      playground: {
        label: "Open the playground",
        hint: "Try components live with props",
      },
      docs: { label: "Read the docs", hint: "Install, customize, and ship" },
    },
  },
  // Site-wide defaults: the home page title/description and social cards.
  meta: {
    title: "Nyx UI — Animated React Component Library",
    description:
      "Build stunning landing pages and web apps with Nyx UI — 40+ React + Tailwind components and templates, powered by Motion for smooth animations.",
    ogDescription:
      "The most comprehensive React UI library for Next.js. 40+ modern components built with Tailwind CSS and Motion. Start building beautiful interfaces today.",
    twitterDescription:
      "40+ modern React components built with Tailwind CSS and Motion. The ultimate UI library for modern Next.js applications.",
  },
} as const;
