/** Japanese strings for the /tools area. See ../../en/tools/index.ts. */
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
      title:
        "無料 CSS ジェネレーター＆デザインツール：シャドウ・グラデーション",
      description:
        "無料の CSS ジェネレーター {count} 種：ボックスシャドウ、メッシュグラデーション、背景パターン、clip-path、SVG 線画アニメーション、カラーコード変換。CSS・Tailwind・React をコピー。",
    },
    listItemName: "{title} ツール",
    hero: {
      h1: "無料の CSS ジェネレーター・デザインツール",
      titleLead: "UI の細部を仕上げる、",
      titleAccent: "小さな道具。",
      intro:
        "シャドウ、グラデーション、パターン、シェイプ、ライン、カラーのための無料ブラウザツール {count} 種。目で見て調整し、そのまま使える CSS・Tailwind・React をコピーできます。インストール不要、データはブラウザの外に出ません。",
    },
    open: "ツールを開く",
    faqHeading: "よくある質問",
    faq: {
      free: {
        question: "これらのツールは無料ですか？",
        answer:
          "はい。このページのツールはすべて無料で、アカウントも不要、ブラウザ内だけで動作します。ツールに読み込んだ画像が端末の外に送られることはありません。",
      },
      output: {
        question: "ツールはどんなコードを出力しますか？",
        answer:
          "すべてのツールでプレーンな CSS を、合う場合は Tailwind クラスを、アニメーションするツールでは小さな React コンポーネントを出力します。そのままプロジェクトに貼り付けられ、追加のランタイムライブラリは不要です。",
      },
      saved: {
        question: "保存したシャドウ・シェイプ・パスはどこに保存されますか？",
        answer:
          "ブラウザのローカルストレージです。削除するかサイトデータを消去するまで、この端末のこのブラウザに残ります。",
      },
      nyxui: {
        question: "ツールと Nyx UI のコンポーネントの関係は？",
        answer:
          "コンポーネントが使っているのと同じ要素（重ねたシャドウ、グラデーション、マスク、モーション）を作ります。コンポーネントの見た目の調整にも、単体でも使えます。",
      },
    },
    cta: {
      text: "生の CSS ではなく、完成したアニメーション付きコンポーネントが欲しいですか？",
      button: "コンポーネントを見る",
    },
  },
  detail: {
    breadcrumb: "ツール",
    moreTools: "その他のツール",
    allTools: "すべてのツール",
    notFoundTitle: "ツールが見つかりません",
    howToHeading: "使い方",
    featuresHeading: "できること",
    faqHeading: "よくある質問",
    relatedHeading: "関連コンポーネント",
  },
  shared: {
    collapse: "セクションを閉じる",
    expand: "セクションを開く",
    showMore: "すべて表示",
    showLess: "折りたたむ",
    lines: "{count} 行",
    controls: "コントロール",
    preview: "プレビュー",
    presets: "プリセット",
    code: "コード",
    copy: "コピー",
    copyCode: "コードをコピー",
    copied: "クリップボードにコピーしました",
    copyFailed:
      "コピーできませんでした。コードを選択して手動でコピーしてください。",
    reset: "リセット",
    randomize: "ランダム",
    save: "保存",
    saved: "保存済み",
    delete: "削除",
    cancel: "キャンセル",
    name: "名前",
    untitled: "無題",
    undo: "元に戻す",
    redo: "やり直す",
    clear: "クリア",
    download: "ダウンロード",
    upload: "画像をアップロード",
    color: "カラー",
    colors: "カラー",
    opacity: "不透明度",
    size: "サイズ",
    angle: "角度",
    add: "追加",
    remove: "削除",
    stage: {
      label: "ステージの背景",
      light: "ライト",
      dark: "ダーク",
    },
    picker: {
      saturation: "彩度と明度",
      hue: "色相",
      alpha: "アルファ",
      hex: "Hex または CSS カラー",
      eyedropper: "画面から色を取得",
    },
    empty: "まだ何も保存されていません",
    reducedMotion:
      "システムで「視差効果を減らす」が有効なため、アニメーションを停止しています。",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
