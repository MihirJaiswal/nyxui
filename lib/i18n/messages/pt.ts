/**
 * Brazilian Portuguese UI strings. Keys mirror ./en.ts (checked by the
 * Messages type). Each area lives in its own file under ./pt/.
 */
import type { Messages } from "./index";
import { docs } from "./pt/docs";
import { global } from "./pt/global";
import { landing } from "./pt/landing";
import { pro } from "./pt/pro";
import { skills } from "./pt/skills";
import { tools } from "./pt/tools";

export const pt: Messages = {
  common: {
    language: "Idioma",
    readInEnglish: "Ler em inglês",
    viewIn: "Ver esta página em {language}",
    dismiss: "Dispensar",
  },
  global,
  landing,
  skills,
  tools,
  pro,
  docs,
};
