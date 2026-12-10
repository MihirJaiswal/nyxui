/** Simplified Chinese strings for the meshGradients tool. See ../../en/tools/mesh-gradients.ts. */
import type { Messages } from "../../index";

export const meshGradients: Messages["tools"]["meshGradients"] = {
  meta: {
    title: "网格渐变",
    h1: "网格渐变生成器",
    summary: "拖动颜色点，生成柔和的动态网格渐变。",
    seoTitle: "网格渐变生成器：动态渐变背景、CSS 与 React",
    seoDescription:
      "拖动颜色点创建网格渐变，添加扭曲与颗粒质感，免费导出 CSS、Tailwind、PNG，或基于 WebGL 动画的 React 组件。",
  },
  seo: {
    howTo: [
      "选择一个预设，或点击“随机”生成新的配色。",
      "在预览上拖动颜色点来摆放位置。选中一个点可修改颜色和半径，最多可添加 6 个点。",
      "调整动效（速度、扭曲、噪声尺度）和质感（颗粒、柔和度）。",
      "复制 CSS、Tailwind 或 React 代码，或下载 PNG。",
    ],
    features: [
      "独立的 React 组件，用 WebGL 着色器让渐变动起来，无需额外依赖包",
      "由多层 radial-gradient 背景组成的静态 CSS 与 Tailwind 输出",
      "将当前画面下载为 PNG",
      "3 到 6 个可拖动的颜色点，每个点可单独设置颜色和半径",
      "颗粒、扭曲和柔和度控制，做出带颗粒感的自然效果",
      "12 个预设和随机生成；用户偏好减少动态效果时动画保持静止",
    ],
    explainer: {
      title: "什么是网格渐变？",
      body: [
        "网格渐变把放在画面不同位置的多个颜色混合在一起。线性渐变沿一条直线变化，径向渐变从一个中心向外扩散，二者都做不出网格渐变那种柔和、不规则的色块。在这里，每个点都有自己的颜色和半径，颜色彼此融合，并过渡到底色。",
        "CSS 没有原生的网格渐变，但可以在背景色上叠加多层 radial-gradient()，每层以一个点为中心并渐隐为透明，从而近似实现。CSS 和 Tailwind 导出的正是这种写法，效果是静态的。",
        "流畅的动画、基于噪声的扭曲和胶片颗粒都需要逐像素计算，更适合交给 GPU。React 导出使用一个小型 WebGL 片段着色器绘制渐变，离开视口时暂停，对偏好减少动态效果的用户保持静止。",
      ],
    },
    faq: [
      {
        q: "如何用 CSS 制作网格渐变？",
        a: "在 background-color 上叠加多个 radial-gradient() 背景，每个用 at x% y% 定位并渐隐为透明。在这里摆好颜色点后复制 CSS 标签页，即可直接粘贴这组叠加背景。",
      },
      {
        q: "如何在 React 中添加动态渐变背景？",
        a: "把 React 标签页的代码保存为组件文件，在内容后方渲染 <MeshGradient />，并用 className 或 style 设置尺寸。它用 WebGL 绘制到 canvas 上，颜色和参数已作为默认 props 写入，无需安装额外的包。",
      },
      {
        q: "CSS 版本可以有动画吗？",
        a: "不可以。CSS 和 Tailwind 输出只是当前布局的静态近似。动效、扭曲和颗粒需要 React 组件；如果需要带颗粒的静态图片，请下载 PNG。",
      },
      {
        q: "如何制作颗粒感渐变？",
        a: "调高“质感”中的“颗粒”滑块。颗粒由着色器绘制，因此会出现在 React 组件和 PNG 中，但不会出现在 CSS 输出里。",
      },
      {
        q: "浏览器不支持 WebGL 时会怎样？",
        a: "本页预览会切换为静态 CSS 版本。导出的组件则只显示底色，所以请选择单独使用也合适的底色。",
      },
      {
        q: "这个网格渐变生成器免费吗？",
        a: "免费。无需注册账号，完全在浏览器中运行。当前的渐变会保存在本设备的本地存储中。",
      },
    ],
  },
  hint: "拖动颜色点来移动颜色。选中一个点即可编辑，方向键可微调位置。",
  base: "底色",
  points: "颜色点",
  point: "点 {n}",
  selectPoint: "选择点 {n}",
  handle: "点 {n}，距左侧{x}%，距顶部{y}%。方向键移动，Delete 键删除。",
  addPoint: "添加点",
  removePoint: "删除点 {n}",
  limits: "{min}–{max} 个点",
  selected: "当前选中的点",
  radius: "半径",
  motion: "动效",
  animate: "动画",
  speed: "速度",
  warp: "扭曲",
  noiseScale: "噪声尺度",
  texture: "质感",
  grain: "颗粒",
  softness: "柔和度",
  play: "播放",
  pause: "暂停",
  downloadPng: "下载 PNG",
  downloadFailed: "无法生成 PNG。",
  fallback: "当前环境不支持 WebGL，显示的是静态 CSS 版本。",
  applyPreset: "应用预设“{name}”",
  codeNote:
    "CSS 和 Tailwind 输出只是静态近似效果。动效、扭曲和颗粒需要使用 React 组件。",
  tabCss: "CSS",
  tabTailwind: "Tailwind",
  tabReact: "React",
};
