/** Spanish strings for the shadows tool. See ../../en/tools/shadows.ts. */
import type { Messages } from "../../index";

export const shadows: Messages["tools"]["shadows"] = {
  meta: {
    title: "Generador de sombras",
    h1: "Generador de sombras CSS (box-shadow)",
    summary: "Apila box-shadows, ajusta claro y oscuro y copia CSS o Tailwind.",
    seoTitle: "Generador de box-shadow CSS: sombras en capas y Tailwind",
    seoDescription:
      "Crea sombras CSS suaves y en capas de forma visual. Combina capas interiores y exteriores, ajusta claro y oscuro y copia CSS, Tailwind o variables CSS.",
  },
  seo: {
    howTo: [
      "Parte de un ajuste predefinido o añade una capa para crear una sombra desde cero.",
      "Ajusta el desplazamiento X e Y, el desenfoque, la extensión, el color y la opción interior de cada capa, y reordena u oculta capas en la pila.",
      "Cambia la vista previa a oscuro y ajusta una sombra oscura aparte, o copia la clara como punto de partida.",
      "Copia el resultado como CSS, una clase de Tailwind o variables CSS, y guarda las sombras que quieras reutilizar.",
    ],
    features: [
      "Pilas de box-shadow en capas: añade, duplica, reordena, oculta y elimina capas.",
      "Capas interiores (inset) y exteriores combinadas en un solo valor de box-shadow.",
      "Conjuntos de sombras distintos para claro y oscuro, con un clic para copiar el claro al oscuro.",
      "Ajustes predefinidos para empezar, con sombras suaves en capas, brillos de color y sombras interiores.",
      "Salida CSS con reglas para prefers-color-scheme y .dark, clases de Tailwind shadow-[…] y dark:shadow-[…], o variables CSS --shadow-custom.",
      "Sombras guardadas y favoritos en el localStorage de tu navegador.",
    ],
    explainer: {
      title: "¿Cómo funcionan las sombras box-shadow en capas?",
      body: [
        "La propiedad box-shadow acepta una lista de sombras separadas por comas. Cada una tiene un desplazamiento X e Y, un radio de desenfoque opcional, un radio de extensión opcional y un color, y la palabra clave inset la dibuja dentro del elemento en lugar de fuera. La primera sombra de la lista se pinta encima y todas las capas siguen el border-radius del elemento.",
        "Una sola sombra con mucho desenfoque suele verse plana o sucia. Los objetos reales proyectan una sombra oscura y ceñida junto al borde y otra más amplia y tenue a mayor distancia. Apilar varias sombras que crecen en desplazamiento y desenfoque, cada una con poca opacidad, imita esa caída de luz; por eso las sombras en capas se ven más suaves y naturales.",
        "Sobre fondos oscuros las sombras pierden contraste, así que los temas oscuros suelen necesitar más opacidad o un anillo claro muy sutil que marque el borde. Mantener sombras separadas para claro y oscuro, alternadas con prefers-color-scheme o una clase .dark, da a cada tema la sombra que le corresponde.",
      ],
    },
    faq: [
      {
        q: "¿Cómo hago una sombra suave en CSS?",
        a: "Apila varias capas de box-shadow en una misma declaración, cada una con un desplazamiento Y y un desenfoque algo mayores y poca opacidad. El resultado se ve más suave que una sola sombra muy difuminada, y los ajustes predefinidos de esta herramienta son un buen punto de partida.",
      },
      {
        q: "¿Cómo uso un box-shadow personalizado en Tailwind?",
        a: "Usa un valor arbitrario como shadow-[0_1px_2px_rgba(0,0,0,0.1)], con guiones bajos en lugar de espacios. La pestaña Tailwind genera esa clase para toda la pila y añade una clase dark:shadow-[…] cuando la sombra oscura es distinta.",
      },
      {
        q: "¿Qué diferencia hay entre box-shadow inset y exterior?",
        a: "Una sombra exterior se dibuja fuera del borde del elemento y lo hace parecer elevado. Una sombra inset se dibuja dentro, de modo que el elemento parece hundido o presionado. Ambos tipos pueden mezclarse en una misma lista de box-shadow.",
      },
      {
        q: "¿Puedo usar otra box-shadow en modo oscuro?",
        a: "Sí. Sobrescribe la sombra dentro de una media query prefers-color-scheme: dark o bajo una clase .dark. Este generador mantiene pilas separadas para claro y oscuro y escribe ambas, como reglas CSS o como variables CSS que cambian solas.",
      },
      {
        q: "¿box-shadow afecta al diseño de la página?",
        a: "No. Una box-shadow no ocupa espacio ni cambia el tamaño o la posición del elemento, así que puede superponerse al contenido vecino. Aun así, desenfoques muy grandes en muchos elementos, o animar la propia box-shadow, pueden ser costosos de pintar.",
      },
      {
        q: "¿Este generador de box-shadow es gratis?",
        a: "Sí. Es gratuito, no requiere cuenta y funciona por completo en tu navegador. Las sombras que guardas se almacenan en el almacenamiento local del navegador.",
      },
    ],
  },
  editing: "Editando",
  copyLightToDark: "Copiar claro a oscuro",
  copiedLightToDark: "Sombra clara copiada a oscuro",
  layers: "Capas",
  layer: "Capa {n}",
  selectLayer: "Editar capa {n}",
  addLayer: "Añadir capa",
  duplicateLayer: "Duplicar capa",
  removeLayer: "Eliminar capa",
  moveUp: "Subir capa",
  moveDown: "Bajar capa",
  showLayer: "Mostrar capa",
  hideLayer: "Ocultar capa",
  hidden: "Oculta",
  noLayers: "Aún no hay capas. Añade una para empezar a dar forma a la sombra.",
  offsetX: "Desplazamiento X",
  offsetY: "Desplazamiento Y",
  blur: "Desenfoque",
  spread: "Extensión",
  inset: "Interior",
  insetHint: "Dibuja la sombra dentro del elemento",
  element: "Elemento",
  width: "Ancho",
  height: "Alto",
  radius: "Radio de esquina",
  fill: "Relleno",
  presetHint: "Aplicar preajuste: {name}",
  presetApplied: "{name} aplicado",
  savedTitle: "Sombras guardadas",
  savePlaceholder: "Ponle nombre a esta sombra",
  saveName: "Nombre de la sombra",
  savedToast: "{name} guardada",
  applySaved: "Aplicar {name}",
  favorite: "Añadir {name} a favoritos",
  unfavorite: "Quitar {name} de favoritos",
  deleteSaved: "Eliminar {name}",
  deletedToast: "{name} eliminada",
  emptyHint:
    "Guarda las sombras clara y oscura actuales para reutilizarlas más tarde.",
  resetToast: "Sombra restablecida",
  tabs: {
    css: "CSS",
    tailwind: "Tailwind",
    variables: "Variables CSS",
  },
};
