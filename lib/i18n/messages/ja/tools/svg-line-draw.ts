/** Japanese strings for the svgLineDraw tool. See ../../en/tools/svg-line-draw.ts. */
import type { Messages } from "../../index";

export const svgLineDraw: Messages["tools"]["svgLineDraw"] = {
  meta: {
    title: "SVG ラインドロー",
    h1: "SVG 線画アニメーション ジェネレーター",
    summary: "手描きの線が自分で描かれていく様子を作り、コードをコピー。",
    seoTitle: "SVG 線画アニメーション ジェネレーター｜パス描画アニメ作成",
    seoDescription:
      "SVG パスを手描きまたは貼り付けて、線が描かれるアニメーションに。motion の pathLength を使う React、CSS の stroke-dashoffset キーフレーム、SVG で書き出せます。無料。",
  },
  seo: {
    howTo: [
      "キャンバス上でドラッグして線を描くか、サンプルを読み込むか、既存のパスデータを貼り付けます。",
      "スムージングを調整し、編集モードでポイントとハンドルをドラッグして形を整えます。",
      "線の色、太さ、線端、線の結合を設定します。",
      "長さ、イージング、繰り返し（1 回、ループ、描いて消す）を選び、プレビューで確認します。",
      "React、CSS、SVG のコードをコピーするか、.svg ファイルをダウンロードします。",
    ],
    features: [
      "手描きの線を単純化し、滑らかな 3 次ベジェの SVG パスにフィット",
      "ポイントと曲線ハンドルを動かせる編集モード（キーボードで微調整可能）",
      "React 書き出し：pathLength をアニメーションする motion/react コンポーネント",
      'CSS 書き出し：pathLength="1" と stroke-dasharray・stroke-dashoffset の @keyframes',
      "1 回・ループ・描いて消すの各モード、長さ・遅延・イージング、複数ストロークのずらし",
      "すぐ使えるサンプル、パスデータの貼り付け、静的な SVG 出力",
    ],
    explainer: {
      title: "SVG の線画アニメーションはどのように動くのか？",
      body: [
        "線画アニメーションは線の 2 つのプロパティを使います。stroke-dasharray は線を破線と隙間に分けるもので、1 本の破線がパス全体と同じ長さなら、線は実線に見えます。stroke-dashoffset は破線パターンの開始位置をずらします。オフセットをパスの長さと同じにすると、見えている破線がパスの外へずれて隙間だけが残ります。オフセットを長さから 0 までアニメーションすると、線が始点から終点へ自分で描かれていくように見えます。",
        'getTotalLength() で各パスの長さを測る方法もありますが、パスに pathLength="1" を指定するほうが簡単です。ブラウザはパスの長さを 1 として扱うので、stroke-dasharray: 1 1 とオフセット 1 から 0 へのアニメーションがどんな形にも合います。CSS 書き出しはこの方法を使っています。React では Motion の motion.path にある pathLength プロパティが同じ役割を果たし、0 から 1 へアニメーションするだけで破線の値は Motion が処理します。',
      ],
    },
    faq: [
      {
        q: "React で SVG パスが描かれるアニメーションを作るには？",
        a: "パスを motion/react の motion.path として描画し、pathLength を 0 から 1 へアニメーションします。React タブには設定したタイミング入りのコンポーネントがあり、視差効果を減らす設定のユーザーには完成した線を表示します。",
      },
      {
        q: "CSS で手描き風の線アニメーションを作るには？",
        a: 'パスに pathLength="1" を付け、stroke-dasharray: 1 1 と stroke-dashoffset: 1 を指定して、@keyframes でオフセットを 0 にします。ここで線を描けば、CSS タブがマークアップとスタイルシートを書き出します。',
      },
      {
        q: "stroke-dashoffset のアニメーションが動かないのはなぜ？",
        a: '多くの場合、破線の値がパスの長さと合っていないため、線が最初から見えているか、まったく現れません。pathLength="1" を指定するか、getTotalLength() で得た長さを使ってください。パスに stroke があり fill="none" になっているかも確認しましょう。',
      },
      {
        q: "この SVG ラインドローは無料ですか？",
        a: "はい。登録不要でブラウザ上で動き、書き出したコードはどのプロジェクトでも自由に使えます。",
      },
      {
        q: "アニメーションの速さは調整できますか？",
        a: "はい。長さと遅延を設定し、イージングカーブと繰り返しの間の一時停止を選べます。複数のストロークは、ずらしながら 1 本ずつ、またはまとめて描けます。",
      },
      {
        q: "既存の SVG パスをアニメーションできますか？",
        a: "はい。パスの d 属性（必要なら viewBox も）を「パスを貼り付け」に入力すれば、描いた線と同じようにスタイルを設定して書き出せます。",
      },
    ],
  },
  modes: {
    label: "モード",
    draw: "描く",
    edit: "編集",
    preview: "プレビュー",
  },
  canvas: {
    label: "描画キャンバス。押したままドラッグして線を描きます。",
    drawHint: "どこでも押したままドラッグして描く",
    editHint:
      "点やハンドルをドラッグ。矢印キーでフォーカス中の点を移動（Shiftで10）、Deleteで点を削除します。",
    emptyEdit:
      "まだ編集するものがありません。線を描くか、サンプルを選んでください。",
    emptyPreview:
      "まだ再生するものがありません。線を描くか、サンプルを選んでください。",
    anchor: "線{stroke}の点{index}",
    handleIn: "線{stroke}・点{index}の入りハンドル",
    handleOut: "線{stroke}・点{index}の出ハンドル",
    replay: "もう一度再生",
    play: "1回だけ再生",
    stats: "線：{strokes}・点：{points}",
  },
  drawing: {
    title: "描画",
    smoothing: "なめらかさ",
    smoothingHint: "手描きの線は、編集するまでこの値で整え直されます。",
    decimals: "パスデータの小数桁",
  },
  stroke: {
    title: "線",
    width: "太さ",
    linecap: "線端",
    linejoin: "角の形",
    caps: {
      butt: "なし",
      round: "丸",
      square: "四角",
    },
    joins: {
      miter: "マイター",
      round: "丸",
      bevel: "ベベル",
    },
    dashed: "破線",
    dash: "線の長さ",
    gap: "間隔",
  },
  animation: {
    title: "アニメーション",
    duration: "長さ",
    delay: "遅延",
    easing: "イージング",
    easings: {
      linear: "リニア",
      easeIn: "イーズイン",
      easeOut: "イーズアウト",
      easeInOut: "イーズインアウト",
      spring: "弾むオーバーシュート",
      expo: "エクスポアウト",
      sharp: "シャープなインアウト",
    },
    repeat: "繰り返し",
    repeats: {
      once: "1回",
      loop: "ループ",
      yoyo: "描いて消す",
    },
    pause: "繰り返しの間隔",
    order: "複数の線",
    orders: {
      sequential: "1本ずつ",
      together: "同時に",
    },
    stagger: "ずらし",
    reverse: "向きを反転",
    reverseHint: "各線を終点から描きます。",
  },
  paste: {
    title: "パスを貼り付け",
    d: "パスデータ（d）",
    viewBox: "viewBox（任意）",
    load: "パスを読み込む",
    loaded: "パスを読み込みました",
    errors: {
      empty: "先にパスデータを貼り付けてください。",
      invalid:
        "有効な SVG パスデータではありません。M で始まり、L・C・Q・A・Z などのコマンドを使います。",
      noSegments: "このパスには描画できる部分がありません。",
      viewBox:
        "viewBox には4つの数値が必要で、幅と高さは0より大きくしてください。",
    },
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBoxPlaceholder: "0 0 200 160",
  },
  examples: {
    title: "サンプル",
    load: "サンプルを読み込む：{name}",
    loaded: "{name} を読み込みました",
  },
  saved: {
    title: "保存したパス",
    placeholder: "この絵に名前をつける",
    nameLabel: "絵の名前",
    nothingToSave: "保存する前に何か描いてください。",
    savedToast: "「{name}」を保存しました",
    loadedToast: "「{name}」を読み込みました",
    load: "{name} を読み込む",
    delete: "{name} を削除",
    count: "線 {count} 本",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: ".svg をダウンロード",
    empty: "<!-- 何か描くとコードが表示されます -->",
  },
  cleared: "キャンバスをクリアしました",
};
