import type { Messages } from "../index";

export const pro: Messages["pro"] = {
  page: {
    meta: {
      title: "nyxui Pro — Bloques y plantillas React premium",
      description:
        "Consigue los {count} bloques premium de nyxui, secciones e ilustraciones animadas, además de plantillas completas de Next.js + Tailwind. Anual o de por vida.",
    },
    hero: {
      eyebrow: "nyxui pro",
      titleLine1: "Todo lo que necesitas para crear",
      titleLine2: "interfaces modernas",
      titleAccent: "más rápido.",
      intro:
        "Plantillas, bloques y componentes animados, listos para producción y tuyos para copiar en cuanto inicias sesión.",
    },
    faq: {
      eyebrow: "Preguntas",
      accessQ: "¿Cómo obtengo acceso después de pagar?",
      accessA:
        "Inicia sesión con Google usando el mismo email con el que pagaste. Todos los componentes Pro se desbloquean en la documentación: solo copia el código. Nada que instalar ni configurar.",
      plansQ: "¿Qué diferencia hay entre el plan anual y el de por vida?",
      plansA:
        "El anual te da todo durante un año, incluido lo que se publique ese año. El de por vida es un pago único que nunca caduca e incluye todo lo que se añada en el futuro.",
      clientWorkQ: "¿Puedo usarlo en proyectos para clientes?",
      clientWorkA:
        "Sí. Una licencia cubre proyectos personales y comerciales ilimitados. Lo único que no puedes hacer es revender los componentes como una biblioteca competidora.",
      paymentQ: "¿Qué métodos de pago se aceptan?",
      paymentA:
        "El pago se procesa con Polar, que acepta las principales tarjetas además de métodos regionales, y gestiona el IVA y los impuestos sobre ventas automáticamente estés donde estés.",
    },
    contact: "Si no encuentras lo que buscas aquí, escríbenos a",
    cta: {
      titleLine1: "Deja de rehacer la misma",
      titleLine2: "landing page",
      titleAccent: "una y otra vez.",
      browseBlocks: "Explorar bloques",
    },
  },
  signIn: {
    prompt: "¿Ya compraste o quieres el pago prerrellenado?",
    button: "Inicia sesión primero.",
    signingIn: "Iniciando sesión…",
  },
  pricing: {
    eyebrow: "Precios",
    title: "Paga una vez, crea más rápido.",
    bestValue: "La mejor opción",
    percentOff: "{percent}% de descuento",
    checkoutPending: "El pago se está configurando.",
    billingTo: "Facturación a",
    accessTiedToEmail: "Acceso vinculado a tu email de compra",
    noSignInRequired: "No hace falta iniciar sesión",
    browseFree: "Explorar componentes gratis",
    plans: {
      free: {
        name: "Gratis",
        cadence: "para siempre",
        blurb: "El núcleo de código abierto. Sin cuenta.",
      },
      lifetime: {
        name: "De por vida",
        cadence: "pago único",
        blurb: "Paga una vez, con todo lo que se añada después.",
        cta: "Obtener acceso de por vida",
      },
      annual: {
        name: "Anual",
        cadence: "al año",
        blurb: "Todo incluido, renovado cada año. Cancela cuando quieras.",
        cta: "Obtener plan anual",
      },
    },
    features: {
      everything: "Todos los bloques, componentes y plantillas Pro",
      source: "Código TypeScript completo, por CLI o copiar y pegar",
      releases: "Nuevos lanzamientos incluidos",
      license: "Proyectos personales y comerciales ilimitados",
    },
    freeFeatures: {
      count: "40+ componentes animados gratis",
      install: "Instalación por CLI o copiar y pegar",
      license: "Licencia MIT, úsalos donde quieras",
      weekly: "Novedades semanales en el plan gratuito",
    },
    entitled: {
      eyebrow: "Tu plan",
      titleLead: "Ya lo tienes",
      titleAccent: "todo.",
      lifetime: "Acceso de por vida",
      annual: "Plan anual",
      activeOn: "{plan}, activo para",
      unlocked:
        ". Todos los componentes Pro están desbloqueados: abre uno y ahí tienes el código.",
      browseBlocks: "Explorar bloques Pro",
      manageBilling: "Gestionar facturación",
    },
  },
  ctaMockup: {
    proBlock: "Bloque Pro",
    unlocked: "Desbloqueado",
  },
  sponsor: {
    meta: {
      title: "Patrocina Nyx UI — Pon tu logo frente a desarrolladores React",
      description:
        "Patrocina Nyx UI y llega a desarrolladores de React, Next.js y TypeScript que llevan sus componentes a producción. Cinco espacios fijos, mes a mes.",
    },
    hero: {
      eyebrow: "Patrocinio",
      slotsOpen: "{open} de {total} espacios libres",
      title: "Llega a los desarrolladores mientras construyen.",
      intro:
        "Pon tu logo frente a los desarrolladores de React, Next.js y TypeScript que usan Nyx UI. Aparece en la primera pantalla de la página de inicio (sin hacer scroll) y al final de cada página de componente, donde la gente elige con qué construir.",
      getInTouch: "Ponte en contacto",
    },
    currentSponsors: "Patrocinadores actuales",
    kpis: {
      title: "Una audiencia que no para de crecer.",
      intro:
        "Cifras actualizadas de PostHog para nyxui.com. Todo lo que ves aquí compara los últimos 30 días con los 30 días anteriores.",
      growing: "Crece mes a mes",
      pageViews: "Páginas vistas al mes",
      uniqueVisitors: "Visitantes únicos al mes",
      weeklyActive: "Usuarios activos semanales",
      pagesPerSession: "Páginas por sesión",
    },
    trend: {
      title: "Visitantes únicos al mes",
      period: "Últimos 6 meses",
      chartLabel: "Visitantes únicos al mes en los últimos 6 meses",
      note: "Crecimiento de 3,7× desde mayo: la audiencia sigue acelerando.",
      months: {
        may: "may",
        jun: "jun",
        jul: "jul",
        aug: "ago",
        sep: "sept",
        oct: "oct",
      },
    },
    devices: {
      title: "Quién lo ve",
      desktop: "Escritorio",
      mobile: "Móvil",
      chartLabel:
        "Reparto por dispositivo: {desktop}% escritorio, {mobile}% móvil",
      note: "Nueve de cada diez sesiones son de escritorio: desarrolladores trabajando.",
    },
    placements: {
      title: "Dos ubicaciones, un patrocinio.",
      intro:
        "Ambas vienen con cada patrocinio y ambas enlazan a la URL que elijas.",
      homepageWhere:
        "Página de inicio, en la primera pantalla (sin hacer scroll)",
      homepageDesc:
        "En la sección principal, justo después del snippet de instalación. Todos los visitantes lo ven antes de hacer scroll.",
      componentsWhere: "Al final de las páginas de componentes",
      componentsDesc:
        "Al final de cada página de componente, donde los desarrolladores copian código y deciden qué usar después.",
      fixedSlots: "{total} espacios fijos, sin rotación",
      surfaces: "Página de inicio + páginas de componentes",
      monthToMonth: "Mes a mes",
      live24h: "Publicado en menos de 24 horas",
    },
    faq: {
      titleLead: "Preguntas",
      titleAccent: "frecuentes.",
      intro: "Respuestas breves para quien esté pensando en patrocinar Nyx UI.",
      countQ: "¿Cuántos patrocinadores hay a la vez?",
      countA:
        "Como máximo {total}. Los espacios son fijos, no rotan, así que tu logo aparece en cada carga de página durante todo tu patrocinio.",
      durationQ: "¿Cuánto dura un patrocinio?",
      durationA:
        "Mes a mes. Renueva el tiempo que quieras y cancela antes del siguiente periodo avisando con 30 días de antelación.",
      needsQ: "¿Qué necesitas de mí?",
      needsA:
        "Un logo en SVG o PNG de alta resolución con fondo transparente, un enlace de destino y, opcionalmente, un eslogan de una línea. Estarás publicado en menos de 24 horas.",
      pricingQ: "¿Cómo consigo los precios?",
      pricingA:
        "Escribe a {email}. Te respondo con las tarifas actuales, las fechas disponibles y una vista previa de tu ubicación.",
      impressionsQ: "¿Las páginas vistas son impresiones garantizadas?",
      impressionsA:
        "No. Toma las estadísticas como el perfil de la audiencia, no como una tarifa: lo que pagas es un espacio fijo y sin rotación frente a desarrolladores que están eligiendo componentes activamente.",
    },
    cta: {
      titleLine1: "Tu logo",
      titleLine2: "frente a",
      titleAccent: "desarrolladores.",
      intro:
        "Te respondo con tarifas, fechas disponibles y una vista previa de tu ubicación.",
      getInTouch: "Ponte en contacto",
      dmOnX: "O escríbeme por DM en X",
    },
    preview: {
      poweredBy: "Con la tecnología de",
      yourBrand: "Tu marca",
      openSlot: "Espacio libre",
      everyPageLoad: "En cada carga de página",
      slots: "{total} espacios",
    },
  },
};
