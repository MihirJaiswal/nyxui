import type { Messages } from "../index";

export const skills: Messages["skills"] = {
  index: {
    meta: {
      title:
        "Skills de UI para Claude Code y agentes de IA ({total} SKILL.md, {freeCount} gratis)",
      description:
        "{total} skills de UI que enseñan a Claude Code, Grok Build y Codex a diseñar UI pulida: animación, glassmorphism, modo oscuro, tipografía y más. {freeCount} gratis.",
    },
    listItemName: "Skill {title}",
    hero: {
      eyebrow: "Skills de UI para agentes de IA",
      titleLead: "Skills de UI que le dan a tu agente",
      titleAccent: "buen gusto.",
      intro:
        "{count} skills de UI que tu agente de código carga cuando una tarea lo requiere: animación, glassmorphism, modo oscuro, tipografía, color, layout, formularios y más, cada una con una demo en vivo. {freeCount} se pueden instalar gratis hoy; el resto vienen con Nyx UI Pro. Un comando, y tu agente deja de entregar UI con aspecto genérico.",
    },
    howItWorks: {
      heading: "Cómo funcionan las skills",
      p1Before: "Una skill es una carpeta con un archivo ",
      p1After:
        ". La breve descripción del principio le dice al agente cuándo usarla, y el cuerpo solo se carga cuando la usa, así que las skills no cuestan nada hasta que se necesitan.",
      p2Before: "Claude Code carga las skills desde ",
      p2Middle: " en tu proyecto o desde ",
      p2AfterPersonal:
        " para todos tus proyectos. Otros agentes pueden leer el mismo archivo como instrucciones normales: pégalo en Grok Build o en tu ",
      p2End: ".",
    },
    faqHeading: "Preguntas",
    faq: {
      whatAreUiSkills: {
        question: "¿Qué son las skills de UI?",
        answer:
          "Las skills de UI son archivos SKILL.md que enseñan a un agente de programación con IA a diseñar y construir interfaces bien: tiempos de animación exactos, ratios de contraste, capas de sombras, reglas de layout y código de antes/después. Instala una y tu agente la aplicará cada vez que construya UI.",
      },
      whatAreClaudeSkills: {
        question: "¿Qué son las skills de Claude Code?",
        answer:
          "Una skill es una carpeta con un archivo SKILL.md: una breve descripción que le dice al agente cuándo usarla, e instrucciones que solo carga cuando una tarea encaja. Claude Code carga las skills desde .claude/skills en tu proyecto o desde ~/.claude/skills para todos tus proyectos.",
      },
      howToInstall: {
        question: "¿Cómo instalo una skill?",
        answer:
          "Abre cualquier skill y copia su comando de una línea, por ejemplo curl -fsSL nyxui.com/i/glassmorphism | sh. Escribe .claude/skills/<name>/SKILL.md, y tu agente la usará la próxima vez que una tarea lo requiera.",
      },
      otherAgents: {
        question: "¿Estas skills funcionan con Grok Build, Codex o Windsurf?",
        answer:
          "Sí. Cada skill es Markdown normal. Claude Code la carga de forma nativa; otros agentes de código pueden leer el mismo archivo mediante sus reglas o AGENTS.md.",
      },
      whichFree: {
        question: "¿Qué skills son gratis?",
        answer:
          "{freeCount} skills se pueden leer e instalar gratis, sin cuenta: {list}. El resto vienen con Nyx UI Pro.",
      },
      difference: {
        question: "¿En qué se diferencian de un prompt o un archivo de reglas?",
        answer:
          "Cada skill es concreta: duraciones exactas, curvas de easing, ratios de contraste, capas de sombras y código de antes/después, además de una checklist que el agente repasa antes de terminar. Todas tienen una demo en vivo del resultado.",
      },
    },
    cta: {
      text: "Las skills funcionan mejor con componentes que ya las siguen.",
      button: "Explorar componentes",
    },
  },

  gallery: {
    ariaLabel: "Skills",
    filterAriaLabel: "Filtrar skills por categoría",
    filters: {
      all: "Todas",
      free: "Gratis",
      motion: "Animación",
      visual: "Visual",
      productUi: "UI de producto",
    },
    freeBadge: "Gratis",
    proBadge: "Skill Pro",
  },

  detail: {
    notFoundTitle: "Skill no encontrada",
    breadcrumb: {
      home: "Nyx UI",
      skills: "Skills de UI",
    },
    allSkills: "Todas las skills",
    eyebrow: "Skill de UI {number}",
    freeBadge: "Gratis",
    proBadge: "Pro",
    whatsInside: "Qué incluye",
    faqHeading: "Preguntas frecuentes sobre la skill {title}",
    relatedHeading: "Skills relacionadas",
    moreSkillsAriaLabel: "Más skills",
    previous: "Anterior",
    next: "Siguiente",
  },

  seo: {
    nameWithUi: "{title}: skill de UI",
    nameWithoutUi: "{title}: skill",
    titleFree: "{name} para Claude Code (gratis)",
    titlePro: "{name} para Claude Code y agentes de IA",
    descriptionTailFree: "Skill gratuita de Claude Code con demo en vivo.",
    descriptionTailPro: "Skill de Claude Code con demo en vivo.",
    articleName: "Skill {title}",
    faq: {
      whatQuestion: "¿Qué hace la skill {title}?",
      whenQuestion: "¿Cuándo usa mi agente la skill {title}?",
      installQuestion: "¿Cómo instalo la skill {title}?",
      installAnswerFree:
        "Ejecuta {command} en tu proyecto. Guarda el archivo en {path}, y Claude Code lo carga automáticamente cuando una tarea encaja. Añade -s -- -g después de sh para instalarla en todos tus proyectos.",
      installAnswerPro:
        "Inicia sesión con tu email de Nyx UI Pro y copia el comando de instalación de una línea de esta página. Guarda el archivo en {path}, y Claude Code lo carga automáticamente cuando una tarea encaja.",
      agentsQuestion:
        "¿Funciona con Grok Build, Codex y otros agentes de código?",
      agentsAnswer:
        "Sí. Una skill es un archivo Markdown normal. Claude Code la lee de forma nativa desde .claude/skills; otros agentes pueden usar el mismo archivo mediante sus reglas o AGENTS.md.",
      freeQuestion: "¿La skill {title} es gratis?",
      freeAnswerFree:
        "Sí. Puedes leerla, copiarla e instalarla gratis, sin necesidad de cuenta.",
      freeAnswerPro:
        "Forma parte de Nyx UI Pro, que desbloquea las {total} skills de agente además de los componentes y bloques Pro. Algunas skills se pueden probar gratis.",
    },
  },

  install: {
    scopes: {
      project: {
        label: "Proyecto",
        hint: "Haz commit y todo tu equipo la tendrá.",
      },
      personal: {
        label: "Personal",
        hint: "Disponible en todos los proyectos de esta máquina.",
      },
    },
    scopeAriaLabel: "Ámbito de instalación",
    savesTo: "Se guarda en {path}.",
    copyFileAriaLabel: "Copiar el contenido de SKILL.md",
    copyFileTitle: "Copiar SKILL.md",
    downloadAriaLabel: "Descargar SKILL.md",
    downloadTitle: "Descargar SKILL.md",
    proOnly: "Solo Pro",
    copyCommandAriaLabel: "Copiar comando de instalación",
    copyCommandTitle: "Copiar comando de instalación",
    tokenExpiryTitle: "Válido durante 10 minutos una vez copiado",
    proButton: "Pro",
    loadFailed: "No se pudo cargar tu comando de instalación.",
    noPlan: "{email} no tiene un plan activo.",
    includedWithPro: "Incluido con Nyx UI Pro.",
    tryAgain: "Reintentar",
    getPro: "Hazte Pro",
  },

  body: {
    loading: "Cargando skill",
    loadError: "No se pudo cargar la skill.",
    tryAgain: "Reintentar",
    lockedTitle: "La skill completa es parte de Pro",
    lockedNoPlan:
      "{email} no tiene un plan activo. Compra con este email y la skill se desbloquea aquí al instante.",
    lockedSignedOut:
      "{sections} secciones de reglas, cifras y ejemplos de antes/después, además de la instalación en una línea para tu agente.",
    getPro: "Consigue Nyx UI Pro",
    signIn: "¿Ya tienes Pro? Inicia sesión",
  },

  toc: {
    heading: "En esta página",
  },

  example: {
    eyebrow: "Demo en vivo",
    headingCompare: "Mira la diferencia",
    headingShowcase: "Mírala en acción",
    pause: "Pausar",
    play: "Reproducir",
    resetZoom: "Restablecer zoom",
    zoomEdge: "Zoom al borde",
    withoutSkill: "Sin skill",
    withSkill: "Con skill",
  },

  ogImage: {
    brand: "Nyx UI · Skills de agente",
    fallbackTitle: "Skills de agente",
    fallbackSummary: "Oficio frontend para agentes de código.",
    freeBadge: "Skill gratis",
    proBadge: "★ Skill Pro",
  },
};
