/** Simplified Chinese strings for the backgroundPatterns tool. See ../../en/tools/background-patterns.ts. */
import type { Messages } from "../../index";

export const backgroundPatterns: Messages["tools"]["backgroundPatterns"] = {
  meta: {
    title: "背景图案",
    h1: "CSS 背景图案生成器",
    summary: "点、网格和条纹，配合渐变与淡出遮罩，纯 CSS 实现。",
    seoTitle: "CSS 图案生成器：圆点、网格、条纹背景在线制作",
    seoDescription:
      "免费的 CSS 背景图案生成器：制作圆点、网格、条纹和棋盘格，支持渐变与淡出遮罩。一键复制 CSS、Tailwind 类名或 JSX，无需图片。",
  },
  seo: {
    howTo: [
      "选择圆点、网格、条纹或棋盘格等图案类型，或从预设开始。",
      "设置单元格大小、线条粗细或圆点大小，以及图案颜色和背景色。",
      "按需添加线性或径向渐变，叠加在图案上方或用来为图案着色。",
      "添加径向或线性淡出遮罩，选择图案保持可见的位置，并调整大小和柔和度。",
      "在 CSS、Tailwind 或 JSX 标签页中复制代码。",
    ],
    features: [
      "八种图案类型：圆点、点阵网格、网格、虚线网格、条纹、棋盘格、加号和无",
      "基于 background-image、background-size 和 mask-image 的纯 CSS",
      "使用任意值的 Tailwind v4 类名，可直接粘贴到 className",
      "把图案放在内容后方独立图层上的 JSX 组件",
      "可锚定到任意边、角或中心的径向或线性淡出遮罩",
      "提供预设，无需图片文件：所有图案都由 CSS 渐变绘制",
    ],
    explainer: {
      title: "如何用纯 CSS 制作背景图案？",
      body: [
        "CSS 背景图案是一块用渐变绘制、由浏览器重复平铺的小图块。带有硬色标的 radial-gradient() 能画出一个圆点；在一两个像素后从某种颜色切换为 transparent 的 linear-gradient() 能画出一条线。把 background-size 设为单元格大小（例如 24px 24px），图块就会铺满整个元素：一个圆点变成点阵，两条垂直的线变成网格。条纹可以用 repeating-linear-gradient() 绘制，它本身就能以任意角度重复；棋盘格则可以用 conic-gradient() 绘制。",
        "background-image 可以用逗号叠加多个渐变，每层都有自己的尺寸和位置，网格、加号和颜色叠加层就是这样组合出来的。要让图案朝某个边缘淡出，可以给 mask-image 设置一个从不透明到透明的径向或线性渐变：遮罩不透明的地方显示图案，透明的地方图案消失。遮罩也会隐藏元素的子元素，因此应把图案放在内容后方的独立图层上。",
      ],
    },
    faq: [
      {
        q: "有免费的 CSS 图案生成器吗？",
        a: "有。这个生成器免费使用，无需注册账号，完全在浏览器中运行。它会输出纯 CSS、Tailwind 类名或 JSX 组件，复制到项目中即可使用。",
      },
      {
        q: "如何在 Tailwind 中制作点阵网格背景？",
        a: "选择“圆点”或“点阵网格”，设置单元格和圆点大小，然后打开 Tailwind 标签页。它会给出使用任意值的 Tailwind v4 类名，例如 bg-[radial-gradient(…)] 搭配 bg-size-[…]，添加到元素的 className 即可。",
      },
      {
        q: "如何让背景图案在边缘淡出？",
        a: "给 mask-image 设置一个从不透明到透明的渐变，并以希望图案保持可见的位置为中心。在本工具中选择径向或线性淡出遮罩，设置锚点或方向，再调整大小和柔和度；导出的代码会同时包含 -webkit-mask-image 兼容写法。",
      },
      {
        q: "CSS 图案会影响性能吗？",
        a: "通常不会。渐变由浏览器直接绘制，不产生网络请求，在一个区块上叠加几层的绘制开销很小。超大的遮罩区域、大量叠加图层或对图案做动画会增加绘制工作量，因此装饰性图案最好保持静态。",
      },
      {
        q: "不用图片或 SVG 文件能做背景图案吗？",
        a: "可以。本工具中的所有图案都只由 CSS 渐变构成，没有需要下载或托管的文件，颜色和尺寸也可以直接在代码里修改。",
      },
      {
        q: "为什么淡出遮罩会让内容也一起变淡？",
        a: "因为 mask-image 作用于整个元素，包括其子元素。像 JSX 输出那样，把图案放在内容后方一个绝对定位的独立图层上即可。",
      },
    ],
  },
  pattern: {
    title: "图案",
    label: "图案类型",
    types: {
      dots: "圆点",
      dotGrid: "点阵网格",
      grid: "网格",
      dashedGrid: "虚线网格",
      stripes: "条纹",
      checker: "棋盘格",
      plus: "加号",
      none: "无",
    },
    cellSize: "单元格大小",
    squareSize: "方格大小",
    thickness: "线条粗细",
    dotSize: "圆点大小",
    color: "图案颜色",
    background: "背景",
  },
  gradient: {
    title: "渐变",
    type: "渐变类型",
    types: {
      none: "无",
      linear: "线性",
      radial: "径向",
    },
    blend: "渐变位置",
    blends: {
      over: "覆盖在图案上",
      tint: "为图案着色",
    },
    tintHint: "渐变正在为图案着色，图案颜色只保留其不透明度。",
    tintNeedsPattern: "请先选择一种图案，才能用渐变为它着色。",
    stops: "色标",
    stop: "色标 {n}",
    stopColor: "色标 {n} 的颜色",
    addStop: "添加色标",
    removeStop: "删除色标 {n}",
    shape: "形状",
    shapes: {
      ellipse: "椭圆",
      circle: "圆形",
    },
    center: "中心",
  },
  mask: {
    title: "淡出遮罩",
    type: "淡出类型",
    types: {
      none: "无",
      radial: "径向",
      linear: "线性",
    },
    position: "可见位置",
    direction: "淡出方向",
    size: "淡出范围",
    length: "淡出长度",
    softness: "柔和度",
  },
  anchors: {
    topLeft: "左上",
    top: "上",
    topRight: "右上",
    left: "左",
    center: "中心",
    right: "右",
    bottomLeft: "左下",
    bottom: "下",
    bottomRight: "右下",
  },
  sample: {
    show: "显示示例标题",
    hide: "隐藏示例标题",
    eyebrow: "全新发布",
    title: "打造充满生气的界面",
    body: "示例标题，方便你判断图案放在真实内容后面的效果。",
  },
  presetLabel: "应用预设“{name}”",
  codeNote:
    "请把图案放在内容后面的独立图层上：淡出遮罩也会让元素的子元素一起淡出。",
};
