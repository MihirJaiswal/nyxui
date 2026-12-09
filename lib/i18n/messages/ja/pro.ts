/** Japanese strings for the pro area. See ../en.ts. */
import type { Messages } from "../index";

export const pro: Messages["pro"] = {
  page: {
    meta: {
      title: "nyxui Pro — プレミアムな React ブロック＆テンプレート",
      description:
        "{count} 個のプレミアム nyxui ブロック、セクション、アニメーションイラストに加え、Next.js + Tailwind のフルテンプレートがすべて使えます。年額または買い切り。",
    },
    hero: {
      eyebrow: "nyxui pro",
      titleLine1: "必要なものは、すべてここに。",
      titleLine2: "モダンな UI を",
      titleAccent: "もっと速く。",
      intro:
        "テンプレート、ブロック、アニメーションコンポーネント。すべて本番品質で、ログインした瞬間からコピーして使えます。",
    },
    faq: {
      eyebrow: "よくある質問",
      accessQ: "支払い後、どうやってアクセスできますか？",
      accessA:
        "購入時と同じメールアドレスで Google ログインしてください。ドキュメント全体ですべての Pro コンポーネントが解放され、コードをコピーするだけで使えます。インストールや設定は不要です。",
      plansQ: "年額プランと買い切りプランの違いは？",
      plansA:
        "年額プランでは 1 年間すべてを利用でき、その期間にリリースされたものも含まれます。買い切りプランは一度の支払いで期限がなく、今後追加されるものもすべて含まれます。",
      clientWorkQ: "受託案件で使えますか？",
      clientWorkA:
        "はい。1 つのライセンスで個人・商用プロジェクトに無制限で使えます。コンポーネント自体を競合ライブラリとして再販することだけはできません。",
      paymentQ: "どの支払い方法が使えますか？",
      paymentA:
        "決済は Polar で行います。主要なクレジットカードと各地域の支払い方法に対応し、どこにいても VAT や売上税を自動で処理します。",
    },
    contact: "ここで答えが見つからない場合は、こちらまでご連絡ください:",
    cta: {
      titleLine1: "同じランディングページを",
      titleLine2: "毎回作り直すのは",
      titleAccent: "もう終わり。",
      browseBlocks: "ブロックを見る",
    },
  },
  signIn: {
    prompt: "購入済み、または決済情報を自動入力したいですか？",
    button: "まずはログイン",
    signingIn: "ログイン中…",
  },
  pricing: {
    eyebrow: "料金",
    title: "一度の支払いで、開発を加速。",
    bestValue: "いちばんお得",
    percentOff: "{percent}% オフ",
    checkoutPending: "決済を準備中です。",
    billingTo: "請求先:",
    accessTiedToEmail: "アクセスは購入時のメールアドレスに紐づきます",
    noSignInRequired: "ログイン不要",
    browseFree: "無料コンポーネントを見る",
    plans: {
      free: {
        name: "無料",
        cadence: "ずっと無料",
        blurb: "オープンソースのコア。アカウント不要。",
      },
      lifetime: {
        name: "買い切り",
        cadence: "一括払い",
        blurb: "一度の支払いで、今後の追加分もすべて含まれます。",
        cta: "買い切りで購入",
      },
      annual: {
        name: "年額",
        cadence: "/ 年",
        blurb: "すべてを毎年更新。いつでも解約できます。",
        cta: "年額で購入",
      },
    },
    features: {
      everything: "すべての Pro ブロック、コンポーネント、テンプレート",
      source: "TypeScript の全ソース、CLI またはコピー＆ペースト",
      releases: "新しいリリースも追加料金なし",
      license: "個人・商用プロジェクトで無制限に利用可能",
    },
    freeFeatures: {
      count: "40 個以上の無料アニメーションコンポーネント",
      install: "CLI でインストール、またはコピー＆ペースト",
      license: "MIT ライセンス、どこでも利用可能",
      weekly: "無料枠にも毎週追加",
    },
    entitled: {
      eyebrow: "ご利用中のプラン",
      titleLead: "もう",
      titleAccent: "すべて揃っています。",
      lifetime: "買い切りアクセス",
      annual: "年額プラン",
      activeOn: "{plan}が有効です:",
      unlocked:
        "。すべての Pro コンポーネントが解放済みです。開けばすぐにコードがあります。",
      browseBlocks: "Pro ブロックを見る",
      manageBilling: "支払いを管理",
    },
  },
  ctaMockup: {
    proBlock: "Pro ブロック",
    unlocked: "解放済み",
  },
  sponsor: {
    meta: {
      title: "Nyx UI のスポンサーに — React 開発者にロゴを届けよう",
      description:
        "Nyx UI のスポンサーになって、アニメーションコンポーネントをそのまま本番に組み込む React、Next.js、TypeScript 開発者にリーチしましょう。固定 5 枠、ホームページ＋全コンポーネントページに掲載、月単位の契約です。",
    },
    hero: {
      eyebrow: "スポンサー",
      slotsOpen: "{total} 枠中 {open} 枠が空いています",
      title: "ものづくりの最中にいる開発者へ届く。",
      intro:
        "Nyx UI を使う React、Next.js、TypeScript 開発者の目に留まる場所にロゴを掲載します。ホームページのファーストビューと、何を使うか選ぶ場であるすべてのコンポーネントページの下部に表示されます。",
      getInTouch: "お問い合わせ",
    },
    currentSponsors: "現在のスポンサー",
    kpis: {
      title: "成長し続けるオーディエンス。",
      intro:
        "nyxui.com の PostHog による直近の数値です。表示しているのはすべて直近 30 日間とその前の 30 日間の比較です。",
      growing: "毎月成長中",
      pageViews: "月間ページビュー",
      uniqueVisitors: "月間ユニークユーザー",
      weeklyActive: "週間アクティブユーザー",
      pagesPerSession: "セッションあたりのページ数",
    },
    trend: {
      title: "月間ユニークユーザー",
      period: "過去 6 か月",
      chartLabel: "過去 6 か月の月間ユニークユーザー",
      note: "5 月から 3.7 倍の成長。オーディエンスは今も加速中です。",
      months: {
        may: "5月",
        jun: "6月",
        jul: "7月",
        aug: "8月",
        sep: "9月",
        oct: "10月",
      },
    },
    devices: {
      title: "閲覧デバイス",
      desktop: "デスクトップ",
      mobile: "モバイル",
      chartLabel: "デバイス比率: デスクトップ {desktop}%、モバイル {mobile}%",
      note: "セッションの 9 割がデスクトップ。仕事中の開発者たちです。",
    },
    placements: {
      title: "1 つのスポンサー契約で 2 つの掲載枠。",
      intro:
        "どちらもすべてのスポンサー契約に含まれ、お好きな URL にリンクできます。",
      homepageWhere: "ホームページのファーストビュー",
      homepageDesc:
        "ランディングセクションのインストールスニペット直後に表示。すべての訪問者がスクロール前に目にします。",
      componentsWhere: "コンポーネントページの下部",
      componentsDesc:
        "各コンポーネントページの最後、開発者がコードをコピーして次に使うものを決める場所に表示されます。",
      fixedSlots: "固定 {total} 枠、ローテーションなし",
      surfaces: "ホームページ＋コンポーネントページ",
      monthToMonth: "月単位の契約",
      live24h: "24 時間以内に掲載",
    },
    faq: {
      titleLead: "よくある",
      titleAccent: "質問。",
      intro: "Nyx UI のスポンサーを検討している方への簡潔な回答です。",
      countQ: "スポンサーは同時に何社まで掲載されますか？",
      countA:
        "最大 {total} 社です。枠は固定でローテーションしないため、契約期間中はすべてのページ読み込みでロゴが表示されます。",
      durationQ: "スポンサー契約の期間は？",
      durationA:
        "月単位です。好きなだけ更新でき、停止する場合は次の期間の 30 日前までにご連絡ください。",
      needsQ: "何を用意すればいいですか？",
      needsA:
        "背景が透明な SVG または高解像度 PNG のロゴ、リンク先 URL、任意で 1 行のキャッチコピーをご用意ください。24 時間以内に掲載します。",
      pricingQ: "料金はどうやって確認できますか？",
      pricingA:
        "{email} までメールしてください。最新の料金、空き日程、掲載イメージのプレビューをお送りします。",
      impressionsQ: "ページビューはインプレッション保証ですか？",
      impressionsA:
        "いいえ。数値は料金表ではなく、オーディエンスの傾向として捉えてください。お支払いいただくのは、コンポーネントを積極的に選んでいる開発者の前に表示される、固定でローテーションしない枠です。",
    },
    cta: {
      titleLine1: "あなたのロゴを",
      titleLine2: "届けよう、",
      titleAccent: "開発者に。",
      intro: "料金、空き日程、掲載イメージのプレビューをお送りします。",
      getInTouch: "お問い合わせ",
      dmOnX: "または X で DM",
    },
    preview: {
      poweredBy: "Powered by",
      yourBrand: "あなたのブランド",
      openSlot: "空き枠",
      everyPageLoad: "すべてのページ読み込みで表示",
      slots: "{total} 枠",
    },
  },
};
