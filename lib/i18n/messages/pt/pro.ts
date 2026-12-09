import type { Messages } from "../index";

/** Brazilian Portuguese strings for the pro area. See ../en/pro.ts. */
export const pro: Messages["pro"] = {
  page: {
    meta: {
      title: "nyxui Pro — Blocos e templates React premium",
      description:
        "Tenha todos os {count} blocos, seções e ilustrações animadas premium do nyxui, além de templates completos em Next.js + Tailwind. Anual ou vitalício.",
    },
    hero: {
      eyebrow: "nyxui pro",
      titleLine1: "Tudo o que você precisa para criar",
      titleLine2: "interfaces modernas",
      titleAccent: "mais rápido.",
      intro:
        "Templates, blocos e componentes animados, prontos para produção e seus para copiar assim que você entrar.",
    },
    faq: {
      eyebrow: "Perguntas",
      accessQ: "Como recebo o acesso depois de pagar?",
      accessA:
        "Entre com o Google usando o mesmo e-mail da compra. Todos os componentes Pro são liberados na documentação — é só copiar o código. Nada para instalar ou configurar.",
      plansQ: "Qual a diferença entre o anual e o vitalício?",
      plansA:
        "O anual dá acesso a tudo por um ano, incluindo o que for lançado nesse período. O vitalício é um pagamento único que nunca expira e inclui todas as novidades futuras.",
      clientWorkQ: "Posso usar em projetos de clientes?",
      clientWorkA:
        "Sim. Uma licença cobre projetos pessoais e comerciais ilimitados. Você só não pode revender os componentes em si como uma biblioteca concorrente.",
      paymentQ: "Quais formas de pagamento são aceitas?",
      paymentA:
        "O checkout roda no Polar, que aceita os principais cartões e métodos de pagamento regionais, e calcula IVA e impostos sobre vendas automaticamente onde quer que você esteja.",
    },
    contact: "Se não encontrou o que precisa aqui, fale com a gente em",
    cta: {
      titleLine1: "Pare de refazer a mesma",
      titleLine2: "landing page",
      titleAccent: "toda vez.",
      browseBlocks: "Ver blocos",
    },
  },
  signIn: {
    prompt: "Já comprou ou quer o checkout preenchido?",
    button: "Entre primeiro.",
    signingIn: "Entrando…",
  },
  pricing: {
    eyebrow: "Preços",
    title: "Pague uma vez, crie mais rápido.",
    bestValue: "Melhor custo-benefício",
    percentOff: "{percent}% OFF",
    checkoutPending: "O checkout está sendo configurado.",
    billingTo: "Cobrança para",
    accessTiedToEmail: "Acesso vinculado ao e-mail da compra",
    noSignInRequired: "Não precisa entrar",
    browseFree: "Ver componentes gratuitos",
    plans: {
      free: {
        name: "Grátis",
        cadence: "para sempre",
        blurb: "O núcleo open source. Sem precisar de conta.",
      },
      lifetime: {
        name: "Vitalício",
        cadence: "pagamento único",
        blurb: "Pague uma vez, com tudo o que for adicionado depois.",
        cta: "Quero o vitalício",
      },
      annual: {
        name: "Anual",
        cadence: "por ano",
        blurb: "Tudo, renovado todo ano. Cancele quando quiser.",
        cta: "Quero o anual",
      },
    },
    features: {
      everything: "Todos os blocos, componentes e templates Pro",
      source: "Código-fonte TypeScript completo, via CLI ou copiar e colar",
      releases: "Novos lançamentos incluídos",
      license: "Projetos pessoais e comerciais ilimitados",
    },
    freeFeatures: {
      count: "40+ componentes animados gratuitos",
      install: "Instalação via CLI ou copiar e colar",
      license: "Licença MIT, use onde quiser",
      weekly: "Novidades toda semana no plano gratuito",
    },
    entitled: {
      eyebrow: "Seu plano",
      titleLead: "Você já tem",
      titleAccent: "tudo.",
      lifetime: "Acesso vitalício",
      annual: "Plano anual",
      activeOn: "{plan}, ativo na conta",
      unlocked:
        ". Todos os componentes Pro estão liberados — abra qualquer um e o código está lá.",
      browseBlocks: "Ver blocos Pro",
      manageBilling: "Gerenciar cobrança",
    },
  },
  ctaMockup: {
    proBlock: "Bloco Pro",
    unlocked: "Liberado",
  },
  sponsor: {
    meta: {
      title: "Patrocine o Nyx UI — Coloque seu logo na frente de devs React",
      description:
        "Alcance devs React, Next.js e TypeScript que levam os componentes do Nyx UI para produção. Cinco espaços fixos na home e em cada página de componente.",
    },
    hero: {
      eyebrow: "Patrocínio",
      slotsOpen: "{open} de {total} espaços disponíveis",
      title: "Alcance devs enquanto eles constroem.",
      intro:
        "Coloque seu logo na frente dos devs React, Next.js e TypeScript que usam o Nyx UI. Ele aparece acima da dobra na página inicial e no fim de cada página de componente, onde as pessoas escolhem com o que vão construir.",
      getInTouch: "Fale com a gente",
    },
    currentSponsors: "Patrocinadores atuais",
    kpis: {
      title: "Uma audiência que não para de crescer.",
      intro:
        "Números contínuos do PostHog para nyxui.com. Tudo o que aparece aqui compara os últimos 30 dias com os 30 dias anteriores.",
      growing: "Crescendo mês a mês",
      pageViews: "Visualizações de página por mês",
      uniqueVisitors: "Visitantes únicos por mês",
      weeklyActive: "Usuários ativos por semana",
      pagesPerSession: "Páginas por sessão",
    },
    trend: {
      title: "Visitantes únicos por mês",
      period: "Últimos 6 meses",
      chartLabel: "Visitantes únicos por mês nos últimos 6 meses",
      note: "Crescimento de 3,7× desde maio — e a audiência segue acelerando.",
      months: {
        may: "Mai",
        jun: "Jun",
        jul: "Jul",
        aug: "Ago",
        sep: "Set",
        oct: "Out",
      },
    },
    devices: {
      title: "Quem está vendo",
      desktop: "Desktop",
      mobile: "Mobile",
      chartLabel:
        "Divisão por dispositivo: {desktop}% desktop, {mobile}% mobile",
      note: "Nove em cada dez sessões são no desktop — devs trabalhando.",
    },
    placements: {
      title: "Dois espaços, um patrocínio.",
      intro:
        "Os dois vêm com todo patrocínio e ambos levam para uma URL à sua escolha.",
      homepageWhere: "Página inicial, acima da dobra",
      homepageDesc:
        "Na seção de abertura, logo depois do snippet de instalação. Todo visitante vê antes de rolar a página.",
      componentsWhere: "No fim das páginas de componente",
      componentsDesc:
        "No final de cada página de componente, onde os devs copiam o código e decidem o que usar em seguida.",
      fixedSlots: "{total} espaços fixos, sem rotação",
      surfaces: "Página inicial + páginas de componente",
      monthToMonth: "Mês a mês",
      live24h: "No ar em até 24 horas",
    },
    faq: {
      titleLead: "Perguntas",
      titleAccent: "frequentes.",
      intro:
        "Respostas rápidas para quem está pensando em patrocinar o Nyx UI.",
      countQ: "Quantos patrocinadores aparecem ao mesmo tempo?",
      countA:
        "No máximo {total}. Os espaços são fixos, não rotativos, então seu logo aparece em todo carregamento de página durante o patrocínio.",
      durationQ: "Quanto tempo dura um patrocínio?",
      durationA:
        "Mês a mês. Renove pelo tempo que quiser e cancele antes do próximo período com 30 dias de aviso.",
      needsQ: "O que você precisa de mim?",
      needsA:
        "Um logo em SVG ou PNG de alta resolução com fundo transparente, um link de destino e, se quiser, um slogan de uma linha. Você entra no ar em até 24 horas.",
      pricingQ: "Como fico sabendo os valores?",
      pricingA:
        "Mande um e-mail para {email}. Eu respondo com os valores atuais, as datas disponíveis e uma prévia do seu espaço.",
      impressionsQ: "Visualizações de página são impressões garantidas?",
      impressionsA:
        "Não. Encare os números como o perfil da audiência, não como tabela de preços — o que você paga é um espaço fixo, sem rotação, na frente de devs escolhendo componentes ativamente.",
    },
    cta: {
      titleLine1: "Seu logo",
      titleLine2: "na frente de",
      titleAccent: "devs.",
      intro:
        "Eu respondo com valores, datas disponíveis e uma prévia do seu espaço.",
      getInTouch: "Fale com a gente",
      dmOnX: "Ou mande DM no X",
    },
    preview: {
      poweredBy: "Oferecido por",
      yourBrand: "Sua marca",
      openSlot: "Espaço disponível",
      everyPageLoad: "Em todo carregamento",
      slots: "{total} espaços",
    },
  },
};
