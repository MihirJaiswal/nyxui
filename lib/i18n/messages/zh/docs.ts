import type { Messages } from "../index";

export const docs: Messages["docs"] = {
  meta: {
    components: {
      title: "组件",
      description:
        "浏览 {count} 个精品 React UI 组件。基于 TypeScript、Tailwind CSS 和 Motion 构建。使用 Nyx UI 组件库，复制、粘贴，更快上线。",
      jsonLdName: "Nyx UI 组件",
      jsonLdDescription: "{count} 个适用于 Next.js 应用的 React UI 组件",
      jsonLdListName: "React 组件",
    },
    blocks: {
      title: "区块",
      description:
        "浏览 {count} 个现代 React UI 区块。Hero、页脚、CTA 等完整页面区块，基于 TypeScript、Tailwind CSS 和 Motion 构建。",
      jsonLdName: "Nyx UI 区块",
      jsonLdDescription: "{count} 个适用于 Next.js 应用的 React UI 页面区块",
      jsonLdListName: "React 页面区块",
    },
    componentPage: {
      notFoundTitle: "未找到组件",
      notFoundDescription: "找不到你请求的组件。",
      title: "{title} 组件 - React 与 Next.js",
      fallbackDescription: "适用于 React 和 Next.js 应用的 {title} 组件。",
      descriptionSuffix:
        "基于 Tailwind CSS、TypeScript 和 Motion 构建，属于 Nyx UI 组件库。免费使用，可定制，无障碍友好。",
      ogTitle: "{title} - React 组件 | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "未找到模板",
      notFoundDescription: "找不到你请求的模板。",
      title: "{title} 模板 - React 与 Next.js",
      fallbackDescription: "适用于 React 和 Next.js 应用的 {title} 模板。",
      descriptionSuffix:
        "基于 Tailwind CSS、TypeScript 和 Motion 构建，来自 Nyx UI 的专业模板。免费使用，可定制，可直接用于生产。",
      ogTitle: "{title} - React 模板 | Nyx UI",
      ogSiteName: "Nyx UI 模板",
    },
    blockPage: {
      notFoundTitle: "未找到区块",
      title: "{title} - Nyx UI 区块",
    },
    category: {
      fallbackCategory: "分类",
      title: "{category} 组件",
      description:
        "探索 Nyx UI 的 {category} React UI 组件。基于 TypeScript、Tailwind CSS 和 Motion 构建，适用于 Next.js 应用。",
      fallbackDescription: "按分类浏览 Nyx UI 的 React UI 组件。",
    },
    blockCategory: {
      title: "{category} 区块",
      description:
        "探索 Nyx UI 的 {category} React UI 区块。基于 TypeScript、Tailwind CSS 和 Motion 构建，适用于 Next.js 应用。",
    },
    docs: {
      title: "文档",
      description:
        "Nyx UI 完整文档——一套精品的响应式、无障碍 React 组件，基于 Tailwind CSS、Motion 和 TypeScript 构建，适用于现代 Next.js 应用。",
      ogSiteName: "Nyx UI 文档",
      ogTitle: "Nyx UI - 适用于 Next.js 的精美 React 组件",
      ogDescription:
        "基于 Tailwind CSS、Motion 和 TypeScript 构建的 Next.js 现代 UI 组件，轻松打造惊艳的用户界面。",
      ogImageAlt: "Nyx UI 组件库预览",
      twitterTitle: "Nyx UI - 现代 React 组件库",
      twitterDescription:
        "发现基于 Tailwind CSS、Motion 和 TypeScript 构建、适用于 Next.js 应用的精美 UI 组件。",
    },
    playground: {
      title: "组件演练场",
      description:
        "可交互的演练场，用于定制和编辑 React 组件。实时预览，实时生成代码。",
      ogTitle: "Nyx UI 组件演练场",
      ogDescription: "可交互的演练场，实时预览，定制和编辑 React 组件。",
      ogImageAlt: "Nyx UI 组件演练场",
      twitterDescription: "可交互的演练场，实时预览，定制 React 组件。",
    },
    designEngineering: {
      title: "设计工程",
      description: "什么是设计工程，它为什么重要，以及 Nyx UI 如何围绕它构建。",
      ogTitle: "Nyx UI 的设计工程",
      ogDescription:
        "什么是设计工程，它为什么重要，以及它如何融入每一个 Nyx UI 组件。",
    },
  },

  breadcrumbs: {
    ariaLabel: "面包屑导航",
    components: "组件",
    blocks: "区块",
    templates: "模板",
  },

  componentPage: {
    openInPlayground: "在演练场中打开",
  },

  templatePage: {
    liveDemo: "在线演示",
    sourceCode: "源代码",
    freeTag: "免费",
    download: "免费下载",
    preview: "在线预览",
    pagesHeading: "页面",
    featuresHeading: "包含内容",
    setupHeading: "使用步骤",
    stackHeading: "技术栈",
    ctaText:
      "用 Nyx UI 组件打造你的专属版本：带动画、可直接复制粘贴，而且免费。",
    ctaButton: "浏览组件",
  },

  category: {
    notFound: "未找到该分类。",
    countOne: "{count} 个组件",
    countOther: "{count} 个组件",
    noComponents: "该分类下暂无组件。",
    noBlocks: "暂无 {category} 区块。",
  },

  docPageHeader: {
    by: "作者",
    updated: "更新于",
    docs: "文档",
    apiReference: "API 参考",
  },

  toc: {
    onThisPage: "本页内容",
    feedback: "反馈",
    reportIssue: "报告问题",
    requestComponent: "请求新组件",
  },

  related: {
    components: "相关组件",
    blocks: "相关区块",
  },

  sidebar: {
    gettingStarted: "快速开始",
    expand: "展开侧边栏",
    collapse: "收起侧边栏",
  },

  preview: {
    preview: "预览",
    code: "代码",
    replay: "重播",
    fullScreen: "全屏",
    openFullScreen: "全屏打开",
    moreOptions: "更多选项",
    loading: "加载中â¦",
    pro: "Pro",
    openInV0: "在 v0 中打开",
    notFoundBefore: "组件",
    notFoundAfter: "在 registry 中不存在。",
  },

  code: {
    copy: "复制",
    copied: "已复制",
    files: "文件",
    viewCode: "查看代码",
    expand: "展开",
    collapse: "收起",
    command: "命令",
  },

  proBadge: {
    label: "Pro 区块",
    tooltip: "Pro 组件",
  },

  proGate: {
    title: "解锁完整组件库",
    description:
      "获取所有 Pro 区块、组件和插画，以及可直接用于生产的 Next.js + Tailwind 模板。",
    cta: "获取完整权限",
    signIn: "已购买？登录",
    noPlan:
      "{email} 还没有有效的 Pro 方案。用这个邮箱购买后，代码会立即在此解锁。",
    loadError: "无法加载源代码。",
    tryAgain: "重试",
  },

  repoDownload: {
    error: "下载时出错，请重试。",
    downloading: "下载中",
    freeDownload: "免费下载",
    buyNow: "立即购买",
  },

  designEngineering: {
    eyebrow: "设计工程",
    titleLine1: "设计与代码，",
    titleLead: "本是",
    titleAccent: "一体。",
    intro:
      "为什么最用心的界面，往往出自既懂设计又会写代码的人之手；以及这种思维如何塑造了 Nyx UI 的每一个组件。",
    sections: [
      {
        heading: "什么是设计工程",
        body: [
          "当同一个人既负责设计稿、又负责把它真正上线的代码时，就有了设计工程。设计工程师以系统的方式思考——间距体系、动效曲线、状态机——然后亲手写出真正的 UI，而不是把一张效果图交给别人去实现。",
          "这门学科位于 Figma 的终点与浏览器的起点之间。这片领域过去无人认领：设计师交付文件，工程师交付功能，而夹在中间的一切——悬停状态、缓动、对话框落定的方式——都由碰巧接到工单的人来决定。",
          "头衔是新的，工作却不新。多年来，人们一直以 UX 工程、创意开发、原型设计等名义做着这件事，却往往既不被看见，也拿不到相应的报酬。称之为设计工程，只是让这份工作足够显眼，值得专门招人来做。",
        ],
      },
      {
        heading: "为什么它很重要",
        body: [
          "大多数 UI 债务都是翻译债务。设计稿规定了 24px 的间距，以及菜单展开时的某种手感。在交接的某个环节，它变成了 mt-4 和一个默认补间动画。一个页面还扛得住，整个产品就扛不住了。",
          "一个决策离做出它的人越远，丢失的部分就越多。设计工程把这段距离缩短为零：选定缓动曲线的人，就是写下过渡动画的人，所以在通往生产环境的路上，没有任何东西在上线途中被打折扣。",
          "此外还有速度上的理由。用真实代码构建的原型，能回答静态设计稿回答不了的问题：在 60fps 下感觉对不对？面对真实数据能否撑住？动效遇上真实内容是否依然成立？以这种方式做原型的团队学得更快，因为他们测试的就是真东西。",
        ],
      },
      {
        heading: "Nyx UI 如何围绕它构建",
        body: [
          "这个组件库中的每个组件都是设计与开发同步完成的。当你把一个组件复制进应用时，这些决策也会随代码一起到来。",
          "这意味着你不是从一张满是默认值的白纸开始。你拿到的组件已经有了自己的主张，小细节都已打磨到位，不同状态也能协同工作。",
          "当然，你想改什么都可以。区别在于，你是在一个经过深思熟虑的基础上构建，而不必事事从零决定。你从一个已经手感很好的东西出发，再把它变成你自己的。",
          "这正是这个组件库背后的理念。设计和工程不被当作彼此分离的两层。每个组件都兼顾两者，因此它看起来对、用起来对，也能在真实产品中稳定工作。",
        ],
      },
    ],
    footerCta: "看看设计工程的实践",
    browseComponents: "浏览组件",
  },

  playground: {
    heading: "演练场",
    loading: "正在加载演练场â¦",
    preview: "预览",
    code: "代码",
    props: "Props",
    loadingComponent: "正在加载组件â¦",
    importMissingTitle: "缺少组件导入",
    importMissingBody: "{name} 已注册，但没有对应的演练场加载器。",
    refresh: "刷新组件",
    fullCode: "完整代码",
    codeVariant: "代码形式",
    copyCode: "复制代码",
    copied: "已复制",
    searchComponents: "搜索组件â¦",
    componentsHeading: "组件",
    noComponents: "未找到组件",
    copyLink: "复制演练场链接",
    resetAll: "重置所有 props",
    searchProps: "搜索 propsâ¦",
    clearSearch: "清除搜索",
    resetProp: "重置 {label}",
    noPropsMatch: "没有匹配的 props。",
    enabled: "已启用",
    disabled: "已禁用",
    classNamesPlaceholder: "例如 text-rose-300 font-bold",
    enterValue: "输入 {label}â¦",
    colorN: "颜色 {n}",
    colorValue: "颜色值",
    codeEditor: "代码编辑器",
    itemN: "第 {n} 项",
    addItem: "添加条目",
    nullHint: "null — 在高级 JSON 中编辑",
    advancedJson: "高级 JSON",
    remove: "移除 {label}",
    itemsOne: "{count} 项",
    itemsOther: "{count} 项",
    fieldsOne: "{count} 个字段",
    fieldsOther: "{count} 个字段",
    jsonMustBeContainer: "JSON 数据必须是对象或数组。",
    invalidJson: "无效的 JSON",
  },
};
