import type { Messages } from "../index";

export const landing: Messages["landing"] = {
  hero: {
    titleLine1: "살아 숨 쉬는",
    titleLine2: "인터페이스를",
    titleAccent: "만드세요.",
    description:
      "Next.js를 위한 오픈 소스 React 컴포넌트 라이브러리. Tailwind로 스타일링한 애니메이션 컴포넌트를 제공합니다.",
    allComponents: "모든 컴포넌트",
  },
  compass: {
    ariaLabel: "곡선형 컴포넌트 컴퍼스. 드래그해서 돌리며 둘러보세요.",
    previewAlt: "{name} 미리보기",
  },
  featureGrid: {
    openSource: "오픈 소스, 무료로 사용 가능",
    tryIt: "한번 써 보세요",
    typeSafe: "타입 안전, 커스터마이즈 가능, 사용하기 쉬움",
    copyInstallCommand: "설치 명령어 복사",
  },
  sponsor: {
    sponsoredBy: "후원",
    becomeSponsor: "후원사 되기",
    yourLogo: "귀사 로고",
  },
  bento: {
    ariaLabel: "추천 컴포넌트 쇼케이스",
    eyebrow: "컴포넌트 컬렉션",
    titleLine1: "디자인은 기본.",
    titleLine2: "완성은",
    titleAccent: "디테일.",
    description:
      "촉감 있는 컨트롤부터 시네마틱한 이펙트까지, 모든 컴포넌트는 개성을 잃지 않고 그대로 복사하고, 다듬고, 배포할 수 있게 만들어졌습니다.",
    glitchButton: "배포하기",
    pointerHeadline: "멋진 UI를 만드세요.",
    terminal: {
      steps: [
        "Nyx 레지스트리에 연결하는 중…",
        "keyboard 컴포넌트 확인 중…",
        "의존성 설치 중…",
        "컴포넌트 파일 작성 중…",
        "import 업데이트 중…",
      ],
      finalMessage: "Keyboard 추가 완료. 이제 커스터마이즈하세요.",
    },
  },
  playground: {
    eyebrow: "Nyx 플레이그라운드",
    titleLine1: "전시장이 아닌,",
    titleLine2: "직접 만지는",
    titleAccent: "놀이터.",
    description:
      "아무 컴포넌트나 골라 props를 조정하고, 모든 상태를 테스트하고, 캔버스를 떠나지 않은 채 프로덕션용 코드를 복사하세요.",
    cta: "플레이그라운드 열기",
  },
  blocks: {
    ariaLabel: "블록 쇼케이스",
    eyebrow: "블록",
    titleLine1: "멋진 섹션,",
    titleLine2: "디자인은 이미",
    titleAccent: "끝났습니다.",
    description:
      "히어로, 푸터, 벤토 그리드, 로고 클라우드 등 — 프로덕션에 맞춰 다듬은 전체 너비 섹션을 Nyx UI Pro에서만 만나 보세요.",
    showMore: "블록 더 보기",
  },
  features: {
    ariaLabel: "Nyx UI 기능",
    eyebrow: "디자인 엔지니어링",
    title: "유용함과 아름다움을",
    titleAccent: "한 번에.",
    description:
      "모든 컴포넌트는 디자인과 엔지니어링을 함께 거칩니다. 간격, 모션, 상태를 배포 전에 하나하나 손으로 다듬습니다.",
    cta: "전체 이야기 읽기",
    tiledImageAriaLabel:
      "디자인 엔지니어링으로 만든 컴포넌트의 인터랙티브 미리보기 그리드. 마우스를 올리면 흐려지고, 탭하거나 클릭하면 타일 색이 반전됩니다.",
    tileLabel: "타일 {number}",
    deployVisualAriaLabel:
      "측정 가이드를 따라 컴포넌트를 정밀하게 배치하는 모습을 보여 주는 캔버스.",
  },
  faq: {
    ariaLabel: "자주 묻는 질문",
    titleLine1: "자주 묻는",
    titleAccent: "질문.",
    description: "Nyx UI에 대해 자주 받는 질문에 짧게 답합니다.",
    whatIs: {
      q: "Nyx UI는 무엇인가요?",
      a: "Nyx UI는 Next.js를 위해 만든 오픈 소스 React 컴포넌트 레지스트리입니다. Tailwind CSS로 스타일링하고 Motion으로 애니메이션을 넣은, 커스터마이즈 가능하고 접근성을 갖춘 UI 컴포넌트 컬렉션으로 계속 늘어나고 있습니다. shadcn/ui 컴포넌트를 가져올 때와 똑같이 프로젝트에 복사해서 사용합니다.",
    },
    isFree: {
      q: "Nyx UI는 무료인가요?",
      a: "네. 현재 40개 이상의 컴포넌트와 플레이그라운드, 문서, 카테고리 페이지로 구성된 핵심 레지스트리는 오픈 소스이며 무료로 사용할 수 있습니다. 별도의 Nyx UI Pro 티어는 프리미엄 블록, 섹션, 템플릿을 추가로 제공하지만, 무료 라이브러리만으로도 충분히 쓸 수 있습니다.",
    },
    shadcn: {
      q: "Nyx UI는 shadcn/ui와 호환되나요?",
      aBefore: "네. 모든 컴포넌트가 shadcn 레지스트리 형식으로 제공되므로",
      aAfter:
        "명령어 하나로 shadcn/ui를 이미 사용하는 어떤 프로젝트에도 설치됩니다 — 같은 규칙, 같은 파일 구조, 같은 CLI.",
    },
    install: {
      q: "Nyx UI 컴포넌트는 어떻게 설치하나요?",
      a: "문서에서 컴포넌트를 고르고, 한 줄짜리 shadcn 명령어를 복사해 프로젝트에서 실행하세요. 컴포넌트 소스는 직접 소유하고 수정할 수 있는 순수 React + Tailwind 파일로 저장소에 들어오며, Nyx UI 자체에 대한 런타임 의존성은 없습니다.",
    },
    frameworks: {
      q: "Nyx UI는 Next.js, React, TypeScript에서 동작하나요?",
      a: "세 가지 모두 됩니다. 컴포넌트는 React 18+ 기반 TypeScript로 작성되었고 Next.js App Router에 맞춰 설계되었지만, 결국 순수 React 컴포넌트이므로 Tailwind CSS와 클라이언트 컴포넌트를 지원하는 Vite, Remix 등 어떤 React 환경에서도 동작합니다.",
    },
    commercial: {
      q: "Nyx UI를 상업용 프로젝트에 사용할 수 있나요?",
      a: "네. 무료 컴포넌트는 개인 및 상업용 프로젝트에 자유롭게 복사해 쓸 수 있습니다. Nyx UI Pro는 한 번 구매로 개인 및 상업용 프로젝트에 무제한으로 사용할 수 있으며, 유일한 제한은 컴포넌트를 재포장해 경쟁 라이브러리로 재판매할 수 없다는 점입니다.",
    },
  },
  cta: {
    titleLine1: "프리미엄 블록, 이제",
    titleLine2: "Nyx UI",
    titleAccent: "pro",
    titleEnd: "로.",
    button: "전체 이용권 받기",
    card: {
      fetched: "레지스트리에서 glow-card 가져옴",
      added: "magnetic-button 추가됨",
      upToDate: "의존성 최신 상태",
      installedLabel: "설치됨:",
      installedValue: "2.1초 만에 컴포넌트 3개",
    },
  },
};
