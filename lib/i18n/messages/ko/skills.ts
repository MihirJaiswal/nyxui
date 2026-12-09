import type { Messages } from "../index";

export const skills: Messages["skills"] = {
  index: {
    meta: {
      title:
        "Claude Code & AI 에이전트를 위한 UI 스킬 (SKILL.md {total}개, 무료 {freeCount}개)",
      description:
        "Claude Code, Grok Build, Codex가 완성도 높은 프런트엔드 UI를 디자인하도록 가르치는 UI 스킬 {total}개: 모션, 글래스모피즘, 다크 모드, 타이포그래피, 폼 등. 무료 {freeCount}개, 한 줄로 설치.",
    },
    listItemName: "{title} 스킬",
    hero: {
      eyebrow: "AI 에이전트를 위한 UI 스킬",
      titleLead: "UI 스킬로 에이전트에게",
      titleAccent: "안목을.",
      intro:
        "작업에 필요할 때 코딩 에이전트가 불러오는 UI 스킬 {count}개: 모션, 글래스모피즘, 다크 모드, 타이포그래피, 색상, 레이아웃, 폼 등, 모두 라이브 데모가 함께 있습니다. {freeCount}개는 지금 바로 무료로 설치할 수 있고, 나머지는 Nyx UI Pro에 포함됩니다. 명령어 한 줄이면 에이전트가 더 이상 뻔한 기본 UI를 만들지 않습니다.",
    },
    howItWorks: {
      heading: "스킬의 작동 방식",
      p1Before: "스킬은 ",
      p1After:
        " 파일이 들어 있는 폴더입니다. 맨 위의 짧은 설명이 에이전트에게 언제 사용할지 알려 주고, 본문은 그때만 로드되므로 필요해지기 전까지는 비용이 전혀 들지 않습니다.",
      p2Before: "Claude Code는 프로젝트의 ",
      p2Middle: " 또는 모든 프로젝트에 적용되는 ",
      p2AfterPersonal:
        "에서 스킬을 불러옵니다. 다른 에이전트도 같은 파일을 일반 지침으로 읽을 수 있습니다. Grok Build나 ",
      p2End: "에 붙여 넣으세요.",
    },
    faqHeading: "자주 묻는 질문",
    faq: {
      whatAreUiSkills: {
        question: "UI 스킬이란 무엇인가요?",
        answer:
          "UI 스킬은 AI 코딩 에이전트에게 인터페이스를 제대로 디자인하고 만드는 법을 가르치는 SKILL.md 파일입니다. 정확한 모션 타이밍, 명암비, 그림자 레이어, 레이아웃 규칙, before/after 코드가 담겨 있습니다. 하나만 설치해도 에이전트가 UI를 만들 때마다 적용합니다.",
      },
      whatAreClaudeSkills: {
        question: "Claude Code 스킬이란 무엇인가요?",
        answer:
          "스킬은 SKILL.md 파일이 들어 있는 폴더입니다. 에이전트에게 언제 사용할지 알려 주는 짧은 설명과, 작업이 일치할 때만 불러오는 지침으로 이루어져 있습니다. Claude Code는 프로젝트의 .claude/skills 또는 모든 프로젝트에 적용되는 ~/.claude/skills에서 스킬을 불러옵니다.",
      },
      howToInstall: {
        question: "스킬은 어떻게 설치하나요?",
        answer:
          "아무 스킬이나 열어 한 줄짜리 명령어를 복사하세요. 예: curl -fsSL nyxui.com/i/glassmorphism | sh. 이 명령은 .claude/skills/<name>/SKILL.md 파일을 만들고, 다음에 해당 작업이 필요할 때 에이전트가 이를 사용합니다.",
      },
      otherAgents: {
        question: "이 스킬은 Grok Build, Codex, Windsurf에서도 동작하나요?",
        answer:
          "네. 각 스킬은 순수 Markdown 파일입니다. Claude Code는 기본으로 불러오고, 다른 코딩 에이전트는 자체 규칙 파일이나 AGENTS.md를 통해 같은 파일을 읽을 수 있습니다.",
      },
      whichFree: {
        question: "어떤 스킬이 무료인가요?",
        answer:
          "{freeCount}개 스킬은 계정 없이 무료로 읽고 설치할 수 있습니다: {list}. 나머지는 Nyx UI Pro에 포함됩니다.",
      },
      difference: {
        question: "일반 프롬프트나 규칙 파일과 무엇이 다른가요?",
        answer:
          "각 스킬은 구체적입니다. 정확한 지속 시간, 이징 커브, 명암비, 그림자 레이어, before/after 코드는 물론, 에이전트가 작업을 마치기 전에 점검하는 체크리스트까지 담겨 있습니다. 모든 스킬에 결과물을 보여 주는 라이브 데모가 있습니다.",
      },
    },
    cta: {
      text: "스킬은 이미 그 원칙을 따르는 컴포넌트와 함께 쓸 때 가장 빛납니다.",
      button: "컴포넌트 둘러보기",
    },
  },

  gallery: {
    ariaLabel: "스킬",
    filterAriaLabel: "카테고리별 스킬 필터",
    filters: {
      all: "전체",
      free: "무료",
      motion: "모션",
      visual: "비주얼",
      productUi: "프로덕트 UI",
    },
    freeBadge: "무료",
    proBadge: "Pro 스킬",
  },

  detail: {
    notFoundTitle: "스킬을 찾을 수 없습니다",
    breadcrumb: {
      home: "Nyx UI",
      skills: "UI 스킬",
    },
    allSkills: "모든 스킬",
    eyebrow: "UI 스킬 {number}",
    freeBadge: "무료",
    proBadge: "Pro",
    whatsInside: "포함된 내용",
    faqHeading: "{title} 스킬 FAQ",
    relatedHeading: "관련 스킬",
    moreSkillsAriaLabel: "더 많은 스킬",
    previous: "이전",
    next: "다음",
  },

  seo: {
    nameWithUi: "{title} UI 스킬",
    nameWithoutUi: "{title} 스킬",
    titleFree: "Claude Code용 {name} (무료)",
    titlePro: "Claude Code & AI 에이전트용 {name}",
    descriptionTailFree: "라이브 데모가 포함된 무료 Claude Code 스킬.",
    descriptionTailPro: "라이브 데모가 포함된 Claude Code 스킬.",
    articleName: "{title} 스킬",
    faq: {
      whatQuestion: "{title} 스킬은 무엇을 하나요?",
      whenQuestion: "에이전트는 언제 {title} 스킬을 사용하나요?",
      installQuestion: "{title} 스킬은 어떻게 설치하나요?",
      installAnswerFree:
        "프로젝트에서 {command} 명령을 실행하세요. 파일이 {path}에 저장되고, 작업이 일치할 때마다 Claude Code가 자동으로 불러옵니다. 모든 프로젝트에 설치하려면 sh 뒤에 -s -- -g를 붙이세요.",
      installAnswerPro:
        "Nyx UI Pro 이메일로 로그인한 뒤 이 페이지에서 한 줄짜리 설치 명령어를 복사하세요. 파일이 {path}에 저장되고, 작업이 일치할 때마다 Claude Code가 자동으로 불러옵니다.",
      agentsQuestion:
        "Grok Build, Codex 등 다른 코딩 에이전트에서도 동작하나요?",
      agentsAnswer:
        "네. 스킬은 순수 Markdown 파일입니다. Claude Code는 .claude/skills에서 기본으로 읽고, 다른 에이전트는 자체 규칙 파일이나 AGENTS.md를 통해 같은 파일을 사용할 수 있습니다.",
      freeQuestion: "{title} 스킬은 무료인가요?",
      freeAnswerFree:
        "네. 계정 없이 무료로 읽고, 복사하고, 설치할 수 있습니다.",
      freeAnswerPro:
        "Nyx UI Pro에 포함된 스킬입니다. Pro를 구매하면 에이전트 스킬 {total}개 전체와 Pro 컴포넌트, 블록이 모두 열립니다. 일부 스킬은 무료로 체험할 수 있습니다.",
    },
  },

  install: {
    scopes: {
      project: {
        label: "프로젝트",
        hint: "커밋하면 팀 전체가 함께 사용합니다.",
      },
      personal: {
        label: "개인",
        hint: "이 컴퓨터의 모든 프로젝트에서 사용할 수 있습니다.",
      },
    },
    scopeAriaLabel: "설치 범위",
    savesTo: "{path}에 저장합니다.",
    copyFileAriaLabel: "SKILL.md 내용 복사",
    copyFileTitle: "SKILL.md 복사",
    downloadAriaLabel: "SKILL.md 다운로드",
    downloadTitle: "SKILL.md 다운로드",
    proOnly: "Pro 전용",
    copyCommandAriaLabel: "설치 명령어 복사",
    copyCommandTitle: "설치 명령어 복사",
    tokenExpiryTitle: "복사 후 10분 동안 유효합니다",
    proButton: "Pro",
    loadFailed: "설치 명령어를 불러오지 못했습니다.",
    noPlan: "{email} 계정에 활성화된 플랜이 없습니다.",
    includedWithPro: "Nyx UI Pro에 포함되어 있습니다.",
    tryAgain: "다시 시도",
    getPro: "Pro 구매",
  },

  body: {
    loading: "스킬 불러오는 중",
    loadError: "스킬을 불러오지 못했습니다.",
    tryAgain: "다시 시도",
    lockedTitle: "전체 스킬은 Pro에 포함되어 있습니다",
    lockedNoPlan:
      "{email} 계정에 활성화된 플랜이 없습니다. 이 이메일로 구매하면 여기서 바로 스킬이 열립니다.",
    lockedSignedOut:
      "규칙, 수치, before/after 예시로 구성된 {sections}개 섹션과 에이전트용 한 줄 설치 명령어가 포함되어 있습니다.",
    getPro: "Nyx UI Pro 구매",
    signIn: "이미 Pro가 있으신가요? 로그인",
  },

  toc: {
    heading: "이 페이지의 내용",
  },

  example: {
    eyebrow: "라이브 데모",
    headingCompare: "차이를 확인하세요",
    headingShowcase: "직접 확인하세요",
    pause: "일시정지",
    play: "재생",
    resetZoom: "확대 초기화",
    zoomEdge: "가장자리 확대",
    withoutSkill: "스킬 미적용",
    withSkill: "스킬 적용",
  },

  ogImage: {
    brand: "Nyx UI · 에이전트 스킬",
    fallbackTitle: "에이전트 스킬",
    fallbackSummary: "코딩 에이전트를 위한 프런트엔드 장인 정신.",
    freeBadge: "무료 스킬",
    proBadge: "★ Pro 스킬",
  },
};
