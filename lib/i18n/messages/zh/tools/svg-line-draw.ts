/** Simplified Chinese strings for the svgLineDraw tool. See ../../en/tools/svg-line-draw.ts. */
import type { Messages } from "../../index";

export const svgLineDraw: Messages["tools"]["svgLineDraw"] = {
  meta: {
    title: "SVG 线条绘制",
    h1: "SVG 线条绘制动画生成器",
    summary: "手绘一条线，看它自己画出来，然后复制代码。",
    seoTitle: "SVG 线条绘制动画生成器 · SVG 路径描边动画工具",
    seoDescription:
      "手绘或粘贴 SVG 路径，生成线条自动描绘的动画。可导出使用 motion pathLength 的 React 组件、CSS stroke-dashoffset 关键帧动画或纯 SVG，免费使用。",
  },
  seo: {
    howTo: [
      "在画布上按住拖动画一条线，或者载入示例、粘贴已有的路径数据。",
      "调整平滑度，然后切换到编辑模式，拖动锚点和控制柄修整形状。",
      "设置描边颜色、宽度、线帽和连接方式。",
      "选择时长、缓动和重复方式（一次、循环或描绘后擦除），然后在预览中查看。",
      "复制 React、CSS 或 SVG 代码，或者下载 .svg 文件。",
    ],
    features: [
      "手绘笔画经过简化，拟合为平滑的三次贝塞尔 SVG 路径",
      "编辑模式可移动锚点和曲线控制柄，并支持键盘微调",
      "React 导出：用 motion/react 组件为 pathLength 添加动画",
      'CSS 导出：pathLength="1" 配合 stroke-dasharray 和 stroke-dashoffset 的 @keyframes',
      "播放一次、循环或描绘后擦除，可调时长、延迟、缓动，多条笔画可错开",
      "现成示例、粘贴路径数据以及静态纯 SVG 输出",
    ],
    explainer: {
      title: "SVG 线条绘制动画是如何实现的？",
      body: [
        "线条绘制动画依赖描边的两个属性。stroke-dasharray 把描边分成虚线段和间隔；当一段虚线和整条路径一样长时，线条看起来是实线。stroke-dashoffset 用来移动虚线图案的起点。把偏移量设为路径长度，可见的虚线段就会移出路径，只剩下间隔。再把偏移量从路径长度动画到 0，线条就像从起点到终点被一笔画出来。",
        '可以用 getTotalLength() 测量每条路径的长度，但在路径上设置 pathLength="1" 更简单：浏览器会把路径长度当作 1，因此 stroke-dasharray: 1 1 加上从 1 到 0 的偏移动画适用于任何形状。CSS 导出就是这样做的。在 React 中，Motion 的 motion.path 上的 pathLength 属性起到同样的作用：从 0 动画到 1，虚线数值由 Motion 处理。',
      ],
    },
    faq: [
      {
        q: "如何在 React 中实现 SVG 路径绘制动画？",
        a: "用 motion/react 的 motion.path 渲染路径，并把 pathLength 从 0 动画到 1。React 标签页提供写好时间参数的组件；当用户偏好减少动态效果时，它会直接显示完整线条。",
      },
      {
        q: "如何用 CSS 实现手绘线条动画？",
        a: '给路径加上 pathLength="1"，设置 stroke-dasharray: 1 1 和 stroke-dashoffset: 1，再用 @keyframes 把偏移量动画到 0。在这里画好线条后，CSS 标签页会为你生成对应的标记和样式表。',
      },
      {
        q: "为什么我的 stroke-dashoffset 动画不起作用？",
        a: '通常是虚线数值与路径长度不匹配，导致线条一开始就可见或始终不出现。请设置 pathLength="1"，或使用 getTotalLength() 得到的长度。还要确认路径有 stroke，并且 fill="none"。',
      },
      {
        q: "这个 SVG 线条绘制工具免费吗？",
        a: "免费。它在浏览器中运行，无需注册，导出的代码可以用在任何项目中。",
      },
      {
        q: "可以控制动画速度吗？",
        a: "可以。设置时长和延迟，选择缓动曲线以及重复之间的暂停时间。有多条笔画时，可以错开逐条绘制，也可以同时绘制。",
      },
      {
        q: "可以为已有的 SVG 路径添加动画吗？",
        a: "可以。把路径的 d 属性（以及可选的 viewBox）粘贴到“粘贴路径”中，就能像手绘线条一样设置样式并导出。",
      },
    ],
  },
  modes: {
    label: "模式",
    draw: "绘制",
    edit: "编辑",
    preview: "预览",
  },
  canvas: {
    label: "绘图画布。按住并拖动即可画线。",
    drawHint: "在任意位置按住并拖动来绘制",
    editHint:
      "拖动点或其控制柄。方向键微调当前聚焦的点（按住 Shift 移动 10），Delete 删除点。",
    emptyEdit: "还没有可编辑的内容。画一笔或选一个示例。",
    emptyPreview: "还没有可播放的内容。画一笔或选一个示例。",
    anchor: "第{stroke}笔的第{index}个点",
    handleIn: "第{stroke}笔第{index}个点的入控制柄",
    handleOut: "第{stroke}笔第{index}个点的出控制柄",
    replay: "重播",
    play: "播放一次",
    stats: "笔画：{strokes} · 点：{points}",
  },
  drawing: {
    title: "绘制",
    smoothing: "平滑度",
    smoothingHint: "手绘笔画在编辑之前都会按此值重新拟合。",
    decimals: "路径数据小数位",
  },
  stroke: {
    title: "描边",
    width: "粗细",
    linecap: "线帽",
    linejoin: "拐角",
    caps: {
      butt: "平头",
      round: "圆头",
      square: "方头",
    },
    joins: {
      miter: "尖角",
      round: "圆角",
      bevel: "斜角",
    },
    dashed: "虚线",
    dash: "线段",
    gap: "间隔",
  },
  animation: {
    title: "动画",
    duration: "时长",
    delay: "延迟",
    easing: "缓动",
    easings: {
      linear: "线性",
      easeIn: "缓入",
      easeOut: "缓出",
      easeInOut: "缓入缓出",
      spring: "弹性回弹",
      expo: "指数缓出",
      sharp: "锐利缓入缓出",
    },
    repeat: "重复",
    repeats: {
      once: "一次",
      loop: "循环",
      yoyo: "画出再擦除",
    },
    pause: "重复间隔",
    order: "多笔画",
    orders: {
      sequential: "逐笔",
      together: "同时",
    },
    stagger: "错开",
    reverse: "反向绘制",
    reverseHint: "每一笔从终点开始画。",
  },
  paste: {
    title: "粘贴路径",
    d: "路径数据（d）",
    viewBox: "viewBox（可选）",
    load: "载入路径",
    loaded: "路径已载入",
    errors: {
      empty: "请先粘贴路径数据。",
      invalid:
        "这不是有效的 SVG 路径数据。应以 M 开头，并使用 L、C、Q、A、Z 等命令。",
      noSegments: "该路径没有可绘制的线段。",
      viewBox: "viewBox 需要四个数字，且宽和高都大于零。",
    },
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBoxPlaceholder: "0 0 200 160",
  },
  examples: {
    title: "示例",
    load: "载入示例：{name}",
    loaded: "已载入 {name}",
  },
  saved: {
    title: "已保存的路径",
    placeholder: "给这幅画起个名字",
    nameLabel: "画作名称",
    nothingToSave: "请先画点什么再保存。",
    savedToast: "已保存“{name}”",
    loadedToast: "已载入“{name}”",
    load: "载入 {name}",
    delete: "删除 {name}",
    count: "{count} 笔",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: "下载 .svg",
    empty: "<!-- 画点什么即可生成代码 -->",
  },
  cleared: "画布已清空",
};
