/** Brazilian Portuguese strings for the shadows tool. See ../../en/tools/shadows.ts. */
import type { Messages } from "../../index";

export const shadows: Messages["tools"]["shadows"] = {
  meta: {
    title: "Gerador de sombras",
    h1: "Gerador de sombra CSS (box-shadow)",
    summary:
      "Empilhe box-shadows, ajuste claro e escuro e copie CSS ou Tailwind.",
    seoTitle: "Gerador de box-shadow CSS: sombras em camadas e Tailwind",
    seoDescription:
      "Crie sombras CSS suaves e em camadas visualmente. Combine camadas internas e externas, ajuste claro e escuro e copie CSS, Tailwind ou variáveis CSS.",
  },
  seo: {
    howTo: [
      "Comece de uma predefinição ou adicione uma camada para criar uma sombra do zero.",
      "Ajuste o deslocamento X e Y, o desfoque, a expansão, a cor e a opção interna de cada camada, e reordene ou oculte camadas na pilha.",
      "Mude a prévia para escuro e ajuste uma sombra escura separada, ou copie a clara como ponto de partida.",
      "Copie o resultado como CSS, uma classe do Tailwind ou variáveis CSS, e salve as sombras que quiser reutilizar.",
    ],
    features: [
      "Pilhas de box-shadow em camadas: adicione, duplique, reordene, oculte e remova camadas.",
      "Camadas internas (inset) e externas combinadas em um único valor de box-shadow.",
      "Conjuntos de sombras separados para claro e escuro, com um clique para copiar o claro para o escuro.",
      "Predefinições para começar, com sombras suaves em camadas, brilhos coloridos e sombras internas.",
      "Saída CSS com regras para prefers-color-scheme e .dark, classes do Tailwind shadow-[…] e dark:shadow-[…], ou variáveis CSS --shadow-custom.",
      "Sombras salvas e favoritos no localStorage do seu navegador.",
    ],
    explainer: {
      title: "Como funcionam as sombras box-shadow em camadas?",
      body: [
        "A propriedade box-shadow aceita uma lista de sombras separadas por vírgulas. Cada uma tem um deslocamento X e Y, um raio de desfoque opcional, um raio de expansão opcional e uma cor, e a palavra-chave inset a desenha dentro do elemento em vez de fora. A primeira sombra da lista é pintada por cima, e todas as camadas acompanham o border-radius do elemento.",
        "Uma única sombra com muito desfoque costuma parecer chapada ou suja. Objetos reais projetam uma sombra escura e justa perto da borda e outra mais larga e fraca mais longe. Empilhar várias sombras que crescem em deslocamento e desfoque, cada uma com pouca opacidade, imita essa queda de luz; por isso sombras em camadas parecem mais suaves e naturais.",
        "Em fundos escuros as sombras perdem contraste, então temas escuros costumam precisar de mais opacidade ou de um anel claro bem sutil para marcar a borda. Manter sombras separadas para claro e escuro, alternadas com prefers-color-scheme ou uma classe .dark, dá a cada tema a sombra adequada.",
      ],
    },
    faq: [
      {
        q: "Como faço uma sombra suave em CSS?",
        a: "Empilhe várias camadas de box-shadow na mesma declaração, cada uma com deslocamento Y e desfoque um pouco maiores e pouca opacidade. O resultado fica mais suave do que uma única sombra muito desfocada, e as predefinições desta ferramenta são um bom ponto de partida.",
      },
      {
        q: "Como usar um box-shadow personalizado no Tailwind?",
        a: "Use um valor arbitrário como shadow-[0_1px_2px_rgba(0,0,0,0.1)], com sublinhados no lugar dos espaços. A aba Tailwind gera essa classe para a pilha inteira e adiciona uma classe dark:shadow-[…] quando a sombra escura é diferente.",
      },
      {
        q: "Qual a diferença entre box-shadow inset e externa?",
        a: "Uma sombra externa é desenhada fora da borda do elemento e faz ele parecer elevado. Uma sombra inset é desenhada dentro, então o elemento parece afundado ou pressionado. Os dois tipos podem ser misturados na mesma lista de box-shadow.",
      },
      {
        q: "Posso usar outra box-shadow no modo escuro?",
        a: "Sim. Sobrescreva a sombra dentro de uma media query prefers-color-scheme: dark ou sob uma classe .dark. Este gerador mantém pilhas separadas para claro e escuro e escreve as duas, como regras CSS ou como variáveis CSS que mudam sozinhas.",
      },
      {
        q: "A box-shadow afeta o layout da página?",
        a: "Não. Uma box-shadow não ocupa espaço nem muda o tamanho ou a posição do elemento, então pode se sobrepor ao conteúdo vizinho. Ainda assim, desfoques muito grandes em muitos elementos, ou animar a própria box-shadow, podem custar caro na pintura.",
      },
      {
        q: "Este gerador de box-shadow é gratuito?",
        a: "Sim. É gratuito, não exige conta e roda inteiramente no seu navegador. As sombras que você salva ficam no armazenamento local do navegador.",
      },
    ],
  },
  editing: "Editando",
  copyLightToDark: "Copiar claro para escuro",
  copiedLightToDark: "Sombra clara copiada para o escuro",
  layers: "Camadas",
  layer: "Camada {n}",
  selectLayer: "Editar camada {n}",
  addLayer: "Adicionar camada",
  duplicateLayer: "Duplicar camada",
  removeLayer: "Remover camada",
  moveUp: "Mover camada para cima",
  moveDown: "Mover camada para baixo",
  showLayer: "Mostrar camada",
  hideLayer: "Ocultar camada",
  hidden: "Oculta",
  noLayers:
    "Nenhuma camada ainda. Adicione uma para começar a montar a sombra.",
  offsetX: "Deslocamento X",
  offsetY: "Deslocamento Y",
  blur: "Desfoque",
  spread: "Expansão",
  inset: "Interna",
  insetHint: "Desenha a sombra dentro do elemento",
  element: "Elemento",
  width: "Largura",
  height: "Altura",
  radius: "Raio da borda",
  fill: "Preenchimento",
  presetHint: "Aplicar predefinição: {name}",
  presetApplied: "{name} aplicada",
  savedTitle: "Sombras salvas",
  savePlaceholder: "Dê um nome a esta sombra",
  saveName: "Nome da sombra",
  savedToast: "{name} salva",
  applySaved: "Aplicar {name}",
  favorite: "Adicionar {name} aos favoritos",
  unfavorite: "Remover {name} dos favoritos",
  deleteSaved: "Excluir {name}",
  deletedToast: "{name} excluída",
  emptyHint:
    "Salve as sombras clara e escura atuais para reutilizá-las depois.",
  resetToast: "Sombra redefinida",
  tabs: {
    css: "CSS",
    tailwind: "Tailwind",
    variables: "Variáveis CSS",
  },
};
