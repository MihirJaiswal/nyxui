/** Japanese strings for the docs area. See ../en.ts. */
import type { Messages } from "../index";

export const docs: Messages["docs"] = {
  meta: {
    components: {
      title: "React コンポーネント一覧",
      description:
        "{count} 種類のプレミアムな React UI コンポーネント。TypeScript、Tailwind CSS、Motion で構築。Nyx UI コンポーネントライブラリでコピー＆ペーストして、もっと速くリリースしましょう。",
      jsonLdName: "Nyx UI コンポーネント",
      jsonLdDescription:
        "Next.js アプリ向けの {count} 種類の React UI コンポーネント",
      jsonLdListName: "React コンポーネント",
    },
    blocks: {
      title: "React UI ブロック一覧",
      description:
        "{count} 種類のモダンな React UI ブロック。ヒーロー、フッター、CTA などの完成済みセクション。TypeScript、Tailwind CSS、Motion で構築。",
      jsonLdName: "Nyx UI ブロック",
      jsonLdDescription:
        "Next.js アプリ向けの {count} 種類の React UI セクションブロック",
      jsonLdListName: "React セクションブロック",
    },
    componentPage: {
      notFoundTitle: "コンポーネントが見つかりません",
      notFoundDescription: "お探しのコンポーネントは見つかりませんでした。",
      title: "{title} コンポーネント - React & Next.js",
      fallbackDescription:
        "React と Next.js アプリ向けの {title} コンポーネント。",
      descriptionSuffix:
        "Tailwind CSS、TypeScript、Motion で構築。Nyx UI コンポーネントライブラリの一部です。無料で使え、カスタマイズ可能で、アクセシブルです。",
      ogTitle: "{title} - React コンポーネント | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "テンプレートが見つかりません",
      notFoundDescription: "お探しのテンプレートは見つかりませんでした。",
      title: "{title} テンプレート - React & Next.js",
      fallbackDescription:
        "React と Next.js アプリ向けの {title} テンプレート。",
      descriptionSuffix:
        "Tailwind CSS、TypeScript、Motion で構築。Nyx UI ライブラリの本格的なテンプレートです。無料で使え、カスタマイズ可能で、本番環境に対応しています。",
      ogTitle: "{title} - React テンプレート | Nyx UI",
      ogSiteName: "Nyx UI テンプレート",
    },
    blockPage: {
      notFoundTitle: "ブロックが見つかりません",
      title: "{title} - Nyx UI ブロック",
    },
    category: {
      fallbackCategory: "カテゴリ",
      title: "{category} コンポーネント",
      description:
        "Nyx UI の {category} React UI コンポーネント一覧。Next.js アプリ向けに TypeScript、Tailwind CSS、Motion で構築されています。",
      fallbackDescription:
        "Nyx UI の React UI コンポーネントをカテゴリ別に探せます。",
    },
    blockCategory: {
      title: "{category} ブロック",
      description:
        "Nyx UI の {category} React UI ブロック一覧。Next.js アプリ向けに TypeScript、Tailwind CSS、Motion で構築されています。",
    },
    docs: {
      title: "ドキュメント",
      description:
        "Nyx UI のドキュメント。Tailwind CSS、Motion、TypeScript で構築された、モダンな Next.js アプリ向けのレスポンシブでアクセシブルな React コンポーネントのプレミアムコレクションです。",
      ogSiteName: "Nyx UI ドキュメント",
      ogTitle: "Nyx UI - Next.js 向けの美しい React コンポーネント",
      ogDescription:
        "Tailwind CSS、Motion、TypeScript で構築された Next.js アプリ向けのモダンな UI コンポーネント。美しいユーザーインターフェースを手軽に作れます。",
      ogImageAlt: "Nyx UI コンポーネントライブラリのプレビュー",
      twitterTitle: "Nyx UI - モダンな React コンポーネントライブラリ",
      twitterDescription:
        "Tailwind CSS、Motion、TypeScript で構築された Next.js アプリ向けの美しい UI コンポーネント。",
    },
    playground: {
      title: "コンポーネントプレイグラウンド",
      description:
        "React コンポーネントをカスタマイズ・編集できるインタラクティブなプレイグラウンド。ライブプレビューとリアルタイムのコード生成に対応。",
      ogTitle: "Nyx UI コンポーネントプレイグラウンド",
      ogDescription:
        "ライブプレビューで React コンポーネントをカスタマイズ・編集できるインタラクティブなプレイグラウンド。",
      ogImageAlt: "Nyx UI コンポーネントプレイグラウンド",
      twitterDescription:
        "ライブプレビューで React コンポーネントをカスタマイズできるインタラクティブなプレイグラウンド。",
    },
    designEngineering: {
      title: "デザインエンジニアリング",
      description:
        "デザインエンジニアリングとは何か、なぜ重要なのか、そして Nyx UI がそれを軸にどう作られているか。",
      ogTitle: "Nyx UI のデザインエンジニアリング",
      ogDescription:
        "デザインエンジニアリングとは何か、なぜ重要なのか、そしてそれがすべての Nyx UI コンポーネントにどう組み込まれているか。",
    },
  },

  breadcrumbs: {
    ariaLabel: "パンくずリスト",
    components: "コンポーネント",
    blocks: "ブロック",
    templates: "テンプレート",
  },

  componentPage: {
    openInPlayground: "プレイグラウンドで開く",
  },

  templatePage: {
    liveDemo: "ライブデモ",
    sourceCode: "ソースコード",
    freeTag: "無料",
    download: "無料でダウンロード",
    preview: "ライブプレビュー",
    pagesHeading: "ページ",
    featuresHeading: "含まれるもの",
    setupHeading: "セットアップ",
    stackHeading: "使用技術",
    ctaText:
      "Nyx UI のコンポーネントで自分らしく。アニメーション付きで、コピー＆ペーストでき、無料です。",
    ctaButton: "コンポーネントを見る",
  },

  category: {
    notFound: "カテゴリが見つかりません。",
    countOne: "{count} コンポーネント",
    countOther: "{count} コンポーネント",
    noComponents: "このカテゴリにはコンポーネントがありません。",
    noBlocks: "{category} ブロックは見つかりませんでした。",
  },

  docPageHeader: {
    by: "作成:",
    updated: "更新:",
    docs: "ドキュメント",
    apiReference: "API リファレンス",
  },

  toc: {
    onThisPage: "このページの内容",
    feedback: "フィードバック",
    reportIssue: "問題を報告",
    requestComponent: "コンポーネントをリクエスト",
  },

  related: {
    components: "関連コンポーネント",
    blocks: "関連ブロック",
  },

  sidebar: {
    gettingStarted: "はじめに",
    expand: "サイドバーを開く",
    collapse: "サイドバーを閉じる",
  },

  preview: {
    preview: "プレビュー",
    code: "コード",
    replay: "リプレイ",
    fullScreen: "全画面",
    openFullScreen: "全画面で開く",
    moreOptions: "その他のオプション",
    loading: "読み込み中...",
    pro: "Pro",
    openInV0: "v0 で開く",
    notFoundBefore: "コンポーネント",
    notFoundAfter: "はレジストリに見つかりません。",
  },

  code: {
    copy: "コピー",
    copied: "コピーしました",
    files: "ファイル",
    viewCode: "コードを表示",
    expand: "展開",
    collapse: "折りたたむ",
    command: "コマンド",
  },

  proBadge: {
    label: "Pro ブロック",
    tooltip: "Pro コンポーネント",
  },

  proGate: {
    title: "ライブラリのすべてを解放",
    description:
      "すべての Pro ブロック、コンポーネント、イラストに加え、本番品質の Next.js + Tailwind テンプレートが手に入ります。",
    cta: "フルアクセスを入手",
    signIn: "購入済みですか？ログイン",
    noPlan:
      "{email} にはまだ有効なプランがありません。このメールアドレスで購入すると、ここですぐにコードが解放されます。",
    loadError: "ソースを読み込めませんでした。",
    tryAgain: "再試行",
  },

  repoDownload: {
    error: "ダウンロード中にエラーが発生しました。もう一度お試しください。",
    downloading: "ダウンロード中",
    freeDownload: "無料ダウンロード",
    buyNow: "今すぐ購入",
  },

  designEngineering: {
    eyebrow: "デザインエンジニアリング",
    titleLine1: "デザインとコードは、",
    titleLead: "ひとつの",
    titleAccent: "仕事。",
    intro:
      "なぜ最もよく考え抜かれたインターフェースは両方できる人によって作られるのか。そしてその考え方が Nyx UI のすべてのコンポーネントをどう形づくっているのか。",
    sections: [
      {
        heading: "デザインエンジニアリングとは",
        body: [
          "デザインエンジニアリングとは、1 人の人間がモックアップと、それをリリースするコードの両方に責任を持つことです。デザインエンジニアは余白のスケール、モーションカーブ、ステートマシンといったシステムで考え、UI の絵を誰かに渡すのではなく、実際の UI を自分で書きます。",
          "この領域は Figma が終わり、ブラウザが始まる場所にあります。そこはかつて誰のものでもありませんでした。デザイナーはファイルを納品し、エンジニアは機能を納品する。その間にあるホバー状態、イージング、ダイアログがすっと収まる感じは、たまたまそのチケットを持っていた人が決めていたのです。",
          "肩書きは新しくても、仕事自体は新しくありません。UX エンジニアリング、クリエイティブデベロップメント、プロトタイピングといった名前で、何年も前から行われてきました。たいていは注目もされず、対価も払われずに。デザインエンジニアリングという名前がついたことで、ようやく採用できるほど仕事が可視化されたのです。",
        ],
      },
      {
        heading: "なぜ重要なのか",
        body: [
          "UI の負債の多くは「翻訳」の負債です。デザインは 24px の余白と、メニューがどう開くべきかという感触を指定します。それがハンドオフのどこかで mt-4 とデフォルトのトゥイーンに変わってしまう。1 画面なら耐えられても、プロダクト全体ではそうはいきません。",
          "判断がそれを下した人から遠ざかるほど、その判断の多くが失われます。デザインエンジニアリングはその距離をゼロにします。イージングカーブを選んだ人がトランジションを書くので、本番に届くまでに何も近似されません。",
          "スピードの面でも利点があります。実際のコードで作ったプロトタイプは、静的なモックアップでは答えられない問いに答えてくれます。60fps で気持ちよく動くか、実データでも崩れないか、実際のコンテンツが入ってもモーションが成立するか。こうしてプロトタイピングするチームは、本物を試すぶん学びも速いのです。",
        ],
      },
      {
        heading: "Nyx UI はそれを軸に作られている",
        body: [
          "このライブラリのすべてのコンポーネントは、デザインと実装を一緒に行っています。コンポーネントをアプリにコピーすると、そうした判断もコードと一緒についてきます。",
          "つまり、デフォルトだらけの真っ白なキャンバスから始める必要はありません。細部まで詰められ、さまざまな状態がきちんと連携する、はっきりした意図を持ったコンポーネントが手に入ります。",
          "もちろん、好きなように何でも変更できます。違いは、すべての判断を自分でゼロから下すのではなく、意図を持って作られたものの上に積み上げられることです。最初から気持ちよく動くものから始めて、それを自分のものにしていけます。",
          "それこそがこのライブラリの考え方です。デザインとエンジニアリングを別々のレイヤーとして扱いません。すべてのコンポーネントは両方を意識して作られているので、見た目も振る舞いも正しく、実際のプロダクトでもしっかり機能します。",
        ],
      },
    ],
    footerCta: "デザインエンジニアリングの実践を見る",
    browseComponents: "コンポーネントを見る",
  },

  playground: {
    heading: "プレイグラウンド",
    loading: "プレイグラウンドを読み込み中...",
    preview: "プレビュー",
    code: "コード",
    props: "Props",
    loadingComponent: "コンポーネントを読み込み中...",
    importMissingTitle: "コンポーネントの import がありません",
    importMissingBody:
      "{name} は登録されていますが、プレイグラウンド用のローダーがありません。",
    refresh: "コンポーネントを再読み込み",
    fullCode: "完全なコード",
    codeVariant: "コードの種類",
    copyCode: "コードをコピー",
    copied: "コピーしました",
    searchComponents: "コンポーネントを検索...",
    componentsHeading: "コンポーネント",
    noComponents: "コンポーネントが見つかりません",
    copyLink: "プレイグラウンドのリンクをコピー",
    resetAll: "すべての props をリセット",
    searchProps: "props を検索...",
    clearSearch: "検索をクリア",
    resetProp: "{label} をリセット",
    noPropsMatch: "検索に一致する props がありません。",
    enabled: "有効",
    disabled: "無効",
    classNamesPlaceholder: "例: text-rose-300 font-bold",
    enterValue: "{label} を入力...",
    colorN: "カラー {n}",
    colorValue: "カラーの値",
    codeEditor: "コードエディター",
    itemN: "アイテム {n}",
    addItem: "アイテムを追加",
    nullHint: "null — 詳細 JSON で編集",
    advancedJson: "詳細 JSON",
    remove: "{label} を削除",
    itemsOne: "{count} 件",
    itemsOther: "{count} 件",
    fieldsOne: "{count} フィールド",
    fieldsOther: "{count} フィールド",
    jsonMustBeContainer:
      "JSON データはオブジェクトまたは配列である必要があります。",
    invalidJson: "無効な JSON",
  },
};
