/** Korean strings for the backgroundPatterns tool. See ../../en/tools/background-patterns.ts. */
import type { Messages } from "../../index";

export const backgroundPatterns: Messages["tools"]["backgroundPatterns"] = {
  meta: {
    title: "배경 패턴",
    h1: "CSS 배경 패턴 생성기",
    summary: "점, 격자, 줄무늬에 그라디언트와 페이드 마스크까지, 순수 CSS로.",
    seoTitle: "CSS 패턴 생성기: 점, 격자, 줄무늬 배경 만들기",
    seoDescription:
      "무료 CSS 배경 패턴 생성기. 점, 격자, 줄무늬, 체크무늬를 그라디언트와 페이드 마스크로 만들고 CSS, Tailwind 클래스, JSX로 복사하세요. 이미지는 필요 없습니다.",
  },
  seo: {
    howTo: [
      "점, 격자, 줄무늬, 체크무늬 등 패턴 종류를 고르거나 프리셋에서 시작하세요.",
      "셀 크기, 선 두께 또는 점 크기, 패턴 색상과 배경색을 설정하세요.",
      "필요하면 선형 또는 방사형 그라디언트를 추가해 패턴 위에 겹치거나 패턴 색을 입히세요.",
      "방사형 또는 선형 페이드 마스크를 추가하고, 패턴이 보일 위치를 고른 뒤 크기와 부드러움을 조절하세요.",
      "CSS, Tailwind, JSX 탭에서 코드를 복사하세요.",
    ],
    features: [
      "8가지 패턴: 점, 점 격자, 격자, 점선 격자, 줄무늬, 체크무늬, 플러스, 없음",
      "background-image, background-size, mask-image로 구성된 순수 CSS",
      "className에 바로 붙여 넣는 임의 값 기반 Tailwind v4 클래스",
      "패턴을 콘텐츠 뒤의 별도 레이어에 두는 JSX 컴포넌트",
      "모든 가장자리, 모서리, 중앙에 고정할 수 있는 방사형·선형 페이드 마스크",
      "바로 쓸 수 있는 프리셋, 이미지 파일 없이 CSS 그라디언트만으로 그리는 패턴",
    ],
    explainer: {
      title: "순수 CSS로 배경 패턴을 만드는 방법은?",
      body: [
        "CSS 배경 패턴은 그라디언트로 그린 작은 타일을 브라우저가 반복해 채운 것입니다. 색 경계가 뚜렷한 radial-gradient()는 점 하나를, 1~2픽셀 뒤에 색에서 transparent로 바뀌는 linear-gradient()는 선 하나를 그립니다. background-size를 셀 크기(예: 24px 24px)로 지정하면 타일이 요소 전체에 반복되어 점 하나는 점 격자가 되고, 수직으로 만나는 두 선은 격자가 됩니다. 줄무늬는 어떤 각도로든 스스로 반복되는 repeating-linear-gradient()로, 체크무늬는 conic-gradient()로 그릴 수 있습니다.",
        "background-image에는 여러 그라디언트를 쉼표로 겹칠 수 있고, 레이어마다 크기와 위치를 따로 지정할 수 있습니다. 격자, 플러스 기호, 색상 오버레이는 이렇게 조합됩니다. 패턴을 가장자리 쪽으로 흐려지게 하려면 불투명에서 투명으로 바뀌는 방사형 또는 선형 그라디언트를 mask-image에 지정하세요. 마스크가 불투명한 곳에서는 패턴이 보이고 투명한 곳에서는 사라집니다. 마스크는 요소의 자식까지 가리므로 패턴은 콘텐츠 뒤의 별도 레이어에 두세요.",
      ],
    },
    faq: [
      {
        q: "무료 CSS 패턴 생성기가 있나요?",
        a: "네. 이 생성기는 무료이며 계정이 필요 없고 브라우저에서 실행됩니다. 순수 CSS, Tailwind 클래스, JSX 컴포넌트를 출력하므로 복사해서 프로젝트에 붙여 넣으면 됩니다.",
      },
      {
        q: "Tailwind로 점 격자 배경을 만들려면 어떻게 하나요?",
        a: "점 또는 점 격자를 선택하고 셀과 점 크기를 설정한 뒤 Tailwind 탭을 여세요. bg-[radial-gradient(…)]와 bg-size-[…] 같은 임의 값 기반 Tailwind v4 클래스가 나오며, 요소의 className에 추가하면 됩니다.",
      },
      {
        q: "배경 패턴의 가장자리를 흐리게 하려면?",
        a: "불투명에서 투명으로 바뀌는 그라디언트를 mask-image에 지정하고, 패턴이 보여야 할 위치를 중심으로 두세요. 이 도구에서는 방사형 또는 선형 페이드 마스크를 고르고 기준 위치나 방향, 크기, 부드러움을 조절하면 됩니다. 내보낸 코드에는 -webkit-mask-image 대체 선언도 포함됩니다.",
      },
      {
        q: "CSS 패턴이 성능에 영향을 주나요?",
        a: "대개 그렇지 않습니다. 그라디언트는 네트워크 요청 없이 브라우저가 그리며, 한 섹션에 레이어 몇 개를 겹치는 정도는 렌더링 비용이 작습니다. 아주 넓은 마스크 영역, 많은 레이어, 패턴 애니메이션은 렌더링 부담을 늘리므로 장식용 패턴은 정적으로 두는 것이 좋습니다.",
      },
      {
        q: "이미지나 SVG 파일 없이 배경 패턴을 만들 수 있나요?",
        a: "네. 이 도구의 모든 패턴은 CSS 그라디언트만으로 만들어지므로 내려받거나 호스팅할 파일이 없고, 색상과 크기도 코드에서 바로 수정할 수 있습니다.",
      },
      {
        q: "페이드 마스크 때문에 콘텐츠까지 흐려지는 이유는?",
        a: "mask-image가 자식 요소를 포함한 요소 전체에 적용되기 때문입니다. JSX 출력처럼 패턴을 콘텐츠 뒤의 절대 위치 레이어에 따로 두세요.",
      },
    ],
  },
  pattern: {
    title: "패턴",
    label: "패턴 종류",
    types: {
      dots: "점",
      dotGrid: "점 격자",
      grid: "격자",
      dashedGrid: "점선 격자",
      stripes: "줄무늬",
      checker: "체크무늬",
      plus: "플러스",
      none: "없음",
    },
    cellSize: "셀 크기",
    squareSize: "칸 크기",
    thickness: "선 두께",
    dotSize: "점 크기",
    color: "패턴 색상",
    background: "배경",
  },
  gradient: {
    title: "그라디언트",
    type: "그라디언트 종류",
    types: {
      none: "없음",
      linear: "선형",
      radial: "방사형",
    },
    blend: "그라디언트 배치",
    blends: {
      over: "패턴 위에",
      tint: "패턴에 색 입히기",
    },
    tintHint:
      "그라디언트가 패턴에 색을 입히고 있습니다. 패턴 색상은 불투명도만 반영됩니다.",
    tintNeedsPattern: "그라디언트로 색을 입히려면 패턴을 선택하세요.",
    stops: "색상 정지점",
    stop: "정지점 {n}",
    stopColor: "정지점 {n} 색상",
    addStop: "정지점 추가",
    removeStop: "정지점 {n} 삭제",
    shape: "모양",
    shapes: {
      ellipse: "타원",
      circle: "원",
    },
    center: "중심",
  },
  mask: {
    title: "페이드 마스크",
    type: "페이드 종류",
    types: {
      none: "없음",
      radial: "방사형",
      linear: "선형",
    },
    position: "보이는 위치",
    direction: "페이드 방향",
    size: "페이드 크기",
    length: "페이드 길이",
    softness: "부드러움",
  },
  anchors: {
    topLeft: "왼쪽 위",
    top: "위",
    topRight: "오른쪽 위",
    left: "왼쪽",
    center: "가운데",
    right: "오른쪽",
    bottomLeft: "왼쪽 아래",
    bottom: "아래",
    bottomRight: "오른쪽 아래",
  },
  sample: {
    show: "샘플 제목 표시",
    hide: "샘플 제목 숨기기",
    eyebrow: "새 릴리스",
    title: "살아 있는 듯한 인터페이스를 만드세요",
    body: "실제 콘텐츠 뒤에서 패턴이 어떻게 보이는지 확인하기 위한 샘플 제목입니다.",
  },
  presetLabel: "프리셋 {name} 적용",
  codeNote:
    "패턴은 콘텐츠 뒤의 별도 레이어에 두세요. 페이드 마스크는 요소의 자식까지 함께 흐리게 만듭니다.",
};
