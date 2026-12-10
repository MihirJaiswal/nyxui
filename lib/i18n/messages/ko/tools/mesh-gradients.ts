/** Korean strings for the meshGradients tool. See ../../en/tools/mesh-gradients.ts. */
import type { Messages } from "../../index";

export const meshGradients: Messages["tools"]["meshGradients"] = {
  meta: {
    title: "메시 그라디언트",
    h1: "메시 그라디언트 생성기",
    summary: "색상 점을 드래그해 부드럽게 움직이는 메시 그라디언트를 만드세요.",
    seoTitle: "메시 그라디언트 생성기: 애니메이션 배경, CSS, React",
    seoDescription:
      "색상 점을 드래그해 메시 그라디언트를 만들고 왜곡과 그레인을 더하세요. CSS, Tailwind, PNG 또는 WebGL로 움직이는 React 컴포넌트로 무료로 내보낼 수 있습니다.",
  },
  seo: {
    howTo: [
      "프리셋을 고르거나 '무작위'를 눌러 새 팔레트를 만드세요.",
      "미리보기에서 색상 점을 드래그해 배치하세요. 점을 선택하면 색상과 반경을 바꿀 수 있고, 최대 6개까지 추가할 수 있습니다.",
      "모션(속도, 왜곡, 노이즈 크기)과 질감(그레인, 부드러움)을 조정하세요.",
      "CSS, Tailwind, React 코드를 복사하거나 PNG를 다운로드하세요.",
    ],
    features: [
      "WebGL 셰이더로 그라디언트를 움직이는, 추가 패키지가 필요 없는 독립형 React 컴포넌트",
      "radial-gradient 배경을 겹쳐 만든 정적인 CSS 및 Tailwind 출력",
      "현재 프레임을 PNG로 다운로드",
      "색상과 반경을 각각 정할 수 있는 드래그 가능한 색상 점 3~6개",
      "거칠고 자연스러운 느낌을 주는 그레인, 왜곡, 부드러움 조절",
      "프리셋 12개와 무작위 생성. 동작 줄이기 설정에서는 애니메이션이 멈춘 상태로 유지됩니다",
    ],
    explainer: {
      title: "메시 그라디언트란?",
      body: [
        "메시 그라디언트는 화면 곳곳의 점에 놓인 여러 색을 서로 섞는 그라디언트입니다. 선형 그라디언트는 한 직선을 따라, 원형 그라디언트는 한 중심에서 바깥으로 색이 바뀌기 때문에 메시처럼 부드럽고 고르지 않은 색 영역을 만들 수 없습니다. 이 도구에서는 각 점이 색상과 반경을 가지며, 색이 서로 그리고 기본 색상과 자연스럽게 섞입니다.",
        "CSS에는 메시 그라디언트 기능이 없지만, 배경색 위에 radial-gradient()를 여러 겹 쌓고 각각을 한 점에 두어 투명하게 사라지도록 하면 비슷하게 만들 수 있습니다. CSS와 Tailwind 출력이 바로 이 방식이며 결과는 정적입니다.",
        "부드러운 움직임, 노이즈 기반 왜곡, 필름 그레인은 픽셀마다 계산해야 하므로 GPU에 적합합니다. React 출력은 작은 WebGL 프래그먼트 셰이더로 그라디언트를 그리고, 화면 밖에서는 멈추며, 동작 줄이기를 선호하는 사용자에게는 정지 상태로 보여 줍니다.",
      ],
    },
    faq: [
      {
        q: "CSS로 메시 그라디언트를 만들려면 어떻게 하나요?",
        a: "background-color 위에 radial-gradient() 배경을 여러 개 겹치고, 각각을 at x% y%로 배치해 투명으로 사라지게 하세요. 여기서 점을 배치한 뒤 CSS 탭을 복사하면 그 조합을 바로 붙여 넣을 수 있습니다.",
      },
      {
        q: "React에 애니메이션 그라디언트 배경을 넣으려면 어떻게 하나요?",
        a: "React 탭의 코드를 컴포넌트 파일로 저장하고, 콘텐츠 뒤에 <MeshGradient />를 렌더링한 뒤 className이나 style로 크기를 지정하세요. WebGL로 canvas에 그리며, 색상과 설정이 기본 props로 들어 있어 추가 패키지가 필요 없습니다.",
      },
      {
        q: "CSS 버전도 움직이나요?",
        a: "아니요. CSS와 Tailwind 출력은 현재 배치를 정적으로 근사한 것입니다. 움직임, 왜곡, 그레인은 React 컴포넌트가 필요하며, 그레인이 들어간 정지 이미지는 PNG로 다운로드하세요.",
      },
      {
        q: "그레인 그라디언트는 어떻게 만드나요?",
        a: "질감의 '그레인' 슬라이더를 올리세요. 그레인은 셰이더가 그리므로 React 컴포넌트와 PNG에는 나타나지만 CSS 출력에는 포함되지 않습니다.",
      },
      {
        q: "브라우저에서 WebGL을 사용할 수 없으면 어떻게 되나요?",
        a: "이 페이지의 미리보기는 정적인 CSS 버전으로 바뀝니다. 내보낸 컴포넌트는 기본 색상만 표시하므로, 단독으로도 어울리는 기본 색상을 고르세요.",
      },
      {
        q: "이 메시 그라디언트 생성기는 무료인가요?",
        a: "네. 무료이며 계정이 필요 없고 모두 브라우저 안에서 실행됩니다. 현재 그라디언트는 이 기기의 로컬 스토리지에 저장됩니다.",
      },
    ],
  },
  hint: "점을 드래그해 색을 옮기세요. 점을 선택하면 편집할 수 있고, 방향키로 미세 조정할 수 있습니다.",
  base: "기본 색상",
  points: "점",
  point: "점 {n}",
  selectPoint: "점 {n} 선택",
  handle:
    "점 {n}, 왼쪽에서 {x}%, 위에서 {y}%. 방향키로 이동하고 Delete 키로 삭제합니다.",
  addPoint: "점 추가",
  removePoint: "점 {n} 삭제",
  limits: "점 {min}~{max}개",
  selected: "선택한 점",
  radius: "반경",
  motion: "모션",
  animate: "애니메이션",
  speed: "속도",
  warp: "왜곡",
  noiseScale: "노이즈 크기",
  texture: "질감",
  grain: "그레인",
  softness: "부드러움",
  play: "재생",
  pause: "일시정지",
  downloadPng: "PNG 다운로드",
  downloadFailed: "PNG를 만들 수 없습니다.",
  fallback: "WebGL을 사용할 수 없어 정적 CSS 버전을 표시합니다.",
  applyPreset: "프리셋 {name} 적용",
  codeNote:
    "CSS와 Tailwind 출력은 정적인 근사치입니다. 움직임, 왜곡, 그레인은 React 컴포넌트가 필요합니다.",
  tabCss: "CSS",
  tabTailwind: "Tailwind",
  tabReact: "React",
};
