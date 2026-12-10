import type { Messages } from "./index";
import { docs } from "./zh/docs";
import { global } from "./zh/global";
import { landing } from "./zh/landing";
import { pro } from "./zh/pro";
import { skills } from "./zh/skills";
import { tools } from "./zh/tools";

export const zh: Messages = {
  common: {
    language: "语言",
    readInEnglish: "阅读英文版",
    viewIn: "以{language}查看此页面",
    dismiss: "关闭",
  },
  global,
  landing,
  skills,
  tools,
  pro,
  docs,
};
