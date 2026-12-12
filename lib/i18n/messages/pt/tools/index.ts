/** Brazilian Portuguese strings for the /tools area. See ../../en/tools/index.ts. */
import type { Messages } from "../../index";
import { backgroundPatterns } from "./background-patterns";
import { clipPaths } from "./clip-paths";
import { colorLab } from "./color-lab";
import { glass } from "./glass";
import { meshGradients } from "./mesh-gradients";
import { shadows } from "./shadows";
import { svgLineDraw } from "./svg-line-draw";

export const tools: Messages["tools"] = {
  index: {
    meta: {
      title: "Geradores CSS grátis: sombras, gradientes e mais",
      description:
        "{count} geradores CSS grátis: sombras, gradientes mesh, padrões de fundo, clip-path, linhas SVG e conversor de cores. Copie CSS, Tailwind ou React.",
    },
    listItemName: "Ferramenta {title}",
    hero: {
      h1: "Geradores CSS e ferramentas de design grátis",
      titleLead: "Pequenas ferramentas para os detalhes que",
      titleAccent: "fazem uma UI.",
      intro:
        "{count} ferramentas gratuitas no navegador para sombras, gradientes, padrões, formas, linhas e cores. Ajuste no olho e copie CSS, Tailwind ou React prontos para produção. Nada para instalar e nada sai do seu navegador.",
    },
    open: "Abrir ferramenta",
    faqHeading: "Perguntas",
    faq: {
      free: {
        question: "Essas ferramentas são gratuitas?",
        answer:
          "Sim. Todas as ferramentas desta página são gratuitas, não pedem conta e rodam inteiramente no seu navegador. As imagens que você carrega nunca saem do seu dispositivo.",
      },
      output: {
        question: "Que código as ferramentas exportam?",
        answer:
          "CSS puro em todas, uma classe do Tailwind quando faz sentido e um pequeno componente React nas animadas. Cole direto no seu projeto; não há biblioteca para instalar.",
      },
      saved: {
        question: "Onde ficam as sombras, formas e traçados que salvei?",
        answer:
          "No armazenamento local do seu navegador. Eles ficam neste dispositivo e neste navegador até você apagá-los ou limpar os dados do site.",
      },
      nyxui: {
        question:
          "Qual a relação das ferramentas com os componentes do Nyx UI?",
        answer:
          "Elas produzem as mesmas peças que os componentes usam: sombras em camadas, gradientes, máscaras e movimento. Use para ajustar o visual de um componente ou por conta própria.",
      },
    },
    cta: {
      text: "Prefere componentes animados prontos em vez de CSS solto?",
      button: "Ver componentes",
    },
  },
  detail: {
    breadcrumb: "Ferramentas",
    moreTools: "Mais ferramentas",
    allTools: "Todas as ferramentas",
    notFoundTitle: "Ferramenta não encontrada",
    howToHeading: "Como usar",
    featuresHeading: "O que você recebe",
    faqHeading: "Perguntas",
    relatedHeading: "Componentes relacionados",
  },
  shared: {
    collapse: "Recolher seção",
    expand: "Expandir seção",
    showMore: "Ver tudo",
    showLess: "Ver menos",
    lines: "{count} linhas",
    controls: "Controles",
    preview: "Pré-visualização",
    presets: "Predefinições",
    code: "Código",
    copy: "Copiar",
    copyCode: "Copiar código",
    copied: "Copiado para a área de transferência",
    copyFailed:
      "Não foi possível copiar. Selecione o código e copie manualmente.",
    reset: "Redefinir",
    randomize: "Aleatório",
    save: "Salvar",
    saved: "Salvo",
    delete: "Excluir",
    cancel: "Cancelar",
    name: "Nome",
    untitled: "Sem título",
    undo: "Desfazer",
    redo: "Refazer",
    clear: "Limpar",
    download: "Baixar",
    upload: "Enviar imagem",
    color: "Cor",
    colors: "Cores",
    opacity: "Opacidade",
    size: "Tamanho",
    angle: "Ângulo",
    add: "Adicionar",
    remove: "Remover",
    stage: {
      label: "Fundo do palco",
      light: "Claro",
      dark: "Escuro",
    },
    picker: {
      saturation: "Saturação e brilho",
      hue: "Matiz",
      alpha: "Alfa",
      hex: "Hex ou cor CSS",
      eyedropper: "Capturar uma cor da tela",
    },
    empty: "Nada salvo ainda",
    reducedMotion:
      "Animação pausada porque seu sistema pede movimento reduzido.",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
