import type { Messages } from "../index";

export const pro: Messages["pro"] = {
  page: {
    meta: {
      title: "nyxui Pro — 프리미엄 React 블록 & 템플릿",
      description:
        "nyxui의 프리미엄 블록, 섹션, 애니메이션 일러스트레이션 {count}개 전체와 완성형 Next.js + Tailwind 템플릿을 받으세요. 연간 또는 평생 이용권.",
    },
    hero: {
      eyebrow: "nyxui pro",
      titleLine1: "모던 인터페이스를 더 빠르게",
      titleLine2: "만드는 데 필요한",
      titleAccent: "모든 것.",
      intro:
        "템플릿, 블록, 애니메이션 컴포넌트. 프로덕션에 바로 쓸 수 있고, 로그인하는 순간 마음껏 복사할 수 있습니다.",
    },
    faq: {
      eyebrow: "자주 묻는 질문",
      accessQ: "결제 후에는 어떻게 이용하나요?",
      accessA:
        "결제할 때 사용한 이메일과 같은 Google 계정으로 로그인하세요. 문서 전체의 모든 Pro 컴포넌트가 열리며, 코드를 복사하기만 하면 됩니다. 별도로 설치하거나 설정할 것은 없습니다.",
      plansQ: "연간 플랜과 평생 이용권은 무엇이 다른가요?",
      plansA:
        "연간 플랜은 1년 동안 모든 것을 이용할 수 있고, 그 기간에 출시되는 것도 포함됩니다. 평생 이용권은 한 번 결제로 만료 없이 이용할 수 있으며, 앞으로 추가되는 모든 것이 포함됩니다.",
      clientWorkQ: "클라이언트 작업에 사용할 수 있나요?",
      clientWorkA:
        "네. 라이선스 하나로 개인 및 상업용 프로젝트에 무제한으로 사용할 수 있습니다. 단, 컴포넌트 자체를 경쟁 라이브러리로 재판매할 수는 없습니다.",
      paymentQ: "어떤 결제 수단을 쓸 수 있나요?",
      paymentA:
        "결제는 Polar에서 처리되며, 주요 카드는 물론 지역별 결제 수단도 지원합니다. 어디에 있든 부가세와 판매세도 자동으로 처리됩니다.",
    },
    contact: "원하는 답을 찾지 못했다면 다음 주소로 문의하세요:",
    cta: {
      titleLine1: "매번 같은 랜딩 페이지를",
      titleLine2: "다시 만드는 일은",
      titleAccent: "이제 그만.",
      browseBlocks: "블록 둘러보기",
    },
  },
  signIn: {
    prompt: "이미 구매하셨거나, 결제 정보를 미리 채우고 싶으신가요?",
    button: "먼저 로그인하세요.",
    signingIn: "로그인 중…",
  },
  pricing: {
    eyebrow: "가격",
    title: "한 번 결제하고, 더 빠르게 만드세요.",
    bestValue: "가장 합리적",
    percentOff: "{percent}% 할인",
    checkoutPending: "결제 시스템을 준비하고 있습니다.",
    billingTo: "청구 계정:",
    accessTiedToEmail: "결제한 이메일로 이용 권한이 연결됩니다",
    noSignInRequired: "로그인 필요 없음",
    browseFree: "무료 컴포넌트 둘러보기",
    plans: {
      free: {
        name: "무료",
        cadence: "영구 무료",
        blurb: "오픈 소스 코어. 계정이 필요 없습니다.",
      },
      lifetime: {
        name: "평생 이용권",
        cadence: "1회 결제",
        blurb: "한 번 결제로 이후 추가되는 모든 것까지.",
        cta: "평생 이용권 받기",
      },
      annual: {
        name: "연간",
        cadence: "/년",
        blurb: "모든 것을 매년 갱신. 언제든 해지할 수 있습니다.",
        cta: "연간 플랜 받기",
      },
    },
    features: {
      everything: "모든 Pro 블록, 컴포넌트 & 템플릿",
      source: "전체 TypeScript 소스, CLI 또는 복사-붙여넣기",
      releases: "신규 릴리스 포함",
      license: "개인 & 상업용 프로젝트 무제한",
    },
    freeFeatures: {
      count: "40개 이상의 무료 애니메이션 컴포넌트",
      install: "CLI 설치 또는 복사-붙여넣기",
      license: "MIT 라이선스, 어디서나 사용 가능",
      weekly: "무료 티어에 매주 추가",
    },
    entitled: {
      eyebrow: "내 플랜",
      titleLead: "필요한 건 이미",
      titleAccent: "전부 있습니다.",
      lifetime: "평생 이용권",
      annual: "연간 플랜",
      activeOn: "{plan} ·",
      unlocked:
        " 계정에서 이용 중입니다. 모든 Pro 컴포넌트가 잠금 해제되어 있어, 열기만 하면 바로 코드를 볼 수 있습니다.",
      browseBlocks: "Pro 블록 둘러보기",
      manageBilling: "결제 관리",
    },
  },
  ctaMockup: {
    proBlock: "Pro 블록",
    unlocked: "잠금 해제됨",
  },
  sponsor: {
    meta: {
      title: "Nyx UI 후원 — React 개발자에게 로고를 알리세요",
      description:
        "Nyx UI를 후원하고, 애니메이션 컴포넌트를 프로덕션에 바로 복사해 쓰는 React, Next.js, TypeScript 개발자에게 다가가세요. 고정 슬롯 5개, 홈페이지 + 모든 컴포넌트 페이지 노출, 월 단위 계약.",
    },
    hero: {
      eyebrow: "후원",
      slotsOpen: "{total}개 중 {open}개 슬롯 남음",
      title: "개발자가 만드는 바로 그 순간에 닿으세요.",
      intro:
        "Nyx UI를 사용하는 React, Next.js, TypeScript 개발자에게 로고를 보여 주세요. 홈페이지 첫 화면과 모든 컴포넌트 페이지 하단, 즉 개발자들이 무엇으로 만들지 고르는 자리에 노출됩니다.",
      getInTouch: "문의하기",
    },
    currentSponsors: "현재 후원사",
    kpis: {
      title: "계속 성장하는 오디언스.",
      intro:
        "nyxui.com의 PostHog 롤링 지표입니다. 모든 수치는 최근 30일과 그 이전 30일을 비교한 값입니다.",
      growing: "매월 성장 중",
      pageViews: "월간 페이지뷰",
      uniqueVisitors: "월간 순 방문자",
      weeklyActive: "주간 활성 사용자",
      pagesPerSession: "세션당 페이지 수",
    },
    trend: {
      title: "월간 순 방문자",
      period: "최근 6개월",
      chartLabel: "최근 6개월간 월간 순 방문자",
      note: "5월 이후 3.7배 성장 — 오디언스 증가세가 계속 빨라지고 있습니다.",
      months: {
        may: "5월",
        jun: "6월",
        jul: "7월",
        aug: "8월",
        sep: "9월",
        oct: "10월",
      },
    },
    devices: {
      title: "누가 보고 있나요",
      desktop: "데스크톱",
      mobile: "모바일",
      chartLabel: "기기 비율: 데스크톱 {desktop}%, 모바일 {mobile}%",
      note: "세션 10건 중 9건이 데스크톱 — 일하는 중인 개발자들입니다.",
    },
    placements: {
      title: "후원 하나에 노출 위치 두 곳.",
      intro:
        "모든 후원에 두 위치가 모두 포함되며, 둘 다 원하는 URL로 연결됩니다.",
      homepageWhere: "홈페이지 첫 화면",
      homepageDesc:
        "랜딩 섹션의 설치 명령어 바로 아래. 모든 방문자가 스크롤하기 전에 봅니다.",
      componentsWhere: "컴포넌트 페이지 하단",
      componentsDesc:
        "각 컴포넌트 페이지 끝, 개발자가 코드를 복사하고 다음에 무엇을 쓸지 정하는 자리입니다.",
      fixedSlots: "고정 슬롯 {total}개, 로테이션 없음",
      surfaces: "홈페이지 + 컴포넌트 페이지",
      monthToMonth: "월 단위 계약",
      live24h: "24시간 이내 게재",
    },
    faq: {
      titleLead: "자주 묻는",
      titleAccent: "질문.",
      intro: "Nyx UI 후원을 고민하는 분들을 위한 짧은 답변입니다.",
      countQ: "후원사는 동시에 몇 곳까지 노출되나요?",
      countA:
        "최대 {total}곳입니다. 슬롯은 로테이션 없이 고정되므로, 후원 기간 동안 모든 페이지 로드에 로고가 노출됩니다.",
      durationQ: "후원 기간은 얼마나 되나요?",
      durationA:
        "월 단위입니다. 원하는 만큼 연장할 수 있고, 다음 기간 시작 30일 전에 알려 주시면 중단할 수 있습니다.",
      needsQ: "무엇을 준비하면 되나요?",
      needsA:
        "투명 배경의 SVG 또는 고해상도 PNG 로고, 연결할 링크, 그리고 선택 사항으로 한 줄 태그라인이면 됩니다. 24시간 이내에 게재됩니다.",
      pricingQ: "가격은 어떻게 알 수 있나요?",
      pricingA:
        "{email}로 이메일을 보내 주세요. 현재 요금, 가능한 일정, 노출 위치 미리보기를 보내 드립니다.",
      impressionsQ: "페이지뷰만큼 노출이 보장되나요?",
      impressionsA:
        "아니요. 통계는 요금표가 아니라 오디언스의 윤곽으로 봐 주세요. 후원으로 얻는 것은 사용할 컴포넌트를 적극적으로 고르는 개발자 앞의, 로테이션 없는 고정 슬롯입니다.",
    },
    cta: {
      titleLine1: "당신의 로고를",
      titleLine2: "개발자들의",
      titleAccent: "눈앞에.",
      intro: "요금, 가능한 일정, 노출 위치 미리보기를 보내 드립니다.",
      getInTouch: "문의하기",
      dmOnX: "또는 X에서 DM",
    },
    preview: {
      poweredBy: "후원",
      yourBrand: "귀사 브랜드",
      openSlot: "빈 슬롯",
      everyPageLoad: "모든 페이지 로드",
      slots: "슬롯 {total}개",
    },
  },
};
