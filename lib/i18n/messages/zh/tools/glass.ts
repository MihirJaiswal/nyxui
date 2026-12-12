/** Simplified Chinese strings for the glass tool. See ../../en/tools/glass.ts. */
import type { Messages } from "../../index";

export const glass: Messages["tools"]["glass"] = {
  meta: {
    title: "液态玻璃生成器",
    h1: "液态玻璃 CSS 与毛玻璃效果生成器",
    summary: "折射液态玻璃或磨砂毛玻璃，输出 HTML、React 或 Tailwind。",
    seoTitle: "液态玻璃 CSS 生成器：毛玻璃效果与 SVG 折射",
    seoDescription:
      "在线制作能折射背景的液态玻璃，或经典毛玻璃效果。调节折射、模糊和着色，复制 HTML 与 CSS、React 或 Tailwind 代码，免费使用。",
  },
  seo: {
    howTo: [
      "选择一种风格：深穹、棱镜扭曲、清透水晶或霜纱。每种风格都配有最能展现它的场景。",
      "把玻璃拖到标题上，并切换场景，看看它如何弯折文字、光线和颜色。",
      "先调节折射、边缘深度和色散，再调节表面的模糊、饱和度、着色、高光和阴影。",
      "复制为带 SVG 滤镜的 HTML 与 CSS、React 组件或 Tailwind 类名。",
    ],
    features: [
      "真实折射：SVG 位移滤镜沿玻璃边缘弯曲背景",
      "色差色散：像真实镜片一样在边缘分离红、绿、蓝三色",
      "经典毛玻璃效果：背景模糊、饱和度与着色",
      "同一份输出包含边缘高光和柔和的投影",
      "四种背景、可选的移动背景和可拖动的预览，便于判断效果",
      "输出 HTML 与 CSS、React 和 Tailwind，并在非 Chromium 浏览器中自动回退为毛玻璃",
    ],
    explainer: {
      title: "液态玻璃效果在 CSS 中是如何实现的？",
      body: [
        "毛玻璃效果（glassmorphism）通常由 backdrop-filter: blur() 实现，它会模糊元素后面的内容，再配合半透明背景和一圈浅色细边。它看起来像磨砂玻璃，但真实的玻璃不只是模糊：弯曲的边缘会折射光线，所以靠近边缘的背景看起来会发生偏移和拉伸。",
        "本生成器用 SVG 滤镜重现这种折射。位移贴图是一张小图片，其红色和蓝色通道分别表示每个像素在水平和垂直方向上移动多远；它在中间保持中性，越靠近边缘数值越大。feDisplacementMap 把它应用到背景上，因此只有边缘部分发生折射。以略有不同的强度对三个颜色通道各运行一次，就能得到真实镜片般的色彩边缘。",
        "各浏览器的支持情况不同。基于 Chromium 的浏览器可以通过 backdrop-filter: url() 应用 SVG 滤镜，而 Safari 和 Firefox 目前还不行，所以生成的代码会检测 Chromium，否则保留毛玻璃模糊。滤镜和贴图是按某一个元素尺寸绘制的，尺寸变化后需要重新生成。",
      ],
    },
    faq: [
      {
        q: "如何用 CSS 制作毛玻璃效果？",
        a: "给元素设置半透明背景，例如 rgba(255, 255, 255, 0.1)，再添加 backdrop-filter: blur(12px) saturate(160%)（为 Safari 加上 -webkit- 前缀），最后加一道淡淡的内侧高光和柔和的阴影。“磨砂”模式会为你写好这一切。",
      },
      {
        q: "什么是液态玻璃效果？",
        a: "这是一种玻璃风格：材质看起来会弯曲后面的内容，尤其是靠近边缘的部分，而不只是把它模糊。它因 Apple 的 Liquid Glass 设计而流行。在网页上，它通过对背景应用 SVG 位移滤镜来实现。",
      },
      {
        q: "液态玻璃在 Safari 和 Firefox 中能用吗？",
        a: "暂时不能。它们不会在 backdrop-filter 中渲染 SVG 滤镜。生成的代码会检测基于 Chromium 的浏览器并在其中启用折射，其他所有浏览器则显示毛玻璃回退效果。",
      },
      {
        q: "调整元素尺寸后，为什么折射看起来不对？",
        a: "位移贴图是按某一组宽度、高度和圆角半径绘制的。请在生成器中把尺寸设为与你的元素一致，或为每个用到的尺寸重新生成滤镜。",
      },
      {
        q: "backdrop-filter 会影响性能吗？",
        a: "少量元素没有问题，但每当后面的内容变化时，它都会重绘。请避免在滚动或动画内容上叠加许多大面积的玻璃面板，并在性能较低的设备上把模糊半径保持在适中水平。",
      },
      {
        q: "这个液态玻璃生成器免费吗？",
        a: "是的。它免费使用、无需注册账户，完全在浏览器中运行。你上次的设置会保存在浏览器的本地存储中。",
      },
    ],
  },
  mode: "玻璃类型",
  modes: {
    liquid: "液态",
    frosted: "磨砂",
  },
  refractionSection: "折射",
  refraction: "折射",
  depth: "边缘深度",
  dispersion: "色散",
  surface: "表面",
  blur: "模糊",
  saturation: "饱和度",
  tint: "着色",
  highlight: "边缘高光",
  shadow: "阴影",
  shape: "形状",
  width: "宽度",
  height: "高度",
  radius: "圆角半径",
  backdrop: "背景",
  backdrops: {
    abyss: "深海",
    spectrum: "棱镜",
    caustic: "水晶",
    frost: "霜花",
  },
  moving: "移动背景",
  movingHint: "让玻璃后面的背景缓慢平移",
  dragHint: "拖动玻璃",
  previewLabel: "背景之上的玻璃面板",
  fallbackNotice:
    "此浏览器无法渲染折射效果，当前显示的是毛玻璃回退效果。请在 Chrome 或 Edge 中打开此页面查看液态玻璃。",
  presetHint: "应用预设：{name}",
  presetApplied: "已应用{name}",
  resetToast: "已重置玻璃",
  looks: "风格",
  presets: {
    deepDome: "深穹",
    prismWarp: "棱镜扭曲",
    clearCrystal: "清透水晶",
    frostVeil: "霜纱",
  },
  lookHints: {
    deepDome: "下方的一切都会变模糊，但边缘像透镜一样弯折，让玻璃看起来很厚。",
    prismWarp: "像真正的棱镜一样，把边缘的光分成彩虹。",
    clearCrystal: "边缘弯折得很强，但中间保持清晰，仍能透过它阅读。",
    frostVeil: "只轻微模糊后面的内容，文字依然容易阅读。",
  },
  customLook: "自定义设置。选择一种风格即可从它重新开始。",
  // Comments written into the generated code.
  notes: {
    chromiumNote: "折射：backdrop-filter 中的 SVG 滤镜仅在 Chromium 中渲染。",
    sizeNote: "滤镜是按此确切尺寸绘制的，尺寸变化后请重新生成。",
    detectNote: "在基于 Chromium 的浏览器中启用折射。",
    tailwindNote:
      "Tailwind 只覆盖磨砂效果。需要折射请使用 HTML 或 React 标签页。",
  },
  tabs: {
    html: "HTML + CSS",
    react: "React",
    tailwind: "Tailwind",
  },
};
