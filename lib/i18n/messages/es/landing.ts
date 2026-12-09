import type { Messages } from "../index";

export const landing: Messages["landing"] = {
  hero: {
    titleLine1: "Crea interfaces",
    titleLine2: "que se sientan",
    titleAccent: "vivas.",
    description:
      "Una biblioteca de componentes React de código abierto, con componentes animados y estilizados con Tailwind para Next.js.",
    allComponents: "Todos los componentes",
  },
  compass: {
    ariaLabel:
      "Brújula curva de componentes. Arrastra para girarla y explorar.",
    previewAlt: "Vista previa de {name}",
  },
  featureGrid: {
    openSource: "Código abierto y de uso gratuito",
    tryIt: "Pruébalo",
    typeSafe: "Tipado, personalizable y fácil de usar",
    copyInstallCommand: "Copiar comando de instalación",
  },
  sponsor: {
    sponsoredBy: "Patrocinado por",
    becomeSponsor: "Hazte patrocinador",
    yourLogo: "Tu logo",
  },
  bento: {
    ariaLabel: "Escaparate de componentes destacados",
    eyebrow: "La colección de componentes",
    titleLine1: "Lo básico del diseño.",
    titleLine2: "Detalles que",
    titleAccent: "definen.",
    description:
      "Desde controles táctiles hasta efectos cinematográficos, cada pieza está hecha para copiarla, ajustarla y lanzarla sin perder su personalidad.",
    glitchButton: "Lánzalo",
    pointerHeadline: "Crea una gran UI.",
    terminal: {
      steps: [
        "Conectando con el registro de Nyx…",
        "Resolviendo el componente keyboard…",
        "Instalando dependencias…",
        "Escribiendo archivos del componente…",
        "Actualizando imports…",
      ],
      finalMessage: "Keyboard añadido. Listo para personalizar.",
    },
  },
  playground: {
    eyebrow: "El playground de Nyx",
    titleLine1: "Un playground,",
    titleLine2: "no un",
    titleAccent: "escaparate.",
    description:
      "Elige cualquier componente, ajusta sus props, prueba cada estado y copia código listo para producción sin salir del lienzo.",
    cta: "Abrir el playground",
  },
  blocks: {
    ariaLabel: "Escaparate de bloques",
    eyebrow: "Bloques",
    titleLine1: "Secciones increíbles",
    titleLine2: "ya",
    titleAccent: "diseñadas.",
    description:
      "Secciones hero, footers, bento grids, nubes de logos y más: secciones a todo el ancho, afinadas para producción y exclusivas de Nyx UI Pro.",
    showMore: "Ver más bloques",
  },
  features: {
    ariaLabel: "Características de Nyx UI",
    eyebrow: "Design engineering",
    title: "Hazlo útil y bonito.",
    titleAccent: "de una sola pasada.",
    description:
      "Cada componente se diseña y se programa a la vez: espaciado, movimiento y estados ajustados a mano antes de publicarse.",
    cta: "Lee la historia completa",
    tiledImageAriaLabel:
      "Cuadrícula interactiva de componentes con design engineering. Pasa el cursor para desenfocar; toca o haz clic para invertir una casilla.",
    tileLabel: "Casilla {number}",
    deployVisualAriaLabel:
      "Un lienzo que muestra un componente posicionado con precisión mediante guías de medida.",
  },
  faq: {
    ariaLabel: "Preguntas frecuentes",
    titleLine1: "Preguntas",
    titleAccent: "frecuentes.",
    description:
      "Respuestas breves a las preguntas que la gente hace sobre Nyx UI.",
    whatIs: {
      q: "¿Qué es Nyx UI?",
      a: "Nyx UI es un registro de componentes React de código abierto creado para Next.js. Es una colección creciente de componentes de UI personalizables, animados y accesibles, con estilos de Tailwind CSS y animaciones de Motion, que copias en tu proyecto igual que copiarías un componente de shadcn/ui.",
    },
    isFree: {
      q: "¿Nyx UI es gratis?",
      a: "Sí. El registro principal (actualmente 40+ componentes, además del playground, la documentación y las páginas de categorías) es de código abierto y gratuito. Un nivel aparte, Nyx UI Pro, añade bloques, secciones y plantillas premium; la biblioteca gratuita se sostiene por sí sola sin él.",
    },
    shadcn: {
      q: "¿Nyx UI es compatible con shadcn/ui?",
      aBefore:
        "Sí. Todos los componentes se distribuyen con el formato de registro de shadcn, así que",
      aAfter:
        "los instala en cualquier proyecto que ya use shadcn/ui: mismas convenciones, misma estructura de archivos, misma CLI.",
    },
    install: {
      q: "¿Cómo instalo un componente de Nyx UI?",
      a: "Elige un componente en la documentación, copia el comando de shadcn de una línea y ejecútalo en tu proyecto. El código fuente del componente llega a tu repo como archivos React + Tailwind normales que son tuyos y puedes editar, sin dependencia en tiempo de ejecución de Nyx UI.",
    },
    frameworks: {
      q: "¿Nyx UI funciona con Next.js, React y TypeScript?",
      a: "Sí, con los tres. Los componentes están escritos en TypeScript para React 18+ y pensados para el App Router de Next.js, pero son componentes React normales: funcionan en Vite, Remix o cualquier otro proyecto React que admita Tailwind CSS y componentes de cliente.",
    },
    commercial: {
      q: "¿Puedo usar Nyx UI en proyectos comerciales?",
      a: "Sí. Los componentes gratuitos se pueden copiar y pegar en proyectos personales o comerciales. En Nyx UI Pro, una sola compra cubre proyectos personales y comerciales ilimitados; la única restricción es que no puedes reempaquetar y revender los componentes como una biblioteca competidora.",
    },
  },
  cta: {
    titleLine1: "Desbloquea bloques premium",
    titleLine2: "con Nyx UI",
    titleAccent: "pro",
    titleEnd: ".",
    button: "Obtén acceso total",
    card: {
      fetched: "glow-card obtenido del registro",
      added: "magnetic-button añadido",
      upToDate: "Dependencias al día",
      installedLabel: "Instalados:",
      installedValue: "3 componentes en 2,1 s",
    },
  },
};
