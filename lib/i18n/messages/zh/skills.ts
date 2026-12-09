import type { Messages } from "../index";

export const skills: Messages["skills"] = {
  index: {
    meta: {
      title:
        "Claude Code 与 AI Agent 的 UI 技能（{total} 个 SKILL.md，{freeCount} 个免费）",
      description:
        "{total} 个 UI 技能，教 Claude Code、Grok Build 和 Codex 设计精致的前端 UI：动效、玻璃拟态、深色模式、字体排版、表单等。{freeCount} 个免费，一行命令即可安装。",
    },
    listItemName: "{title} 技能",
    hero: {
      eyebrow: "面向 AI Agent 的 UI 技能",
      titleLead: "用 UI 技能，让你的 Agent 拥有",
      titleAccent: "品味。",
      intro:
        "{count} 个 UI 技能，你的编程 Agent 会在任务需要时自动加载：动效、玻璃拟态、深色模式、字体、配色、布局、表单等，每个都附带实时演示。其中 {freeCount} 个现在即可免费安装，其余包含在 Nyx UI Pro 中。只需一条命令，你的 Agent 就不再产出千篇一律的默认 UI。",
    },
    howItWorks: {
      heading: "技能如何工作",
      p1Before: "一个技能就是一个包含 ",
      p1After:
        " 文件的文件夹。顶部的简短描述告诉 Agent 何时使用它，正文只有在需要时才会加载，所以技能在用到之前不占任何开销。",
      p2Before: "Claude Code 会从项目中的 ",
      p2Middle: " 或适用于所有项目的 ",
      p2AfterPersonal:
        " 读取技能。其他 Agent 也可以把同一个文件当作普通指令来读：把它粘贴到 Grok Build 或你的 ",
      p2End: " 中即可。",
    },
    faqHeading: "常见问题",
    faq: {
      whatAreUiSkills: {
        question: "什么是 UI 技能？",
        answer:
          "UI 技能是一些 SKILL.md 文件，教 AI 编程 Agent 如何把界面设计好、实现好：精确的动效时长、对比度、阴影层叠、布局规则以及前后对比代码。安装后，你的 Agent 每次构建 UI 时都会应用它。",
      },
      whatAreClaudeSkills: {
        question: "什么是 Claude Code 技能？",
        answer:
          "技能是一个包含 SKILL.md 文件的文件夹：一段简短描述告诉 Agent 何时使用它，具体指令只在任务匹配时才会加载。Claude Code 会从项目中的 .claude/skills 或适用于所有项目的 ~/.claude/skills 读取技能。",
      },
      howToInstall: {
        question: "如何安装技能？",
        answer:
          "打开任意技能，复制它的一行命令，例如 curl -fsSL nyxui.com/i/glassmorphism | sh。它会写入 .claude/skills/<name>/SKILL.md，下次任务需要时你的 Agent 就会使用它。",
      },
      otherAgents: {
        question: "这些技能能用于 Grok Build、Codex 或 Windsurf 吗？",
        answer:
          "可以。每个技能都是普通的 Markdown。Claude Code 原生加载；其他编程 Agent 可以通过各自的 rules 或 AGENTS.md 读取同一个文件。",
      },
      whichFree: {
        question: "哪些技能是免费的？",
        answer:
          "{freeCount} 个技能无需账号即可免费阅读和安装：{list}。其余包含在 Nyx UI Pro 中。",
      },
      difference: {
        question: "它们和普通提示词或 rules 文件有什么不同？",
        answer:
          "每个技能都足够具体：精确的时长、缓动曲线、对比度、阴影层叠和前后对比代码，外加一份 Agent 收尾前逐项核对的清单。每个技能都有效果的实时演示。",
      },
    },
    cta: {
      text: "技能与本身就遵循这些规范的组件搭配，效果最佳。",
      button: "浏览组件",
    },
  },

  gallery: {
    ariaLabel: "技能",
    filterAriaLabel: "按分类筛选技能",
    filters: {
      all: "全部",
      free: "免费",
      motion: "动效",
      visual: "视觉",
      productUi: "产品 UI",
    },
    freeBadge: "免费",
    proBadge: "Pro 技能",
  },

  detail: {
    notFoundTitle: "未找到该技能",
    breadcrumb: {
      home: "Nyx UI",
      skills: "UI 技能",
    },
    allSkills: "全部技能",
    eyebrow: "UI 技能 {number}",
    freeBadge: "免费",
    proBadge: "Pro",
    whatsInside: "包含内容",
    faqHeading: "{title} 技能常见问题",
    relatedHeading: "相关技能",
    moreSkillsAriaLabel: "更多技能",
    previous: "上一个",
    next: "下一个",
  },

  seo: {
    nameWithUi: "{title} UI 技能",
    nameWithoutUi: "{title} 技能",
    titleFree: "适用于 Claude Code 的{name}（免费）",
    titlePro: "适用于 Claude Code 与 AI Agent 的{name}",
    descriptionTailFree: "免费 Claude Code 技能，附实时演示。",
    descriptionTailPro: "Claude Code 技能，附实时演示。",
    articleName: "{title} 技能",
    faq: {
      whatQuestion: "{title} 技能有什么用？",
      whenQuestion: "我的 Agent 什么时候会使用 {title} 技能？",
      installQuestion: "如何安装 {title} 技能？",
      installAnswerFree:
        "在项目中运行 {command}。它会把文件保存到 {path}，任务匹配时 Claude Code 会自动加载。在 sh 后加上 -s -- -g 即可为所有项目安装。",
      installAnswerPro:
        "使用你的 Nyx UI Pro 邮箱登录，然后从本页复制一行安装命令。它会把文件保存到 {path}，任务匹配时 Claude Code 会自动加载。",
      agentsQuestion: "它能用于 Grok Build、Codex 和其他编程 Agent 吗？",
      agentsAnswer:
        "可以。技能就是一个普通的 Markdown 文件。Claude Code 会从 .claude/skills 原生读取；其他 Agent 可以通过各自的 rules 或 AGENTS.md 使用同一个文件。",
      freeQuestion: "{title} 技能免费吗？",
      freeAnswerFree: "免费。无需账号即可阅读、复制和安装。",
      freeAnswerPro:
        "它属于 Nyx UI Pro，Pro 可解锁全部 {total} 个 Agent 技能以及 Pro 组件和区块。部分技能可免费试用。",
    },
  },

  install: {
    scopes: {
      project: {
        label: "项目",
        hint: "提交到仓库，整个团队都能用。",
      },
      personal: {
        label: "个人",
        hint: "在本机的所有项目中可用。",
      },
    },
    scopeAriaLabel: "安装范围",
    savesTo: "保存到 {path}。",
    copyFileAriaLabel: "复制 SKILL.md 内容",
    copyFileTitle: "复制 SKILL.md",
    downloadAriaLabel: "下载 SKILL.md",
    downloadTitle: "下载 SKILL.md",
    proOnly: "仅限 Pro",
    copyCommandAriaLabel: "复制安装命令",
    copyCommandTitle: "复制安装命令",
    tokenExpiryTitle: "复制后 10 分钟内有效",
    proButton: "Pro",
    loadFailed: "无法加载你的安装命令。",
    noPlan: "{email} 没有有效的 Pro 方案。",
    includedWithPro: "包含在 Nyx UI Pro 中。",
    tryAgain: "重试",
    getPro: "获取 Pro",
  },

  body: {
    loading: "正在加载技能",
    loadError: "无法加载该技能。",
    tryAgain: "重试",
    lockedTitle: "完整技能内容属于 Pro",
    lockedNoPlan:
      "{email} 没有有效的 Pro 方案。用这个邮箱购买后，技能会立即在此解锁。",
    lockedSignedOut:
      "{sections} 个章节的规则、数值和前后对比示例，外加为你的 Agent 准备的一行安装命令。",
    getPro: "获取 Nyx UI Pro",
    signIn: "已有 Pro？登录",
  },

  toc: {
    heading: "本页内容",
  },

  example: {
    eyebrow: "实时演示",
    headingCompare: "看看区别",
    headingShowcase: "看看实际效果",
    pause: "暂停",
    play: "播放",
    resetZoom: "重置缩放",
    zoomEdge: "放大边缘",
    withoutSkill: "未使用技能",
    withSkill: "使用技能",
  },

  ogImage: {
    brand: "Nyx UI · Agent 技能",
    fallbackTitle: "Agent 技能",
    fallbackSummary: "为编程 Agent 打造的前端工艺。",
    freeBadge: "免费技能",
    proBadge: "★ Pro 技能",
  },
};
