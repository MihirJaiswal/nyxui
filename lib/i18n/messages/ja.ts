/** Japanese UI strings. Keys mirror ./en.ts (enforced by the Messages type). */
import type { Messages } from "./index";
import { docs } from "./ja/docs";
import { global } from "./ja/global";
import { landing } from "./ja/landing";
import { pro } from "./ja/pro";
import { skills } from "./ja/skills";
import { tools } from "./ja/tools";

export const ja: Messages = {
  common: {
    language: "言語",
    readInEnglish: "英語で読む",
    viewIn: "このページを{language}で表示",
    dismiss: "閉じる",
  },
  global,
  landing,
  skills,
  tools,
  pro,
  docs,
};
