/** Japanese strings for the global area. See ../en.ts. */
import type { Messages } from "../index";

export const global: Messages["global"] = {
  nav: {
    components: "コンポーネント",
    playground: "プレイグラウンド",
    blocks: "ブロック",
    templates: "テンプレート",
    skills: "スキル",
    tools: "ツール",
    pricing: "料金",
  },
  score: {
    title: "サイトを採点",
    description: "どんなサイトでもデザインを採点し、具体的な改善点を示します。",
    button: "採点する",
  },
  navbar: {
    search: "検索",
    toggleTheme: "テーマを切り替え",
    getPro: "Pro を入手",
  },
  mobileNav: {
    openMenu: "メニューを開く",
    navigation: "ナビゲーション",
    components: "コンポーネント",
  },
  account: {
    login: "ログイン",
    accountMenu: "アカウントメニュー",
    lifetimePro: "買い切り Pro",
    annualPro: "年額 Pro",
    proBadge: "Pro",
    signedIn: "ログイン中",
    freePlan: "無料プラン",
    manageBilling: "支払いを管理",
    getProAccess: "Pro にアップグレード",
    signOut: "ログアウト",
  },
  banner: {
    introducing: "新登場",
    tagline: "- 美しい Web サイトを手軽に作れるモダンなコンポーネント。",
  },
  commandPalette: {
    dialogTitle: "Nyx UI を検索",
    placeholder: "ページ、コンポーネント、ブロックを検索...",
    noResults: "結果が見つかりません",
    noResultsHint: "コンポーネント名、タグ、ページ名で試してください。",
    sections: {
      pages: "ページ",
      components: "コンポーネント",
      blocks: "ブロック",
      templates: "テンプレート",
    },
    pages: {
      home: { title: "ホーム", description: "トップページへ移動" },
      components: {
        title: "コンポーネント",
        description: "すべてのコンポーネントを見る",
      },
      blocks: {
        title: "ブロック",
        description: "ページセクションとブロックを見る",
      },
      templates: { title: "テンプレート", description: "テンプレートを見る" },
      tools: {
        title: "ツール",
        description: "シャドウ・グラデーション・パターン・カラーのツール",
      },
      skills: {
        title: "スキル",
        description: "フロントエンド UI 向けエージェントスキル",
      },
      playground: {
        title: "プレイグラウンド",
        description: "コンポーネントをカスタマイズしてコードをコピー",
      },
      docs: { title: "ドキュメント", description: "ドキュメントを読む" },
    },
  },
  footer: {
    siteFooter: "サイトフッター",
    homeLink: "nyxui — ホーム",
    tagline:
      "開発者のためのモダンなコンポーネント、ブロック、テンプレート。コピーして、貼って、リリース。",
    builtBy: "制作:",
    alsoBy: "Mihir のほかのサイト:",
    socialLinks: "SNS リンク",
    groupLinks: "{title}のリンク",
    copyright: "© {year} nyxui — Mihir Jaiswal. All rights reserved.",
    motto: "Copy · Paste · Ship",
    viewAll: "すべて見る",
    groups: {
      components: "コンポーネント",
      blocks: "ブロック",
      library: "ライブラリ",
      categories: "カテゴリ",
    },
    blocks: {
      hero: "ヒーローセクション",
      navigation: "ナビゲーション",
      feature: "機能紹介セクション",
      bento: "Bento グリッド",
      interactions: "インタラクション",
      logoCloud: "ロゴクラウド",
      mockups: "モックアップ",
      pricing: "料金表",
      footer: "フッター",
    },
    library: {
      components: "コンポーネント",
      blocks: "ブロック",
      templates: "テンプレート",
      playground: "プレイグラウンド",
      skills: "エージェントスキル",
      tools: "デザインツール",
      categories: "カテゴリ",
      docs: "ドキュメント",
      pro: "Pro",
      designEngineering: "デザインエンジニアリング",
      sponsor: "スポンサー",
    },
    categories: {
      cards: "カード",
      animation: "アニメーション",
      typography: "タイポグラフィ",
      interactive: "インタラクティブ",
      effects: "エフェクト",
      loaders: "ローダー",
      logos: "ロゴ",
      backgrounds: "背景",
      media: "メディア",
    },
  },
  proUpsell: {
    close: "閉じる",
    title: "Nyx UI Pro で開発をもっと速く",
    description:
      "プレミアムなブロック、テンプレート、パターン。コピーして、貼って、リリース。",
    explore: "Pro を見る",
  },
  proCta: {
    title: "nyxui Pro でリリースを加速",
    description:
      "プレミアムブロック、ページテンプレート、本番品質のセクション。コピーして、貼って、リリース。",
    button: "買い切りで入手",
    note: "一度きりの購入 · サブスクなし",
  },
  errorBoundary: {
    title: "問題が発生しました",
    fallbackMessage: "予期しないエラーが発生しました",
    reset: "リセット",
  },
  notFound: {
    metaTitle: "ページが見つかりません",
    title: "ページが見つかりません",
    description:
      "リンクが切れているか、ページが移動した可能性があります。こちらから探してみてください。",
    backHome: "ホームに戻る",
    destinations: {
      components: {
        label: "コンポーネントを見る",
        hint: "40 種類以上のアニメーション付き React コンポーネント",
      },
      blocks: {
        label: "ブロックを見る",
        hint: "ヒーローセクション、Bento、ナビゲーション",
      },
      playground: {
        label: "プレイグラウンドを開く",
        hint: "props を変えながらライブで試せます",
      },
      docs: {
        label: "ドキュメントを読む",
        hint: "インストール、カスタマイズ、リリースまで",
      },
    },
  },
  meta: {
    title: "Nyx UI — アニメーション対応 React コンポーネントライブラリ",
    description:
      "Nyx UI で美しいランディングページや Web アプリを構築。Motion による滑らかなアニメーションを備えた、40 種類以上の React + Tailwind コンポーネントとテンプレート。",
    ogDescription:
      "Next.js 向けの充実した React UI ライブラリ。Tailwind CSS と Motion で作られた 40 種類以上のモダンなコンポーネントで、今日から美しいインターフェースを。",
    twitterDescription:
      "Tailwind CSS と Motion で作られた 40 種類以上のモダンな React コンポーネント。モダンな Next.js アプリのための UI ライブラリ。",
  },
};
