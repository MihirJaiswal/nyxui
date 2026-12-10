/** Spanish strings for the clipPaths tool. See ../../en/tools/clip-paths.ts. */
import type { Messages } from "../../index";

export const clipPaths: Messages["tools"]["clipPaths"] = {
  meta: {
    title: "Editor de clip-path",
    h1: "Generador de clip-path CSS",
    summary:
      "Elige o dibuja una forma, arrastra sus puntos y recorta cualquier imagen.",
    seoTitle: "Generador de clip-path CSS: polígonos y formas SVG",
    seoDescription:
      "Generador de clip-path CSS gratis. Parte de unas 40 formas, arrastra puntos y tiradores, previsualiza sobre una imagen y copia CSS, SVG o Tailwind.",
  },
  seo: {
    howTo: [
      "Elige una forma de la biblioteca o pega el atributo d de un trazado SVG.",
      "Arrastra los puntos y los tiradores de curva en el lienzo. Haz doble clic en un borde para añadir un punto; selecciona un punto y pulsa Supr para quitarlo.",
      "Previsualiza el recorte con un degradado, un color sólido o tu propia imagen, y ajusta el ancho y el alto del elemento.",
      "Copia el resultado como CSS, SVG o clase de Tailwind, o guarda la forma para reutilizarla.",
    ],
    features: [
      "Salida CSS clip-path: polygon() para formas rectas y path() para curvas",
      "clipPath SVG adaptable con unidades objectBoundingBox",
      "Clase de Tailwind con valor arbitrario, lista para pegar en el marcado",
      "Biblioteca de unas 40 formas poligonales y curvas, e importación de trazados SVG propios",
      "Edición de curvas con tiradores Bézier, ajuste a la cuadrícula y desplazamiento con el teclado",
      "Deshacer y rehacer, vista previa de la transformación entre polígonos y formas guardadas en tu navegador",
    ],
    explainer: {
      title: "¿Qué es clip-path en CSS?",
      body: [
        "La propiedad clip-path de CSS recorta un elemento a una forma: lo que queda fuera no se pinta ni recibe eventos de puntero. Acepta las formas básicas polygon(), circle(), ellipse() e inset(), además de path(), que usa datos de trazado SVG, y url(), que apunta a un elemento <clipPath> de SVG.",
        "Las coordenadas de polygon() pueden ir en porcentajes, así que la forma se adapta a la caja del elemento. path() usa números sin unidad que se interpretan como píxeles, por lo que su tamaño es fijo; para una forma curva adaptable, lo habitual es un clipPath SVG con unidades objectBoundingBox. Las formas básicas y path() funcionan en todos los navegadores principales actuales.",
        "clip-path admite transiciones y animaciones. Entre dos valores polygon() el navegador interpola punto a punto, lo que solo funciona si ambos polígonos tienen el mismo número de puntos; si no, la forma cambia de golpe, sin transición suave.",
      ],
    },
    faq: [
      {
        q: "¿Cómo hago un polígono con clip-path en CSS?",
        a: "Escribe las esquinas como pares x y dentro de polygon(); por ejemplo, un triángulo es clip-path: polygon(50% 0%, 100% 100%, 0% 100%). En este generador arrastras los puntos en el lienzo y el valor de polygon() se escribe solo.",
      },
      {
        q: "¿Se puede animar clip-path?",
        a: "Sí. clip-path funciona con transiciones y animaciones con keyframes de CSS. Para una transformación suave entre dos polígonos, ambos deben tener el mismo número de puntos; en ese caso, la vista previa de la transformación muestra el resultado.",
      },
      {
        q: "¿Cómo uso clip-path en Tailwind?",
        a: "Tailwind no incluye utilidades de clip-path, así que usa una propiedad arbitraria como [clip-path:polygon(50%_0%,100%_100%,0%_100%)], con guiones bajos en lugar de espacios. La pestaña Tailwind copia esa clase para la forma actual.",
      },
      {
        q: "¿Qué diferencia hay entre clip-path y mask?",
        a: "clip-path recorta el elemento con una forma geométrica de bordes nítidos: cada píxel se ve o no se ve. mask usa una imagen o un degradado, así que permite bordes suaves y transparencias parciales según el alfa o la luminancia.",
      },
      {
        q: "¿Puedo usar un trazado SVG como clip-path?",
        a: "Sí. Pega el atributo d del trazado en el campo de trazado SVG propio y la forma se estira para llenar el elemento. Los comandos de arco (A) no son compatibles, así que conviértelos antes en curvas.",
      },
      {
        q: "¿Este generador de clip-path es gratis?",
        a: "Sí. Es gratis, no necesita cuenta y funciona en tu navegador. Las imágenes que cargas para previsualizar el recorte se quedan en tu dispositivo y nunca se suben.",
      },
    ],
  },
  library: {
    title: "Formas",
    filter: "Filtrar formas",
    filters: {
      all: "Todas",
      polygons: "Polígonos",
      curves: "Curvas",
      saved: "Guardadas",
    },
    use: "Usar forma: {name}",
    deleteSaved: "Eliminar forma guardada: {name}",
    savedEmpty: "Guarda una forma desde el panel y aparecerá aquí.",
  },
  editor: {
    label: "Editor de formas",
    point: "Punto {n}, {x} % en horizontal, {y} % en vertical",
    control: "Tirador de curva {n}, {x} % en horizontal, {y} % en vertical",
    hintPolygon:
      "Arrastra un punto para moverlo. Haz doble clic en un borde para añadir uno; selecciona un punto y pulsa Supr para quitarlo.",
    hintCurve:
      "Arrastra anclas y tiradores. Las flechas mueven el tirador enfocado; con Mayús, en pasos más grandes.",
  },
  panel: {
    shape: "Forma",
    points: "{count} puntos",
    anchors: "{count} anclas",
    addPoint: "Añadir punto",
    removePoint: "Quitar punto",
    minPoints: "Un polígono necesita al menos 3 puntos.",
    morph: "Ver transformación",
    morphHint:
      "Reproduce una transición de la forma anterior a esta. Funciona cuando ambas son polígonos con el mismo número de puntos.",
    grid: "Cuadrícula",
    snap: "Ajustar a la cuadrícula",
    gridStep: "Paso de la cuadrícula",
    fill: "Relleno",
    fillModes: {
      preset: "Degradado",
      image: "Imagen",
      solid: "Color",
    },
    replaceImage: "Cambiar imagen",
    imageEmpty:
      "Elige una imagen para recortar. Mientras tanto, un degradado rellena la forma.",
    imageHint: "Tu imagen se queda en este navegador y nunca se sube.",
    ghost: "Opacidad de la silueta",
    element: "Elemento",
    width: "Ancho",
    height: "Alto",
    radius: "Radio de esquina",
    radiusHint:
      "El radio de esquina solo ayuda en la vista previa y no se incluye en el código exportado.",
    custom: "Trazado SVG propio",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint:
      "Pega el atributo d de un trazado SVG. Se estira para ocupar todo el elemento.",
    customName: "Trazado propio",
    applyPath: "Usar trazado",
    errors: {
      empty: "Primero pega los datos del trazado.",
      arc: "Los comandos de arco (A) no son compatibles. Convierte los arcos en curvas en tu editor y vuelve a intentarlo.",
      invalid:
        "Esto no parece un trazado válido. Revisa los comandos y los números.",
      flat: "Ese trazado no tiene área, así que no hay nada que recortar.",
    },
    saveTitle: "Guardar forma",
    namePlaceholder: "Nombre de la forma",
    savedToast: "Se guardó “{name}”",
    deletedToast: "Se eliminó “{name}”",
  },
  code: {
    pathNote:
      "path() usa px para un elemento de {width} × {height} y no se adapta a su tamaño. Usa la versión SVG para una forma adaptable.",
    svgNote:
      "Coloca este SVG una sola vez en la página y apunta clip-path a su id. La forma se adapta al elemento.",
  },
};
