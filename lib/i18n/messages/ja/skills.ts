/** Japanese strings for the skills area. See ../en.ts. */
import type { Messages } from "../index";

export const skills: Messages["skills"] = {
  index: {
    meta: {
      title: "Claude Code 向け UI スキル {total} 選（無料 {freeCount} 個）",
      description:
        "Claude Code、Grok Build、Codex に洗練されたフロントエンド UI の作り方を教える {total} 個の UI スキル。モーション、グラスモーフィズム、ダークモード、タイポグラフィ、フォームなど。{freeCount} 個は無料、1 行でインストール。",
    },
    listItemName: "{title} スキル",
    hero: {
      eyebrow: "AI エージェントのための UI スキル",
      titleLead: "あなたのエージェントに",
      titleAccent: "センスを。",
      intro:
        "タスクに応じてコーディングエージェントが読み込む {count} 個の UI スキル。モーション、グラスモーフィズム、ダークモード、タイポグラフィ、カラー、レイアウト、フォームなど、それぞれにライブデモ付きです。{freeCount} 個は今すぐ無料でインストールでき、残りは Nyx UI Pro に含まれます。コマンド 1 つで、エージェントがありきたりな UI を出さなくなります。",
    },
    howItWorks: {
      heading: "スキルの仕組み",
      p1Before: "スキルとは ",
      p1After:
        " ファイルを含むフォルダです。冒頭の短い説明でエージェントがいつ使うべきかを判断し、本文は必要なときだけ読み込まれます。そのため、使われるまではコストがかかりません。",
      p2Before: "Claude Code はプロジェクト内の ",
      p2Middle: "、またはすべてのプロジェクト共通の ",
      p2AfterPersonal:
        " からスキルを読み込みます。ほかのエージェントも同じファイルをプレーンな指示として読めます。Grok Build や ",
      p2End: " に貼り付けてください。",
    },
    faqHeading: "よくある質問",
    faq: {
      whatAreUiSkills: {
        question: "UI スキルとは何ですか？",
        answer:
          "UI スキルは、AI コーディングエージェントに優れたインターフェースの設計・実装方法を教える SKILL.md ファイルです。正確なモーションのタイミング、コントラスト比、シャドウの重ね方、レイアウトのルール、ビフォー/アフターのコードなどを含みます。インストールすれば、エージェントが UI を作るたびに適用します。",
      },
      whatAreClaudeSkills: {
        question: "Claude Code のスキルとは何ですか？",
        answer:
          "スキルは SKILL.md ファイルを含むフォルダです。エージェントにいつ使うべきかを伝える短い説明と、タスクが一致したときだけ読み込まれる指示で構成されます。Claude Code はプロジェクト内の .claude/skills、またはすべてのプロジェクト共通の ~/.claude/skills からスキルを読み込みます。",
      },
      howToInstall: {
        question: "スキルはどうやってインストールしますか？",
        answer:
          "任意のスキルを開いて 1 行のコマンドをコピーします（例: curl -fsSL nyxui.com/i/glassmorphism | sh）。.claude/skills/<name>/SKILL.md が作成され、次に該当するタスクがあるときにエージェントが使います。",
      },
      otherAgents: {
        question:
          "これらのスキルは Grok Build、Codex、Windsurf でも使えますか？",
        answer:
          "はい。各スキルはプレーンな Markdown です。Claude Code はネイティブに読み込み、ほかのコーディングエージェントもルールや AGENTS.md を通じて同じファイルを読めます。",
      },
      whichFree: {
        question: "どのスキルが無料ですか？",
        answer:
          "{freeCount} 個のスキルは無料で、アカウント不要で閲覧・インストールできます: {list}。残りは Nyx UI Pro に含まれます。",
      },
      difference: {
        question: "プロンプトやルールファイルと何が違うのですか？",
        answer:
          "各スキルは具体的です。正確な時間、イージングカーブ、コントラスト比、シャドウの重ね方、ビフォー/アフターのコードに加え、エージェントが作業を終える前に実行するチェックリストも含まれます。どのスキルにも結果を確認できるライブデモがあります。",
      },
    },
    cta: {
      text: "スキルは、それに沿って作られたコンポーネントと組み合わせると最も効果的です。",
      button: "コンポーネントを見る",
    },
  },

  gallery: {
    ariaLabel: "スキル",
    filterAriaLabel: "カテゴリでスキルを絞り込む",
    filters: {
      all: "すべて",
      free: "無料",
      motion: "モーション",
      visual: "ビジュアル",
      productUi: "プロダクト UI",
    },
    freeBadge: "無料",
    proBadge: "Pro スキル",
  },

  detail: {
    notFoundTitle: "スキルが見つかりません",
    breadcrumb: {
      home: "Nyx UI",
      skills: "UI スキル",
    },
    allSkills: "すべてのスキル",
    eyebrow: "UI スキル {number}",
    freeBadge: "無料",
    proBadge: "Pro",
    whatsInside: "収録内容",
    faqHeading: "{title} スキルのよくある質問",
    relatedHeading: "関連スキル",
    moreSkillsAriaLabel: "ほかのスキル",
    previous: "前へ",
    next: "次へ",
  },

  seo: {
    nameWithUi: "{title} UI スキル",
    nameWithoutUi: "{title} スキル",
    titleFree: "{name}（Claude Code 向け・無料）",
    titlePro: "{name}（Claude Code・AI エージェント向け）",
    descriptionTailFree: "ライブデモ付きの無料 Claude Code スキル。",
    descriptionTailPro: "ライブデモ付きの Claude Code スキル。",
    articleName: "{title} スキル",
    faq: {
      whatQuestion: "{title} スキルは何をしますか？",
      whenQuestion: "エージェントはいつ {title} スキルを使いますか？",
      installQuestion: "{title} スキルはどうやってインストールしますか？",
      installAnswerFree:
        "プロジェクトで {command} を実行してください。ファイルが {path} に保存され、該当するタスクがあると Claude Code が自動で読み込みます。すべてのプロジェクトにインストールするには、sh の後ろに -s -- -g を付けます。",
      installAnswerPro:
        "Nyx UI Pro のメールアドレスでログインし、このページの 1 行インストールコマンドをコピーしてください。ファイルが {path} に保存され、該当するタスクがあると Claude Code が自動で読み込みます。",
      agentsQuestion:
        "Grok Build や Codex など、ほかのコーディングエージェントでも使えますか？",
      agentsAnswer:
        "はい。スキルはプレーンな Markdown ファイルです。Claude Code は .claude/skills からネイティブに読み込み、ほかのエージェントもルールや AGENTS.md を通じて同じファイルを使えます。",
      freeQuestion: "{title} スキルは無料ですか？",
      freeAnswerFree:
        "はい。アカウント不要で、無料で閲覧・コピー・インストールできます。",
      freeAnswerPro:
        "Nyx UI Pro に含まれています。Pro では {total} 個すべてのエージェントスキルと Pro コンポーネント、ブロックが使えます。いくつかのスキルは無料で試せます。",
    },
  },

  install: {
    scopes: {
      project: {
        label: "プロジェクト",
        hint: "コミットすればチーム全員が使えます。",
      },
      personal: {
        label: "個人",
        hint: "このマシンのすべてのプロジェクトで使えます。",
      },
    },
    scopeAriaLabel: "インストール範囲",
    savesTo: "{path} に保存します。",
    copyFileAriaLabel: "SKILL.md の内容をコピー",
    copyFileTitle: "SKILL.md をコピー",
    downloadAriaLabel: "SKILL.md をダウンロード",
    downloadTitle: "SKILL.md をダウンロード",
    proOnly: "Pro 限定",
    copyCommandAriaLabel: "インストールコマンドをコピー",
    copyCommandTitle: "インストールコマンドをコピー",
    tokenExpiryTitle: "コピー後 10 分間有効",
    proButton: "Pro",
    loadFailed: "インストールコマンドを読み込めませんでした。",
    noPlan: "{email} には有効なプランがありません。",
    includedWithPro: "Nyx UI Pro に含まれています。",
    tryAgain: "再試行",
    getPro: "Pro を入手",
  },

  body: {
    loading: "スキルを読み込み中",
    loadError: "スキルを読み込めませんでした。",
    tryAgain: "再試行",
    lockedTitle: "スキルの全文は Pro で公開しています",
    lockedNoPlan:
      "{email} には有効なプランがありません。このメールアドレスで購入すると、ここですぐにスキルが解放されます。",
    lockedSignedOut:
      "ルール、数値、ビフォー/アフターの例を収めた {sections} セクションと、エージェント用の 1 行インストールコマンド。",
    getPro: "Nyx UI Pro を入手",
    signIn: "Pro をお持ちですか？ログイン",
  },

  toc: {
    heading: "このページの内容",
  },

  example: {
    eyebrow: "ライブデモ",
    headingCompare: "違いを見比べる",
    headingShowcase: "実際の動きを見る",
    pause: "一時停止",
    play: "再生",
    resetZoom: "ズームをリセット",
    zoomEdge: "エッジを拡大",
    withoutSkill: "スキルなし",
    withSkill: "スキルあり",
  },

  ogImage: {
    brand: "Nyx UI · Agent Skills",
    fallbackTitle: "エージェントスキル",
    fallbackSummary: "コーディングエージェントのためのフロントエンドの技。",
    freeBadge: "無料スキル",
    proBadge: "★ Pro スキル",
  },
};
