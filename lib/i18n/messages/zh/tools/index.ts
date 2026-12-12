/** Simplified Chinese strings for the /tools area. See ../../en/tools/index.ts. */
import type { Messages } from "../../index";
import { backgroundPatterns } from "./background-patterns";
import { clipPaths } from "./clip-paths";
import { colorLab } from "./color-lab";
import { glass } from "./glass";
import { meshGradients } from "./mesh-gradients";
import { shadows } from "./shadows";
import { svgLineDraw } from "./svg-line-draw";

export const tools: Messages["tools"] = {
  index: {
    meta: {
      title: "免费 CSS 生成器与设计工具：阴影、渐变、图案",
      description:
        "{count} 款免费 CSS 生成器：阴影、网格渐变、背景图案、clip-path、SVG 线条动画与颜色转换器。一键复制 CSS、Tailwind 或 React 代码。",
    },
    listItemName: "{title}工具",
    hero: {
      h1: "免费 CSS 生成器与设计工具",
      titleLead: "打磨界面细节的",
      titleAccent: "小工具。",
      intro:
        "{count} 款免费的浏览器工具，涵盖阴影、渐变、图案、形状、线条和颜色。凭眼睛调整，然后复制可直接上线的 CSS、Tailwind 或 React。无需安装，数据不会离开你的浏览器。",
    },
    open: "打开工具",
    faqHeading: "常见问题",
    faq: {
      free: {
        question: "这些工具免费吗？",
        answer:
          "是的。本页所有工具都免费、无需账号，并且完全在浏览器中运行。你载入工具的图片不会离开你的设备。",
      },
      output: {
        question: "这些工具导出什么代码？",
        answer:
          "每个工具都导出纯 CSS，适合时提供 Tailwind 类名，动画类工具还会导出一个小巧的 React 组件。直接粘贴到项目即可，无需安装任何运行时库。",
      },
      saved: {
        question: "我保存的阴影、形状和路径存在哪里？",
        answer:
          "存在浏览器的本地存储中。在你删除它们或清除站点数据之前，它们会一直保留在此设备的此浏览器里。",
      },
      nyxui: {
        question: "这些工具和 Nyx UI 组件有什么关系？",
        answer:
          "它们生成的正是组件所用的基础元素：多层阴影、渐变、遮罩和动效。可以用来调整组件外观，也可以单独使用。",
      },
    },
    cta: {
      text: "想要现成的动画组件，而不是原始 CSS？",
      button: "浏览组件",
    },
  },
  detail: {
    breadcrumb: "工具",
    moreTools: "更多工具",
    allTools: "全部工具",
    notFoundTitle: "未找到工具",
    howToHeading: "使用方法",
    featuresHeading: "功能与输出",
    faqHeading: "常见问题",
    relatedHeading: "相关组件",
  },
  shared: {
    collapse: "收起此部分",
    expand: "展开此部分",
    showMore: "显示全部",
    showLess: "收起",
    lines: "{count} 行",
    controls: "控制项",
    preview: "预览",
    presets: "预设",
    code: "代码",
    copy: "复制",
    copyCode: "复制代码",
    copied: "已复制到剪贴板",
    copyFailed: "复制失败，请选中代码手动复制。",
    reset: "重置",
    randomize: "随机",
    save: "保存",
    saved: "已保存",
    delete: "删除",
    cancel: "取消",
    name: "名称",
    untitled: "未命名",
    undo: "撤销",
    redo: "重做",
    clear: "清空",
    download: "下载",
    upload: "上传图片",
    color: "颜色",
    colors: "颜色",
    opacity: "不透明度",
    size: "尺寸",
    angle: "角度",
    add: "添加",
    remove: "移除",
    stage: {
      label: "舞台背景",
      light: "浅色",
      dark: "深色",
    },
    picker: {
      saturation: "饱和度与亮度",
      hue: "色相",
      alpha: "透明度",
      hex: "Hex 或 CSS 颜色",
      eyedropper: "从屏幕取色",
    },
    empty: "还没有保存任何内容",
    reducedMotion: "由于系统开启了减少动态效果，动画已暂停。",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
