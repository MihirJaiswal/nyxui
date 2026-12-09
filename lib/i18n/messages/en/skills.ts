/** English strings for the skills area. See ../en.ts. */
export const skills = {
  /** The /skills index page. */
  index: {
    meta: {
      title:
        "UI Skills for Claude Code & AI Agents ({total} SKILL.md, {freeCount} Free)",
      description:
        "{total} UI skills that teach Claude Code, Grok Build and Codex to design polished frontend UI: motion, glassmorphism, dark mode, typography, forms and more. {freeCount} free, one-line install.",
    },
    // JSON-LD list item name, e.g. "Glassmorphism skill".
    listItemName: "{title} skill",
    hero: {
      eyebrow: "UI skills for AI agents",
      // Rendered as "{titleLead} {titleAccent}", the accent in a script face.
      titleLead: "UI skills that give your agent",
      titleAccent: "taste.",
      intro:
        "{count} UI skills your coding agent loads when a task calls for them: motion, glassmorphism, dark mode, type, color, layout, forms and more, each with a live demo. {freeCount} are free to install today; the rest come with Nyx UI Pro. One command, and your agent stops shipping default-looking UI.",
    },
    howItWorks: {
      heading: "How skills work",
      // Paragraph 1 is "{p1Before}<code>SKILL.md</code>{p1After}".
      p1Before: "A skill is a folder with a ",
      p1After:
        " file. The short description at the top tells the agent when to use it, and the body gets loaded only when it does, so skills cost nothing until they're needed.",
      // Paragraph 2 interleaves three <code> paths:
      // "{p2Before}<code>.claude/skills/</code>{p2Middle}<code>~/.claude/skills/</code>{p2AfterPersonal}<code>AGENTS.md</code>{p2End}".
      p2Before: "Claude Code picks up skills from ",
      p2Middle: " in your project or ",
      p2AfterPersonal:
        " for every project. Other agents can read the same file as plain instructions: paste it into Grok Build or your ",
      p2End: ".",
    },
    faqHeading: "Questions",
    faq: {
      whatAreUiSkills: {
        question: "What are UI skills?",
        answer:
          "UI skills are SKILL.md files that teach an AI coding agent how to design and build interfaces well: exact motion timings, contrast ratios, shadow stacks, layout rules and before/after code. Install one and your agent applies it whenever it builds UI.",
      },
      whatAreClaudeSkills: {
        question: "What are Claude Code skills?",
        answer:
          "A skill is a folder with a SKILL.md file: a short description that tells the agent when to use it, and instructions it loads only when a task matches. Claude Code picks skills up from .claude/skills in your project or ~/.claude/skills for every project.",
      },
      howToInstall: {
        question: "How do I install a skill?",
        answer:
          "Open any skill and copy its one-line command, for example curl -fsSL nyxui.com/i/glassmorphism | sh. It writes .claude/skills/<name>/SKILL.md, and your agent uses it the next time a task calls for it.",
      },
      otherAgents: {
        question: "Do these skills work with Grok Build, Codex or Windsurf?",
        answer:
          "Yes. Each skill is plain Markdown. Claude Code loads it natively; other coding agents can read the same file through their rules or AGENTS.md.",
      },
      whichFree: {
        question: "Which skills are free?",
        // {list} is a comma-separated list of skill titles.
        answer:
          "{freeCount} skills are free to read and install with no account: {list}. The rest come with Nyx UI Pro.",
      },
      difference: {
        question: "What makes these different from a prompt or a rules file?",
        answer:
          "Each skill is specific: exact durations, easing curves, contrast ratios, shadow stacks and before/after code, plus a checklist the agent runs before it finishes. Every one has a live demo of the result.",
      },
    },
    cta: {
      text: "Skills pair best with components that already follow them.",
      button: "Browse components",
    },
  },

  /** Filterable grid on the index page. */
  gallery: {
    ariaLabel: "Skills",
    filterAriaLabel: "Filter skills by category",
    // Filter tab labels.
    filters: {
      all: "All",
      free: "Free",
      motion: "Motion",
      visual: "Visual",
      productUi: "Product UI",
    },
    freeBadge: "Free",
    proBadge: "Pro skill",
  },

  /** A single skill page. */
  detail: {
    notFoundTitle: "Skill Not Found",
    breadcrumb: {
      home: "Nyx UI",
      skills: "UI Skills",
    },
    allSkills: "All skills",
    // Eyebrow above the title, e.g. "UI skill 07".
    eyebrow: "UI skill {number}",
    freeBadge: "Free",
    proBadge: "Pro",
    whatsInside: "What's inside",
    // e.g. "Glassmorphism skill FAQ".
    faqHeading: "{title} skill FAQ",
    relatedHeading: "Related skills",
    moreSkillsAriaLabel: "More skills",
    previous: "Previous",
    next: "Next",
  },

  /** Titles, descriptions and FAQ built around a skill's title (lib/skills.ts). */
  seo: {
    // Used when the title has no "UI" in it, e.g. "Glassmorphism UI Skill".
    nameWithUi: "{title} UI Skill",
    // Used when the title already contains "UI", e.g. "UI Review Skill".
    nameWithoutUi: "{title} Skill",
    titleFree: "{name} for Claude Code (Free)",
    titlePro: "{name} for Claude Code & AI Agents",
    descriptionTailFree: "Free Claude Code skill with a live demo.",
    descriptionTailPro: "Claude Code skill with a live demo.",
    // JSON-LD article name, e.g. "Glassmorphism skill".
    articleName: "{title} skill",
    faq: {
      whatQuestion: "What does the {title} skill do?",
      whenQuestion: "When does my agent use the {title} skill?",
      installQuestion: "How do I install the {title} skill?",
      // {command} is the curl install command; {path} the file it writes.
      installAnswerFree:
        "Run {command} in your project. It saves the file to {path}, and Claude Code loads it automatically whenever a task matches. Add -s -- -g after sh to install it for every project.",
      installAnswerPro:
        "Sign in with your Nyx UI Pro email and copy the one-line install command from this page. It saves the file to {path}, and Claude Code loads it automatically whenever a task matches.",
      agentsQuestion:
        "Does it work with Grok Build, Codex and other coding agents?",
      agentsAnswer:
        "Yes. A skill is a plain Markdown file. Claude Code reads it natively from .claude/skills; other agents can use the same file through their rules or AGENTS.md.",
      freeQuestion: "Is the {title} skill free?",
      freeAnswerFree:
        "Yes. It is free to read, copy and install, with no account needed.",
      freeAnswerPro:
        "It is part of Nyx UI Pro, which unlocks all {total} agent skills plus the Pro components and blocks. A few skills are free to try.",
    },
  },

  /** Install bar on a skill page. */
  install: {
    scopes: {
      project: {
        label: "Project",
        hint: "Commit it and your whole team gets it.",
      },
      personal: {
        label: "Personal",
        hint: "Available in every project on this machine.",
      },
    },
    scopeAriaLabel: "Install scope",
    // Tooltip on a scope tab / the command, e.g. "Saves to .claude/skills/x/SKILL.md."
    savesTo: "Saves to {path}.",
    copyFileAriaLabel: "Copy SKILL.md contents",
    copyFileTitle: "Copy SKILL.md",
    downloadAriaLabel: "Download SKILL.md",
    downloadTitle: "Download SKILL.md",
    proOnly: "Pro only",
    copyCommandAriaLabel: "Copy install command",
    copyCommandTitle: "Copy install command",
    tokenExpiryTitle: "Works for 10 minutes once copied",
    proButton: "Pro",
    loadFailed: "Couldn't load your install command.",
    noPlan: "{email} has no active plan.",
    includedWithPro: "Included with Nyx UI Pro.",
    tryAgain: "Try again",
    getPro: "Get Pro",
  },

  /** Locked/loading body of a Pro skill. */
  body: {
    loading: "Loading skill",
    loadError: "Couldn't load the skill.",
    tryAgain: "Try again",
    lockedTitle: "The full skill is part of Pro",
    lockedNoPlan:
      "{email} doesn't have an active plan. Buy with this email and the skill unlocks here instantly.",
    lockedSignedOut:
      "{sections} sections of rules, numbers and before/after examples, plus the one-line install for your agent.",
    getPro: "Get Nyx UI Pro",
    signIn: "Already have Pro? Sign in",
  },

  /** "On this page" rail. */
  toc: {
    heading: "On this page",
  },

  /** Live before/after demo frame. */
  example: {
    eyebrow: "Live demo",
    headingCompare: "See the difference",
    headingShowcase: "See it in action",
    pause: "Pause",
    play: "Play",
    resetZoom: "Reset zoom",
    zoomEdge: "Zoom edge",
    withoutSkill: "Without skill",
    withSkill: "With skill",
  },

  /** Social card text (opengraph-image). */
  ogImage: {
    brand: "Nyx UI · Agent Skills",
    fallbackTitle: "Agent Skills",
    fallbackSummary: "Frontend craft for coding agents.",
    freeBadge: "Free skill",
    proBadge: "★ Pro skill",
  },
} as const;
