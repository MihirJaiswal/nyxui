/**
 * Registers every translated dictionary. Imported once by the root layout;
 * a language missing here falls back to English.
 */
import { registerMessages } from "./index";
import { es } from "./es";
import { ja } from "./ja";
import { ko } from "./ko";
import { pt } from "./pt";
import { zh } from "./zh";

registerMessages("ja", ja);
registerMessages("zh", zh);
registerMessages("ko", ko);
registerMessages("es", es);
registerMessages("pt", pt);
