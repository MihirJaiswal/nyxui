/** Japanese strings for the landing area. See ../en.ts. */
import type { Messages } from "../index";

export const landing: Messages["landing"] = {
  hero: {
    titleLine1: "インターフェースに",
    titleLine2: "動きと",
    titleAccent: "命を。",
    description:
      "Next.js 向け、Tailwind でスタイリングされたアニメーション付きコンポーネントを集めたオープンソースの React コンポーネントライブラリです。",
    allComponents: "すべてのコンポーネント",
  },
  compass: {
    ariaLabel:
      "カーブ状のコンポーネントコンパス。ドラッグで回転して閲覧できます。",
    previewAlt: "{name} のプレビュー",
  },
  featureGrid: {
    openSource: "オープンソースで無料",
    tryIt: "試してみよう",
    typeSafe: "型安全で、カスタマイズしやすく、使いやすい",
    copyInstallCommand: "インストールコマンドをコピー",
  },
  sponsor: {
    sponsoredBy: "スポンサー",
    becomeSponsor: "スポンサーになる",
    yourLogo: "あなたのロゴ",
  },
  bento: {
    ariaLabel: "注目のコンポーネント",
    eyebrow: "コンポーネントコレクション",
    titleLine1: "基本はデザイン。",
    titleLine2: "決め手は",
    titleAccent: "ディテール。",
    description:
      "触り心地のいいコントロールから映画のようなエフェクトまで。どのパーツも個性を損なわずに、コピーして、調整して、リリースできるように作られています。",
    glitchButton: "Ship it",
    pointerHeadline: "最高の UI を作ろう。",
    terminal: {
      steps: [
        "Nyx レジストリに接続中…",
        "keyboard コンポーネントを解決中…",
        "依存関係をインストール中…",
        "コンポーネントファイルを書き込み中…",
        "import を更新中…",
      ],
      finalMessage: "Keyboard を追加しました。カスタマイズの準備完了です。",
    },
  },
  playground: {
    eyebrow: "Nyx プレイグラウンド",
    titleLine1: "ショールームじゃない。",
    titleLine2: "ここは",
    titleAccent: "遊び場。",
    description:
      "好きなコンポーネントを選び、props を調整し、すべての状態を試して、キャンバスを離れずに本番品質のコードをコピーできます。",
    cta: "プレイグラウンドを開く",
  },
  blocks: {
    ariaLabel: "ブロック一覧",
    eyebrow: "ブロック",
    titleLine1: "最高のセクションが",
    titleLine2: "もう",
    titleAccent: "完成済み。",
    description:
      "ヒーロー、フッター、Bento グリッド、ロゴクラウドなど。本番向けに調整されたフル幅セクションを nyx ui pro 限定で提供しています。",
    showMore: "もっとブロックを見る",
  },
  features: {
    ariaLabel: "Nyx UI の特長",
    eyebrow: "デザインエンジニアリング",
    title: "使いやすさと美しさを、",
    titleAccent: "一度に。",
    description:
      "どのコンポーネントも、デザインと実装を同時に進めて作られ、余白、モーション、状態をリリース前に手作業で調整しています。",
    cta: "詳しく読む",
    tiledImageAriaLabel:
      "デザインエンジニアリングされたコンポーネントのインタラクティブなプレビューグリッド。ホバーでぼかし、タップまたはクリックでタイルを反転します。",
    tileLabel: "タイル {number}",
    deployVisualAriaLabel:
      "計測ガイドを使ってコンポーネントを正確に配置している様子を示すキャンバス。",
  },
  faq: {
    ariaLabel: "よくある質問",
    titleLine1: "よくある",
    titleAccent: "質問。",
    description: "Nyx UI についてよく寄せられる質問に簡潔にお答えします。",
    whatIs: {
      q: "Nyx UI とは何ですか？",
      a: "Nyx UI は Next.js 向けに作られたオープンソースの React コンポーネントレジストリです。Tailwind CSS でスタイリングし、Motion でアニメーションさせた、カスタマイズ可能でアクセシブルな UI コンポーネントのコレクションで、今も増え続けています。shadcn/ui のコンポーネントと同じ要領でプロジェクトにコピーして使えます。",
    },
    isFree: {
      q: "Nyx UI は無料ですか？",
      a: "はい。現在 40 個以上のコンポーネントに加え、プレイグラウンド、ドキュメント、カテゴリページを含むコアレジストリはオープンソースで無料です。別途 Nyx UI Pro ではプレミアムなブロック、セクション、テンプレートを追加で提供していますが、無料ライブラリだけでも十分に使えます。",
    },
    shadcn: {
      q: "Nyx UI は shadcn/ui と互換性がありますか？",
      aBefore:
        "はい。すべてのコンポーネントは shadcn レジストリ形式で配布されているので",
      aAfter:
        "を実行するだけで、shadcn/ui を使っているプロジェクトにインストールできます。規約もファイル構成も CLI も同じです。",
    },
    install: {
      q: "Nyx UI のコンポーネントはどうやってインストールしますか？",
      a: "ドキュメントでコンポーネントを選び、1 行の shadcn コマンドをコピーしてプロジェクトで実行するだけです。ソースコードはプレーンな React + Tailwind ファイルとしてリポジトリに追加され、自由に編集できます。Nyx UI 自体へのランタイム依存はありません。",
    },
    frameworks: {
      q: "Nyx UI は Next.js、React、TypeScript で使えますか？",
      a: "3 つとも対応しています。コンポーネントは React 18+ 向けに TypeScript で書かれ、Next.js App Router を想定して設計されていますが、中身はプレーンな React コンポーネントです。Tailwind CSS とクライアントコンポーネントに対応していれば、Vite や Remix などの React 環境でも動作します。",
    },
    commercial: {
      q: "Nyx UI は商用プロジェクトで使えますか？",
      a: "はい。無料コンポーネントは個人・商用を問わずコピーして使えます。Nyx UI Pro は一度の購入で個人・商用プロジェクトに無制限で使えます。唯一の制限は、コンポーネントを再パッケージして競合ライブラリとして再販できないことです。",
    },
  },
  cta: {
    titleLine1: "プレミアムブロックは",
    titleLine2: "Nyx UI ",
    titleAccent: "pro",
    titleEnd: " で解放。",
    button: "フルアクセスを入手",
    card: {
      fetched: "レジストリから glow-card を取得しました",
      added: "magnetic-button を追加しました",
      upToDate: "依存関係は最新です",
      installedLabel: "インストール済み:",
      installedValue: "3 コンポーネント（2.1 秒）",
    },
  },
};
