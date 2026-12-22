import type { Messages } from "../index";

/** Brazilian Portuguese strings for the global area. See ../en/global.ts. */
export const global: Messages["global"] = {
  nav: {
    components: "Componentes",
    playground: "Playground",
    blocks: "Blocos",
    templates: "Templates",
    skills: "Skills",
    tools: "Ferramentas",
    pricing: "Preços",
  },
  score: {
    title: "Avaliar meu site",
    description:
      "Receba uma nota de design para qualquer site, com correções específicas.",
    button: "Ver minha nota",
  },
  navbar: {
    search: "Buscar",
    toggleTheme: "Alternar tema",
    getPro: "Obter Pro",
  },
  mobileNav: {
    openMenu: "Abrir menu",
    navigation: "Navegação",
    components: "Componentes",
  },
  account: {
    login: "Entrar",
    accountMenu: "Menu da conta",
    lifetimePro: "Pro vitalício",
    annualPro: "Pro anual",
    proBadge: "Pro",
    signedIn: "Conectado",
    freePlan: "Plano gratuito",
    manageBilling: "Gerenciar cobrança",
    getProAccess: "Obter acesso Pro",
    signOut: "Sair",
  },
  banner: {
    introducing: "Apresentamos o",
    tagline: "- Componentes modernos para criar sites incríveis sem esforço.",
  },
  commandPalette: {
    dialogTitle: "Buscar no Nyx UI",
    placeholder: "Buscar páginas, componentes, blocos...",
    noResults: "Nenhum resultado encontrado",
    noResultsHint: "Tente o nome de um componente, uma tag ou uma página.",
    sections: {
      pages: "Páginas",
      components: "Componentes",
      blocks: "Blocos",
      templates: "Templates",
    },
    pages: {
      home: { title: "Início", description: "Ir para a página inicial" },
      components: {
        title: "Componentes",
        description: "Ver todos os componentes",
      },
      blocks: {
        title: "Blocos",
        description: "Ver seções e blocos de página",
      },
      templates: { title: "Templates", description: "Ver templates" },
      tools: {
        title: "Ferramentas",
        description: "Ferramentas de sombras, gradientes, padrões e cores",
      },
      skills: {
        title: "Skills",
        description: "Skills de agente para UI front-end",
      },
      playground: {
        title: "Playground",
        description: "Personalize componentes e copie o código",
      },
      docs: { title: "Docs", description: "Ler a documentação" },
    },
  },
  footer: {
    siteFooter: "Rodapé do site",
    homeLink: "nyxui — início",
    tagline:
      "Componentes, blocos e templates modernos para devs. Copie, cole, publique.",
    builtBy: "Criado por",
    alsoBy: "Também do Mihir:",
    socialLinks: "Links de redes sociais",
    groupLinks: "Links de {title}",
    copyright: "© {year} nyxui — Mihir Jaiswal. Todos os direitos reservados.",
    motto: "Copie · Cole · Publique",
    viewAll: "Ver tudo",
    groups: {
      components: "Componentes",
      blocks: "Blocos",
      library: "Biblioteca",
      categories: "Categorias",
    },
    blocks: {
      hero: "Seções hero",
      navigation: "Navegação",
      feature: "Seções de recursos",
      bento: "Bento Grids",
      interactions: "Interações",
      logoCloud: "Nuvens de logos",
      mockups: "Mockups",
      pricing: "Preços",
      footer: "Rodapés",
    },
    library: {
      components: "Componentes",
      blocks: "Blocos",
      templates: "Templates",
      playground: "Playground",
      skills: "Skills de agente",
      tools: "Ferramentas de design",
      categories: "Categorias",
      docs: "Documentação",
      pro: "Pro",
      designEngineering: "Design Engineering",
      sponsor: "Patrocine",
    },
    categories: {
      cards: "Cards",
      animation: "Animação",
      typography: "Tipografia",
      interactive: "Interativos",
      effects: "Efeitos",
      loaders: "Loaders",
      logos: "Logos",
      backgrounds: "Fundos",
      media: "Mídia",
    },
  },
  proUpsell: {
    close: "Fechar",
    title: "Crie mais rápido com o Nyx UI Pro",
    description: "Blocos, templates e padrões premium. Copie, cole, publique.",
    explore: "Conhecer o Pro",
  },
  proCta: {
    title: "Publique mais rápido com o nyxui Pro",
    description:
      "Blocos premium, templates de página e seções prontas para produção — copie, cole, publique.",
    button: "Garantir acesso vitalício",
    note: "Pagamento único · Sem assinatura",
  },
  errorBoundary: {
    title: "Algo deu errado",
    fallbackMessage: "Ocorreu um erro inesperado",
    reset: "Tentar de novo",
  },
  notFound: {
    metaTitle: "Página não encontrada",
    title: "Página não encontrada",
    description:
      "O link que você seguiu está quebrado ou a página mudou de lugar. Tente um destes caminhos.",
    backHome: "Voltar ao início",
    destinations: {
      components: {
        label: "Ver componentes",
        hint: "Mais de 40 componentes React animados",
      },
      blocks: {
        label: "Ver blocos",
        hint: "Seções hero, bentos, navegação",
      },
      playground: {
        label: "Abrir o playground",
        hint: "Teste componentes ao vivo com props",
      },
      docs: {
        label: "Ler a documentação",
        hint: "Instale, personalize e publique",
      },
    },
  },
  meta: {
    title: "Nyx UI — Biblioteca de componentes React animados",
    description:
      "Crie landing pages e web apps incríveis com o Nyx UI — mais de 40 componentes e templates React + Tailwind, com animações suaves feitas com Motion.",
    ogDescription:
      "A biblioteca de UI React mais completa para Next.js. Mais de 40 componentes modernos feitos com Tailwind CSS e Motion. Comece hoje a criar interfaces bonitas.",
    twitterDescription:
      "Mais de 40 componentes React modernos feitos com Tailwind CSS e Motion. A biblioteca de UI definitiva para apps Next.js modernos.",
  },
};
