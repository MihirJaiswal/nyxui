import type { Messages } from "../index";

export const global: Messages["global"] = {
  nav: {
    components: "组件",
    playground: "演练场",
    blocks: "区块",
    templates: "模板",
    skills: "技能",
    pricing: "定价",
  },
  navbar: {
    search: "搜索",
    toggleTheme: "切换主题",
    getPro: "获取 Pro",
  },
  mobileNav: {
    openMenu: "打开菜单",
    navigation: "导航",
    components: "组件",
  },
  account: {
    login: "登录",
    accountMenu: "账户菜单",
    lifetimePro: "终身版 Pro",
    annualPro: "年度版 Pro",
    proBadge: "Pro",
    signedIn: "已登录",
    freePlan: "免费版",
    manageBilling: "管理账单",
    getProAccess: "获取 Pro 权限",
    signOut: "退出登录",
  },
  banner: {
    introducing: "全新推出",
    tagline: "—— 现代化组件，轻松打造惊艳网站。",
  },
  commandPalette: {
    dialogTitle: "搜索 Nyx UI",
    placeholder: "搜索页面、组件、区块……",
    noResults: "未找到结果",
    noResultsHint: "试试组件名称、标签或页面。",
    sections: {
      pages: "页面",
      components: "组件",
      blocks: "区块",
      templates: "模板",
    },
    pages: {
      home: { title: "首页", description: "前往首页" },
      components: {
        title: "组件",
        description: "浏览所有组件",
      },
      blocks: {
        title: "区块",
        description: "浏览页面区块",
      },
      templates: { title: "模板", description: "浏览模板" },
      skills: { title: "技能", description: "面向前端 UI 的 Agent 技能" },
      playground: {
        title: "演练场",
        description: "自定义组件并复制代码",
      },
      docs: { title: "文档", description: "阅读文档" },
    },
  },
  footer: {
    siteFooter: "网站页脚",
    homeLink: "nyxui — 首页",
    tagline: "为开发者打造的现代组件、区块与模板。复制、粘贴、上线。",
    builtBy: "作者",
    alsoBy: "Mihir 的其他作品：",
    socialLinks: "社交媒体链接",
    groupLinks: "{title}链接",
    copyright: "© {year} nyxui — Mihir Jaiswal。保留所有权利。",
    motto: "复制 · 粘贴 · 上线",
    viewAll: "查看全部",
    groups: {
      components: "组件",
      blocks: "区块",
      library: "资源库",
      categories: "分类",
    },
    blocks: {
      hero: "Hero 区块",
      navigation: "导航栏",
      feature: "功能介绍区块",
      bento: "Bento 网格",
      interactions: "交互",
      logoCloud: "Logo 墙",
      mockups: "样机",
      pricing: "定价",
      footer: "页脚",
    },
    library: {
      components: "组件",
      blocks: "区块",
      templates: "模板",
      playground: "演练场",
      skills: "Agent 技能",
      categories: "分类",
      docs: "文档",
      pro: "Pro",
      designEngineering: "设计工程",
      sponsor: "赞助",
    },
    categories: {
      cards: "卡片",
      animation: "动画",
      typography: "文字排版",
      interactive: "交互",
      effects: "特效",
      loaders: "加载动画",
      logos: "Logo",
      backgrounds: "背景",
      media: "媒体",
    },
  },
  proUpsell: {
    close: "关闭",
    title: "用 Nyx UI Pro 更快构建",
    description: "高级区块、模板与设计模式。复制、粘贴、上线。",
    explore: "了解 Pro",
  },
  proCta: {
    title: "用 nyxui Pro 更快上线",
    description:
      "高级区块、页面模板和可直接用于生产的页面版块——复制、粘贴、上线。",
    button: "获取终身访问权限",
    note: "一次购买 · 无需订阅",
  },
  errorBoundary: {
    title: "出错了",
    fallbackMessage: "发生了意外错误",
    reset: "重置",
  },
  notFound: {
    metaTitle: "页面未找到",
    title: "页面未找到",
    description: "你访问的链接已失效，或页面已被移动。不妨试试下面这些：",
    backHome: "返回首页",
    destinations: {
      components: {
        label: "浏览组件",
        hint: "40+ 个 React 动画组件",
      },
      blocks: {
        label: "浏览区块",
        hint: "Hero 区块、Bento 网格、导航栏",
      },
      playground: {
        label: "打开演练场",
        hint: "实时调整 props 试用组件",
      },
      docs: { label: "阅读文档", hint: "安装、定制、上线" },
    },
  },
  meta: {
    title: "Nyx UI — React 动画组件库",
    description:
      "用 Nyx UI 打造惊艳的落地页和 Web 应用——40+ 个 React + Tailwind 组件与模板，基于 Motion 实现流畅动画。",
    ogDescription:
      "面向 Next.js 的全能 React UI 组件库。40+ 个基于 Tailwind CSS 和 Motion 构建的现代组件，立即开始打造精美界面。",
    twitterDescription:
      "40+ 个基于 Tailwind CSS 和 Motion 构建的现代 React 组件，为现代 Next.js 应用打造的 React UI 组件库。",
  },
};
