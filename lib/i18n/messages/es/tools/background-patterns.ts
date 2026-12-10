/** Spanish strings for the backgroundPatterns tool. See ../../en/tools/background-patterns.ts. */
import type { Messages } from "../../index";

export const backgroundPatterns: Messages["tools"]["backgroundPatterns"] = {
  meta: {
    title: "Patrones de fondo",
    h1: "Generador de patrones de fondo CSS",
    summary:
      "Puntos, cuadrículas y rayas con degradados y máscaras de fundido, en CSS puro.",
    seoTitle: "Generador de patrones CSS: puntos, cuadrículas y rayas",
    seoDescription:
      "Crea patrones de fondo CSS gratis: puntos, cuadrículas, rayas y damero con degradados y fundidos. Copia CSS, clases de Tailwind o JSX, sin imágenes.",
  },
  seo: {
    howTo: [
      "Elige un tipo de patrón, como puntos, cuadrícula, rayas o damero, o empieza desde un ajuste predefinido.",
      "Ajusta el tamaño de celda, el grosor de línea o el tamaño de punto, y los colores del patrón y del fondo.",
      "Si quieres, añade un degradado lineal o radial, pintado sobre el patrón o usado para teñirlo.",
      "Añade una máscara de fundido radial o lineal, elige dónde sigue visible el patrón y ajusta su tamaño y suavidad.",
      "Copia el resultado desde la pestaña CSS, Tailwind o JSX.",
    ],
    features: [
      "Ocho tipos de patrón: puntos, retícula de puntos, cuadrícula, cuadrícula discontinua, rayas, damero, cruces y ninguno",
      "CSS puro basado en background-image, background-size y mask-image",
      "Clases de Tailwind v4 con valores arbitrarios, listas para pegar en className",
      "Un componente JSX que deja el patrón en su propia capa detrás del contenido",
      "Máscaras de fundido radiales o lineales ancladas a cualquier borde, esquina o al centro",
      "Ajustes predefinidos para empezar y ningún archivo de imagen: todo son degradados CSS",
    ],
    explainer: {
      title: "¿Cómo se hace un patrón de fondo solo con CSS?",
      body: [
        "Un patrón de fondo CSS es una pequeña tesela dibujada con degradados que el navegador repite. Un radial-gradient() con una parada de color brusca dibuja un punto; un linear-gradient() que pasa de un color a transparent tras uno o dos píxeles dibuja una línea. Si background-size coincide con el tamaño de celda, por ejemplo 24px 24px, la tesela se repite por todo el elemento: un punto se convierte en una retícula de puntos y dos líneas perpendiculares, en una cuadrícula. Las rayas salen de repeating-linear-gradient(), que se repite por sí solo en cualquier ángulo, y el damero puede dibujarse con conic-gradient().",
        "En una misma lista de background-image se pueden apilar varios degradados, cada uno con su tamaño y posición; así se combinan cuadrículas, cruces y capas de color. Para que el patrón se desvanezca hacia un borde, añade mask-image con un degradado radial o lineal que vaya de opaco a transparente: donde la máscara es opaca el patrón se ve, y donde es transparente desaparece. La máscara también oculta los hijos del elemento, así que coloca el patrón en una capa aparte detrás del contenido.",
      ],
    },
    faq: [
      {
        q: "¿Hay algún generador de patrones CSS gratis?",
        a: "Sí. Este generador es gratuito, no requiere cuenta y funciona en el navegador. Produce CSS puro, clases de Tailwind o un componente JSX que copias en tu proyecto.",
      },
      {
        q: "¿Cómo hago un fondo de retícula de puntos en Tailwind?",
        a: "Elige Puntos o Retícula de puntos, ajusta el tamaño de celda y de punto y abre la pestaña Tailwind. Obtendrás clases de Tailwind v4 con valores arbitrarios, como bg-[radial-gradient(…)] junto a bg-size-[…], para añadir al className del elemento.",
      },
      {
        q: "¿Cómo difumino un patrón de fondo en los bordes?",
        a: "Usa mask-image con un degradado de opaco a transparente centrado donde el patrón debe seguir visible. Aquí basta con elegir una máscara de fundido radial o lineal, fijar su anclaje o dirección y ajustar tamaño y suavidad; el código exportado incluye también la alternativa -webkit-mask-image.",
      },
      {
        q: "¿Los patrones CSS afectan al rendimiento?",
        a: "Normalmente no. El navegador dibuja los degradados sin ninguna petición de red, y unas pocas capas en una sección cuestan poco de pintar. Áreas enmascaradas muy grandes, muchas capas apiladas o animar el patrón sí añaden trabajo de pintado, así que conviene dejar estáticos los patrones decorativos.",
      },
      {
        q: "¿Puedo crear un patrón de fondo sin imágenes ni archivos SVG?",
        a: "Sí. Todos los patrones de esta herramienta se construyen solo con degradados CSS, así que no hay nada que descargar ni alojar, y los colores y tamaños se pueden editar directamente en el código.",
      },
      {
        q: "¿Por qué la máscara de fundido también desvanece mi contenido?",
        a: "Porque mask-image se aplica a todo el elemento, hijos incluidos. Coloca el patrón en su propia capa con posición absoluta detrás del contenido, como hace la salida JSX.",
      },
    ],
  },
  pattern: {
    title: "Patrón",
    label: "Tipo de patrón",
    types: {
      dots: "Puntos",
      dotGrid: "Retícula de puntos",
      grid: "Cuadrícula",
      dashedGrid: "Cuadrícula discontinua",
      stripes: "Rayas",
      checker: "Damero",
      plus: "Cruces",
      none: "Ninguno",
    },
    cellSize: "Tamaño de celda",
    squareSize: "Tamaño de casilla",
    thickness: "Grosor de línea",
    dotSize: "Tamaño del punto",
    color: "Color del patrón",
    background: "Fondo",
  },
  gradient: {
    title: "Degradado",
    type: "Tipo de degradado",
    types: {
      none: "Ninguno",
      linear: "Lineal",
      radial: "Radial",
    },
    blend: "Ubicación del degradado",
    blends: {
      over: "Sobre el patrón",
      tint: "Teñir el patrón",
    },
    tintHint:
      "El degradado ahora colorea el patrón. Del color del patrón solo cuenta su opacidad.",
    tintNeedsPattern: "Elige un patrón para teñirlo con el degradado.",
    stops: "Paradas de color",
    stop: "Parada {n}",
    stopColor: "Color de la parada {n}",
    addStop: "Añadir parada",
    removeStop: "Quitar parada {n}",
    shape: "Forma",
    shapes: {
      ellipse: "Elipse",
      circle: "Círculo",
    },
    center: "Centro",
  },
  mask: {
    title: "Máscara de fundido",
    type: "Tipo de fundido",
    types: {
      none: "Ninguno",
      radial: "Radial",
      linear: "Lineal",
    },
    position: "Visible desde",
    direction: "Fundir hacia",
    size: "Tamaño del fundido",
    length: "Longitud del fundido",
    softness: "Suavidad",
  },
  anchors: {
    topLeft: "Arriba a la izquierda",
    top: "Arriba",
    topRight: "Arriba a la derecha",
    left: "Izquierda",
    center: "Centro",
    right: "Derecha",
    bottomLeft: "Abajo a la izquierda",
    bottom: "Abajo",
    bottomRight: "Abajo a la derecha",
  },
  sample: {
    show: "Mostrar título de ejemplo",
    hide: "Ocultar título de ejemplo",
    eyebrow: "Novedad",
    title: "Crea interfaces que se sienten vivas",
    body: "Un título de ejemplo para juzgar el patrón detrás de contenido real.",
  },
  presetLabel: "Aplicar el ajuste {name}",
  codeNote:
    "Coloca el patrón en su propia capa detrás del contenido: la máscara de fundido también desvanece los hijos del elemento.",
};
