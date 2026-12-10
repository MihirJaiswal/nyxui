/** Brazilian Portuguese strings for the backgroundPatterns tool. See ../../en/tools/background-patterns.ts. */
import type { Messages } from "../../index";

export const backgroundPatterns: Messages["tools"]["backgroundPatterns"] = {
  meta: {
    title: "Padrões de fundo",
    h1: "Gerador de padrões de fundo CSS",
    summary:
      "Pontos, grades e listras com gradientes e máscaras de esmaecimento, em CSS puro.",
    seoTitle: "Gerador de padrões CSS: pontos, grades e listras",
    seoDescription:
      "Crie padrões de fundo CSS grátis: pontos, grades, listras e xadrez com gradientes e esmaecimento. Copie CSS, classes do Tailwind ou JSX, sem imagens.",
  },
  seo: {
    howTo: [
      "Escolha um tipo de padrão, como pontos, grade, listras ou xadrez, ou comece por uma predefinição.",
      "Defina o tamanho da célula, a espessura da linha ou o tamanho do ponto, e as cores do padrão e do fundo.",
      "Se quiser, adicione um gradiente linear ou radial, pintado acima do padrão ou usado para colori-lo.",
      "Adicione uma máscara de esmaecimento radial ou linear, escolha onde o padrão fica visível e ajuste o tamanho e a suavidade.",
      "Copie o resultado na aba CSS, Tailwind ou JSX.",
    ],
    features: [
      "Oito tipos de padrão: pontos, grade de pontos, grade, grade tracejada, listras, xadrez, cruzes e nenhum",
      "CSS puro com background-image, background-size e mask-image",
      "Classes do Tailwind v4 com valores arbitrários, prontas para colar no className",
      "Um componente JSX que mantém o padrão em uma camada própria atrás do conteúdo",
      "Máscaras de esmaecimento radiais ou lineares ancoradas em qualquer borda, canto ou no centro",
      "Predefinições para começar e nenhum arquivo de imagem: tudo é feito com gradientes CSS",
    ],
    explainer: {
      title: "Como fazer um padrão de fundo só com CSS?",
      body: [
        "Um padrão de fundo CSS é um pequeno ladrilho desenhado com gradientes e repetido pelo navegador. Um radial-gradient() com uma parada de cor abrupta desenha um ponto; um linear-gradient() que passa de uma cor para transparent depois de um ou dois pixels desenha uma linha. Definir background-size com o tamanho da célula, por exemplo 24px 24px, faz o ladrilho se repetir por todo o elemento: um ponto vira uma grade de pontos e duas linhas perpendiculares viram uma grade. Listras vêm de repeating-linear-gradient(), que se repete sozinho em qualquer ângulo, e o xadrez pode ser desenhado com conic-gradient().",
        "Vários gradientes podem ser empilhados em uma mesma lista de background-image, cada um com tamanho e posição próprios; é assim que grades, cruzes e camadas de cor se combinam. Para esmaecer o padrão em direção a uma borda, adicione mask-image com um gradiente radial ou linear que vai de opaco a transparente: onde a máscara é opaca o padrão aparece, onde é transparente ele some. A máscara também esconde os filhos do elemento, então coloque o padrão em uma camada separada atrás do conteúdo.",
      ],
    },
    faq: [
      {
        q: "Existe um gerador de padrões CSS grátis?",
        a: "Sim. Este gerador é gratuito, não exige conta e roda no navegador. Ele gera CSS puro, classes do Tailwind ou um componente JSX para você copiar no seu projeto.",
      },
      {
        q: "Como faço um fundo de grade de pontos no Tailwind?",
        a: "Escolha Pontos ou Grade de pontos, ajuste o tamanho da célula e do ponto e abra a aba Tailwind. Você recebe classes do Tailwind v4 com valores arbitrários, como bg-[radial-gradient(…)] junto com bg-size-[…], para adicionar ao className do elemento.",
      },
      {
        q: "Como esmaecer um padrão de fundo nas bordas?",
        a: "Use mask-image com um gradiente de opaco para transparente, centrado onde o padrão deve continuar visível. Aqui, escolha uma máscara de esmaecimento radial ou linear, defina a âncora ou a direção e ajuste tamanho e suavidade; o código exportado também inclui a alternativa -webkit-mask-image.",
      },
      {
        q: "Padrões CSS prejudicam o desempenho?",
        a: "Normalmente não. O navegador desenha os gradientes sem nenhuma requisição de rede, e poucas camadas em uma seção custam pouco para pintar. Áreas mascaradas muito grandes, muitas camadas empilhadas ou animar o padrão aumentam o trabalho de pintura, então mantenha padrões decorativos estáticos.",
      },
      {
        q: "Dá para criar um padrão de fundo sem imagens nem arquivos SVG?",
        a: "Sim. Todos os padrões desta ferramenta são feitos só com gradientes CSS, então não há nada para baixar ou hospedar, e cores e tamanhos continuam editáveis direto no código.",
      },
      {
        q: "Por que a máscara de esmaecimento também apaga meu conteúdo?",
        a: "Porque mask-image se aplica ao elemento inteiro, incluindo os filhos. Coloque o padrão em uma camada própria com posição absoluta atrás do conteúdo, como faz a saída JSX.",
      },
    ],
  },
  pattern: {
    title: "Padrão",
    label: "Tipo de padrão",
    types: {
      dots: "Pontos",
      dotGrid: "Grade de pontos",
      grid: "Grade",
      dashedGrid: "Grade tracejada",
      stripes: "Listras",
      checker: "Xadrez",
      plus: "Cruzes",
      none: "Nenhum",
    },
    cellSize: "Tamanho da célula",
    squareSize: "Tamanho do quadrado",
    thickness: "Espessura da linha",
    dotSize: "Tamanho do ponto",
    color: "Cor do padrão",
    background: "Fundo",
  },
  gradient: {
    title: "Gradiente",
    type: "Tipo de gradiente",
    types: {
      none: "Nenhum",
      linear: "Linear",
      radial: "Radial",
    },
    blend: "Posição do gradiente",
    blends: {
      over: "Sobre o padrão",
      tint: "Colorir o padrão",
    },
    tintHint:
      "O gradiente agora colore o padrão. Da cor do padrão, só a opacidade conta.",
    tintNeedsPattern: "Escolha um padrão para colori-lo com o gradiente.",
    stops: "Paradas de cor",
    stop: "Parada {n}",
    stopColor: "Cor da parada {n}",
    addStop: "Adicionar parada",
    removeStop: "Remover parada {n}",
    shape: "Forma",
    shapes: {
      ellipse: "Elipse",
      circle: "Círculo",
    },
    center: "Centro",
  },
  mask: {
    title: "Máscara de esmaecimento",
    type: "Tipo de esmaecimento",
    types: {
      none: "Nenhum",
      radial: "Radial",
      linear: "Linear",
    },
    position: "Visível a partir de",
    direction: "Esmaecer em direção a",
    size: "Tamanho do esmaecimento",
    length: "Comprimento do esmaecimento",
    softness: "Suavidade",
  },
  anchors: {
    topLeft: "Superior esquerdo",
    top: "Superior",
    topRight: "Superior direito",
    left: "Esquerda",
    center: "Centro",
    right: "Direita",
    bottomLeft: "Inferior esquerdo",
    bottom: "Inferior",
    bottomRight: "Inferior direito",
  },
  sample: {
    show: "Mostrar título de exemplo",
    hide: "Ocultar título de exemplo",
    eyebrow: "Novidade",
    title: "Crie interfaces que parecem vivas",
    body: "Um título de exemplo para você avaliar o padrão atrás de conteúdo real.",
  },
  presetLabel: "Aplicar a predefinição {name}",
  codeNote:
    "Coloque o padrão em uma camada própria atrás do conteúdo: a máscara de esmaecimento também esmaece os filhos do elemento.",
};
