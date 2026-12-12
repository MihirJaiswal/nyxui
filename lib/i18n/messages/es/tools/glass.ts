/** Spanish strings for the glass tool. See ../../en/tools/glass.ts. */
import type { Messages } from "../../index";

export const glass: Messages["tools"]["glass"] = {
  meta: {
    title: "Generador de liquid glass",
    h1: "Generador de liquid glass y glassmorphism CSS",
    summary:
      "Liquid glass con refracción o vidrio esmerilado, en HTML, React o Tailwind.",
    seoTitle: "Generador de liquid glass CSS: glassmorphism y SVG",
    seoDescription:
      "Crea liquid glass que deforma lo que hay detrás o glassmorphism esmerilado. Ajusta refracción, desenfoque y tinte y copia HTML y CSS, React o Tailwind.",
  },
  seo: {
    howTo: [
      "Elige un estilo: Cúpula profunda, Prisma deformante, Cristal claro o Velo de escarcha. Cada uno viene con una escena que lo luce.",
      "Arrastra el vidrio sobre el titular y cambia de escena para ver cómo curva el texto, la luz y el color.",
      "Ajusta la refracción, la profundidad del borde y la dispersión, y después el desenfoque, la saturación, el tinte, el brillo y la sombra de la superficie.",
      "Copia el resultado como HTML con el filtro SVG y el CSS, un componente de React o una clase de Tailwind.",
    ],
    features: [
      "Refracción real: un filtro de desplazamiento SVG deforma el fondo a lo largo del borde del vidrio.",
      "Dispersión cromática que separa el rojo, el verde y el azul en los bordes, como una lente real.",
      "Glassmorphism esmerilado clásico con desenfoque del fondo, saturación y un tinte.",
      "Brillos en los bordes y una sombra suave, en la misma salida.",
      "Cuatro fondos, un fondo en movimiento opcional y una vista previa arrastrable para juzgar el efecto.",
      "Salida en HTML y CSS, React y Tailwind, con una alternativa esmerilada automática fuera de Chromium.",
    ],
    explainer: {
      title: "¿Cómo funciona el liquid glass en CSS?",
      body: [
        "El glassmorphism suele construirse con backdrop-filter: blur(), que desenfoca todo lo que hay detrás de un elemento, más un fondo translúcido y un borde fino y claro. Parece vidrio esmerilado, pero el vidrio real hace más que desenfocar: su borde curvo desvía la luz, así que lo que hay detrás se ve desplazado y estirado cerca del borde.",
        "Este generador recrea esa deformación con un filtro SVG. Un mapa de desplazamiento, una imagen pequeña cuyos canales rojo y azul indican cuánto mover cada píxel en horizontal y en vertical, es neutro en el centro y crece hacia los bordes. feDisplacementMap lo aplica al fondo, así que solo refracta el borde. Ejecutarlo tres veces con intensidades ligeramente distintas, una por canal de color, añade los halos de color de una lente real.",
        "Aquí los navegadores difieren. Los basados en Chromium pueden aplicar un filtro SVG mediante backdrop-filter: url(), mientras que Safari y Firefox hoy no pueden, así que el código generado comprueba si es Chromium y, si no, conserva el desenfoque esmerilado. El filtro y el mapa se dibujan para un tamaño de elemento concreto, así que vuelve a generarlos si el tamaño cambia.",
      ],
    },
    faq: [
      {
        q: "¿Cómo hago glassmorphism en CSS?",
        a: "Dale al elemento un fondo translúcido como rgba(255, 255, 255, 0.1), añade backdrop-filter: blur(12px) saturate(160%) con el prefijo -webkit- para Safari y termina con un brillo interior tenue y una sombra suave. El modo Esmerilado escribe todo esto por ti.",
      },
      {
        q: "¿Qué es el efecto liquid glass?",
        a: "Es un estilo de vidrio en el que el material parece deformar el contenido que hay detrás, sobre todo cerca de los bordes, en lugar de solo desenfocarlo. Se popularizó con el diseño Liquid Glass de Apple. En la web se consigue con un filtro de desplazamiento SVG aplicado al fondo.",
      },
      {
        q: "¿El liquid glass funciona en Safari y Firefox?",
        a: "Todavía no. No renderizan filtros SVG dentro de backdrop-filter. El código generado detecta los navegadores basados en Chromium y aplica allí la refracción, y todos los demás navegadores reciben la alternativa de vidrio esmerilado.",
      },
      {
        q: "¿Por qué la refracción se ve mal al cambiar el tamaño del elemento?",
        a: "El mapa de desplazamiento se dibuja para un ancho, un alto y un radio de esquina concretos. Define en el generador un tamaño que coincida con tu elemento, o vuelve a generar el filtro para cada tamaño que uses.",
      },
      {
        q: "¿backdrop-filter perjudica el rendimiento?",
        a: "Va bien para unos pocos elementos, pero se vuelve a dibujar cada vez que cambia el contenido que hay detrás. Evita muchos paneles de vidrio grandes sobre contenido con desplazamiento o animado, y mantén un radio de desenfoque moderado en dispositivos de poca potencia.",
      },
      {
        q: "¿Este generador de liquid glass es gratis?",
        a: "Sí. Es gratis, no necesita cuenta y funciona por completo en tu navegador. Tus últimos ajustes se guardan en el almacenamiento local de tu navegador.",
      },
    ],
  },
  mode: "Tipo de vidrio",
  modes: {
    liquid: "Líquido",
    frosted: "Esmerilado",
  },
  refractionSection: "Refracción",
  refraction: "Refracción",
  depth: "Profundidad del borde",
  dispersion: "Dispersión",
  surface: "Superficie",
  blur: "Desenfoque",
  saturation: "Saturación",
  tint: "Tinte",
  highlight: "Brillo del borde",
  shadow: "Sombra",
  shape: "Forma",
  width: "Ancho",
  height: "Alto",
  radius: "Radio de esquina",
  backdrop: "Fondo",
  backdrops: {
    abyss: "Mar profundo",
    spectrum: "Prisma",
    caustic: "Cristal",
    frost: "Escarcha",
  },
  moving: "Mover el fondo",
  movingHint: "Desplaza lentamente el fondo detrás del vidrio",
  dragHint: "Arrastra el vidrio",
  previewLabel: "Panel de vidrio sobre el fondo",
  fallbackNotice:
    "Este navegador no puede renderizar la refracción, así que ves la alternativa esmerilada. Abre la página en Chrome o Edge para ver el liquid glass.",
  presetHint: "Aplicar ajuste predefinido: {name}",
  presetApplied: "Aplicado: {name}",
  resetToast: "Vidrio restablecido",
  looks: "Estilos",
  presets: {
    deepDome: "Cúpula profunda",
    prismWarp: "Prisma deformante",
    clearCrystal: "Cristal claro",
    frostVeil: "Velo de escarcha",
  },
  lookHints: {
    deepDome:
      "Todo lo que hay debajo se desenfoca, pero los bordes se curvan como una lente, así que el vidrio parece grueso.",
    prismWarp:
      "Divide la luz de los bordes en un arcoíris, como un prisma de verdad.",
    clearCrystal:
      "Los bordes se curvan con fuerza, pero el centro queda nítido y se puede leer a través.",
    frostVeil:
      "Solo desenfoca un poco lo que hay detrás, así que el texto sigue siendo fácil de leer.",
  },
  customLook:
    "Ajustes personalizados. Elige un estilo para empezar de nuevo desde él.",
  // Comments written into the generated code.
  notes: {
    chromiumNote:
      "Refracción: los filtros SVG en backdrop-filter solo se renderizan en Chromium.",
    sizeNote:
      "El filtro está dibujado para este tamaño exacto. Vuelve a generarlo si el tamaño cambia.",
    detectNote: "Activa la refracción en navegadores basados en Chromium.",
    tailwindNote:
      "Tailwind cubre el aspecto esmerilado. Usa la pestaña HTML o React para la refracción.",
  },
  tabs: {
    html: "HTML + CSS",
    react: "React",
    tailwind: "Tailwind",
  },
};
