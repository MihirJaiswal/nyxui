import type { Messages } from "../index";

export const docs: Messages["docs"] = {
  meta: {
    components: {
      title: "Componentes",
      description:
        "{count} componentes de UI premium para React, creados con TypeScript, Tailwind CSS y Motion. Copia, pega y lanza más rápido con Nyx UI.",
      jsonLdName: "Componentes de Nyx UI",
      jsonLdDescription:
        "{count} componentes de UI React para aplicaciones Next.js",
      jsonLdListName: "Componentes React",
    },
    blocks: {
      title: "Bloques",
      description:
        "Explora {count} bloques de UI modernos para React. Secciones completas como hero, footer, CTA y más. Creados con TypeScript, Tailwind CSS y Motion.",
      jsonLdName: "Bloques de Nyx UI",
      jsonLdDescription:
        "{count} bloques de secciones de UI React para aplicaciones Next.js",
      jsonLdListName: "Bloques de secciones React",
    },
    componentPage: {
      notFoundTitle: "Componente no encontrado",
      notFoundDescription: "No se encontró el componente solicitado.",
      title: "Componente {title} - React y Next.js",
      fallbackDescription:
        "Componente {title} para aplicaciones React y Next.js.",
      descriptionSuffix:
        "Creado con Tailwind CSS, TypeScript y Motion. Parte de la biblioteca de componentes Nyx UI. Gratis, personalizable y accesible.",
      ogTitle: "{title} - Componente React | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "Plantilla no encontrada",
      notFoundDescription: "No se encontró la plantilla solicitada.",
      title: "Plantilla {title} - React y Next.js",
      fallbackDescription:
        "Plantilla {title} para aplicaciones React y Next.js.",
      descriptionSuffix:
        "Creada con Tailwind CSS, TypeScript y Motion. Plantilla profesional de la biblioteca Nyx UI. Gratis, personalizable y lista para producción.",
      ogTitle: "{title} - Plantilla React | Nyx UI",
      ogSiteName: "Plantillas de Nyx UI",
    },
    blockPage: {
      notFoundTitle: "Bloque no encontrado",
      title: "{title} - Bloques de Nyx UI",
    },
    category: {
      fallbackCategory: "Categoría",
      title: "Componentes de {category}",
      description:
        "Explora componentes de UI React de {category} de Nyx UI. Creados con TypeScript, Tailwind CSS y Motion para aplicaciones Next.js.",
      fallbackDescription:
        "Explora componentes de UI React de Nyx UI por categoría.",
    },
    blockCategory: {
      title: "Bloques de {category}",
      description:
        "Explora bloques de UI React de {category} de Nyx UI. Creados con TypeScript, Tailwind CSS y Motion para aplicaciones Next.js.",
    },
    docs: {
      title: "Docs",
      description:
        "Documentación de Nyx UI: componentes React premium, responsive y accesibles, creados con Tailwind CSS, Motion y TypeScript para apps Next.js.",
      ogSiteName: "Documentación de Nyx UI",
      ogTitle: "Nyx UI - Componentes React elegantes para Next.js",
      ogDescription:
        "Componentes de UI modernos para aplicaciones Next.js creados con Tailwind CSS, Motion y TypeScript. Crea interfaces impresionantes con facilidad.",
      ogImageAlt: "Vista previa de la biblioteca de componentes Nyx UI",
      twitterTitle: "Nyx UI - Biblioteca de componentes React modernos",
      twitterDescription:
        "Descubre componentes de UI atractivos para aplicaciones Next.js creados con Tailwind CSS, Motion y TypeScript.",
    },
    playground: {
      title: "Playground de componentes",
      description:
        "Playground interactivo para personalizar y editar componentes React. Vista previa en vivo con generación de código en tiempo real.",
      ogTitle: "Playground de componentes de Nyx UI",
      ogDescription:
        "Playground interactivo para personalizar y editar componentes React con vista previa en vivo.",
      ogImageAlt: "Playground de componentes de Nyx UI",
      twitterDescription:
        "Playground interactivo para personalizar componentes React con vista previa en vivo.",
    },
    designEngineering: {
      title: "Design engineering",
      description:
        "Qué es el design engineering, por qué importa y cómo Nyx UI se construye a partir de él.",
      ogTitle: "Design engineering en Nyx UI",
      ogDescription:
        "Qué es el design engineering, por qué importa y cómo está presente en cada componente de Nyx UI.",
    },
  },

  breadcrumbs: {
    ariaLabel: "Ruta de navegación",
    components: "Componentes",
    blocks: "Bloques",
    templates: "Plantillas",
  },

  componentPage: {
    openInPlayground: "Abrir en el playground",
  },

  templatePage: {
    liveDemo: "Demo en vivo",
    sourceCode: "Código fuente",
    freeTag: "Gratis",
    download: "Descargar gratis",
    preview: "Vista previa",
    pagesHeading: "Páginas",
    featuresHeading: "Qué incluye",
    setupHeading: "Instalación",
    stackHeading: "Hecho con",
    ctaText:
      "Hazla tuya con componentes de Nyx UI: animados, para copiar y pegar, y gratis.",
    ctaButton: "Ver componentes",
  },

  category: {
    notFound: "Categoría no encontrada.",
    countOne: "{count} componente",
    countOther: "{count} componentes",
    noComponents: "No hay componentes en esta categoría.",
    noBlocks: "No se encontraron bloques de {category}.",
  },

  docPageHeader: {
    by: "Por",
    updated: "Actualizado",
    docs: "Docs",
    apiReference: "Referencia de la API",
  },

  toc: {
    onThisPage: "En esta página",
    feedback: "Comentarios",
    reportIssue: "Reportar un problema",
    requestComponent: "Solicitar un componente",
  },

  related: {
    components: "Componentes relacionados",
    blocks: "Bloques relacionados",
  },

  sidebar: {
    gettingStarted: "Primeros pasos",
    expand: "Expandir barra lateral",
    collapse: "Contraer barra lateral",
  },

  preview: {
    preview: "Vista previa",
    code: "Código",
    replay: "Repetir",
    fullScreen: "Pantalla completa",
    openFullScreen: "Abrir en pantalla completa",
    moreOptions: "Más opciones",
    loading: "Cargando...",
    pro: "Pro",
    openInV0: "Abrir en v0",
    notFoundBefore: "El componente",
    notFoundAfter: "no se encontró en el registro.",
  },

  code: {
    copy: "Copiar",
    copied: "Copiado",
    files: "Archivos",
    viewCode: "Ver código",
    expand: "Expandir",
    collapse: "Contraer",
    command: "Comando",
  },

  proBadge: {
    label: "Bloque Pro",
    tooltip: "Componentes Pro",
  },

  proGate: {
    title: "Desbloquea la biblioteca completa",
    description:
      "Consigue todos los bloques, componentes e ilustraciones Pro, y plantillas de Next.js + Tailwind listas para producción.",
    cta: "Obtén acceso total",
    signIn: "¿Ya compraste? Inicia sesión",
    noPlan:
      "{email} todavía no tiene un plan activo. Compra con este email y el código se desbloquea aquí al instante.",
    loadError: "No se pudo cargar el código fuente.",
    tryAgain: "Reintentar",
  },

  repoDownload: {
    error: "Se produjo un error durante la descarga. Inténtalo de nuevo.",
    downloading: "Descargando",
    freeDownload: "Descarga gratuita",
    buyNow: "Comprar ahora",
  },

  designEngineering: {
    eyebrow: "Design engineering",
    titleLine1: "Diseño y código,",
    titleLead: "una sola",
    titleAccent: "disciplina.",
    intro:
      "Por qué las interfaces más cuidadas las construyen personas que saben hacer ambas cosas, y cómo esa forma de pensar da forma a cada componente de Nyx UI.",
    sections: [
      {
        heading: "Qué es el design engineering",
        body: [
          "El design engineering es lo que ocurre cuando una misma persona es dueña tanto del mockup como del código que lo lleva a producción. Un design engineer piensa en sistemas (escalas de espaciado, curvas de animación, máquinas de estados) y luego escribe la UI real en lugar de pasarle a otra persona una imagen de ella.",
          "La disciplina vive donde termina Figma y empieza el navegador. Ese territorio antes no era de nadie. Los diseñadores entregaban archivos, los ingenieros entregaban funcionalidades, y todo lo que había en medio, los estados hover, el easing, la forma en que un diálogo se asienta en su sitio, lo decidía quien tuviera el ticket en ese momento.",
          "El título es nuevo, pero el trabajo no. Hay gente que lleva años haciéndolo con nombres como UX engineering, desarrollo creativo o prototipado, normalmente sin que nadie lo note ni se lo pague. Llamarlo design engineering simplemente hizo el trabajo lo bastante visible como para contratar a alguien para él.",
        ],
      },
      {
        heading: "Por qué importa",
        body: [
          "La mayor parte de la deuda de UI es deuda de traducción. Un diseño especifica 24px de espacio y una sensación concreta de cómo debe abrirse un menú. En algún punto del traspaso eso se convierte en mt-4 y una transición por defecto. Una pantalla lo aguanta. Un producto entero, no.",
          "Cuanto más se aleja una decisión de quien la tomó, más se pierde por el camino. El design engineering reduce esa distancia a cero. Quien eligió la curva de easing es quien escribe la transición, así que nada se queda en una aproximación camino de producción.",
          "También hay un argumento de velocidad. Un prototipo hecho con código real responde preguntas que un mockup estático no puede: ¿se siente bien a 60fps?, ¿aguanta con datos reales?, ¿sobrevive la animación al contacto con contenido de verdad? Los equipos que prototipan así aprenden más rápido porque prueban lo real.",
        ],
      },
      {
        heading: "Cómo se construye Nyx UI a partir de él",
        body: [
          "Cada componente de esta biblioteca se diseña y se construye a la vez. Cuando copias un componente en tu app, esas decisiones vienen con el código.",
          "Eso significa que no empiezas con un lienzo en blanco lleno de valores por defecto. Obtienes un componente que ya tiene un punto de vista, con los pequeños detalles resueltos y los distintos estados funcionando juntos.",
          "Por supuesto, puedes cambiar lo que quieras. La diferencia es que construyes sobre algo intencionado en lugar de tener que tomar todas esas decisiones tú. Empiezas con algo que ya se siente bien y luego lo haces tuyo.",
          "Esa es, en el fondo, la idea de la biblioteca. Diseño e ingeniería no se tratan como capas separadas. Cada componente se hace pensando en ambos, para que se vea bien, se comporte bien y funcione en un producto real.",
        ],
      },
    ],
    footerCta: "Mira el design engineering en la práctica",
    browseComponents: "Explorar componentes",
  },

  playground: {
    heading: "Playground",
    loading: "Cargando playground...",
    preview: "Vista previa",
    code: "Código",
    props: "Props",
    loadingComponent: "Cargando componente...",
    importMissingTitle: "Falta el import del componente",
    importMissingBody:
      "{name} está registrado pero no tiene un loader para el playground.",
    refresh: "Recargar componente",
    fullCode: "Código completo",
    codeVariant: "Variante de código",
    copyCode: "Copiar código",
    copied: "Copiado",
    searchComponents: "Buscar componentes...",
    componentsHeading: "Componentes",
    noComponents: "No se encontraron componentes",
    copyLink: "Copiar enlace del playground",
    resetAll: "Restablecer todas las props",
    searchProps: "Buscar props...",
    clearSearch: "Borrar búsqueda",
    resetProp: "Restablecer {label}",
    noPropsMatch: "Ninguna prop coincide con tu búsqueda.",
    enabled: "Activado",
    disabled: "Desactivado",
    classNamesPlaceholder: "p. ej. text-rose-300 font-bold",
    enterValue: "Introduce {label}...",
    colorN: "Color {n}",
    colorValue: "Valor del color",
    codeEditor: "Editor de código",
    itemN: "Elemento {n}",
    addItem: "Añadir elemento",
    nullHint: "null — edítalo en JSON avanzado",
    advancedJson: "JSON avanzado",
    remove: "Eliminar {label}",
    itemsOne: "{count} elemento",
    itemsOther: "{count} elementos",
    fieldsOne: "{count} campo",
    fieldsOther: "{count} campos",
    jsonMustBeContainer: "Los datos JSON deben ser un objeto o un array.",
    invalidJson: "JSON no válido",
  },
};
