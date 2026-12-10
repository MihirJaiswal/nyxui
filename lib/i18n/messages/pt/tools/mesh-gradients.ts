/** Brazilian Portuguese strings for the meshGradients tool. See ../../en/tools/mesh-gradients.ts. */
import type { Messages } from "../../index";

export const meshGradients: Messages["tools"]["meshGradients"] = {
  meta: {
    title: "Gradiente mesh",
    h1: "Gerador de gradiente mesh",
    summary:
      "Arraste pontos de cor até formar um gradiente mesh suave e animado.",
    seoTitle: "Gerador de gradiente mesh: animado, CSS e React",
    seoDescription:
      "Crie gradientes mesh animados arrastando pontos de cor. Adicione granulação e distorção e exporte CSS, Tailwind, PNG ou um componente React com WebGL.",
  },
  seo: {
    howTo: [
      "Escolha uma predefinição ou clique em Aleatório para gerar uma nova paleta.",
      "Arraste os pontos de cor na prévia para posicioná-los. Selecione um ponto para mudar a cor e o raio, ou adicione até seis.",
      "Ajuste Movimento (velocidade, distorção, escala do ruído) e Textura (granulação, suavidade).",
      "Copie o código CSS, Tailwind ou React, ou baixe um PNG.",
    ],
    features: [
      "Um componente React independente que anima o gradiente com um shader WebGL e não precisa de pacotes extras",
      "Saída estática em CSS e Tailwind feita com camadas de radial-gradient",
      "Download em PNG do quadro atual",
      "De três a seis pontos de cor arrastáveis, cada um com cor e raio próprios",
      "Controles de granulação, distorção e suavidade para um acabamento granulado e orgânico",
      "Doze predefinições e um modo aleatório; a animação fica parada quando o usuário prefere menos movimento",
    ],
    explainer: {
      title: "O que é um gradiente mesh?",
      body: [
        "Um gradiente mesh mistura várias cores posicionadas em pontos diferentes de uma superfície. Um gradiente linear muda de cor ao longo de uma linha e um radial se espalha a partir de um único centro, então nenhum dos dois produz as áreas de cor suaves e irregulares de um mesh. Aqui cada ponto tem uma cor e um raio, e as cores se fundem entre si e com uma cor de fundo.",
        "O CSS não tem gradiente mesh nativo, mas dá para aproximar empilhando várias camadas de radial-gradient() sobre uma cor de fundo, cada uma centrada em um ponto e desaparecendo até transparent. É isso que as exportações em CSS e Tailwind contêm, e o resultado é estático.",
        "Movimento suave, distorção baseada em ruído e granulação de filme são calculados pixel a pixel, o que combina com a GPU. A exportação em React desenha o gradiente com um pequeno fragment shader WebGL, pausa fora da tela e fica parada para quem prefere menos movimento.",
      ],
    },
    faq: [
      {
        q: "Como faço um gradiente mesh em CSS?",
        a: "Sobreponha vários fundos radial-gradient() sobre um background-color, cada um posicionado com at x% y% e desaparecendo até transparent. Posicione os pontos aqui e copie a aba CSS para ter essas camadas prontas para colar.",
      },
      {
        q: "Como adiciono um fundo com gradiente animado no React?",
        a: "Salve o código da aba React em um arquivo de componente e renderize <MeshGradient /> atrás do conteúdo, com o tamanho definido por className ou style. Ele desenha em um canvas com WebGL, traz suas cores e ajustes como props padrão e não precisa de pacotes extras.",
      },
      {
        q: "A versão em CSS pode ser animada?",
        a: "Não. A saída em CSS e Tailwind é uma aproximação estática do layout atual. Movimento, distorção e granulação exigem o componente React; para uma imagem estática com granulação, baixe o PNG.",
      },
      {
        q: "Como faço um gradiente granulado?",
        a: "Aumente o controle Granulação em Textura. A granulação é desenhada pelo shader, então aparece no componente React e no PNG, mas não na saída em CSS.",
      },
      {
        q: "O que acontece se o navegador não suportar WebGL?",
        a: "A prévia desta página passa para a versão estática em CSS. O componente exportado mostra só a cor de fundo, então escolha uma que funcione sozinha.",
      },
      {
        q: "Este gerador de gradiente mesh é gratuito?",
        a: "Sim. É gratuito, não exige conta e roda inteiramente no navegador. O gradiente atual fica salvo no armazenamento local deste dispositivo.",
      },
    ],
  },
  hint: "Arraste os pontos para mover as cores. Selecione um para editá-lo; as setas fazem ajustes finos.",
  base: "Cor de fundo",
  points: "Pontos",
  point: "Ponto {n}",
  selectPoint: "Selecionar ponto {n}",
  handle:
    "Ponto {n}, {x}% da esquerda, {y}% do topo. As setas movem o ponto e Delete o remove.",
  addPoint: "Adicionar ponto",
  removePoint: "Remover ponto {n}",
  limits: "De {min} a {max} pontos",
  selected: "Ponto selecionado",
  radius: "Raio",
  motion: "Movimento",
  animate: "Animar",
  speed: "Velocidade",
  warp: "Distorção",
  noiseScale: "Escala do ruído",
  texture: "Textura",
  grain: "Granulação",
  softness: "Suavidade",
  play: "Reproduzir",
  pause: "Pausar",
  downloadPng: "Baixar PNG",
  downloadFailed: "Não foi possível gerar o PNG.",
  fallback:
    "O WebGL não está disponível, então esta é a versão estática em CSS.",
  applyPreset: "Aplicar o preset {name}",
  codeNote:
    "A saída em CSS e Tailwind é uma aproximação estática. Movimento, distorção e granulação exigem o componente React.",
  tabCss: "CSS",
  tabTailwind: "Tailwind",
  tabReact: "React",
};
