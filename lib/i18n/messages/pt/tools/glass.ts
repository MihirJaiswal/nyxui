/** Brazilian Portuguese strings for the glass tool. See ../../en/tools/glass.ts. */
import type { Messages } from "../../index";

export const glass: Messages["tools"]["glass"] = {
  meta: {
    title: "Gerador de liquid glass",
    h1: "Gerador de liquid glass CSS e glassmorphism",
    summary:
      "Vidro líquido com refração ou vidro fosco, em HTML, React ou Tailwind.",
    seoTitle: "Gerador de liquid glass CSS: glassmorphism e refração",
    seoDescription:
      "Crie liquid glass que distorce o fundo ou glassmorphism fosco clássico. Ajuste refração, desfoque e tinta e copie HTML e CSS, React ou Tailwind.",
  },
  seo: {
    howTo: [
      "Escolha um estilo: Cúpula profunda, Prisma distorcido, Cristal claro ou Véu de geada. Cada um vem com uma cena que o valoriza.",
      "Arraste o vidro sobre o título e troque de cena para ver como ele curva o texto, a luz e a cor.",
      "Ajuste refração, profundidade da borda e dispersão, depois o desfoque, a saturação, a tinta, o brilho e a sombra da superfície.",
      "Copie o resultado como HTML com o filtro SVG e CSS, um componente React ou uma classe do Tailwind.",
    ],
    features: [
      "Refração de verdade: um filtro de deslocamento SVG entorta o fundo ao longo da borda do vidro.",
      "Dispersão cromática que separa vermelho, verde e azul nas bordas, como numa lente real.",
      "Glassmorphism fosco clássico com desfoque de fundo, saturação e tinta.",
      "Brilho de borda e sombra suave, na mesma saída.",
      "Quatro fundos, um fundo em movimento opcional e uma prévia arrastável para avaliar o efeito.",
      "Saída em HTML e CSS, React e Tailwind, com fallback fosco automático fora do Chromium.",
    ],
    explainer: {
      title: "Como funciona o liquid glass em CSS?",
      body: [
        "O glassmorphism costuma ser feito com backdrop-filter: blur(), que desfoca o que está atrás de um elemento, mais um fundo translúcido e uma borda clara e fina. Parece vidro fosco, mas o vidro de verdade faz mais que desfocar: a borda curva entorta a luz, então o que está atrás aparece deslocado e esticado perto da margem.",
        "Este gerador recria esse efeito com um filtro SVG. Um mapa de deslocamento, uma imagem pequena cujos canais vermelho e azul dizem quanto mover cada pixel na horizontal e na vertical, é neutro no meio e cresce em direção às bordas. O feDisplacementMap o aplica ao fundo, então só a borda refrata. Rodá-lo três vezes com intensidades ligeiramente diferentes, uma por canal de cor, adiciona o halo colorido de uma lente real.",
        "Os navegadores diferem aqui. Os baseados em Chromium conseguem aplicar um filtro SVG via backdrop-filter: url(), enquanto Safari e Firefox hoje não conseguem, então o código gerado detecta o Chromium e, nos demais, mantém o desfoque fosco. O filtro e o mapa são desenhados para um tamanho de elemento, então gere-os de novo se o tamanho mudar.",
      ],
    },
    faq: [
      {
        q: "Como faço glassmorphism em CSS?",
        a: "Dê ao elemento um fundo translúcido como rgba(255, 255, 255, 0.1), adicione backdrop-filter: blur(12px) saturate(160%) com o prefixo -webkit- para o Safari e termine com um leve brilho interno e uma sombra suave. O modo Fosco escreve tudo isso para você.",
      },
      {
        q: "O que é o efeito liquid glass?",
        a: "É um estilo de vidro em que o material parece entortar o conteúdo atrás dele, principalmente perto das bordas, em vez de só desfocá-lo. Ficou popular com o design Liquid Glass da Apple. Na web, ele é feito com um filtro de deslocamento SVG aplicado ao fundo.",
      },
      {
        q: "O liquid glass funciona no Safari e no Firefox?",
        a: "Ainda não. Eles não renderizam filtros SVG dentro de backdrop-filter. O código gerado detecta navegadores baseados em Chromium e aplica a refração neles, e todos os outros recebem o vidro fosco como fallback.",
      },
      {
        q: "Por que a refração fica errada depois que redimensiono o elemento?",
        a: "O mapa de deslocamento é desenhado para uma largura, altura e raio de canto. Defina o tamanho no gerador para combinar com o seu elemento, ou gere o filtro de novo para cada tamanho que usar.",
      },
      {
        q: "O backdrop-filter prejudica o desempenho?",
        a: "Para poucos elementos tudo bem, mas ele é redesenhado sempre que o conteúdo atrás muda. Evite muitos painéis de vidro grandes sobre conteúdo com rolagem ou animação e mantenha o raio de desfoque modesto em dispositivos mais fracos.",
      },
      {
        q: "Este gerador de liquid glass é grátis?",
        a: "Sim. É grátis, não precisa de conta e roda inteiramente no seu navegador. Suas últimas configurações ficam no armazenamento local do navegador.",
      },
    ],
  },
  mode: "Tipo de vidro",
  modes: {
    liquid: "Líquido",
    frosted: "Fosco",
  },
  refractionSection: "Refração",
  refraction: "Refração",
  depth: "Profundidade da borda",
  dispersion: "Dispersão",
  surface: "Superfície",
  blur: "Desfoque",
  saturation: "Saturação",
  tint: "Tinta",
  highlight: "Brilho da borda",
  shadow: "Sombra",
  shape: "Forma",
  width: "Largura",
  height: "Altura",
  radius: "Raio dos cantos",
  backdrop: "Fundo",
  backdrops: {
    abyss: "Mar profundo",
    spectrum: "Prisma",
    caustic: "Cristal",
    frost: "Geada",
  },
  moving: "Mover o fundo",
  movingHint: "Desliza o fundo devagar atrás do vidro",
  dragHint: "Arraste o vidro",
  previewLabel: "Painel de vidro sobre o fundo",
  fallbackNotice:
    "Este navegador não renderiza a refração, então você vê o fallback fosco. Abra a página no Chrome ou no Edge para ver o liquid glass.",
  presetHint: "Aplicar predefinição: {name}",
  presetApplied: "{name} aplicada",
  resetToast: "Vidro redefinido",
  looks: "Estilos",
  presets: {
    deepDome: "Cúpula profunda",
    prismWarp: "Prisma distorcido",
    clearCrystal: "Cristal claro",
    frostVeil: "Véu de geada",
  },
  lookHints: {
    deepDome:
      "Tudo o que fica por baixo desfoca, mas as bordas curvam como uma lente, então o vidro parece grosso.",
    prismWarp:
      "Divide a luz nas bordas em um arco-íris, como um prisma de verdade.",
    clearCrystal:
      "As bordas curvam com força, mas o centro fica nítido e dá para ler através dele.",
    frostVeil:
      "Desfoca só um pouco o que está atrás, então o texto continua fácil de ler.",
  },
  customLook:
    "Ajustes personalizados. Escolha um estilo para recomeçar a partir dele.",
  // Comments written into the generated code.
  notes: {
    chromiumNote:
      "Refração: filtros SVG em backdrop-filter só renderizam no Chromium.",
    sizeNote:
      "O filtro é desenhado para este tamanho exato. Gere-o de novo se o tamanho mudar.",
    detectNote: "Ativa a refração em navegadores baseados em Chromium.",
    tailwindNote:
      "O Tailwind cobre o visual fosco. Use a aba HTML ou React para a refração.",
  },
  tabs: {
    html: "HTML + CSS",
    react: "React",
    tailwind: "Tailwind",
  },
};
