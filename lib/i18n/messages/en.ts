/**
 * English UI strings: the source dictionary. Every other language must have
 * exactly these keys (checked by the Messages type). Code, product names and
 * install commands are never translated. Each area lives in its own file.
 */
import { docs } from "./en/docs";
import { global } from "./en/global";
import { landing } from "./en/landing";
import { pro } from "./en/pro";
import { skills } from "./en/skills";
import { tools } from "./en/tools";

export const en = {
  common: {
    language: "Language",
    readInEnglish: "Read in English",
    viewIn: "View this page in {language}",
    dismiss: "Dismiss",
  },
  global,
  landing,
  skills,
  tools,
  pro,
  docs,
} as const;
