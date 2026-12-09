/** English strings for the pro area. See ../en.ts. */
export const pro = {
  page: {
    meta: {
      title: "nyxui Pro — Premium React blocks & templates",
      description:
        "Get all {count} premium nyxui blocks, sections and animated illustrations plus full Next.js + Tailwind templates. Annual or lifetime.",
    },
    hero: {
      eyebrow: "nyxui pro",
      // Heading is split: "Everything you need to build" / line break / "modern interfaces" + handwritten accent "faster."
      titleLine1: "Everything you need to build",
      titleLine2: "modern interfaces",
      titleAccent: "faster.",
      intro:
        "Templates, blocks and animated components, production-ready, and yours to copy the moment you sign in.",
    },
    faq: {
      eyebrow: "Questions",
      accessQ: "How do I get access after paying?",
      accessA:
        "Sign in with Google using the same email you checked out with. Every Pro component unlocks across the docs — just copy the code. Nothing to install or configure.",
      plansQ: "What's the difference between annual and lifetime?",
      plansA:
        "Annual gives you everything for a year, including anything released in that year. Lifetime is a one-time payment that never expires and includes every future addition.",
      clientWorkQ: "Can I use it in client work?",
      clientWorkA:
        "Yes. One license covers unlimited personal and commercial projects. You just can't resell the components themselves as a competing library.",
      paymentQ: "What payment methods work?",
      paymentA:
        "Checkout runs on Polar, which accepts all major cards plus regional methods, and handles VAT and sales tax automatically wherever you are.",
    },
    // Followed by the contact email address as a link.
    contact: "If you don't find what you need here, reach us at",
    cta: {
      // Heading is split: "Stop rebuilding the same" / line break / "landing page" + handwritten accent "every time."
      titleLine1: "Stop rebuilding the same",
      titleLine2: "landing page",
      titleAccent: "every time.",
      browseBlocks: "Browse blocks",
    },
  },
  signIn: {
    // Followed by a button labelled signIn.button.
    prompt: "Already bought, or want checkout pre-filled?",
    button: "Sign in first.",
    signingIn: "Signing in…",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Pay once, build faster.",
    bestValue: "Best value",
    // Discount badge on a plan card, e.g. "17% off".
    percentOff: "{percent}% off",
    checkoutPending: "Checkout is being set up.",
    // Footer under paid plans when signed in; followed by the user's email.
    billingTo: "Billing to",
    accessTiedToEmail: "Access tied to your checkout email",
    noSignInRequired: "No sign-in required",
    browseFree: "Browse free components",
    plans: {
      free: {
        name: "Free",
        cadence: "forever",
        blurb: "The open-source core. No account needed.",
      },
      lifetime: {
        name: "Lifetime",
        cadence: "one-time",
        blurb: "Pay once, including everything added later.",
        cta: "Get lifetime",
      },
      annual: {
        name: "Annual",
        cadence: "per year",
        blurb: "Everything, renewed yearly. Cancel any time.",
        cta: "Get annual",
      },
    },
    features: {
      everything: "Every Pro block, component & template",
      source: "Full TypeScript source, CLI or copy-paste",
      releases: "New releases included",
      license: "Unlimited personal & commercial projects",
    },
    freeFeatures: {
      count: "40+ free animated components",
      install: "CLI install or copy-paste",
      license: "MIT licensed, use anywhere",
      weekly: "Weekly additions to the free tier",
    },
    entitled: {
      eyebrow: "Your plan",
      // Heading is "You already have" + handwritten accent "everything."
      titleLead: "You already have",
      titleAccent: "everything.",
      lifetime: "Lifetime access",
      annual: "Annual plan",
      // Sentence: "{plan}, active on {email}. Every Pro component..." — the email is highlighted.
      activeOn: "{plan}, active on",
      unlocked:
        ". Every Pro component is unlocked — open one and the code is right there.",
      browseBlocks: "Browse Pro blocks",
      manageBilling: "Manage billing",
    },
  },
  ctaMockup: {
    proBlock: "Pro block",
    unlocked: "Unlocked",
  },
  sponsor: {
    meta: {
      title: "Sponsor Nyx UI — Put your logo in front of React developers",
      description:
        "Sponsor Nyx UI and reach the React, Next.js and TypeScript developers who copy its animated components straight into production. Five fixed slots, homepage + every component page, month to month.",
    },
    hero: {
      eyebrow: "Sponsor",
      slotsOpen: "{open} of {total} slots open",
      title: "Reach developers while they build.",
      intro:
        "Put your logo in front of the React, Next.js and TypeScript developers who use Nyx UI. It sits above the fold on the homepage and below every component page, where people pick what to build with.",
      getInTouch: "Get in touch",
    },
    currentSponsors: "Current sponsors",
    kpis: {
      title: "An audience that keeps growing.",
      intro:
        "Rolling numbers from PostHog for nyxui.com. Everything shown here is the last 30 days vs. the 30 days before.",
      growing: "Growing month over month",
      pageViews: "Monthly page views",
      uniqueVisitors: "Monthly unique visitors",
      weeklyActive: "Weekly active users",
      pagesPerSession: "Pages per session",
    },
    trend: {
      title: "Monthly unique visitors",
      period: "Last 6 months",
      chartLabel: "Monthly unique visitors over the last 6 months",
      note: "3.7× growth since May — audience is still accelerating.",
      // Short month labels on the chart's x-axis.
      months: {
        may: "May",
        jun: "Jun",
        jul: "Jul",
        aug: "Aug",
        sep: "Sep",
        oct: "Oct",
      },
    },
    devices: {
      title: "Who's viewing",
      desktop: "Desktop",
      mobile: "Mobile",
      chartLabel: "Device split: {desktop}% desktop, {mobile}% mobile",
      note: "Nine in ten sessions are desktop — developers at work.",
    },
    placements: {
      title: "Two placements, one sponsorship.",
      intro:
        "Both come with every sponsorship and both link to a URL of your choice.",
      homepageWhere: "Homepage, above the fold",
      homepageDesc:
        "In the landing section, right after the install snippet. Every visitor sees it before they scroll.",
      componentsWhere: "Below components page",
      componentsDesc:
        "At the end of each component page, where developers copy code and decide what to use next.",
      fixedSlots: "{total} fixed slots, never rotated",
      surfaces: "Homepage + component pages",
      monthToMonth: "Month to month",
      live24h: "Live within 24 hours",
    },
    faq: {
      // Heading is "Common" / line break / handwritten accent "questions."
      titleLead: "Common",
      titleAccent: "questions.",
      intro: "Short answers for anyone thinking about sponsoring Nyx UI.",
      countQ: "How many sponsors run at once?",
      countA:
        "No more than {total}. Slots are fixed, not rotated, so your logo shows on every page load for the length of your sponsorship.",
      durationQ: "How long does a sponsorship last?",
      durationA:
        "Month to month. Renew for as long as you like, and stop before the next period with 30 days notice.",
      needsQ: "What do you need from me?",
      needsA:
        "A logo in SVG or high-resolution PNG with a transparent background, a destination link, and an optional one-line tagline. You go live within 24 hours.",
      pricingQ: "How do I get pricing?",
      pricingA:
        "Email {email}. I reply with current rates, open dates, and a preview of your placement.",
      impressionsQ: "Are page views guaranteed impressions?",
      impressionsA:
        "No. Treat the stats as the shape of the audience, not a rate card — what you're paying for is a fixed, un-rotated slot in front of developers actively picking components.",
    },
    cta: {
      // Heading is "Your logo" / line break / "in front of" + handwritten accent "developers."
      titleLine1: "Your logo",
      titleLine2: "in front of",
      titleAccent: "developers.",
      intro: "I reply with rates, open dates, and a preview of your placement.",
      getInTouch: "Get in touch",
      dmOnX: "Or DM on X",
    },
    preview: {
      poweredBy: "Powered by",
      yourBrand: "Your brand",
      openSlot: "Open slot",
      everyPageLoad: "Every page load",
      // Preceded by "· ".
      slots: "{total} slots",
    },
  },
} as const;
