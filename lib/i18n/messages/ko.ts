import type { Messages } from "./index";
import { docs } from "./ko/docs";
import { global } from "./ko/global";
import { landing } from "./ko/landing";
import { pro } from "./ko/pro";
import { skills } from "./ko/skills";
import { tools } from "./ko/tools";

export const ko: Messages = {
  common: {
    language: "언어",
    readInEnglish: "영어로 읽기",
    viewIn: "{language} 버전으로 이 페이지 보기",
    dismiss: "닫기",
  },
  global,
  landing,
  skills,
  tools,
  pro,
  docs,
};
