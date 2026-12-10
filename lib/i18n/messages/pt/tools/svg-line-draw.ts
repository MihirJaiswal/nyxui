/** Brazilian Portuguese strings for the svgLineDraw tool. See ../../en/tools/svg-line-draw.ts. */
import type { Messages } from "../../index";

export const svgLineDraw: Messages["tools"]["svgLineDraw"] = {
  meta: {
    title: "Desenho de linhas SVG",
    h1: "Gerador de animação de desenho de linhas SVG",
    summary:
      "Desenhe uma linha à mão, veja ela se desenhar sozinha e copie o código.",
    seoTitle: "Gerador de animação de linhas SVG e traços à mão",
    seoDescription:
      "Desenhe ou cole um caminho SVG e anime-o se desenhando sozinho. Exporte React com motion pathLength, keyframes CSS com stroke-dashoffset ou SVG. Grátis.",
  },
  seo: {
    howTo: [
      "Clique e arraste no canvas para desenhar uma linha, ou carregue um exemplo ou cole dados de um caminho.",
      "Ajuste a suavização e mude para Editar para arrastar os pontos e as alças.",
      "Defina a cor, a espessura, a ponta e a junção do traço.",
      "Escolha a duração, a curva e a repetição (uma vez, em loop ou desenhar e apagar) e confira na Prévia.",
      "Copie o código React, CSS ou SVG, ou baixe o arquivo .svg.",
    ],
    features: [
      "Traços à mão simplificados e ajustados em caminhos SVG suaves com curvas Bézier cúbicas",
      "Modo de edição para mover pontos e alças de curva, com ajuste fino pelo teclado",
      "Exportação React: um componente motion/react que anima pathLength",
      'Exportação CSS: @keyframes de stroke-dasharray e stroke-dashoffset com pathLength="1"',
      "Uma vez, em loop ou desenhar e apagar, com duração, atraso, curva e escalonamento entre traços",
      "Exemplos prontos, dados de caminho colados e saída SVG estática",
    ],
    explainer: {
      title: "Como funciona uma animação de desenho de linhas SVG?",
      body: [
        "Uma animação de desenho de linhas usa duas propriedades do traço. stroke-dasharray divide o traço em tracejados e espaços; quando um único tracejado tem o comprimento do caminho inteiro, a linha parece contínua. stroke-dashoffset desloca o ponto onde esse padrão começa. Com o deslocamento igual ao comprimento do caminho, o tracejado visível sai do caminho e só sobra o espaço. Anime o deslocamento do comprimento até 0 e o traço parece se desenhar sozinho do início ao fim.",
        'Dá para medir cada caminho com getTotalLength(), mas é mais simples definir pathLength="1" no caminho: o navegador o trata como se tivesse uma unidade de comprimento, então stroke-dasharray: 1 1 e um deslocamento animado de 1 a 0 servem para qualquer forma. A exportação CSS usa esse método. No React, a prop pathLength do motion.path no Motion faz o mesmo: você anima de 0 a 1 e o Motion cuida dos valores do tracejado.',
      ],
    },
    faq: [
      {
        q: "Como animar o desenho de um caminho SVG no React?",
        a: "Renderize o caminho como motion.path do motion/react e anime pathLength de 0 a 1. A aba React traz um componente pronto com os seus tempos, que mostra a linha completa quando o usuário prefere movimento reduzido.",
      },
      {
        q: "Como fazer uma animação de linha desenhada à mão em CSS?",
        a: 'Adicione pathLength="1" ao caminho, defina stroke-dasharray: 1 1 e stroke-dashoffset: 1 e anime o deslocamento até 0 com @keyframes. Desenhe sua linha aqui e a aba CSS escreve o markup e a folha de estilos para você.',
      },
      {
        q: "Por que minha animação de stroke-dashoffset não funciona?",
        a: 'Geralmente os valores do tracejado não batem com o comprimento do caminho, então a linha já aparece ou nunca aparece. Use pathLength="1" ou o comprimento de getTotalLength(). Confira também se o caminho tem stroke e fill="none".',
      },
      {
        q: "Esta ferramenta de desenho de linhas SVG é grátis?",
        a: "Sim. Ela roda no seu navegador sem cadastro, e você pode usar o código exportado em qualquer projeto.",
      },
      {
        q: "Posso controlar a velocidade da animação?",
        a: "Sim. Defina a duração e o atraso, escolha uma curva de animação e a pausa entre repetições. Com vários traços, você pode desenhá-los um por um com escalonamento ou todos juntos.",
      },
      {
        q: "Posso animar um caminho SVG que já tenho?",
        a: "Sim. Cole o atributo d do caminho, e se quiser o viewBox, em Colar um caminho, depois estilize e exporte como um desenho.",
      },
    ],
  },
  modes: {
    label: "Modo",
    draw: "Desenhar",
    edit: "Editar",
    preview: "Prévia",
  },
  canvas: {
    label: "Tela de desenho. Pressione e arraste para traçar.",
    drawHint: "Pressione e arraste em qualquer lugar para desenhar",
    editHint:
      "Arraste um ponto ou suas alças. As setas movem o item em foco (Shift para 10) e Delete remove um ponto.",
    emptyEdit:
      "Ainda não há nada para editar. Desenhe um traço ou escolha um exemplo.",
    emptyPreview:
      "Ainda não há nada para reproduzir. Desenhe um traço ou escolha um exemplo.",
    anchor: "Ponto {index} do traço {stroke}",
    handleIn: "Alça de entrada do ponto {index}, traço {stroke}",
    handleOut: "Alça de saída do ponto {index}, traço {stroke}",
    replay: "Repetir",
    play: "Reproduzir uma vez",
    stats: "Traços: {strokes} · Pontos: {points}",
  },
  drawing: {
    title: "Desenho",
    smoothing: "Suavização",
    smoothingHint: "Reajusta os traços à mão livre até você editá-los.",
    decimals: "Casas decimais nos dados do caminho",
  },
  stroke: {
    title: "Traço",
    width: "Espessura",
    linecap: "Ponta da linha",
    linejoin: "Junção da linha",
    caps: {
      butt: "Reta",
      round: "Redonda",
      square: "Quadrada",
    },
    joins: {
      miter: "Em quina",
      round: "Arredondada",
      bevel: "Chanfrada",
    },
    dashed: "Linha tracejada",
    dash: "Traço",
    gap: "Espaço",
  },
  animation: {
    title: "Animação",
    duration: "Duração",
    delay: "Atraso",
    easing: "Curva de animação",
    easings: {
      linear: "Linear",
      easeIn: "Entrada suave",
      easeOut: "Saída suave",
      easeInOut: "Entrada e saída suaves",
      spring: "Ultrapassagem elástica",
      expo: "Saída exponencial",
      sharp: "Entrada e saída marcadas",
    },
    repeat: "Repetição",
    repeats: {
      once: "Uma vez",
      loop: "Em loop",
      yoyo: "Desenhar e apagar",
    },
    pause: "Pausa entre repetições",
    order: "Vários traços",
    orders: {
      sequential: "Um por um",
      together: "Juntos",
    },
    stagger: "Defasagem",
    reverse: "Inverter direção",
    reverseHint: "Desenha cada traço a partir do fim.",
  },
  paste: {
    title: "Colar um caminho",
    d: "Dados do caminho (d)",
    viewBox: "viewBox (opcional)",
    load: "Carregar caminho",
    loaded: "Caminho carregado",
    errors: {
      empty: "Cole os dados de um caminho primeiro.",
      invalid:
        "Isso não são dados de caminho SVG válidos. Eles devem começar com M e usar comandos como L, C, Q, A e Z.",
      noSegments: "O caminho não tem segmentos para desenhar.",
      viewBox:
        "Um viewBox precisa de quatro números, com largura e altura maiores que zero.",
    },
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBoxPlaceholder: "0 0 200 160",
  },
  examples: {
    title: "Exemplos",
    load: "Carregar exemplo: {name}",
    loaded: "{name} carregado",
  },
  saved: {
    title: "Caminhos salvos",
    placeholder: "Dê um nome a este desenho",
    nameLabel: "Nome do desenho",
    nothingToSave: "Desenhe algo antes de salvar.",
    savedToast: "“{name}” salvo",
    loadedToast: "“{name}” carregado",
    load: "Carregar {name}",
    delete: "Excluir {name}",
    count: "{count} traços",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: "Baixar .svg",
    empty: "<!-- Desenhe algo para gerar o código -->",
  },
  cleared: "Tela limpa",
};
