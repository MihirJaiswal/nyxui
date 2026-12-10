/** Brazilian Portuguese strings for the clipPaths tool. See ../../en/tools/clip-paths.ts. */
import type { Messages } from "../../index";

export const clipPaths: Messages["tools"]["clipPaths"] = {
  meta: {
    title: "Editor de clip-path",
    h1: "Gerador de clip-path CSS",
    summary:
      "Escolha ou desenhe uma forma, arraste os pontos e recorte qualquer imagem.",
    seoTitle: "Gerador de clip-path CSS: polígonos e formas SVG",
    seoDescription:
      "Gerador de clip-path CSS grátis. Comece de umas 40 formas, arraste pontos e alças de curva, visualize numa imagem e copie CSS, SVG ou Tailwind.",
  },
  seo: {
    howTo: [
      "Escolha uma forma da biblioteca ou cole o atributo d de um caminho SVG.",
      "Arraste os pontos e as alças de curva na tela. Clique duas vezes numa aresta para adicionar um ponto; selecione um ponto e pressione Delete para removê-lo.",
      "Visualize o recorte com um gradiente, uma cor sólida ou sua própria imagem, e defina a largura e a altura do elemento.",
      "Copie o resultado como CSS, SVG ou classe do Tailwind, ou salve a forma para reutilizar depois.",
    ],
    features: [
      "Saída CSS clip-path: polygon() para formas retas e path() para curvas",
      "clipPath SVG responsivo com unidades objectBoundingBox",
      "Classe do Tailwind com valor arbitrário, pronta para colar no markup",
      "Biblioteca com cerca de 40 formas poligonais e curvas, mais importação de caminhos SVG próprios",
      "Edição de curvas com alças Bézier arrastáveis, encaixe na grade e ajuste fino pelo teclado",
      "Desfazer e refazer, prévia da transição entre polígonos e formas salvas no seu navegador",
    ],
    explainer: {
      title: "O que é clip-path no CSS?",
      body: [
        "A propriedade clip-path do CSS recorta um elemento numa forma: o que fica fora dela não é pintado nem recebe eventos de ponteiro. Ela aceita as formas básicas polygon(), circle(), ellipse() e inset(), além de path(), que usa dados de caminho SVG, e url(), que aponta para um elemento <clipPath> do SVG.",
        "As coordenadas de polygon() podem ser porcentagens, então a forma acompanha a caixa do elemento. path() usa números sem unidade tratados como pixels, por isso o tamanho é fixo; para uma forma curva responsiva, o comum é usar um clipPath SVG com unidades objectBoundingBox. Formas básicas e path() funcionam em todos os principais navegadores atuais.",
        "clip-path aceita transições e animações. Entre dois valores polygon() o navegador interpola ponto a ponto, o que só funciona quando os dois polígonos têm o mesmo número de pontos; caso contrário, a forma muda de uma vez, sem transição suave.",
      ],
    },
    faq: [
      {
        q: "Como faço um polígono com clip-path no CSS?",
        a: "Liste os cantos como pares x y dentro de polygon(); por exemplo, um triângulo é clip-path: polygon(50% 0%, 100% 100%, 0% 100%). Neste gerador você arrasta os pontos na tela e o valor de polygon() é escrito automaticamente.",
      },
      {
        q: "Dá para animar clip-path?",
        a: "Sim. clip-path funciona com transições e animações por keyframes do CSS. Para uma transição suave entre dois polígonos, os dois precisam ter o mesmo número de pontos; nesse caso, a prévia da transição mostra o resultado.",
      },
      {
        q: "Como usar clip-path no Tailwind?",
        a: "O Tailwind não tem utilitários de clip-path, então use uma propriedade arbitrária como [clip-path:polygon(50%_0%,100%_100%,0%_100%)], com sublinhados no lugar dos espaços. A aba Tailwind copia essa classe para a forma atual.",
      },
      {
        q: "Qual a diferença entre clip-path e mask?",
        a: "clip-path recorta o elemento com uma forma geométrica de bordas nítidas: cada pixel fica visível ou oculto. mask usa uma imagem ou um gradiente, então permite bordas suaves e transparência parcial com base no alfa ou na luminância.",
      },
      {
        q: "Posso usar um caminho SVG como clip-path?",
        a: "Sim. Cole o atributo d do caminho no campo de caminho SVG próprio e a forma é esticada para preencher o elemento. Comandos de arco (A) não são suportados, então converta-os em curvas antes.",
      },
      {
        q: "Este gerador de clip-path é grátis?",
        a: "Sim. É grátis, não precisa de conta e roda no seu navegador. As imagens que você carrega para visualizar o recorte ficam no seu dispositivo e nunca são enviadas.",
      },
    ],
  },
  library: {
    title: "Formas",
    filter: "Filtrar formas",
    filters: {
      all: "Todas",
      polygons: "Polígonos",
      curves: "Curvas",
      saved: "Salvas",
    },
    use: "Usar forma: {name}",
    deleteSaved: "Excluir forma salva: {name}",
    savedEmpty: "Salve uma forma pelo painel e ela aparece aqui.",
  },
  editor: {
    label: "Editor de formas",
    point: "Ponto {n}, {x}% na horizontal, {y}% na vertical",
    control: "Alça de curva {n}, {x}% na horizontal, {y}% na vertical",
    hintPolygon:
      "Arraste um ponto para movê-lo. Clique duas vezes numa aresta para adicionar um; selecione um ponto e pressione Delete para removê-lo.",
    hintCurve:
      "Arraste âncoras e alças de curva. As setas movem a alça em foco; com Shift, em passos maiores.",
  },
  panel: {
    shape: "Forma",
    points: "{count} pontos",
    anchors: "{count} âncoras",
    addPoint: "Adicionar ponto",
    removePoint: "Remover ponto",
    minPoints: "Um polígono precisa de pelo menos 3 pontos.",
    morph: "Ver transição",
    morphHint:
      "Reproduz uma transição da forma anterior para esta. Funciona quando as duas são polígonos com o mesmo número de pontos.",
    grid: "Grade",
    snap: "Ajustar à grade",
    gridStep: "Passo da grade",
    fill: "Preenchimento",
    fillModes: {
      preset: "Gradiente",
      image: "Imagem",
      solid: "Cor",
    },
    replaceImage: "Trocar imagem",
    imageEmpty:
      "Escolha uma imagem para recortar. Até lá, um gradiente preenche a forma.",
    imageHint: "Sua imagem fica neste navegador e nunca é enviada.",
    ghost: "Opacidade da silhueta",
    element: "Elemento",
    width: "Largura",
    height: "Altura",
    radius: "Raio dos cantos",
    radiusHint:
      "O raio dos cantos só ajuda na prévia e não entra no código exportado.",
    custom: "Caminho SVG próprio",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint:
      "Cole o atributo d de um caminho SVG. Ele é esticado para preencher o elemento.",
    customName: "Caminho próprio",
    applyPath: "Usar caminho",
    errors: {
      empty: "Cole os dados do caminho primeiro.",
      arc: "Comandos de arco (A) não são suportados. Converta os arcos em curvas no seu editor e tente de novo.",
      invalid:
        "Isso não parece um caminho válido. Confira os comandos e os números.",
      flat: "Esse caminho não tem área, então não há o que recortar.",
    },
    saveTitle: "Salvar forma",
    namePlaceholder: "Nome da forma",
    savedToast: "“{name}” salva",
    deletedToast: "“{name}” excluída",
  },
  code: {
    pathNote:
      "path() usa px para um elemento de {width} × {height} e não acompanha o tamanho dele. Use a versão SVG para uma forma responsiva.",
    svgNote:
      "Coloque este SVG uma vez na página e aponte o clip-path para o id dele. A forma acompanha o tamanho do elemento.",
  },
};
