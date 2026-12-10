/** Korean strings for the clipPaths tool. See ../../en/tools/clip-paths.ts. */
import type { Messages } from "../../index";

export const clipPaths: Messages["tools"]["clipPaths"] = {
  meta: {
    title: "클립 패스 편집기",
    h1: "CSS clip-path 생성기",
    summary: "도형을 고르거나 그리고, 점을 드래그해 이미지를 잘라내세요.",
    seoTitle: "CSS clip-path 생성기: 다각형·SVG 도형 만들기",
    seoDescription:
      "무료 CSS clip-path 생성기. 약 40가지 도형에서 시작해 다각형 점과 곡선 핸들을 드래그하고, 이미지로 미리 본 뒤 CSS, SVG clipPath, Tailwind 클래스를 복사하세요.",
  },
  seo: {
    howTo: [
      "라이브러리에서 도형을 고르거나 SVG 경로의 d 속성을 붙여넣으세요.",
      "캔버스에서 점과 곡선 핸들을 드래그하세요. 변을 더블클릭하면 점이 추가되고, 점을 선택한 뒤 Delete 키를 누르면 삭제됩니다.",
      "그라디언트, 단색 또는 직접 고른 이미지로 잘라낸 결과를 미리 보고 요소의 너비와 높이를 정하세요.",
      "CSS, SVG, Tailwind 클래스로 복사하거나, 도형을 저장해 나중에 다시 쓰세요.",
    ],
    features: [
      "CSS clip-path 출력: 직선 도형은 polygon(), 곡선은 path()",
      "objectBoundingBox 단위를 쓰는 반응형 SVG clipPath",
      "마크업에 바로 붙여넣는 Tailwind 임의 값 클래스",
      "약 40가지 다각형·곡선 도형 라이브러리와 사용자 SVG 경로 가져오기",
      "드래그할 수 있는 베지어 핸들, 그리드 스냅, 키보드 미세 이동을 갖춘 곡선 편집",
      "실행 취소와 다시 실행, 다각형 간 모핑 미리 보기, 브라우저에 저장되는 도형",
    ],
    explainer: {
      title: "CSS clip-path란?",
      body: [
        "CSS clip-path 속성은 요소를 지정한 도형 모양으로 잘라냅니다. 도형 바깥 부분은 그려지지 않고 포인터 이벤트도 받지 않습니다. 값으로는 polygon(), circle(), ellipse(), inset() 같은 기본 도형과 SVG 경로 데이터를 받는 path(), SVG <clipPath> 요소를 가리키는 url()을 쓸 수 있습니다.",
        "polygon() 좌표는 퍼센트로 지정할 수 있어 도형이 요소 크기에 맞춰 늘어납니다. path()의 숫자는 단위 없는 픽셀 값으로 처리되므로 크기가 고정됩니다. 곡선 도형을 반응형으로 만들려면 보통 objectBoundingBox 단위의 SVG clipPath를 사용합니다. 기본 도형과 path()는 현재 모든 주요 브라우저에서 지원됩니다.",
        "clip-path는 트랜지션과 애니메이션에도 쓸 수 있습니다. 두 polygon() 사이에서는 브라우저가 점마다 보간하는데, 두 다각형의 점 개수가 같을 때만 가능합니다. 개수가 다르면 부드럽게 변하지 않고 바로 바뀝니다.",
      ],
    },
    faq: [
      {
        q: "CSS clip-path로 다각형을 만들려면 어떻게 하나요?",
        a: "polygon() 안에 꼭짓점을 x y 쌍으로 나열합니다. 예를 들어 삼각형은 clip-path: polygon(50% 0%, 100% 100%, 0% 100%)입니다. 이 생성기에서는 캔버스에서 점을 드래그하면 polygon() 값이 자동으로 작성됩니다.",
      },
      {
        q: "clip-path에 애니메이션을 줄 수 있나요?",
        a: "네. clip-path는 CSS 트랜지션과 키프레임 애니메이션을 지원합니다. 두 다각형 사이를 부드럽게 모핑하려면 점 개수가 같아야 하며, 이 조건을 만족하면 여기서 모핑 미리 보기로 확인할 수 있습니다.",
      },
      {
        q: "Tailwind에서 clip-path를 쓰려면 어떻게 하나요?",
        a: "Tailwind에는 clip-path 전용 유틸리티가 없으므로 [clip-path:polygon(50%_0%,100%_100%,0%_100%)]처럼 임의 속성을 쓰고, 공백은 밑줄로 바꿉니다. Tailwind 탭에서 현재 도형의 클래스를 복사할 수 있습니다.",
      },
      {
        q: "clip-path와 mask의 차이는 무엇인가요?",
        a: "clip-path는 가장자리가 선명한 기하학적 도형으로 요소를 잘라내며, 각 픽셀은 보이거나 숨겨지거나 둘 중 하나입니다. mask는 이미지나 그라디언트를 사용하므로 알파나 밝기에 따라 부드러운 가장자리와 반투명을 만들 수 있습니다.",
      },
      {
        q: "SVG 경로를 clip-path로 쓸 수 있나요?",
        a: "네. 경로의 d 속성을 사용자 SVG 경로 입력란에 붙여넣으면 도형이 요소를 채우도록 늘어납니다. 호 명령(A)은 지원하지 않으므로 먼저 곡선으로 변환하세요.",
      },
      {
        q: "이 clip-path 생성기는 무료인가요?",
        a: "네. 무료이고 계정이 필요 없으며 브라우저 안에서 동작합니다. 미리 보기용으로 불러온 이미지는 기기에만 남고 업로드되지 않습니다.",
      },
    ],
  },
  library: {
    title: "도형",
    filter: "도형 필터",
    filters: {
      all: "전체",
      polygons: "다각형",
      curves: "곡선",
      saved: "저장됨",
    },
    use: "도형 사용: {name}",
    deleteSaved: "저장한 도형 삭제: {name}",
    savedEmpty: "패널에서 도형을 저장하면 여기에 표시됩니다.",
  },
  editor: {
    label: "도형 편집기",
    point: "점 {n}, 가로 {x}%, 세로 {y}%",
    control: "곡선 핸들 {n}, 가로 {x}%, 세로 {y}%",
    hintPolygon:
      "점을 드래그해 옮기세요. 변을 더블클릭하면 점이 추가되고, 점을 선택한 뒤 Delete 키를 누르면 삭제됩니다.",
    hintCurve:
      "앵커와 곡선 핸들을 드래그하세요. 화살표 키로 선택한 핸들을 미세 조정하고, Shift를 누르면 더 크게 움직입니다.",
  },
  panel: {
    shape: "도형",
    points: "점 {count}개",
    anchors: "앵커 {count}개",
    addPoint: "점 추가",
    removePoint: "점 삭제",
    minPoints: "다각형에는 점이 3개 이상 필요합니다.",
    morph: "모핑 미리 보기",
    morphHint:
      "이전 도형에서 현재 도형으로 바뀌는 모핑을 재생합니다. 둘 다 점 개수가 같은 다각형일 때 사용할 수 있습니다.",
    grid: "그리드",
    snap: "그리드에 맞추기",
    gridStep: "그리드 간격",
    fill: "채우기",
    fillModes: {
      preset: "그라디언트",
      image: "이미지",
      solid: "단색",
    },
    replaceImage: "이미지 교체",
    imageEmpty:
      "잘라낼 이미지를 선택하세요. 그전까지는 그라디언트로 채워집니다.",
    imageHint: "이미지는 이 브라우저에만 머물며 업로드되지 않습니다.",
    ghost: "고스트 불투명도",
    element: "요소",
    width: "너비",
    height: "높이",
    radius: "모서리 반경",
    radiusHint:
      "모서리 반경은 미리 보기용이며 내보내는 코드에는 포함되지 않습니다.",
    custom: "사용자 SVG 경로",
    customPlaceholder: "M0 0 L100 0 L50 100 Z",
    customHint:
      "SVG 경로의 d 속성을 붙여 넣으세요. 요소에 꽉 차도록 늘어납니다.",
    customName: "사용자 경로",
    applyPath: "경로 사용",
    errors: {
      empty: "먼저 경로 데이터를 붙여 넣으세요.",
      arc: "호 명령(A)은 지원하지 않습니다. 편집기에서 호를 곡선으로 변환한 뒤 다시 시도하세요.",
      invalid:
        "올바른 경로 데이터가 아닌 것 같습니다. 명령과 숫자를 확인하세요.",
      flat: "이 경로는 면적이 없어 잘라낼 수 없습니다.",
    },
    saveTitle: "도형 저장",
    namePlaceholder: "도형 이름",
    savedToast: "“{name}” 저장됨",
    deletedToast: "“{name}” 삭제됨",
  },
  code: {
    pathNote:
      "path()는 {width} × {height} 요소 기준의 px 값이라 요소 크기에 맞춰 변하지 않습니다. 반응형 도형이 필요하면 SVG 버전을 사용하세요.",
    svgNote:
      "이 SVG를 페이지에 한 번만 넣고 clip-path로 해당 id를 가리키세요. 도형이 요소 크기에 맞춰 늘어납니다.",
  },
};
