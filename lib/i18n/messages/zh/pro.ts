import type { Messages } from "../index";

export const pro: Messages["pro"] = {
  page: {
    meta: {
      title: "nyxui Pro — 高级 React 区块与模板",
      description:
        "获取全部 {count} 个 nyxui 高级区块、页面版块和动画插画，外加完整的 Next.js + Tailwind 模板。支持年付或终身买断。",
    },
    hero: {
      eyebrow: "nyxui pro",
      titleLine1: "构建现代界面所需的一切，",
      titleLine2: "让你做得",
      titleAccent: "更快。",
      intro: "模板、区块和动画组件，开箱即可用于生产，登录后即可随意复制。",
    },
    faq: {
      eyebrow: "常见问题",
      accessQ: "付款后如何获取访问权限？",
      accessA:
        "使用结账时的同一邮箱通过 Google 登录。文档中的所有 Pro 组件都会解锁——直接复制代码即可，无需安装或配置。",
      plansQ: "年度版和终身版有什么区别？",
      plansA:
        "年度版让你在一年内使用全部内容，包括这一年内发布的所有新内容。终身版一次付费、永不过期，并包含未来新增的所有内容。",
      clientWorkQ: "可以用于客户项目吗？",
      clientWorkA:
        "可以。一个许可证即可用于无限个人和商业项目，只是不能把组件本身作为竞品组件库转售。",
      paymentQ: "支持哪些付款方式？",
      paymentA:
        "结账由 Polar 处理，支持所有主流银行卡及各地区的本地支付方式，并会根据你所在地自动处理增值税和销售税。",
    },
    contact: "如果这里没有你要找的答案，请联系我们",
    cta: {
      titleLine1: "同样的落地页，",
      titleLine2: "别再",
      titleAccent: "一遍遍重做。",
      browseBlocks: "浏览区块",
    },
  },
  signIn: {
    prompt: "已经购买，或想自动填好结账信息？",
    button: "请先登录。",
    signingIn: "正在登录…",
  },
  pricing: {
    eyebrow: "定价",
    title: "一次付费，更快构建。",
    bestValue: "最超值",
    percentOff: "省 {percent}%",
    checkoutPending: "结账功能正在配置中。",
    billingTo: "账单邮箱",
    accessTiedToEmail: "访问权限与结账邮箱绑定",
    noSignInRequired: "无需登录",
    browseFree: "浏览免费组件",
    plans: {
      free: {
        name: "免费版",
        cadence: "永久",
        blurb: "开源核心，无需账号。",
      },
      lifetime: {
        name: "终身版",
        cadence: "一次性",
        blurb: "一次付费，包含之后新增的所有内容。",
        cta: "获取终身版",
      },
      annual: {
        name: "年度版",
        cadence: "每年",
        blurb: "全部内容，按年续订，随时取消。",
        cta: "获取年度版",
      },
    },
    features: {
      everything: "所有 Pro 区块、组件和模板",
      source: "完整 TypeScript 源码，CLI 安装或复制粘贴",
      releases: "后续新品同步更新",
      license: "无限个人与商业项目",
    },
    freeFeatures: {
      count: "40+ 个免费动画组件",
      install: "CLI 安装或复制粘贴",
      license: "MIT 许可，随处可用",
      weekly: "免费版每周更新",
    },
    entitled: {
      eyebrow: "你的方案",
      titleLead: "你已经拥有",
      titleAccent: "一切。",
      lifetime: "终身访问",
      annual: "年度版",
      activeOn: "{plan}，已激活于",
      unlocked: "。所有 Pro 组件均已解锁——打开任意一个，代码就在那里。",
      browseBlocks: "浏览 Pro 区块",
      manageBilling: "管理账单",
    },
  },
  ctaMockup: {
    proBlock: "Pro 区块",
    unlocked: "已解锁",
  },
  sponsor: {
    meta: {
      title: "赞助 Nyx UI — 让你的 Logo 出现在 React 开发者面前",
      description:
        "赞助 Nyx UI，触达那些把动画组件直接复制进生产环境的 React、Next.js 和 TypeScript 开发者。固定五个席位，覆盖首页及每个组件页面，按月合作。",
    },
    hero: {
      eyebrow: "赞助",
      slotsOpen: "{total} 个席位中还剩 {open} 个",
      title: "在开发者动手构建时触达他们。",
      intro:
        "把你的 Logo 展示给使用 Nyx UI 的 React、Next.js 和 TypeScript 开发者。它位于首页首屏，以及每个组件页面底部——正是开发者挑选技术方案的地方。",
      getInTouch: "联系我们",
    },
    currentSponsors: "当前赞助商",
    kpis: {
      title: "持续增长的受众。",
      intro:
        "以下是来自 PostHog 的 nyxui.com 滚动数据，均为最近 30 天与之前 30 天的对比。",
      growing: "逐月增长",
      pageViews: "月浏览量",
      uniqueVisitors: "月独立访客",
      weeklyActive: "周活跃用户",
      pagesPerSession: "每次会话浏览页数",
    },
    trend: {
      title: "月独立访客",
      period: "最近 6 个月",
      chartLabel: "最近 6 个月的月独立访客数",
      note: "自 5 月以来增长 3.7×——受众仍在加速增长。",
      months: {
        may: "5月",
        jun: "6月",
        jul: "7月",
        aug: "8月",
        sep: "9月",
        oct: "10月",
      },
    },
    devices: {
      title: "访客设备",
      desktop: "桌面端",
      mobile: "移动端",
      chartLabel: "设备分布：桌面端 {desktop}%，移动端 {mobile}%",
      note: "九成会话来自桌面端——都是正在工作的开发者。",
    },
    placements: {
      title: "两个展示位，一份赞助。",
      intro: "每份赞助都包含这两个展示位，均可链接到你指定的 URL。",
      homepageWhere: "首页首屏",
      homepageDesc:
        "位于首页主视觉区域，紧跟在安装命令之后。每位访客在滚动之前就能看到。",
      componentsWhere: "组件页面底部",
      componentsDesc:
        "位于每个组件页面末尾，开发者在这里复制代码、决定下一步用什么。",
      fixedSlots: "{total} 个固定席位，从不轮换",
      surfaces: "首页 + 组件页面",
      monthToMonth: "按月合作",
      live24h: "24 小时内上线",
    },
    faq: {
      titleLead: "常见",
      titleAccent: "问题。",
      intro: "写给正在考虑赞助 Nyx UI 的你的简短解答。",
      countQ: "同时会有多少个赞助商？",
      countA:
        "最多 {total} 个。席位固定、不轮换，因此在赞助期内，你的 Logo 会在每次页面加载时展示。",
      durationQ: "赞助期多长？",
      durationA:
        "按月合作。想续多久都可以，如需停止，请在下个周期开始前 30 天告知。",
      needsQ: "需要我提供什么？",
      needsA:
        "一个 SVG 或高分辨率透明背景 PNG 格式的 Logo、一个目标链接，以及一句可选的标语。24 小时内即可上线。",
      pricingQ: "如何获取报价？",
      pricingA:
        "发邮件至 {email}。我会回复当前价格、可用档期以及你的展示位预览。",
      impressionsQ: "页面浏览量等于保证曝光量吗？",
      impressionsA:
        "不是。请把这些数据看作受众画像，而不是报价单——你购买的是一个固定、不轮换的席位，展示在正在积极挑选组件的开发者面前。",
    },
    cta: {
      titleLine1: "你的 Logo，",
      titleLine2: "就在",
      titleAccent: "开发者眼前。",
      intro: "我会回复价格、可用档期以及你的展示位预览。",
      getInTouch: "联系我们",
      dmOnX: "或在 X 上私信",
    },
    preview: {
      poweredBy: "赞助商",
      yourBrand: "你的品牌",
      openSlot: "空缺席位",
      everyPageLoad: "每次页面加载",
      slots: "{total} 个席位",
    },
  },
};
