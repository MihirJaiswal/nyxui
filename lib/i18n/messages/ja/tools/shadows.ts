/** Japanese strings for the shadows tool. See ../../en/tools/shadows.ts. */
import type { Messages } from "../../index";

export const shadows: Messages["tools"]["shadows"] = {
  meta: {
    title: "シャドウジェネレーター",
    h1: "CSS ボックスシャドウ ジェネレーター",
    summary:
      "box-shadow を重ね、ライト／ダークを調整して CSS や Tailwind をコピー。",
    seoTitle:
      "CSS ボックスシャドウ ジェネレーター：box-shadow を重ねて作成・Tailwind",
    seoDescription:
      "滑らかに重なる CSS box-shadow を視覚的に作成。内側と外側のレイヤーを重ね、ライトとダークで別々のシャドウを調整して、CSS・Tailwind・CSS 変数としてコピーできます。",
  },
  seo: {
    howTo: [
      "プリセットを選ぶか、レイヤーを追加して一からシャドウを作ります。",
      "各レイヤーの X・Y オフセット、ぼかし、広がり、色、内側の設定を調整し、スタック内で並べ替えたり非表示にしたりします。",
      "プレビューをダークに切り替えてダーク用のシャドウを別に調整するか、ライトのシャドウをコピーして出発点にします。",
      "結果を CSS、Tailwind クラス、CSS 変数のいずれかでコピーし、再利用したいシャドウは保存します。",
    ],
    features: [
      "重ねる box-shadow：レイヤーの追加、複製、並べ替え、非表示、削除。",
      "内側（inset）と外側のレイヤーを 1 つの box-shadow 値にまとめられます。",
      "ライトとダークで別々のシャドウセット。ワンクリックでライトをダークにコピー。",
      "柔らかい重ねシャドウ、色付きのグロー、内側シャドウなどのプリセット。",
      "prefers-color-scheme と .dark の上書きを含む CSS、Tailwind の shadow-[…] / dark:shadow-[…] クラス、--shadow-custom の CSS 変数で出力。",
      "保存したシャドウとお気に入りはブラウザの localStorage に保存。",
    ],
    explainer: {
      title: "box-shadow を重ねるとどうなる？",
      body: [
        "box-shadow プロパティには、カンマ区切りで複数のシャドウを指定できます。各シャドウは X・Y オフセット、省略可能なぼかし半径と広がり半径、色で構成され、inset キーワードを付けると要素の外側ではなく内側に描かれます。リストの最初のシャドウがいちばん上に描画され、どのレイヤーも要素の border-radius に沿います。",
        "ぼかしの大きいシャドウを 1 つだけ使うと、平坦でにじんだ印象になりがちです。実際の物体は、縁の近くに濃くて締まった影を、離れたところに広く淡い影を落とします。オフセットとぼかしを少しずつ大きくし、それぞれの不透明度を低く抑えたシャドウを重ねると、この減衰を再現でき、より滑らかで自然に見えます。",
        "暗い背景ではシャドウのコントラストが下がるため、ダークテーマでは不透明度を上げるか、縁を示す淡い明るいリングを加えるのが一般的です。ライトとダーク用に別々のシャドウを用意し、prefers-color-scheme や .dark クラスで切り替えれば、それぞれのテーマに合った影を付けられます。",
      ],
    },
    faq: [
      {
        q: "CSS で滑らかなシャドウを作るには？",
        a: "1 つの宣言に複数の box-shadow レイヤーを重ね、それぞれ Y オフセットとぼかしを少しずつ大きくし、不透明度を低くします。大きくぼかした 1 つのシャドウより柔らかく見え、ここのプリセットから始めるのもおすすめです。",
      },
      {
        q: "Tailwind でカスタムの box-shadow を使うには？",
        a: "shadow-[0_1px_2px_rgba(0,0,0,0.1)] のような任意値を使い、スペースはアンダースコアに置き換えます。Tailwind タブではスタック全体をこのクラスで出力し、ダークのシャドウが異なる場合は dark:shadow-[…] クラスも追加します。",
      },
      {
        q: "inset と外側の box-shadow の違いは？",
        a: "外側のシャドウは要素の枠の外に描かれ、要素が浮いて見えます。inset シャドウは内側に描かれ、押し込まれたりくぼんだりしたように見えます。両方を 1 つの box-shadow リストに混在させることもできます。",
      },
      {
        q: "ダークモードで別の box-shadow を使えますか？",
        a: "はい。prefers-color-scheme: dark のメディアクエリ内や .dark クラスの下でシャドウを上書きします。このジェネレーターはライトとダークのスタックを別々に持ち、CSS ルールか、自動で切り替わる CSS 変数として両方を書き出します。",
      },
      {
        q: "box-shadow はレイアウトに影響しますか？",
        a: "いいえ。box-shadow は場所を取らず、要素のサイズや位置を変えないため、隣のコンテンツに重なることがあります。ただし多数の要素に大きなぼかしを付けたり、box-shadow 自体をアニメーションさせたりすると描画コストが高くなります。",
      },
      {
        q: "このボックスシャドウ ジェネレーターは無料ですか？",
        a: "はい。無料でアカウントも不要で、すべてブラウザ内で動作します。保存したシャドウはブラウザのローカルストレージに保存されます。",
      },
    ],
  },
  editing: "編集中",
  copyLightToDark: "ライトをダークにコピー",
  copiedLightToDark: "ライトのシャドウをダークにコピーしました",
  layers: "レイヤー",
  layer: "レイヤー {n}",
  selectLayer: "レイヤー {n} を編集",
  addLayer: "レイヤーを追加",
  duplicateLayer: "レイヤーを複製",
  removeLayer: "レイヤーを削除",
  moveUp: "レイヤーを上へ",
  moveDown: "レイヤーを下へ",
  showLayer: "レイヤーを表示",
  hideLayer: "レイヤーを非表示",
  hidden: "非表示",
  noLayers: "レイヤーがありません。追加してシャドウを作り始めましょう。",
  offsetX: "X オフセット",
  offsetY: "Y オフセット",
  blur: "ぼかし",
  spread: "広がり",
  inset: "内側",
  insetHint: "要素の内側にシャドウを描く",
  element: "要素",
  width: "幅",
  height: "高さ",
  radius: "角の丸み",
  fill: "塗り",
  presetHint: "プリセットを適用：{name}",
  presetApplied: "{name} を適用しました",
  savedTitle: "保存したシャドウ",
  savePlaceholder: "このシャドウに名前を付ける",
  saveName: "シャドウ名",
  savedToast: "{name} を保存しました",
  applySaved: "{name} を適用",
  favorite: "{name} をお気に入りに追加",
  unfavorite: "{name} をお気に入りから外す",
  deleteSaved: "{name} を削除",
  deletedToast: "{name} を削除しました",
  emptyHint: "現在のライトとダークのシャドウを保存して、あとで再利用できます。",
  resetToast: "シャドウをリセットしました",
  tabs: {
    css: "CSS",
    tailwind: "Tailwind",
    variables: "CSS 変数",
  },
};
