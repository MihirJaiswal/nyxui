import type { Messages } from "../index";

/** Brazilian Portuguese strings for the landing area. See ../en/landing.ts. */
export const landing: Messages["landing"] = {
  hero: {
    titleLine1: "Crie interfaces",
    titleLine2: "que parecem",
    titleAccent: "vivas.",
    description:
      "Uma biblioteca open source de componentes React, animados e estilizados com Tailwind, para Next.js.",
    allComponents: "Todos os componentes",
  },
  compass: {
    ariaLabel: "Bússola curva de componentes. Arraste para girar e navegar.",
    previewAlt: "Prévia de {name}",
  },
  featureGrid: {
    openSource: "Open source e de uso gratuito",
    tryIt: "Experimente",
    typeSafe: "Tipado, personalizável e fácil de usar",
    copyInstallCommand: "Copiar comando de instalação",
  },
  sponsor: {
    sponsoredBy: "Patrocinado por",
    becomeSponsor: "Seja um patrocinador",
    yourLogo: "Seu logo",
  },
  bento: {
    ariaLabel: "Vitrine de componentes em destaque",
    eyebrow: "A coleção de componentes",
    titleLine1: "O básico do design.",
    titleLine2: "Detalhes que",
    titleAccent: "definem.",
    description:
      "De controles táteis a efeitos cinematográficos, cada peça foi feita para ser copiada, ajustada e publicada sem perder a personalidade.",
    glitchButton: "Manda pra produção",
    pointerHeadline: "Crie UIs incríveis.",
    terminal: {
      steps: [
        "Conectando ao registry do Nyx…",
        "Resolvendo o componente keyboard…",
        "Instalando dependências…",
        "Gravando arquivos do componente…",
        "Atualizando imports…",
      ],
      finalMessage: "Keyboard adicionado. Pronto para personalizar.",
    },
  },
  playground: {
    eyebrow: "O playground do Nyx",
    titleLine1: "Um playground,",
    titleLine2: "não uma",
    titleAccent: "vitrine.",
    description:
      "Escolha qualquer componente, ajuste as props, teste cada estado e copie código pronto para produção sem sair do canvas.",
    cta: "Abrir o playground",
  },
  blocks: {
    ariaLabel: "Vitrine de blocos",
    eyebrow: "Blocos",
    titleLine1: "Seções incríveis",
    titleLine2: "já",
    titleAccent: "desenhadas.",
    description:
      "Heroes, rodapés, grids bento, nuvens de logos e mais — seções full-width ajustadas para produção, exclusivas do Nyx UI Pro.",
    showMore: "Ver mais blocos",
  },
  features: {
    ariaLabel: "Recursos do Nyx UI",
    eyebrow: "Design engineering",
    title: "Útil e bonito.",
    titleAccent: "de uma vez só.",
    description:
      "Cada componente é desenhado e desenvolvido junto: espaçamento, movimento e estados ajustados à mão antes de ir para o ar.",
    cta: "Leia a história completa",
    tiledImageAriaLabel:
      "Grade interativa de componentes feitos com design engineering. Passe o mouse para desfocar; toque ou clique para inverter um bloco.",
    tileLabel: "Bloco {number}",
    deployVisualAriaLabel:
      "Um canvas mostrando um componente sendo posicionado com precisão por guias de medida.",
  },
  faq: {
    ariaLabel: "Perguntas frequentes",
    titleLine1: "Perguntas",
    titleAccent: "frequentes.",
    description:
      "Respostas rápidas para o que todo mundo pergunta sobre o Nyx UI.",
    whatIs: {
      q: "O que é o Nyx UI?",
      a: "O Nyx UI é um registry open source de componentes React feito para Next.js. É uma coleção crescente de componentes de UI personalizáveis, animados e acessíveis, estilizados com Tailwind CSS e animados com Motion, que você copia para o seu projeto do mesmo jeito que copiaria um componente do shadcn/ui.",
    },
    isFree: {
      q: "O Nyx UI é gratuito?",
      a: "Sim. O registry principal — hoje com 40+ componentes, além do playground, da documentação e das páginas de categoria — é open source e de uso gratuito. Um plano separado, o Nyx UI Pro, adiciona blocos, seções e templates premium; a biblioteca gratuita funciona muito bem sem ele.",
    },
    shadcn: {
      q: "O Nyx UI é compatível com shadcn/ui?",
      aBefore:
        "Sim. Todo componente é distribuído no formato de registry do shadcn, então",
      aAfter:
        "instala o componente em qualquer projeto que já usa shadcn/ui — mesmas convenções, mesma estrutura de arquivos, mesma CLI.",
    },
    install: {
      q: "Como instalo um componente do Nyx UI?",
      a: "Escolha um componente na documentação, copie o comando shadcn de uma linha e rode no seu projeto. O código-fonte do componente vai para o seu repositório como arquivos React + Tailwind comuns, que são seus e você pode editar, sem nenhuma dependência de runtime do próprio Nyx UI.",
    },
    frameworks: {
      q: "O Nyx UI funciona com Next.js, React e TypeScript?",
      a: "Sim para os três. Os componentes são escritos em TypeScript para React 18+ e pensados para o App Router do Next.js, mas são componentes React comuns: funcionam com Vite, Remix ou qualquer outro setup React que suporte Tailwind CSS e client components.",
    },
    commercial: {
      q: "Posso usar o Nyx UI em projetos comerciais?",
      a: "Sim. Os componentes gratuitos podem ser copiados e colados em projetos pessoais ou comerciais. No Nyx UI Pro, uma única compra cobre projetos pessoais e comerciais ilimitados — a única restrição é que você não pode reempacotar e revender os componentes como uma biblioteca concorrente.",
    },
  },
  cta: {
    titleLine1: "Desbloqueie blocos premium",
    titleLine2: "com o Nyx UI",
    titleAccent: "pro",
    titleEnd: ".",
    button: "Liberar acesso total",
    card: {
      fetched: "glow-card obtido do registry",
      added: "magnetic-button adicionado",
      upToDate: "Dependências atualizadas",
      installedLabel: "Instalado:",
      installedValue: "3 componentes em 2,1s",
    },
  },
};
