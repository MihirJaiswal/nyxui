import type { Messages } from "../index";

/** Brazilian Portuguese strings for the skills area. See ../en/skills.ts. */
export const skills: Messages["skills"] = {
  index: {
    meta: {
      title:
        "Skills de UI para Claude Code e agentes de IA ({total} SKILL.md, {freeCount} grátis)",
      description:
        "{total} skills de UI que ensinam Claude Code e Codex a criar front-ends caprichados: animação, glassmorphism, dark mode, tipografia e mais. {freeCount} grátis.",
    },
    listItemName: "Skill {title}",
    hero: {
      eyebrow: "Skills de UI para agentes de IA",
      titleLead: "Skills de UI que dão ao seu agente",
      titleAccent: "bom gosto.",
      intro:
        "{count} skills de UI que o seu agente de código carrega quando a tarefa pede: animação, glassmorphism, dark mode, tipografia, cor, layout, formulários e mais, cada uma com demo ao vivo. {freeCount} são gratuitas para instalar hoje; o resto vem com o Nyx UI Pro. Um comando, e o seu agente para de entregar UI com cara de padrão.",
    },
    howItWorks: {
      heading: "Como as skills funcionam",
      p1Before: "Uma skill é uma pasta com um arquivo ",
      p1After:
        ". A descrição curta no topo diz ao agente quando usá-la, e o corpo só é carregado nesse momento, então as skills não custam nada até serem necessárias.",
      p2Before: "O Claude Code encontra skills em ",
      p2Middle: " no seu projeto ou em ",
      p2AfterPersonal:
        " para todos os projetos. Outros agentes podem ler o mesmo arquivo como instruções comuns: cole no Grok Build ou no seu ",
      p2End: ".",
    },
    faqHeading: "Perguntas",
    faq: {
      whatAreUiSkills: {
        question: "O que são skills de UI?",
        answer:
          "Skills de UI são arquivos SKILL.md que ensinam um agente de código com IA a projetar e construir interfaces bem-feitas: tempos exatos de animação, taxas de contraste, camadas de sombra, regras de layout e código antes/depois. Instale uma e o seu agente passa a aplicá-la sempre que construir UI.",
      },
      whatAreClaudeSkills: {
        question: "O que são skills do Claude Code?",
        answer:
          "Uma skill é uma pasta com um arquivo SKILL.md: uma descrição curta que diz ao agente quando usá-la e instruções que ele só carrega quando a tarefa combina. O Claude Code encontra skills em .claude/skills no seu projeto ou em ~/.claude/skills para todos os projetos.",
      },
      howToInstall: {
        question: "Como instalo uma skill?",
        answer:
          "Abra qualquer skill e copie o comando de uma linha, por exemplo curl -fsSL nyxui.com/i/glassmorphism | sh. Ele grava .claude/skills/<name>/SKILL.md, e o seu agente usa a skill na próxima vez que uma tarefa pedir.",
      },
      otherAgents: {
        question: "Essas skills funcionam com Grok Build, Codex ou Windsurf?",
        answer:
          "Sim. Cada skill é Markdown puro. O Claude Code carrega de forma nativa; outros agentes de código podem ler o mesmo arquivo pelas próprias regras ou pelo AGENTS.md.",
      },
      whichFree: {
        question: "Quais skills são gratuitas?",
        answer:
          "{freeCount} skills são gratuitas para ler e instalar, sem conta: {list}. O resto vem com o Nyx UI Pro.",
      },
      difference: {
        question:
          "O que as diferencia de um prompt ou de um arquivo de regras?",
        answer:
          "Cada skill é específica: durações exatas, curvas de easing, taxas de contraste, camadas de sombra e código antes/depois, além de um checklist que o agente executa antes de terminar. Todas têm uma demo ao vivo do resultado.",
      },
    },
    cta: {
      text: "Skills combinam melhor com componentes que já seguem essas regras.",
      button: "Ver componentes",
    },
  },

  gallery: {
    ariaLabel: "Skills",
    filterAriaLabel: "Filtrar skills por categoria",
    filters: {
      all: "Todas",
      free: "Grátis",
      motion: "Animação",
      visual: "Visual",
      productUi: "UI de produto",
    },
    freeBadge: "Grátis",
    proBadge: "Skill Pro",
  },

  detail: {
    notFoundTitle: "Skill não encontrada",
    breadcrumb: {
      home: "Nyx UI",
      skills: "Skills de UI",
    },
    allSkills: "Todas as skills",
    eyebrow: "Skill de UI {number}",
    freeBadge: "Grátis",
    proBadge: "Pro",
    whatsInside: "O que tem dentro",
    faqHeading: "Perguntas sobre a skill {title}",
    relatedHeading: "Skills relacionadas",
    moreSkillsAriaLabel: "Mais skills",
    previous: "Anterior",
    next: "Próxima",
  },

  seo: {
    nameWithUi: "Skill de UI {title}",
    nameWithoutUi: "Skill {title}",
    titleFree: "{name} para Claude Code (grátis)",
    titlePro: "{name} para Claude Code e agentes de IA",
    descriptionTailFree: "Skill gratuita para Claude Code com demo ao vivo.",
    descriptionTailPro: "Skill para Claude Code com demo ao vivo.",
    articleName: "Skill {title}",
    faq: {
      whatQuestion: "O que a skill {title} faz?",
      whenQuestion: "Quando o meu agente usa a skill {title}?",
      installQuestion: "Como instalo a skill {title}?",
      installAnswerFree:
        "Rode {command} no seu projeto. Ele salva o arquivo em {path}, e o Claude Code carrega a skill automaticamente sempre que uma tarefa combinar. Adicione -s -- -g depois de sh para instalar em todos os projetos.",
      installAnswerPro:
        "Entre com o e-mail da sua conta Nyx UI Pro e copie o comando de instalação de uma linha nesta página. Ele salva o arquivo em {path}, e o Claude Code carrega a skill automaticamente sempre que uma tarefa combinar.",
      agentsQuestion:
        "Funciona com Grok Build, Codex e outros agentes de código?",
      agentsAnswer:
        "Sim. Uma skill é um arquivo Markdown comum. O Claude Code lê de forma nativa a partir de .claude/skills; outros agentes podem usar o mesmo arquivo pelas próprias regras ou pelo AGENTS.md.",
      freeQuestion: "A skill {title} é gratuita?",
      freeAnswerFree:
        "Sim. Ela é gratuita para ler, copiar e instalar, sem precisar de conta.",
      freeAnswerPro:
        "Ela faz parte do Nyx UI Pro, que libera todas as {total} skills de agente, além dos componentes e blocos Pro. Algumas skills são gratuitas para experimentar.",
    },
  },

  install: {
    scopes: {
      project: {
        label: "Projeto",
        hint: "Faça commit e todo o time recebe.",
      },
      personal: {
        label: "Pessoal",
        hint: "Disponível em todos os projetos desta máquina.",
      },
    },
    scopeAriaLabel: "Escopo da instalação",
    savesTo: "Salva em {path}.",
    copyFileAriaLabel: "Copiar conteúdo do SKILL.md",
    copyFileTitle: "Copiar SKILL.md",
    downloadAriaLabel: "Baixar SKILL.md",
    downloadTitle: "Baixar SKILL.md",
    proOnly: "Só no Pro",
    copyCommandAriaLabel: "Copiar comando de instalação",
    copyCommandTitle: "Copiar comando de instalação",
    tokenExpiryTitle: "Vale por 10 minutos depois de copiado",
    proButton: "Pro",
    loadFailed: "Não foi possível carregar seu comando de instalação.",
    noPlan: "{email} não tem um plano ativo.",
    includedWithPro: "Incluído no Nyx UI Pro.",
    tryAgain: "Tentar de novo",
    getPro: "Obter Pro",
  },

  body: {
    loading: "Carregando skill",
    loadError: "Não foi possível carregar a skill.",
    tryAgain: "Tentar de novo",
    lockedTitle: "A skill completa faz parte do Pro",
    lockedNoPlan:
      "{email} não tem um plano ativo. Compre com este e-mail e a skill é liberada aqui na hora.",
    lockedSignedOut:
      "{sections} seções de regras, números e exemplos antes/depois, além da instalação em uma linha para o seu agente.",
    getPro: "Obter o Nyx UI Pro",
    signIn: "Já tem o Pro? Entre",
  },

  toc: {
    heading: "Nesta página",
  },

  example: {
    eyebrow: "Demo ao vivo",
    headingCompare: "Veja a diferença",
    headingShowcase: "Veja em ação",
    pause: "Pausar",
    play: "Reproduzir",
    resetZoom: "Redefinir zoom",
    zoomEdge: "Zoom na borda",
    withoutSkill: "Sem a skill",
    withSkill: "Com a skill",
  },

  ogImage: {
    brand: "Nyx UI · Skills de agente",
    fallbackTitle: "Skills de agente",
    fallbackSummary: "Capricho de front-end para agentes de código.",
    freeBadge: "Skill grátis",
    proBadge: "★ Skill Pro",
  },
};
