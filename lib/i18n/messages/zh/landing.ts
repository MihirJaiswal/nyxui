import type { Messages } from "../index";

export const landing: Messages["landing"] = {
  hero: {
    titleLine1: "打造界面，",
    titleLine2: "让它",
    titleAccent: "活起来。",
    description:
      "开源 React 组件库，为 Next.js 提供基于 Tailwind 样式、自带动画的组件。",
    allComponents: "全部组件",
  },
  compass: {
    ariaLabel: "弧形组件罗盘。拖动旋转即可浏览。",
    previewAlt: "{name} 预览",
  },
  featureGrid: {
    openSource: "开源，免费使用",
    tryIt: "试一试",
    typeSafe: "类型安全、可定制、易上手",
    copyInstallCommand: "复制安装命令",
  },
  sponsor: {
    sponsoredBy: "赞助商",
    becomeSponsor: "成为赞助商",
    yourLogo: "你的 Logo",
  },
  bento: {
    ariaLabel: "精选组件展示",
    eyebrow: "组件合集",
    titleLine1: "设计讲基础，",
    titleLine2: "成败看",
    titleAccent: "细节。",
    description:
      "从触感十足的控件到电影级特效，每个组件都可以直接复制、微调、上线，而且不会被磨平个性。",
    glitchButton: "发布",
    pointerHeadline: "做出好 UI。",
    terminal: {
      steps: [
        "正在连接 Nyx registry…",
        "正在解析 keyboard 组件…",
        "正在安装依赖…",
        "正在写入组件文件…",
        "正在更新导入…",
      ],
      finalMessage: "Keyboard 已添加，可以开始定制了。",
    },
  },
  playground: {
    eyebrow: "Nyx 演练场",
    titleLine1: "这是演练场，",
    titleLine2: "不是",
    titleAccent: "展厅。",
    description:
      "任选一个组件，调整 props，测试每种状态，无需离开画布即可复制可用于生产的代码。",
    cta: "打开演练场",
  },
  blocks: {
    ariaLabel: "区块展示",
    eyebrow: "区块",
    titleLine1: "精美区块",
    titleLine2: "早已",
    titleAccent: "设计好。",
    description:
      "Hero、页脚、Bento 网格、Logo 墙等等——为生产环境打磨的全宽页面区块，Nyx UI Pro 独享。",
    showMore: "查看更多区块",
  },
  features: {
    ariaLabel: "Nyx UI 特性",
    eyebrow: "设计工程",
    title: "既好用，又好看。",
    titleAccent: "一步到位。",
    description:
      "每个组件都是设计与工程同步完成的，间距、动效和状态都经过手工调校后才发布。",
    cta: "阅读全文",
    tiledImageAriaLabel:
      "设计工程组件的交互式预览网格。悬停可模糊，轻点或点击可反转方块。",
    tileLabel: "方块 {number}",
    deployVisualAriaLabel: "画布中展示一个组件正借助测量参考线进行精确定位。",
  },
  faq: {
    ariaLabel: "常见问题",
    titleLine1: "常见",
    titleAccent: "问题。",
    description: "关于 Nyx UI，大家常问的问题都在这里。",
    whatIs: {
      q: "Nyx UI 是什么？",
      a: "Nyx UI 是一个为 Next.js 打造的开源 React 组件 registry。它是一个持续增长的组件合集，提供可定制、带动画、无障碍友好的 UI 组件，使用 Tailwind CSS 设置样式、Motion 实现动画，你可以像复制 shadcn/ui 组件一样把它们复制进项目。",
    },
    isFree: {
      q: "Nyx UI 免费吗？",
      a: "免费。核心 registry（目前包含 40+ 个组件，以及演练场、文档和分类页面）开源且免费使用。另有独立的 Nyx UI Pro 版本，额外提供高级区块、页面版块和模板；不购买 Pro，免费组件库也完全可以独立使用。",
    },
    shadcn: {
      q: "Nyx UI 兼容 shadcn/ui 吗？",
      aBefore: "兼容。每个组件都采用 shadcn registry 格式发布，因此",
      aAfter:
        "可以把它安装到任何已在使用 shadcn/ui 的项目中——相同的约定、相同的文件结构、相同的 CLI。",
    },
    install: {
      q: "如何安装 Nyx UI 组件？",
      a: "在文档中选择一个组件，复制那条一行的 shadcn 命令，在你的项目中运行即可。组件源码会以普通的 React + Tailwind 文件落入你的仓库，归你所有、随意修改，运行时不依赖 Nyx UI 本身。",
    },
    frameworks: {
      q: "Nyx UI 支持 Next.js、React 和 TypeScript 吗？",
      a: "三者都支持。组件使用 TypeScript 编写，基于 React 18+，为 Next.js App Router 设计；但它们本质上是普通的 React 组件，在 Vite、Remix 或任何支持 Tailwind CSS 和客户端组件的 React 项目中都能使用。",
    },
    commercial: {
      q: "可以在商业项目中使用 Nyx UI 吗？",
      a: "可以。免费组件可以复制粘贴到个人或商业项目中。Nyx UI Pro 一次购买即可用于无限个人和商业项目——唯一的限制是不能将这些组件重新打包、作为竞品组件库转售。",
    },
  },
  cta: {
    titleLine1: "解锁高级区块，",
    titleLine2: "尽在 Nyx UI ",
    titleAccent: "pro",
    titleEnd: "。",
    button: "获取完整权限",
    card: {
      fetched: "已从 registry 获取 glow-card",
      added: "已添加 magnetic-button",
      upToDate: "依赖已是最新",
      installedLabel: "已安装：",
      installedValue: "2.1s 内安装 3 个组件",
    },
  },
};
