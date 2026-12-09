import type { Messages } from "./index";
import { docs } from "./es/docs";
import { global } from "./es/global";
import { landing } from "./es/landing";
import { pro } from "./es/pro";
import { skills } from "./es/skills";

export const es: Messages = {
  common: {
    language: "Idioma",
    readInEnglish: "Leer en inglés",
    viewIn: "Ver esta página en {language}",
    dismiss: "Cerrar",
  },
  global,
  landing,
  skills,
  pro,
  docs,
};
