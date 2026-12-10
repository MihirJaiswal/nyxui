/** Korean strings for the shadows tool. See ../../en/tools/shadows.ts. */
import type { Messages } from "../../index";

export const shadows: Messages["tools"]["shadows"] = {
  meta: {
    title: "그림자 생성기",
    h1: "CSS 박스 그림자 생성기",
    summary:
      "box-shadow를 겹치고 라이트·다크를 조정해 CSS나 Tailwind로 복사하세요.",
    seoTitle: "CSS 박스 그림자 생성기: box-shadow 레이어, Tailwind",
    seoDescription:
      "부드럽게 겹친 CSS box-shadow를 시각적으로 만드세요. 안쪽·바깥쪽 레이어를 쌓고 라이트와 다크 그림자를 따로 조정해 CSS, Tailwind, CSS 변수로 복사할 수 있습니다.",
  },
  seo: {
    howTo: [
      "프리셋을 고르거나 레이어를 추가해 처음부터 그림자를 만드세요.",
      "각 레이어의 X·Y 오프셋, 흐림, 확산, 색상, 안쪽 설정을 조정하고, 레이어 순서를 바꾸거나 숨기세요.",
      "미리보기를 다크로 전환해 다크 그림자를 따로 조정하거나, 라이트 그림자를 복사해 출발점으로 삼으세요.",
      "결과를 CSS, Tailwind 클래스, CSS 변수 중 하나로 복사하고, 다시 쓸 그림자는 저장하세요.",
    ],
    features: [
      "레이어형 box-shadow: 레이어 추가, 복제, 순서 변경, 숨기기, 삭제.",
      "안쪽(inset) 레이어와 바깥쪽 레이어를 하나의 box-shadow 값에 함께 사용.",
      "라이트와 다크용 그림자를 따로 관리하고, 클릭 한 번으로 라이트를 다크로 복사.",
      "부드러운 레이어 그림자, 색이 있는 글로우, 안쪽 그림자 등 시작점이 되는 프리셋.",
      "prefers-color-scheme와 .dark 재정의가 포함된 CSS, Tailwind shadow-[…]·dark:shadow-[…] 클래스, --shadow-custom CSS 변수로 내보내기.",
      "저장한 그림자와 즐겨찾기는 브라우저 localStorage에 보관.",
    ],
    explainer: {
      title: "box-shadow를 여러 겹 쌓으면 어떻게 될까?",
      body: [
        "box-shadow 속성은 쉼표로 구분된 여러 그림자를 받을 수 있습니다. 각 그림자는 X·Y 오프셋, 선택 사항인 흐림 반경과 확산 반경, 색상으로 이루어지며, inset 키워드를 붙이면 요소 바깥이 아니라 안쪽에 그려집니다. 목록의 첫 번째 그림자가 가장 위에 그려지고, 모든 레이어는 요소의 border-radius를 따릅니다.",
        "흐림이 큰 그림자 하나만 쓰면 밋밋하고 탁해 보이기 쉽습니다. 실제 물체는 가장자리 가까이에 짙고 좁은 그림자를, 멀리에는 넓고 옅은 그림자를 드리웁니다. 오프셋과 흐림을 조금씩 키우면서 불투명도는 낮게 유지한 그림자를 여러 겹 쌓으면 이런 감쇠를 흉내 낼 수 있어, 더 부드럽고 자연스럽게 보입니다.",
        "어두운 배경에서는 그림자의 대비가 줄어들기 때문에, 다크 테마에서는 불투명도를 높이거나 가장자리를 드러내는 옅은 밝은 링을 더하는 경우가 많습니다. 라이트와 다크 그림자를 따로 두고 prefers-color-scheme나 .dark 클래스로 전환하면 테마마다 어울리는 그림자를 쓸 수 있습니다.",
      ],
    },
    faq: [
      {
        q: "CSS로 부드러운 그림자를 만들려면?",
        a: "하나의 선언에 box-shadow 레이어를 여러 개 쌓고, 각 레이어의 Y 오프셋과 흐림을 조금씩 키우면서 불투명도는 낮게 두세요. 크게 흐린 그림자 하나보다 부드럽게 보이며, 여기 있는 프리셋에서 시작해도 좋습니다.",
      },
      {
        q: "Tailwind에서 커스텀 box-shadow를 쓰려면?",
        a: "shadow-[0_1px_2px_rgba(0,0,0,0.1)]처럼 임의 값을 쓰고, 공백은 밑줄로 바꿉니다. Tailwind 탭은 전체 레이어를 이 클래스로 출력하고, 다크 그림자가 다르면 dark:shadow-[…] 클래스도 함께 붙입니다.",
      },
      {
        q: "inset box-shadow와 바깥쪽 box-shadow의 차이는?",
        a: "바깥쪽 그림자는 요소 테두리 밖에 그려져 요소가 떠 있는 것처럼 보입니다. inset 그림자는 요소 안쪽에 그려져 눌리거나 움푹 들어간 것처럼 보입니다. 두 종류를 하나의 box-shadow 목록에 섞어 쓸 수 있습니다.",
      },
      {
        q: "다크 모드에서 다른 box-shadow를 쓸 수 있나요?",
        a: "네. prefers-color-scheme: dark 미디어 쿼리 안이나 .dark 클래스 아래에서 그림자를 재정의하면 됩니다. 이 생성기는 라이트와 다크 레이어를 따로 관리하고, 둘 다 CSS 규칙이나 자동으로 전환되는 CSS 변수로 출력합니다.",
      },
      {
        q: "box-shadow가 레이아웃에 영향을 주나요?",
        a: "아니요. box-shadow는 공간을 차지하지 않고 요소의 크기나 위치를 바꾸지 않으므로, 주변 콘텐츠 위로 넘칠 수 있습니다. 다만 많은 요소에 큰 흐림을 주거나 box-shadow 자체를 애니메이션하면 그리기 비용이 커집니다.",
      },
      {
        q: "이 박스 그림자 생성기는 무료인가요?",
        a: "네. 무료이고 계정이 필요 없으며 모두 브라우저 안에서 실행됩니다. 저장한 그림자는 브라우저의 로컬 저장소에 보관됩니다.",
      },
    ],
  },
  editing: "편집 중",
  copyLightToDark: "라이트를 다크로 복사",
  copiedLightToDark: "라이트 그림자를 다크로 복사했습니다",
  layers: "레이어",
  layer: "레이어 {n}",
  selectLayer: "레이어 {n} 편집",
  addLayer: "레이어 추가",
  duplicateLayer: "레이어 복제",
  removeLayer: "레이어 삭제",
  moveUp: "레이어 위로 이동",
  moveDown: "레이어 아래로 이동",
  showLayer: "레이어 표시",
  hideLayer: "레이어 숨기기",
  hidden: "숨김",
  noLayers: "레이어가 없습니다. 하나를 추가해 그림자를 만들어 보세요.",
  offsetX: "X 오프셋",
  offsetY: "Y 오프셋",
  blur: "흐림",
  spread: "확산",
  inset: "안쪽",
  insetHint: "요소 안쪽에 그림자 그리기",
  element: "요소",
  width: "너비",
  height: "높이",
  radius: "모서리 반경",
  fill: "채우기",
  presetHint: "프리셋 적용: {name}",
  presetApplied: "{name} 적용됨",
  savedTitle: "저장한 그림자",
  savePlaceholder: "그림자 이름 입력",
  saveName: "그림자 이름",
  savedToast: "{name} 저장됨",
  applySaved: "{name} 적용",
  favorite: "{name}을(를) 즐겨찾기에 추가",
  unfavorite: "{name}을(를) 즐겨찾기에서 제거",
  deleteSaved: "{name} 삭제",
  deletedToast: "{name} 삭제됨",
  emptyHint: "현재 라이트·다크 그림자를 저장해 두고 나중에 다시 사용하세요.",
  resetToast: "그림자를 초기화했습니다",
  tabs: {
    css: "CSS",
    tailwind: "Tailwind",
    variables: "CSS 변수",
  },
};
