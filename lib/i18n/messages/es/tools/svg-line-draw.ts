/** Spanish strings for the svgLineDraw tool. See ../../en/tools/svg-line-draw.ts. */
import type { Messages } from "../../index";

export const svgLineDraw: Messages["tools"]["svgLineDraw"] = {
  meta: {
    title: "Dibujo de líneas SVG",
    h1: "Generador de animación de dibujo de líneas SVG",
    summary:
      "Dibuja una línea a mano, mira cómo se dibuja sola y copia el código.",
    seoTitle: "Generador de animación de líneas SVG y trazados a mano",
    seoDescription:
      "Dibuja o pega un trazado SVG y anímalo para que se dibuje solo. Exporta React con motion pathLength, keyframes CSS con stroke-dashoffset o SVG. Gratis.",
  },
  seo: {
    howTo: [
      "Mantén pulsado y arrastra en el lienzo para dibujar una línea, o carga un ejemplo o pega datos de un trazado.",
      "Ajusta el suavizado y cambia a Editar para arrastrar los puntos y sus manejadores.",
      "Define el color, el grosor, el remate y la unión del trazo.",
      "Elige la duración, la curva y la repetición (una vez, en bucle o dibujar y borrar) y revísalo en Vista previa.",
      "Copia el código React, CSS o SVG, o descarga el archivo .svg.",
    ],
    features: [
      "Trazos a mano simplificados y ajustados a trazados SVG suaves con curvas Bézier cúbicas",
      "Modo de edición para mover puntos y manejadores, con ajuste fino por teclado",
      "Exportación React: un componente de motion/react que anima pathLength",
      'Exportación CSS: @keyframes de stroke-dasharray y stroke-dashoffset con pathLength="1"',
      "Una vez, en bucle o dibujar y borrar, con duración, retardo, curva y escalonado entre trazos",
      "Ejemplos listos, datos de trazado pegados y salida SVG estática",
    ],
    explainer: {
      title: "¿Cómo funciona una animación de dibujo de líneas SVG?",
      body: [
        "Una animación de dibujo de líneas usa dos propiedades del trazo. stroke-dasharray divide el trazo en guiones y huecos; si un solo guion mide lo mismo que todo el trazado, la línea se ve continua. stroke-dashoffset desplaza el punto donde empieza ese patrón. Con un desplazamiento igual a la longitud del trazado, el guion visible sale del trazado y solo queda el hueco. Si animas el desplazamiento desde la longitud hasta 0, el trazo parece dibujarse solo de principio a fin.",
        'Puedes medir cada trazado con getTotalLength(), pero es más sencillo poner pathLength="1" en el trazado: el navegador lo trata como si midiera una unidad, así que stroke-dasharray: 1 1 y un desplazamiento animado de 1 a 0 sirven para cualquier forma. La exportación CSS usa este método. En React, la propiedad pathLength de motion.path en Motion hace lo mismo: animas de 0 a 1 y Motion calcula los valores de los guiones.',
      ],
    },
    faq: [
      {
        q: "¿Cómo animo el dibujo de un trazado SVG en React?",
        a: "Renderiza el trazado como motion.path de motion/react y anima pathLength de 0 a 1. La pestaña React te da un componente listo con tus tiempos, que muestra la línea terminada si el usuario prefiere reducir el movimiento.",
      },
      {
        q: "¿Cómo hago una animación de línea dibujada a mano en CSS?",
        a: 'Añade pathLength="1" al trazado, define stroke-dasharray: 1 1 y stroke-dashoffset: 1, y anima el desplazamiento hasta 0 con @keyframes. Dibuja tu línea aquí y la pestaña CSS escribe el marcado y la hoja de estilos por ti.',
      },
      {
        q: "¿Por qué no funciona mi animación de stroke-dashoffset?",
        a: 'Normalmente los valores de los guiones no coinciden con la longitud del trazado, así que la línea ya se ve o nunca aparece. Usa pathLength="1" o la longitud de getTotalLength(). Comprueba también que el trazado tenga stroke y fill="none".',
      },
      {
        q: "¿Esta herramienta de dibujo de líneas SVG es gratis?",
        a: "Sí. Funciona en tu navegador sin registro, y puedes usar el código exportado en cualquier proyecto.",
      },
      {
        q: "¿Puedo controlar la velocidad de la animación?",
        a: "Sí. Define la duración y el retardo, elige una curva de animación y la pausa entre repeticiones. Con varios trazos puedes dibujarlos uno a uno con escalonado o todos a la vez.",
      },
      {
        q: "¿Puedo animar un trazado SVG que ya tengo?",
        a: "Sí. Pega el atributo d del trazado, y si quieres su viewBox, en Pegar un trazado, y luego dale estilo y expórtalo como un dibujo.",
      },
    ],
  },
  modes: {
    label: "Modo",
    draw: "Dibujar",
    edit: "Editar",
    preview: "Vista previa",
  },
  canvas: {
    label: "Lienzo de dibujo. Mantén pulsado y arrastra para trazar.",
    drawHint: "Mantén pulsado y arrastra en cualquier parte para dibujar",
    editHint:
      "Arrastra un punto o sus manejadores. Las flechas mueven el elemento enfocado (Mayús para 10) y Suprimir borra un punto.",
    emptyEdit:
      "Aún no hay nada que editar. Dibuja un trazo o elige un ejemplo.",
    emptyPreview:
      "Aún no hay nada que reproducir. Dibuja un trazo o elige un ejemplo.",
    anchor: "Punto {index} del trazo {stroke}",
    handleIn: "Manejador de entrada del punto {index}, trazo {stroke}",
    handleOut: "Manejador de salida del punto {index}, trazo {stroke}",
    replay: "Repetir",
    play: "Reproducir una vez",
    stats: "Trazos: {strokes} · Puntos: {points}",
  },
  drawing: {
    title: "Dibujo",
    smoothing: "Suavizado",
    smoothingHint: "Reajusta los trazos a mano alzada hasta que los edites.",
    decimals: "Decimales en los datos del trazado",
  },
  stroke: {
    title: "Trazo",
    width: "Grosor",
    linecap: "Extremo de línea",
    linejoin: "Unión de línea",
    caps: {
      butt: "Plano",
      round: "Redondo",
      square: "Cuadrado",
    },
    joins: {
      miter: "Inglete",
      round: "Redonda",
      bevel: "Biselada",
    },
    dashed: "Línea discontinua",
    dash: "Guion",
    gap: "Espacio",
  },
  animation: {
    title: "Animación",
    duration: "Duración",
    delay: "Retraso",
    easing: "Curva de aceleración",
    easings: {
      linear: "Lineal",
      easeIn: "Entrada suave",
      easeOut: "Salida suave",
      easeInOut: "Entrada y salida suaves",
      spring: "Rebote elástico",
      expo: "Salida exponencial",
      sharp: "Entrada y salida marcadas",
    },
    repeat: "Repetición",
    repeats: {
      once: "Una vez",
      loop: "Bucle",
      yoyo: "Dibujar y borrar",
    },
    pause: "Pausa entre repeticiones",
    order: "Varios trazos",
    orders: {
      sequential: "Uno a uno",
      together: "A la vez",
    },
    stagger: "Desfase",
    reverse: "Invertir dirección",
    reverseHint: "Dibuja cada trazo desde su final.",
  },
  paste: {
    title: "Pegar un trazado",
    d: "Datos del trazado (d)",
    viewBox: "viewBox (opcional)",
    load: "Cargar trazado",
    loaded: "Trazado cargado",
    errors: {
      empty: "Primero pega los datos de un trazado.",
      invalid:
        "Esos no son datos de trazado SVG válidos. Deben empezar por M y usar comandos como L, C, Q, A y Z.",
      noSegments: "El trazado no tiene segmentos que dibujar.",
      viewBox:
        "Un viewBox necesita cuatro números, con ancho y alto mayores que cero.",
    },
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBoxPlaceholder: "0 0 200 160",
  },
  examples: {
    title: "Ejemplos",
    load: "Cargar ejemplo: {name}",
    loaded: "{name} cargado",
  },
  saved: {
    title: "Trazados guardados",
    placeholder: "Ponle nombre a este dibujo",
    nameLabel: "Nombre del dibujo",
    nothingToSave: "Dibuja algo antes de guardar.",
    savedToast: "«{name}» guardado",
    loadedToast: "«{name}» cargado",
    load: "Cargar {name}",
    delete: "Eliminar {name}",
    count: "{count} trazos",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: "Descargar .svg",
    empty: "<!-- Dibuja algo para obtener el código -->",
  },
  cleared: "Lienzo borrado",
};
