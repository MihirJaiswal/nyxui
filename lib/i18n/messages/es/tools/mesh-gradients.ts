/** Spanish strings for the meshGradients tool. See ../../en/tools/mesh-gradients.ts. */
import type { Messages } from "../../index";

export const meshGradients: Messages["tools"]["meshGradients"] = {
  meta: {
    title: "Degradado mesh",
    h1: "Generador de degradados mesh",
    summary:
      "Arrastra puntos de color hasta formar un degradado mesh suave y animado.",
    seoTitle: "Generador de degradados mesh: animados, CSS y React",
    seoDescription:
      "Crea degradados mesh animados arrastrando puntos de color. Añade grano y distorsión y exporta CSS, Tailwind, PNG o un componente React con WebGL.",
  },
  seo: {
    howTo: [
      "Elige un ajuste predefinido o pulsa Aleatorio para obtener una paleta nueva.",
      "Arrastra los puntos de color sobre la vista previa para colocarlos. Selecciona un punto para cambiar su color y su radio, o añade hasta seis.",
      "Ajusta Movimiento (velocidad, distorsión, escala del ruido) y Textura (grano, suavidad).",
      "Copia el código CSS, Tailwind o React, o descarga un PNG.",
    ],
    features: [
      "Un componente React autónomo que anima el degradado con un shader WebGL y no necesita paquetes adicionales",
      "Salida CSS y Tailwind estática a partir de capas de radial-gradient",
      "Descarga en PNG del fotograma actual",
      "De tres a seis puntos de color arrastrables, cada uno con su propio color y radio",
      "Controles de grano, distorsión y suavidad para un acabado granulado y orgánico",
      "Doce ajustes predefinidos y un modo aleatorio; la animación se detiene si se prefiere reducir el movimiento",
    ],
    explainer: {
      title: "¿Qué es un degradado mesh?",
      body: [
        "Un degradado mesh mezcla varios colores situados en distintos puntos de una superficie. Un degradado lineal cambia de color a lo largo de una línea y uno radial se expande desde un único centro, así que ninguno produce las zonas de color suaves e irregulares de un mesh. Aquí cada punto tiene un color y un radio, y los colores se funden entre sí y con un color de fondo.",
        "CSS no tiene degradados mesh nativos, pero se pueden aproximar apilando varias capas de radial-gradient() sobre un color de fondo, cada una centrada en un punto y desvaneciéndose hasta transparent. Eso es lo que contienen las exportaciones CSS y Tailwind, y el resultado es estático.",
        "El movimiento fluido, la distorsión basada en ruido y el grano de película se calculan píxel a píxel, algo que encaja con la GPU. La exportación React dibuja el degradado con un pequeño fragment shader WebGL, se pausa fuera de pantalla y queda quieta para quien prefiere reducir el movimiento.",
      ],
    },
    faq: [
      {
        q: "¿Cómo hago un degradado mesh en CSS?",
        a: "Superpón varios fondos radial-gradient() sobre un background-color, cada uno colocado con at x% y% y desvaneciéndose hasta transparent. Coloca los puntos aquí y copia la pestaña CSS para obtener esas capas listas para pegar.",
      },
      {
        q: "¿Cómo añado un fondo degradado animado en React?",
        a: "Guarda el código de la pestaña React en un archivo de componente y renderiza <MeshGradient /> detrás de tu contenido, con el tamaño definido por className o style. Dibuja en un canvas con WebGL, incluye tus colores y ajustes como props por defecto y no necesita paquetes adicionales.",
      },
      {
        q: "¿La versión CSS se puede animar?",
        a: "No. La salida CSS y Tailwind es una aproximación estática de la disposición actual. El movimiento, la distorsión y el grano requieren el componente React; para una imagen fija con grano, descarga el PNG.",
      },
      {
        q: "¿Cómo creo un degradado con grano?",
        a: "Sube el control Grano en Textura. El grano lo dibuja el shader, así que aparece en el componente React y en el PNG, pero no en la salida CSS.",
      },
      {
        q: "¿Qué pasa si el navegador no admite WebGL?",
        a: "La vista previa de esta página pasa a la versión CSS estática. El componente exportado muestra solo su color de fondo, así que elige uno que funcione por sí solo.",
      },
      {
        q: "¿Este generador de degradados mesh es gratis?",
        a: "Sí. Es gratuito, no requiere cuenta y funciona por completo en tu navegador. El degradado actual se guarda en el almacenamiento local de este dispositivo.",
      },
    ],
  },
  hint: "Arrastra los puntos para mover los colores. Selecciona uno para editarlo; las flechas lo desplazan.",
  base: "Color de fondo",
  points: "Puntos",
  point: "Punto {n}",
  selectPoint: "Seleccionar punto {n}",
  handle:
    "Punto {n}, {x} % desde la izquierda, {y} % desde arriba. Las flechas lo mueven y Supr lo elimina.",
  addPoint: "Añadir punto",
  removePoint: "Eliminar punto {n}",
  limits: "De {min} a {max} puntos",
  selected: "Punto seleccionado",
  radius: "Radio",
  motion: "Movimiento",
  animate: "Animar",
  speed: "Velocidad",
  warp: "Distorsión",
  noiseScale: "Escala del ruido",
  texture: "Textura",
  grain: "Grano",
  softness: "Suavidad",
  play: "Reproducir",
  pause: "Pausar",
  downloadPng: "Descargar PNG",
  downloadFailed: "No se pudo crear el PNG.",
  fallback:
    "WebGL no está disponible, así que se muestra la versión CSS estática.",
  applyPreset: "Aplicar el preset {name}",
  codeNote:
    "La salida CSS y Tailwind es una aproximación estática. El movimiento, la distorsión y el grano requieren el componente React.",
  tabCss: "CSS",
  tabTailwind: "Tailwind",
  tabReact: "React",
};
