import type { Messages } from "../index";

/** Brazilian Portuguese strings for the docs area. See ../en/docs.ts. */
export const docs: Messages["docs"] = {
  meta: {
    components: {
      title: "Componentes",
      description:
        "Explore {count} componentes de UI React feitos com TypeScript, Tailwind CSS e Motion. Copie, cole e publique mais rápido com o Nyx UI.",
      jsonLdName: "Componentes Nyx UI",
      jsonLdDescription:
        "{count} componentes de UI React para aplicações Next.js",
      jsonLdListName: "Componentes React",
    },
    blocks: {
      title: "Blocos",
      description:
        "Explore {count} blocos de UI React modernos. Seções completas como hero, rodapé, CTA e mais. Feitos com TypeScript, Tailwind CSS e Motion.",
      jsonLdName: "Blocos Nyx UI",
      jsonLdDescription:
        "{count} blocos de seção de UI React para aplicações Next.js",
      jsonLdListName: "Blocos de seção React",
    },
    componentPage: {
      notFoundTitle: "Componente não encontrado",
      notFoundDescription: "O componente solicitado não foi encontrado.",
      title: "Componente {title} - React e Next.js",
      fallbackDescription:
        "Componente {title} para aplicações React e Next.js.",
      descriptionSuffix:
        "Feito com Tailwind CSS, TypeScript e Motion. Parte da biblioteca de componentes Nyx UI. Gratuito, personalizável e acessível.",
      ogTitle: "{title} - Componente React | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "Template não encontrado",
      notFoundDescription: "O template solicitado não foi encontrado.",
      title: "Template {title} - React e Next.js",
      fallbackDescription: "Template {title} para aplicações React e Next.js.",
      descriptionSuffix:
        "Feito com Tailwind CSS, TypeScript e Motion. Template profissional da biblioteca Nyx UI. Gratuito, personalizável e pronto para produção.",
      ogTitle: "{title} - Template React | Nyx UI",
      ogSiteName: "Templates Nyx UI",
    },
    blockPage: {
      notFoundTitle: "Bloco não encontrado",
      title: "{title} - Blocos Nyx UI",
    },
    category: {
      fallbackCategory: "Categoria",
      title: "Componentes de {category}",
      description:
        "Explore componentes de UI React de {category} do Nyx UI. Feitos com TypeScript, Tailwind CSS e Motion para aplicações Next.js.",
      fallbackDescription:
        "Navegue pelos componentes de UI React do Nyx UI por categoria.",
    },
    blockCategory: {
      title: "Blocos de {category}",
      description:
        "Explore blocos de UI React de {category} do Nyx UI. Feitos com TypeScript, Tailwind CSS e Motion para aplicações Next.js.",
    },
    docs: {
      title: "Docs",
      description:
        "Documentação completa do Nyx UI — uma coleção premium de componentes React responsivos e acessíveis, feitos com Tailwind CSS, Motion e TypeScript para aplicações Next.js modernas.",
      ogSiteName: "Documentação do Nyx UI",
      ogTitle: "Nyx UI - Componentes React bonitos para Next.js",
      ogDescription:
        "Componentes de UI modernos para aplicações Next.js, feitos com Tailwind CSS, Motion e TypeScript. Crie interfaces incríveis com facilidade.",
      ogImageAlt: "Prévia da biblioteca de componentes Nyx UI",
      twitterTitle: "Nyx UI - Biblioteca de componentes React modernos",
      twitterDescription:
        "Descubra componentes de UI bonitos para aplicações Next.js, feitos com Tailwind CSS, Motion e TypeScript.",
    },
    playground: {
      title: "Playground de componentes",
      description:
        "Playground interativo para personalizar e editar componentes React. Prévia ao vivo com geração de código em tempo real.",
      ogTitle: "Playground de componentes Nyx UI",
      ogDescription:
        "Playground interativo para personalizar e editar componentes React com prévia ao vivo.",
      ogImageAlt: "Playground de componentes Nyx UI",
      twitterDescription:
        "Playground interativo para personalizar componentes React com prévia ao vivo.",
    },
    designEngineering: {
      title: "Design Engineering",
      description:
        "O que é design engineering, por que importa e como o Nyx UI é construído em torno disso.",
      ogTitle: "Design Engineering no Nyx UI",
      ogDescription:
        "O que é design engineering, por que importa e como isso está presente em cada componente do Nyx UI.",
    },
  },

  breadcrumbs: {
    ariaLabel: "Trilha de navegação",
    components: "Componentes",
    blocks: "Blocos",
    templates: "Templates",
  },

  componentPage: {
    openInPlayground: "Abrir no Playground",
  },

  templatePage: {
    liveDemo: "Demo ao vivo",
    sourceCode: "Código-fonte",
    freeTag: "Grátis",
    download: "Baixar grátis",
    preview: "Prévia ao vivo",
    pagesHeading: "Páginas",
    featuresHeading: "O que vem incluso",
    setupHeading: "Instalação",
    stackHeading: "Feito com",
    ctaText:
      "Deixe com a sua cara usando componentes do Nyx UI: animados, de copiar e colar e grátis.",
    ctaButton: "Ver componentes",
  },

  category: {
    notFound: "Categoria não encontrada.",
    countOne: "{count} componente",
    countOther: "{count} componentes",
    noComponents: "Nenhum componente encontrado nesta categoria.",
    noBlocks: "Nenhum bloco de {category} encontrado.",
  },

  docPageHeader: {
    by: "Por",
    updated: "Atualizado em",
    docs: "Docs",
    apiReference: "Referência da API",
  },

  toc: {
    onThisPage: "Nesta página",
    feedback: "Feedback",
    reportIssue: "Reportar um problema",
    requestComponent: "Pedir um componente",
  },

  related: {
    components: "Componentes relacionados",
    blocks: "Blocos relacionados",
  },

  sidebar: {
    gettingStarted: "Primeiros passos",
    expand: "Expandir barra lateral",
    collapse: "Recolher barra lateral",
  },

  preview: {
    preview: "Prévia",
    code: "Código",
    replay: "Repetir",
    fullScreen: "Tela cheia",
    openFullScreen: "Abrir em tela cheia",
    moreOptions: "Mais opções",
    loading: "Carregando...",
    pro: "Pro",
    openInV0: "Abrir no v0",
    notFoundBefore: "Componente",
    notFoundAfter: "não encontrado no registry.",
  },

  code: {
    copy: "Copiar",
    copied: "Copiado",
    files: "Arquivos",
    viewCode: "Ver código",
    expand: "Expandir",
    collapse: "Recolher",
    command: "Comando",
  },

  proBadge: {
    label: "Bloco Pro",
    tooltip: "Componentes Pro",
  },

  proGate: {
    title: "Desbloqueie a biblioteca completa",
    description:
      "Tenha todos os blocos, componentes e ilustrações Pro, além de templates Next.js + Tailwind prontos para produção.",
    cta: "Liberar acesso total",
    signIn: "Já comprou? Entre",
    noPlan:
      "{email} ainda não tem um plano ativo. Compre com este e-mail e o código é liberado aqui na hora.",
    loadError: "Não foi possível carregar o código-fonte.",
    tryAgain: "Tentar de novo",
  },

  repoDownload: {
    error: "Ocorreu um erro no download. Tente novamente.",
    downloading: "Baixando",
    freeDownload: "Download grátis",
    buyNow: "Comprar agora",
  },

  designEngineering: {
    eyebrow: "Design engineering",
    titleLine1: "Design e código,",
    titleLead: "uma só",
    titleAccent: "disciplina.",
    intro:
      "Por que as interfaces mais bem pensadas são feitas por quem domina as duas coisas, e como essa mentalidade molda cada componente do Nyx UI.",
    sections: [
      {
        heading: "O que é design engineering",
        body: [
          "Design engineering é o que acontece quando uma mesma pessoa é dona do mockup e do código que vai para produção. Um design engineer pensa em sistemas — escalas de espaçamento, curvas de animação, máquinas de estado — e depois escreve a UI de verdade, em vez de entregar uma imagem dela para outra pessoa.",
          "A disciplina fica onde o Figma termina e o navegador começa. Esse território não era de ninguém. Designers entregavam arquivos, engenheiros entregavam features, e tudo no meio do caminho — os estados de hover, o easing, o jeito como um dialog se acomoda no lugar — era decidido por quem estivesse com o ticket na mão.",
          "O título é novo, mas o trabalho não. Tem gente fazendo isso há anos com nomes como UX engineering, desenvolvimento criativo e prototipagem, geralmente sem reconhecimento nem salário à altura. Chamar de design engineering só tornou o trabalho visível o bastante para alguém contratar.",
        ],
      },
      {
        heading: "Por que importa",
        body: [
          "A maior parte da dívida de UI é dívida de tradução. O design especifica 24px de espaço e uma certa sensação para a abertura de um menu. Em algum ponto do handoff, isso vira mt-4 e uma transição padrão. Uma tela sobrevive a isso. Um produto inteiro, não.",
          "Quanto mais longe uma decisão vai de quem a tomou, mais dela se perde no caminho. Design engineering reduz essa distância a zero. Quem escolheu a curva de easing é quem escreve a transição, então nada vira aproximação a caminho da produção.",
          "Também tem a questão da velocidade. Um protótipo em código de verdade responde perguntas que um mockup estático não responde: isso parece certo a 60fps, aguenta dados reais, a animação sobrevive ao contato com conteúdo de verdade? Times que prototipam assim aprendem mais rápido porque testam a coisa real.",
        ],
      },
      {
        heading: "Como o Nyx UI é construído em torno disso",
        body: [
          "Cada componente desta biblioteca é desenhado e construído junto. Quando você copia um componente para o seu app, essas decisões vêm junto com o código.",
          "Ou seja, você não começa com uma tela em branco cheia de padrões. Você recebe um componente que já tem personalidade, com os pequenos detalhes resolvidos e os diferentes estados funcionando em conjunto.",
          "Claro, você pode mudar o que quiser. A diferença é que você está construindo sobre algo intencional, em vez de ter que tomar todas essas decisões sozinho. Você começa com algo que já parece bom e depois deixa com a sua cara.",
          "Essa é a ideia central da biblioteca. Design e engenharia não são tratados como camadas separadas. Cada componente é feito pensando nos dois, para ficar bonito, se comportar bem e funcionar direito num produto real.",
        ],
      },
    ],
    footerCta: "Veja design engineering na prática",
    browseComponents: "Ver componentes",
  },

  playground: {
    heading: "Playground",
    loading: "Carregando playground...",
    preview: "Prévia",
    code: "Código",
    props: "Props",
    loadingComponent: "Carregando componente...",
    importMissingTitle: "Import do componente ausente",
    importMissingBody:
      "{name} está registrado, mas não tem um loader no playground.",
    refresh: "Recarregar componente",
    fullCode: "Código completo",
    codeVariant: "Variante do código",
    copyCode: "Copiar código",
    copied: "Copiado",
    searchComponents: "Buscar componentes...",
    componentsHeading: "Componentes",
    noComponents: "Nenhum componente encontrado",
    copyLink: "Copiar link do playground",
    resetAll: "Redefinir todas as props",
    searchProps: "Buscar props...",
    clearSearch: "Limpar busca",
    resetProp: "Redefinir {label}",
    noPropsMatch: "Nenhuma prop corresponde à sua busca.",
    enabled: "Ativado",
    disabled: "Desativado",
    classNamesPlaceholder: "ex.: text-rose-300 font-bold",
    enterValue: "Digite {label}...",
    colorN: "Cor {n}",
    colorValue: "Valor da cor",
    codeEditor: "Editor de código",
    itemN: "Item {n}",
    addItem: "Adicionar item",
    nullHint: "null — edite em JSON avançado",
    advancedJson: "JSON avançado",
    remove: "Remover {label}",
    itemsOne: "{count} item",
    itemsOther: "{count} itens",
    fieldsOne: "{count} campo",
    fieldsOther: "{count} campos",
    jsonMustBeContainer: "Os dados JSON precisam ser um objeto ou array.",
    invalidJson: "JSON inválido",
  },
};
