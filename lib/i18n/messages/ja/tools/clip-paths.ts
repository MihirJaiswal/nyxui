/** Japanese strings for the clipPaths tool. See ../../en/tools/clip-paths.ts. */
import type { Messages } from "../../index";

export const clipPaths: Messages["tools"]["clipPaths"] = {
  meta: {
    title: "クリップパスエディター",
    h1: "CSS clip-path ジェネレーター",
    summary: "シェイプを選ぶか描いて、ポイントをドラッグし、画像を切り抜く。",
    seoTitle: "CSS clip-path ジェネレーター：ポリゴン・SVG シェイプ作成",
    seoDescription:
      "無料の CSS clip-path ジェネレーター。約40種のシェイプから始め、多角形のポイントやカーブハンドルをドラッグ。画像でプレビューし、CSS・SVG clipPath・Tailwind をコピーできます。",
  },
  seo: {
    howTo: [
      "ライブラリからシェイプを選ぶか、SVG パスの d 属性を貼り付けます。",
      "キャンバス上でポイントとカーブハンドルをドラッグします。辺をダブルクリックでポイントを追加、ポイントを選択して Delete キーで削除できます。",
      "グラデーション、単色、または自分の画像で切り抜きをプレビューし、要素の幅と高さを設定します。",
      "CSS、SVG、Tailwind クラスとしてコピーするか、シェイプを保存して後で再利用します。",
    ],
    features: [
      "CSS clip-path 出力：直線のシェイプは polygon()、曲線は path()",
      "objectBoundingBox 単位を使ったレスポンシブな SVG clipPath",
      "マークアップにそのまま貼れる Tailwind の任意値クラス",
      "約40種の多角形・曲線シェイプのライブラリと、カスタム SVG パスの読み込み",
      "ドラッグできるベジェハンドル、グリッドスナップ、キーボードでの微調整による曲線編集",
      "元に戻す・やり直し、多角形どうしのモーフプレビュー、ブラウザに保存されるシェイプ",
    ],
    explainer: {
      title: "CSS の clip-path とは？",
      body: [
        "CSS の clip-path プロパティは、要素をシェイプの形に切り抜きます。シェイプの外側は描画されず、ポインターイベントも受け取りません。値には polygon()、circle()、ellipse()、inset() といった基本シェイプのほか、SVG パスデータを受け取る path() や、SVG の <clipPath> 要素を参照する url() を指定できます。",
        "polygon() の座標はパーセントで指定できるため、シェイプは要素のボックスに合わせて伸縮します。path() の数値は単位のないピクセル値として扱われるので、サイズは固定です。曲線のシェイプをレスポンシブにしたい場合は、objectBoundingBox 単位の SVG clipPath を使うのが一般的です。基本シェイプと path() は現行の主要ブラウザすべてで使えます。",
        "clip-path はトランジションやアニメーションにも対応します。2 つの polygon() の間ではブラウザがポイントごとに補間しますが、これは両方のポイント数が同じ場合に限られます。数が異なると、滑らかに変化せずに切り替わります。",
      ],
    },
    faq: [
      {
        q: "CSS clip-path で多角形を作るには？",
        a: "polygon() の中に角の座標を x y の組で並べます。たとえば三角形なら clip-path: polygon(50% 0%, 100% 100%, 0% 100%) です。このジェネレーターでは、キャンバス上でポイントをドラッグすると polygon() の値が書き出されます。",
      },
      {
        q: "clip-path はアニメーションできますか？",
        a: "はい。clip-path は CSS のトランジションとキーフレームアニメーションに対応しています。2 つの多角形を滑らかにモーフさせるにはポイント数をそろえる必要があり、条件を満たすとここのモーフプレビューで結果を確認できます。",
      },
      {
        q: "Tailwind で clip-path を使うには？",
        a: "Tailwind には clip-path 用の組み込みユーティリティがないため、[clip-path:polygon(50%_0%,100%_100%,0%_100%)] のような任意プロパティを使い、スペースはアンダースコアに置き換えます。Tailwind タブから現在のシェイプのクラスをコピーできます。",
      },
      {
        q: "clip-path と mask の違いは？",
        a: "clip-path は要素を輪郭のはっきりした幾何学的なシェイプで切り抜き、各ピクセルは表示か非表示のどちらかになります。mask は画像やグラデーションを使うため、アルファ値や輝度に応じたソフトな輪郭や半透明を表現できます。",
      },
      {
        q: "SVG パスを clip-path に使えますか？",
        a: "はい。パスの d 属性をカスタム SVG パス欄に貼り付けると、シェイプが要素いっぱいに引き伸ばされます。円弧コマンド（A）には対応していないため、先に曲線に変換してください。",
      },
      {
        q: "この clip-path ジェネレーターは無料ですか？",
        a: "はい。無料でアカウントも不要、すべてブラウザ内で動作します。プレビュー用に読み込んだ画像は端末内にとどまり、アップロードされることはありません。",
      },
    ],
  },
  library: {
    title: "シェイプ",
    filter: "シェイプを絞り込む",
    filters: {
      all: "すべて",
      polygons: "多角形",
      curves: "曲線",
      saved: "保存済み",
    },
    use: "シェイプを使う：{name}",
    deleteSaved: "保存したシェイプを削除：{name}",
    savedEmpty: "パネルからシェイプを保存すると、ここに表示されます。",
  },
  editor: {
    label: "シェイプエディター",
    point: "ポイント{n}、横{x}%、縦{y}%",
    control: "カーブハンドル{n}、横{x}%、縦{y}%",
    hintPolygon:
      "ポイントをドラッグして移動。辺をダブルクリックでポイントを追加、選択してDeleteキーで削除します。",
    hintCurve:
      "アンカーとカーブハンドルをドラッグ。矢印キーでフォーカス中のハンドルを微調整、Shiftで大きく動かします。",
  },
  panel: {
    shape: "シェイプ",
    points: "{count}ポイント",
    anchors: "{count}アンカー",
    addPoint: "ポイントを追加",
    removePoint: "ポイントを削除",
    minPoints: "多角形には3つ以上のポイントが必要です。",
    morph: "モーフをプレビュー",
    morphHint:
      "前のシェイプから現在のシェイプへのモーフを再生します。両方がポイント数の同じ多角形のときに使えます。",
    grid: "グリッド",
    snap: "グリッドにスナップ",
    gridStep: "グリッド間隔",
    fill: "塗り",
    fillModes: {
      preset: "グラデーション",
      image: "画像",
      solid: "単色",
    },
    replaceImage: "画像を差し替え",
    imageEmpty:
      "切り抜く画像を選んでください。それまではグラデーションで表示します。",
    imageHint:
      "画像はこのブラウザー内にとどまり、アップロードされることはありません。",
    ghost: "ゴーストの不透明度",
    element: "要素",
    width: "幅",
    height: "高さ",
    radius: "角の丸み",
    radiusHint:
      "角の丸みはプレビュー用の補助で、書き出すコードには含まれません。",
    custom: "カスタムSVGパス",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint:
      "SVGパスのd属性を貼り付けてください。要素いっぱいに引き伸ばされます。",
    customName: "カスタムパス",
    applyPath: "パスを使う",
    errors: {
      empty: "まずパスデータを貼り付けてください。",
      arc: "円弧コマンド（A）には対応していません。エディターで円弧を曲線に変換してから再度お試しください。",
      invalid:
        "有効なパスデータではないようです。コマンドと数値を確認してください。",
      flat: "このパスには面積がないため、切り抜けません。",
    },
    saveTitle: "シェイプを保存",
    namePlaceholder: "シェイプ名",
    savedToast: "「{name}」を保存しました",
    deletedToast: "「{name}」を削除しました",
  },
  code: {
    pathNote:
      "path() は {width} × {height} の要素に合わせた px 指定で、要素のサイズに追従しません。レスポンシブにするには SVG 版を使ってください。",
    svgNote:
      "この SVG をページに一度だけ置き、clip-path でその id を指定します。シェイプは要素に合わせて伸縮します。",
  },
};
