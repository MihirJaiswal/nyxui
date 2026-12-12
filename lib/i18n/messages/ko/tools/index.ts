/** Korean strings for the /tools area. See ../../en/tools/index.ts. */
import type { Messages } from "../../index";
import { backgroundPatterns } from "./background-patterns";
import { clipPaths } from "./clip-paths";
import { colorLab } from "./color-lab";
import { glass } from "./glass";
import { meshGradients } from "./mesh-gradients";
import { shadows } from "./shadows";
import { svgLineDraw } from "./svg-line-draw";

export const tools: Messages["tools"] = {
  index: {
    meta: {
      title: "무료 CSS 생성기 & 디자인 도구: 그림자, 그라디언트",
      description:
        "무료 CSS 생성기 {count}종: 박스 그림자, 메시 그라디언트, 배경 패턴, clip-path, SVG 선 애니메이션, 색상 변환기. CSS, Tailwind, React 코드를 복사하세요.",
    },
    listItemName: "{title} 도구",
    hero: {
      h1: "무료 CSS 생성기 & 디자인 도구",
      titleLead: "UI의 디테일을 완성하는",
      titleAccent: "작은 도구들.",
      intro:
        "그림자, 그라디언트, 패턴, 도형, 선, 색상을 위한 무료 브라우저 도구 {count}종. 눈으로 보며 조정한 뒤 바로 쓸 수 있는 CSS, Tailwind, React를 복사하세요. 설치할 것도 없고 데이터는 브라우저 밖으로 나가지 않습니다.",
    },
    open: "도구 열기",
    faqHeading: "자주 묻는 질문",
    faq: {
      free: {
        question: "이 도구들은 무료인가요?",
        answer:
          "네. 이 페이지의 모든 도구는 무료이고 계정이 필요 없으며 전부 브라우저 안에서 실행됩니다. 도구에 불러온 이미지는 기기 밖으로 나가지 않습니다.",
      },
      output: {
        question: "도구는 어떤 코드를 내보내나요?",
        answer:
          "모든 도구는 순수 CSS를, 어울리는 경우 Tailwind 클래스를, 애니메이션 도구는 작은 React 컴포넌트를 내보냅니다. 프로젝트에 그대로 붙여 넣으면 되고 런타임 라이브러리를 설치할 필요가 없습니다.",
      },
      saved: {
        question: "저장한 그림자, 도형, 경로는 어디에 보관되나요?",
        answer:
          "브라우저의 로컬 저장소에 보관됩니다. 직접 삭제하거나 사이트 데이터를 지우기 전까지 이 기기의 이 브라우저에 남아 있습니다.",
      },
      nyxui: {
        question: "도구와 Nyx UI 컴포넌트는 어떤 관계인가요?",
        answer:
          "컴포넌트가 사용하는 것과 같은 재료, 즉 겹친 그림자, 그라디언트, 마스크, 모션을 만듭니다. 컴포넌트의 모양을 다듬을 때도, 단독으로도 쓸 수 있습니다.",
      },
    },
    cta: {
      text: "원시 CSS 대신 완성된 애니메이션 컴포넌트가 필요하신가요?",
      button: "컴포넌트 보기",
    },
  },
  detail: {
    breadcrumb: "도구",
    moreTools: "다른 도구",
    allTools: "모든 도구",
    notFoundTitle: "도구를 찾을 수 없습니다",
    howToHeading: "사용 방법",
    featuresHeading: "제공 기능",
    faqHeading: "자주 묻는 질문",
    relatedHeading: "관련 컴포넌트",
  },
  shared: {
    collapse: "섹션 접기",
    expand: "섹션 펼치기",
    showMore: "모두 보기",
    showLess: "접기",
    lines: "{count}줄",
    controls: "컨트롤",
    preview: "미리보기",
    presets: "프리셋",
    code: "코드",
    copy: "복사",
    copyCode: "코드 복사",
    copied: "클립보드에 복사했습니다",
    copyFailed: "복사하지 못했습니다. 코드를 선택해 직접 복사하세요.",
    reset: "초기화",
    randomize: "무작위",
    save: "저장",
    saved: "저장됨",
    delete: "삭제",
    cancel: "취소",
    name: "이름",
    untitled: "제목 없음",
    undo: "실행 취소",
    redo: "다시 실행",
    clear: "지우기",
    download: "다운로드",
    upload: "이미지 업로드",
    color: "색상",
    colors: "색상",
    opacity: "불투명도",
    size: "크기",
    angle: "각도",
    add: "추가",
    remove: "제거",
    stage: {
      label: "스테이지 배경",
      light: "라이트",
      dark: "다크",
    },
    picker: {
      saturation: "채도와 밝기",
      hue: "색조",
      alpha: "알파",
      hex: "Hex 또는 CSS 색상",
      eyedropper: "화면에서 색상 선택",
    },
    empty: "아직 저장된 항목이 없습니다",
    reducedMotion: "시스템에서 동작 줄이기를 요청해 애니메이션을 멈췄습니다.",
  },
  shadows,
  meshGradients,
  backgroundPatterns,
  clipPaths,
  svgLineDraw,
  colorLab,
  glass,
};
