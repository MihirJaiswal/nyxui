/** Simplified Chinese strings for the clipPaths tool. See ../../en/tools/clip-paths.ts. */
import type { Messages } from "../../index";

export const clipPaths: Messages["tools"]["clipPaths"] = {
  meta: {
    title: "裁剪路径编辑器",
    h1: "CSS clip-path 生成器",
    summary: "选择或绘制形状，拖动节点，裁剪任意图片。",
    seoTitle: "CSS clip-path 生成器：在线制作多边形与 SVG 裁剪形状",
    seoDescription:
      "免费的 CSS clip-path 生成器。从约 40 种形状开始，拖动多边形节点和曲线手柄，在图片上预览，复制 CSS、SVG clipPath 或 Tailwind 类名。",
  },
  seo: {
    howTo: [
      "从形状库中选择一个形状，或粘贴 SVG 路径的 d 属性。",
      "在画布上拖动节点和曲线手柄。双击边可添加节点；选中节点后按 Delete 键删除。",
      "用渐变、纯色或你自己的图片预览裁剪效果，并设置元素的宽度和高度。",
      "复制为 CSS、SVG 或 Tailwind 类名，或保存形状以便日后复用。",
    ],
    features: [
      "CSS clip-path 输出：直边形状使用 polygon()，曲线使用 path()",
      "使用 objectBoundingBox 单位的响应式 SVG clipPath",
      "可直接粘贴到标记中的 Tailwind 任意值类名",
      "约 40 种多边形与曲线形状的形状库，并支持导入自定义 SVG 路径",
      "曲线编辑：可拖动的贝塞尔手柄、网格吸附和键盘微调",
      "撤销与重做、多边形之间的变形预览，以及保存在浏览器中的形状",
    ],
    explainer: {
      title: "什么是 CSS clip-path？",
      body: [
        "CSS 的 clip-path 属性会把元素裁剪成指定形状：形状之外的部分不会被绘制，也不会响应指针事件。它接受 polygon()、circle()、ellipse() 和 inset() 等基本形状，也接受使用 SVG 路径数据的 path()，以及指向 SVG <clipPath> 元素的 url()。",
        "polygon() 的坐标可以使用百分比，因此形状会随元素的尺寸伸缩。path() 中的数值没有单位，按像素处理，所以尺寸是固定的；若要让曲线形状自适应，通常改用 objectBoundingBox 单位的 SVG clipPath。基本形状和 path() 在当前所有主流浏览器中都受支持。",
        "clip-path 可以用于过渡和动画。在两个 polygon() 之间，浏览器会逐点插值，但前提是两者的节点数相同；否则形状会直接切换，而不是平滑过渡。",
      ],
    },
    faq: [
      {
        q: "如何制作 CSS clip-path 多边形？",
        a: "在 polygon() 中按 x y 成对列出各个顶点，例如三角形可写成 clip-path: polygon(50% 0%, 100% 100%, 0% 100%)。在本生成器中，只需在画布上拖动节点，polygon() 的值就会自动生成。",
      },
      {
        q: "clip-path 可以做动画吗？",
        a: "可以。clip-path 支持 CSS 过渡和关键帧动画。要让两个多边形平滑变形，它们的节点数必须相同；满足条件时，可以用这里的变形预览查看效果。",
      },
      {
        q: "如何在 Tailwind 中使用 clip-path？",
        a: "Tailwind 没有内置的 clip-path 工具类，可以使用任意属性，例如 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]，并用下划线代替空格。Tailwind 标签页会为当前形状复制这个类名。",
      },
      {
        q: "clip-path 和 mask 有什么区别？",
        a: "clip-path 用边缘清晰的几何形状裁剪元素，每个像素要么可见、要么隐藏。mask 使用图片或渐变，可以根据 alpha 或亮度实现柔和边缘和半透明效果。",
      },
      {
        q: "可以把 SVG 路径用作 clip-path 吗？",
        a: "可以。把路径的 d 属性粘贴到自定义 SVG 路径输入框中，形状会被拉伸以填满元素。不支持圆弧命令（A），请先将圆弧转换为曲线。",
      },
      {
        q: "这个 clip-path 生成器免费吗？",
        a: "是的。它免费使用、无需注册账户，完全在浏览器中运行。为预览而载入的图片只保留在你的设备上，不会被上传。",
      },
    ],
  },
  library: {
    title: "形状",
    filter: "筛选形状",
    filters: {
      all: "全部",
      polygons: "多边形",
      curves: "曲线",
      saved: "已保存",
    },
    use: "使用形状：{name}",
    deleteSaved: "删除已保存的形状：{name}",
    savedEmpty: "在面板中保存形状后，它会显示在这里。",
  },
  editor: {
    label: "形状编辑器",
    point: "节点{n}，横向{x}%，纵向{y}%",
    control: "曲线手柄{n}，横向{x}%，纵向{y}%",
    hintPolygon: "拖动节点来移动。双击边可添加节点；选中节点后按Delete键删除。",
    hintCurve:
      "拖动锚点和曲线手柄。方向键微调当前手柄，按住Shift移动更大步长。",
  },
  panel: {
    shape: "形状",
    points: "{count}个节点",
    anchors: "{count}个锚点",
    addPoint: "添加节点",
    removePoint: "删除节点",
    minPoints: "多边形至少需要3个节点。",
    morph: "预览变形",
    morphHint:
      "播放从上一个形状到当前形状的变形动画。两者都是节点数相同的多边形时可用。",
    grid: "网格",
    snap: "吸附到网格",
    gridStep: "网格间距",
    fill: "填充",
    fillModes: {
      preset: "渐变",
      image: "图片",
      solid: "纯色",
    },
    replaceImage: "更换图片",
    imageEmpty: "选择一张要裁剪的图片。在此之前用渐变填充形状。",
    imageHint: "图片只保留在此浏览器中，不会被上传。",
    ghost: "虚影不透明度",
    element: "元素",
    width: "宽度",
    height: "高度",
    radius: "圆角",
    radiusHint: "圆角仅用于辅助预览，不会包含在导出的代码中。",
    custom: "自定义SVG路径",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint: "粘贴SVG路径的d属性。它会被拉伸以填满元素。",
    customName: "自定义路径",
    applyPath: "使用路径",
    errors: {
      empty: "请先粘贴路径数据。",
      arc: "不支持圆弧命令（A）。请在编辑器中将圆弧转换为曲线后重试。",
      invalid: "这似乎不是有效的路径数据。请检查命令和数值。",
      flat: "该路径没有面积，无法裁剪。",
    },
    saveTitle: "保存形状",
    namePlaceholder: "形状名称",
    savedToast: "已保存“{name}”",
    deletedToast: "已删除“{name}”",
  },
  code: {
    pathNote:
      "path() 以 px 为单位，对应 {width} × {height} 的元素，不会随元素缩放。需要响应式形状请使用 SVG 版本。",
    svgNote:
      "在页面中放置一次此 SVG，然后用 clip-path 指向它的 id。形状会随元素缩放。",
  },
};
