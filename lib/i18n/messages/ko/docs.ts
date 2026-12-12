import type { Messages } from "../index";

export const docs: Messages["docs"] = {
  meta: {
    components: {
      title: "React UI 컴포넌트",
      description:
        "{count}개의 프리미엄 React UI 컴포넌트를 둘러보세요. TypeScript, Tailwind CSS & Motion으로 만들었습니다. Nyx UI 컴포넌트 라이브러리로 복사하고, 붙여 넣고, 더 빠르게 배포하세요.",
      jsonLdName: "Nyx UI 컴포넌트",
      jsonLdDescription:
        "Next.js 애플리케이션을 위한 {count}개의 React UI 컴포넌트",
      jsonLdListName: "React 컴포넌트",
    },
    blocks: {
      title: "React UI 블록",
      description:
        "{count}개의 모던 React UI 블록을 둘러보세요. 히어로, 푸터, CTA 등 완성된 섹션을 제공합니다. TypeScript, Tailwind CSS & Motion으로 만들었습니다.",
      jsonLdName: "Nyx UI 블록",
      jsonLdDescription:
        "Next.js 애플리케이션을 위한 {count}개의 React UI 섹션 블록",
      jsonLdListName: "React 섹션 블록",
    },
    componentPage: {
      notFoundTitle: "컴포넌트를 찾을 수 없습니다",
      notFoundDescription: "요청한 컴포넌트를 찾을 수 없습니다.",
      title: "{title} 컴포넌트 - React & Next.js",
      fallbackDescription:
        "React 및 Next.js 애플리케이션을 위한 {title} 컴포넌트.",
      descriptionSuffix:
        "Tailwind CSS, TypeScript, Motion으로 만들었습니다. Nyx UI 컴포넌트 라이브러리의 일부로, 무료로 사용할 수 있고 커스터마이즈가 쉬우며 접근성을 갖췄습니다.",
      ogTitle: "{title} - React 컴포넌트 | Nyx UI",
    },
    templatePage: {
      notFoundTitle: "템플릿을 찾을 수 없습니다",
      notFoundDescription: "요청한 템플릿을 찾을 수 없습니다.",
      title: "{title} 템플릿 - React & Next.js",
      fallbackDescription:
        "React 및 Next.js 애플리케이션을 위한 {title} 템플릿.",
      descriptionSuffix:
        "Tailwind CSS, TypeScript, Motion으로 만들었습니다. Nyx UI 라이브러리의 전문가용 템플릿으로, 무료로 사용할 수 있고 커스터마이즈가 쉬우며 프로덕션에 바로 쓸 수 있습니다.",
      ogTitle: "{title} - React 템플릿 | Nyx UI",
      ogSiteName: "Nyx UI 템플릿",
    },
    blockPage: {
      notFoundTitle: "블록을 찾을 수 없습니다",
      title: "{title} - Nyx UI 블록",
    },
    category: {
      fallbackCategory: "카테고리",
      title: "{category} 컴포넌트",
      description:
        "Nyx UI의 {category} React UI 컴포넌트를 살펴보세요. Next.js 애플리케이션을 위해 TypeScript, Tailwind CSS, Motion으로 만들었습니다.",
      fallbackDescription:
        "Nyx UI의 React UI 컴포넌트를 카테고리별로 둘러보세요.",
    },
    blockCategory: {
      title: "{category} 블록",
      description:
        "Nyx UI의 {category} React UI 블록을 살펴보세요. Next.js 애플리케이션을 위해 TypeScript, Tailwind CSS, Motion으로 만들었습니다.",
    },
    docs: {
      title: "문서",
      description:
        "Nyx UI 공식 문서 - 모던 Next.js 애플리케이션을 위해 Tailwind CSS, Motion, TypeScript로 만든 반응형, 접근성 높은 프리미엄 React 컴포넌트 컬렉션입니다.",
      ogSiteName: "Nyx UI 문서",
      ogTitle: "Nyx UI - Next.js를 위한 아름다운 React 컴포넌트",
      ogDescription:
        "Tailwind CSS, Motion, TypeScript로 만든 Next.js용 모던 UI 컴포넌트. 멋진 사용자 인터페이스를 손쉽게 만드세요.",
      ogImageAlt: "Nyx UI 컴포넌트 라이브러리 미리보기",
      twitterTitle: "Nyx UI - 모던 React 컴포넌트 라이브러리",
      twitterDescription:
        "Tailwind CSS, Motion, TypeScript로 만든 Next.js용 아름다운 UI 컴포넌트를 만나 보세요.",
    },
    playground: {
      title: "컴포넌트 플레이그라운드",
      description:
        "React 컴포넌트를 커스터마이즈하고 편집하는 인터랙티브 플레이그라운드. 실시간 미리보기와 코드 생성을 제공합니다.",
      ogTitle: "Nyx UI 컴포넌트 플레이그라운드",
      ogDescription:
        "실시간 미리보기로 React 컴포넌트를 커스터마이즈하고 편집하는 인터랙티브 플레이그라운드.",
      ogImageAlt: "Nyx UI 컴포넌트 플레이그라운드",
      twitterDescription:
        "실시간 미리보기로 React 컴포넌트를 커스터마이즈하는 인터랙티브 플레이그라운드.",
    },
    designEngineering: {
      title: "디자인 엔지니어링",
      description:
        "디자인 엔지니어링이란 무엇이고 왜 중요한지, 그리고 Nyx UI가 어떻게 그 위에 만들어졌는지 소개합니다.",
      ogTitle: "Nyx UI의 디자인 엔지니어링",
      ogDescription:
        "디자인 엔지니어링이란 무엇이고 왜 중요한지, 그리고 모든 Nyx UI 컴포넌트에 어떻게 녹아 있는지 소개합니다.",
    },
  },

  breadcrumbs: {
    ariaLabel: "탐색 경로",
    components: "컴포넌트",
    blocks: "블록",
    templates: "템플릿",
  },

  componentPage: {
    openInPlayground: "플레이그라운드에서 열기",
  },

  templatePage: {
    liveDemo: "라이브 데모",
    sourceCode: "소스 코드",
    freeTag: "무료",
    download: "무료 다운로드",
    preview: "라이브 미리보기",
    pagesHeading: "페이지",
    featuresHeading: "포함된 기능",
    setupHeading: "설정",
    stackHeading: "사용 기술",
    ctaText:
      "Nyx UI 컴포넌트로 나만의 사이트로 만드세요. 애니메이션이 있고, 복사해 붙여넣을 수 있으며, 무료입니다.",
    ctaButton: "컴포넌트 보기",
  },

  category: {
    notFound: "카테고리를 찾을 수 없습니다.",
    countOne: "컴포넌트 {count}개",
    countOther: "컴포넌트 {count}개",
    noComponents: "이 카테고리에 컴포넌트가 없습니다.",
    noBlocks: "{category} 블록이 없습니다.",
  },

  docPageHeader: {
    by: "작성:",
    updated: "업데이트:",
    docs: "문서",
    apiReference: "API 레퍼런스",
  },

  toc: {
    onThisPage: "이 페이지의 내용",
    feedback: "피드백",
    reportIssue: "이슈 신고",
    requestComponent: "컴포넌트 요청",
  },

  related: {
    components: "관련 컴포넌트",
    blocks: "관련 블록",
  },

  sidebar: {
    gettingStarted: "시작하기",
    expand: "사이드바 펼치기",
    collapse: "사이드바 접기",
  },

  preview: {
    preview: "미리보기",
    code: "코드",
    replay: "다시 재생",
    fullScreen: "전체 화면",
    openFullScreen: "전체 화면으로 열기",
    moreOptions: "추가 옵션",
    loading: "불러오는 중...",
    pro: "Pro",
    openInV0: "v0에서 열기",
    notFoundBefore: "레지스트리에서 찾을 수 없는 컴포넌트:",
    notFoundAfter: "",
  },

  code: {
    copy: "복사",
    copied: "복사됨",
    files: "파일",
    viewCode: "코드 보기",
    expand: "펼치기",
    collapse: "접기",
    command: "명령어",
  },

  proBadge: {
    label: "Pro 블록",
    tooltip: "Pro 컴포넌트",
  },

  proGate: {
    title: "전체 라이브러리 잠금 해제",
    description:
      "모든 Pro 블록, 컴포넌트 & 일러스트레이션과 프로덕션용 Next.js + Tailwind 템플릿을 받으세요.",
    cta: "전체 이용권 받기",
    signIn: "이미 구매하셨나요? 로그인",
    noPlan:
      "{email} 계정에 아직 활성화된 플랜이 없습니다. 이 이메일로 구매하면 여기서 바로 코드가 열립니다.",
    loadError: "소스를 불러오지 못했습니다.",
    tryAgain: "다시 시도",
  },

  repoDownload: {
    error: "다운로드 중 오류가 발생했습니다. 다시 시도해 주세요.",
    downloading: "다운로드 중",
    freeDownload: "무료 다운로드",
    buyNow: "지금 구매",
  },

  designEngineering: {
    eyebrow: "디자인 엔지니어링",
    titleLine1: "디자인과 코드,",
    titleLead: "하나의",
    titleAccent: "분야.",
    intro:
      "가장 세심한 인터페이스는 왜 디자인과 코드를 모두 다루는 사람이 만드는지, 그리고 그 사고방식이 Nyx UI의 모든 컴포넌트를 어떻게 빚어내는지 이야기합니다.",
    sections: [
      {
        heading: "디자인 엔지니어링이란",
        body: [
          "디자인 엔지니어링은 한 사람이 목업과, 그것을 실제로 배포하는 코드를 모두 책임질 때 일어나는 일입니다. 디자인 엔지니어는 간격 스케일, 모션 커브, 상태 머신 같은 시스템 단위로 생각하고, UI를 그림으로 그려 다른 사람에게 넘기는 대신 직접 코드로 작성합니다.",
          "이 분야는 Figma가 끝나고 브라우저가 시작되는 지점에 있습니다. 예전에는 아무도 맡지 않던 영역이었습니다. 디자이너는 파일을 넘기고, 엔지니어는 기능을 배포했으며, 그 사이의 모든 것 — hover 상태, 이징, 다이얼로그가 자리를 잡는 방식 — 은 그때그때 티켓을 맡은 사람이 결정했습니다.",
          "직함은 새롭지만 일 자체는 새롭지 않습니다. 사람들은 UX 엔지니어링, 크리에이티브 개발, 프로토타이핑 같은 이름으로 수년간 이 일을 해 왔고, 대개 주목받지도 제대로 보상받지도 못했습니다. 디자인 엔지니어링이라는 이름이 생기면서 비로소 채용할 수 있을 만큼 이 일이 눈에 띄게 되었을 뿐입니다.",
        ],
      },
      {
        heading: "왜 중요한가",
        body: [
          "UI 부채의 대부분은 번역 부채입니다. 디자인은 24px의 간격과 메뉴가 열리는 특정한 느낌을 지정합니다. 그런데 핸드오프 과정 어딘가에서 그것은 mt-4와 기본 트윈이 됩니다. 화면 하나라면 버틸 수 있습니다. 제품 전체는 그렇지 않습니다.",
          "결정이 그것을 내린 사람에게서 멀어질수록, 결정의 더 많은 부분이 사라집니다. 디자인 엔지니어링은 그 거리를 0으로 줄입니다. 이징 커브를 고른 사람이 직접 트랜지션을 작성하므로, 프로덕션으로 가는 길에 무엇도 대충 근사치로 바뀌지 않습니다.",
          "속도 면에서도 이점이 있습니다. 실제 코드로 만든 프로토타입은 정적인 목업이 답할 수 없는 질문에 답합니다. 60fps에서도 느낌이 맞는지, 실제 데이터에서도 버티는지, 모션이 실제 콘텐츠를 만나도 살아남는지. 이렇게 프로토타이핑하는 팀은 진짜를 테스트하기 때문에 더 빨리 배웁니다.",
        ],
      },
      {
        heading: "Nyx UI는 어떻게 그 위에 만들어졌나",
        body: [
          "이 라이브러리의 모든 컴포넌트는 디자인과 개발을 함께 거칩니다. 컴포넌트를 앱에 복사하면, 그 결정들도 코드와 함께 따라옵니다.",
          "즉, 기본값으로 가득 찬 빈 캔버스에서 시작하는 것이 아닙니다. 작은 디테일은 이미 정리되어 있고 여러 상태가 맞물려 동작하는, 분명한 관점을 가진 컴포넌트를 받게 됩니다.",
          "물론 원하는 것은 무엇이든 바꿀 수 있습니다. 차이는 그 모든 결정을 직접 내릴 필요 없이, 의도를 담아 만든 무언가 위에서 시작한다는 점입니다. 이미 느낌이 좋은 것에서 출발해 나만의 것으로 만들면 됩니다.",
          "이것이 바로 이 라이브러리의 핵심 아이디어입니다. 디자인과 엔지니어링을 별개의 레이어로 다루지 않습니다. 모든 컴포넌트는 두 가지를 모두 염두에 두고 만들어지기 때문에, 보기에도 좋고 제대로 동작하며 실제 제품에서도 잘 작동합니다.",
        ],
      },
    ],
    footerCta: "디자인 엔지니어링을 실제로 확인하세요",
    browseComponents: "컴포넌트 둘러보기",
  },

  playground: {
    heading: "플레이그라운드",
    loading: "플레이그라운드 불러오는 중...",
    preview: "미리보기",
    code: "코드",
    props: "Props",
    loadingComponent: "컴포넌트 불러오는 중...",
    importMissingTitle: "컴포넌트 import 누락",
    importMissingBody:
      "{name}은(는) 등록되어 있지만 플레이그라운드 로더가 없습니다.",
    refresh: "컴포넌트 새로고침",
    fullCode: "전체 코드",
    codeVariant: "코드 형식",
    copyCode: "코드 복사",
    copied: "복사됨",
    searchComponents: "컴포넌트 검색...",
    componentsHeading: "컴포넌트",
    noComponents: "컴포넌트가 없습니다",
    copyLink: "플레이그라운드 링크 복사",
    resetAll: "모든 props 초기화",
    searchProps: "props 검색...",
    clearSearch: "검색어 지우기",
    resetProp: "{label} 초기화",
    noPropsMatch: "검색과 일치하는 props가 없습니다.",
    enabled: "켜짐",
    disabled: "꺼짐",
    classNamesPlaceholder: "예: text-rose-300 font-bold",
    enterValue: "{label} 입력...",
    colorN: "색상 {n}",
    colorValue: "색상 값",
    codeEditor: "코드 에디터",
    itemN: "항목 {n}",
    addItem: "항목 추가",
    nullHint: "null — 고급 JSON에서 편집",
    advancedJson: "고급 JSON",
    remove: "{label} 삭제",
    itemsOne: "항목 {count}개",
    itemsOther: "항목 {count}개",
    fieldsOne: "필드 {count}개",
    fieldsOther: "필드 {count}개",
    jsonMustBeContainer: "JSON 데이터는 객체 또는 배열이어야 합니다.",
    invalidJson: "잘못된 JSON",
  },
};
