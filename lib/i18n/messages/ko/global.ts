import type { Messages } from "../index";

export const global: Messages["global"] = {
  nav: {
    components: "컴포넌트",
    playground: "플레이그라운드",
    blocks: "블록",
    templates: "템플릿",
    skills: "스킬",
    tools: "도구",
    pricing: "가격",
  },
  score: {
    title: "내 사이트 점수",
    description: "어떤 웹사이트든 디자인 점수와 구체적인 개선점을 확인하세요.",
    button: "점수 확인하기",
  },
  navbar: {
    search: "검색",
    toggleTheme: "테마 전환",
    getPro: "Pro 구매",
  },
  mobileNav: {
    openMenu: "메뉴 열기",
    navigation: "탐색",
    components: "컴포넌트",
  },
  account: {
    login: "로그인",
    accountMenu: "계정 메뉴",
    lifetimePro: "평생 Pro",
    annualPro: "연간 Pro",
    proBadge: "Pro",
    signedIn: "로그인됨",
    freePlan: "무료 플랜",
    manageBilling: "결제 관리",
    getProAccess: "Pro 이용하기",
    signOut: "로그아웃",
  },
  banner: {
    introducing: "새로운 소식",
    tagline: "- 멋진 웹사이트를 손쉽게 만드는 모던 컴포넌트.",
  },
  commandPalette: {
    dialogTitle: "Nyx UI 검색",
    placeholder: "페이지, 컴포넌트, 블록 검색...",
    noResults: "검색 결과가 없습니다",
    noResultsHint: "컴포넌트 이름, 태그 또는 페이지로 검색해 보세요.",
    sections: {
      pages: "페이지",
      components: "컴포넌트",
      blocks: "블록",
      templates: "템플릿",
    },
    pages: {
      home: { title: "홈", description: "랜딩 페이지로 이동" },
      components: {
        title: "컴포넌트",
        description: "모든 컴포넌트 둘러보기",
      },
      blocks: {
        title: "블록",
        description: "페이지 섹션과 블록 둘러보기",
      },
      templates: { title: "템플릿", description: "템플릿 둘러보기" },
      tools: {
        title: "도구",
        description: "그림자, 그라디언트, 패턴, 색상 도구",
      },
      skills: { title: "스킬", description: "프런트엔드 UI용 에이전트 스킬" },
      playground: {
        title: "플레이그라운드",
        description: "컴포넌트를 커스터마이즈하고 코드 복사",
      },
      docs: { title: "문서", description: "문서 읽기" },
    },
  },
  footer: {
    siteFooter: "사이트 푸터",
    homeLink: "nyxui — 홈",
    tagline:
      "개발자를 위한 모던 컴포넌트, 블록, 템플릿. 복사하고, 붙여 넣고, 배포하세요.",
    builtBy: "제작",
    alsoBy: "Mihir의 다른 프로젝트:",
    socialLinks: "소셜 미디어 링크",
    groupLinks: "{title} 링크",
    copyright: "© {year} nyxui — Mihir Jaiswal. All rights reserved.",
    motto: "복사 · 붙여넣기 · 배포",
    viewAll: "전체 보기",
    groups: {
      components: "컴포넌트",
      blocks: "블록",
      library: "라이브러리",
      categories: "카테고리",
    },
    blocks: {
      hero: "히어로 섹션",
      navigation: "내비게이션",
      feature: "기능 소개 섹션",
      bento: "벤토 그리드",
      interactions: "인터랙션",
      logoCloud: "로고 클라우드",
      mockups: "목업",
      pricing: "가격표",
      footer: "푸터",
    },
    library: {
      components: "컴포넌트",
      blocks: "블록",
      templates: "템플릿",
      playground: "플레이그라운드",
      skills: "에이전트 스킬",
      tools: "디자인 도구",
      categories: "카테고리",
      docs: "문서",
      pro: "Pro",
      designEngineering: "디자인 엔지니어링",
      sponsor: "후원",
    },
    categories: {
      cards: "카드",
      animation: "애니메이션",
      typography: "타이포그래피",
      interactive: "인터랙티브",
      effects: "이펙트",
      loaders: "로더",
      logos: "로고",
      backgrounds: "배경",
      media: "미디어",
    },
  },
  proUpsell: {
    close: "닫기",
    title: "Nyx UI Pro로 더 빠르게 만드세요",
    description:
      "프리미엄 블록, 템플릿, 패턴. 복사하고, 붙여 넣고, 배포하세요.",
    explore: "Pro 살펴보기",
  },
  proCta: {
    title: "nyxui Pro로 더 빠르게 배포하세요",
    description:
      "프리미엄 블록, 페이지 템플릿, 프로덕션용 섹션 — 복사하고, 붙여 넣고, 배포하세요.",
    button: "평생 이용권 받기",
    note: "한 번 결제 · 구독 없음",
  },
  errorBoundary: {
    title: "문제가 발생했습니다",
    fallbackMessage: "예기치 않은 오류가 발생했습니다",
    reset: "다시 시도",
  },
  notFound: {
    metaTitle: "페이지를 찾을 수 없습니다",
    title: "페이지를 찾을 수 없습니다",
    description:
      "링크가 깨졌거나 페이지가 이동되었습니다. 아래 페이지를 대신 둘러보세요.",
    backHome: "홈으로 돌아가기",
    destinations: {
      components: {
        label: "컴포넌트 둘러보기",
        hint: "40개 이상의 애니메이션 React 컴포넌트",
      },
      blocks: {
        label: "블록 둘러보기",
        hint: "히어로 섹션, 벤토, 내비게이션",
      },
      playground: {
        label: "플레이그라운드 열기",
        hint: "props를 바꿔 가며 컴포넌트를 바로 테스트",
      },
      docs: {
        label: "문서 읽기",
        hint: "설치하고, 커스터마이즈하고, 배포하기",
      },
    },
  },
  meta: {
    title: "Nyx UI — 애니메이션 React 컴포넌트 라이브러리",
    description:
      "Nyx UI로 멋진 랜딩 페이지와 웹 앱을 만드세요. Motion 기반의 부드러운 애니메이션을 갖춘 40개 이상의 React + Tailwind 컴포넌트와 템플릿을 제공합니다.",
    ogDescription:
      "Next.js를 위한 가장 풍부한 React UI 라이브러리. Tailwind CSS와 Motion으로 만든 40개 이상의 모던 컴포넌트로 지금 바로 아름다운 인터페이스를 만들어 보세요.",
    twitterDescription:
      "Tailwind CSS와 Motion으로 만든 40개 이상의 모던 React 컴포넌트. 모던 Next.js 애플리케이션을 위한 최고의 UI 라이브러리입니다.",
  },
};
