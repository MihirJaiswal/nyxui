/** Spanish strings for the /tools area. See ../../en/tools/index.ts. */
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
      title: "Generadores CSS gratis: sombras, degradados y más",
      description:
        "{count} generadores CSS gratis: sombras, degradados mesh, patrones de fondo, clip-path, líneas SVG y conversor de colores. Copia CSS, Tailwind o React.",
    },
    listItemName: "Herramienta {title}",
    hero: {
      h1: "Generadores CSS y herramientas de diseño gratis",
      titleLead: "Pequeñas herramientas para los detalles que",
      titleAccent: "hacen una UI.",
      intro:
        "{count} herramientas gratuitas en el navegador para sombras, degradados, patrones, formas, líneas y color. Ajusta a ojo y copia CSS, Tailwind o React listos para producción. Nada que instalar y nada sale de tu navegador.",
    },
    open: "Abrir herramienta",
    faqHeading: "Preguntas",
    faq: {
      free: {
        question: "¿Estas herramientas son gratis?",
        answer:
          "Sí. Todas las herramientas de esta página son gratuitas, no necesitan cuenta y funcionan por completo en tu navegador. Las imágenes que cargas nunca salen de tu dispositivo.",
      },
      output: {
        question: "¿Qué código exportan las herramientas?",
        answer:
          "CSS puro en todas, una clase de Tailwind cuando encaja y un pequeño componente de React en las animadas. Pégalo directamente en tu proyecto; no hay ninguna librería que instalar.",
      },
      saved: {
        question: "¿Dónde se guardan mis sombras, formas y trazados?",
        answer:
          "En el almacenamiento local de tu navegador. Se quedan en este dispositivo y en este navegador hasta que los borres o limpies los datos del sitio.",
      },
      nyxui: {
        question: "¿Qué relación tienen con los componentes de Nyx UI?",
        answer:
          "Producen las mismas piezas que usan los componentes: sombras en capas, degradados, máscaras y movimiento. Úsalas para afinar el aspecto de un componente o por sí solas.",
      },
    },
    cta: {
      text: "¿Prefieres componentes animados terminados en lugar de CSS suelto?",
      button: "Ver componentes",
    },
  },
  detail: {
    breadcrumb: "Herramientas",
    moreTools: "Más herramientas",
    allTools: "Todas las herramientas",
    notFoundTitle: "Herramienta no encontrada",
    howToHeading: "Cómo usarlo",
    featuresHeading: "Qué obtienes",
    faqHeading: "Preguntas",
    relatedHeading: "Componentes relacionados",
  },
  shared: {
    collapse: "Contraer sección",
    expand: "Expandir sección",
    showMore: "Ver todo",
    showLess: "Ver menos",
    lines: "{count} líneas",
    controls: "Controles",
    preview: "Vista previa",
    presets: "Ajustes predefinidos",
    code: "Código",
    copy: "Copiar",
    copyCode: "Copiar código",
    copied: "Copiado al portapapeles",
    copyFailed: "No se pudo copiar. Selecciona el código y cópialo a mano.",
    reset: "Restablecer",
    randomize: "Aleatorio",
    save: "Guardar",
    saved: "Guardado",
    delete: "Eliminar",
    cancel: "Cancelar",
    name: "Nombre",
    untitled: "Sin título",
    undo: "Deshacer",
    redo: "Rehacer",
    clear: "Limpiar",
    download: "Descargar",
    upload: "Subir imagen",
    color: "Color",
    colors: "Colores",
    opacity: "Opacidad",
    size: "Tamaño",
    angle: "Ángulo",
    add: "Añadir",
    remove: "Quitar",
    stage: {
      label: "Fondo del escenario",
      light: "Claro",
      dark: "Oscuro",
    },
    picker: {
      saturation: "Saturación y brillo",
      hue: "Tono",
      alpha: "Alfa",
      hex: "Hex o color CSS",
      eyedropper: "Tomar un color de la pantalla",
    },
    empty: "Aún no hay nada guardado",
    reducedMotion:
      "Animación en pausa porque tu sistema pide reducir el movimiento.",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
