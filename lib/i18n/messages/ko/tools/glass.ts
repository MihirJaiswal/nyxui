/** Korean strings for the glass tool. See ../../en/tools/glass.ts. */
import type { Messages } from "../../index";

export const glass: Messages["tools"]["glass"] = {
  meta: {
    title: "리퀴드 글래스 생성기",
    h1: "리퀴드 글래스 & 글래스모피즘 CSS 생성기",
    summary:
      "빛을 굴절시키는 리퀴드 글래스와 프로스티드 글래스를 HTML, React, Tailwind로.",
    seoTitle: "리퀴드 글래스 CSS 생성기: 글래스모피즘, SVG 굴절",
    seoDescription:
      "뒤의 배경을 휘게 하는 리퀴드 글래스와 클래식 글래스모피즘을 만드세요. 굴절, 블러, 틴트를 조절하고 HTML·CSS, React, Tailwind 코드를 복사하세요.",
  },
  seo: {
    howTo: [
      "스타일을 고르세요: 딥 돔, 프리즘 워프, 클리어 크리스털, 프로스트 베일. 각 스타일에는 잘 어울리는 장면이 함께 나옵니다.",
      "유리를 제목 위로 드래그하고 장면을 바꿔 글자와 빛, 색이 어떻게 휘는지 확인하세요.",
      "굴절, 테두리 깊이, 분산을 조절한 다음 표면의 블러, 채도, 틴트, 하이라이트, 그림자를 다듬으세요.",
      "SVG 필터와 CSS가 포함된 HTML, React 컴포넌트 또는 Tailwind 클래스로 결과를 복사하세요.",
    ],
    features: [
      "실제 굴절: SVG 디스플레이스먼트 필터가 유리 테두리를 따라 배경을 휘게 합니다.",
      "실제 렌즈처럼 가장자리에서 빨강, 초록, 파랑이 갈라지는 색 분산",
      "배경 블러, 채도, 틴트를 갖춘 클래식 프로스티드 글래스모피즘",
      "가장자리 하이라이트와 부드러운 드롭 섀도를 같은 출력에 포함",
      "배경 4종, 선택형 움직이는 배경, 효과를 가늠할 수 있는 드래그 가능한 미리 보기",
      "HTML·CSS, React, Tailwind 출력과 Chromium 외 브라우저를 위한 자동 프로스티드 대체",
    ],
    explainer: {
      title: "CSS로 리퀴드 글래스는 어떻게 만들까요?",
      body: [
        "글래스모피즘은 보통 요소 뒤에 있는 모든 것을 흐리게 하는 backdrop-filter: blur()에 반투명 배경과 얇은 밝은 테두리를 더해 만듭니다. 서리 낀 유리처럼 보이지만 실제 유리는 흐리기만 하지 않습니다. 곡면 가장자리가 빛을 꺾기 때문에 뒤에 있는 것이 테두리 근처에서 밀리고 늘어나 보입니다.",
        "이 생성기는 SVG 필터로 그 굴절을 재현합니다. 디스플레이스먼트 맵은 빨강과 파랑 채널이 각 픽셀을 가로와 세로로 얼마나 옮길지 알려 주는 작은 이미지로, 가운데는 중립이고 가장자리로 갈수록 값이 커집니다. feDisplacementMap이 이를 배경에 적용하므로 테두리 부분만 굴절됩니다. 색 채널마다 강도를 조금씩 달리해 세 번 적용하면 실제 렌즈 같은 색 번짐이 생깁니다.",
        "브라우저마다 지원이 다릅니다. Chromium 기반 브라우저는 backdrop-filter: url()로 SVG 필터를 적용할 수 있지만 Safari와 Firefox는 아직 지원하지 않습니다. 그래서 생성된 코드는 Chromium인지 확인해 맞으면 굴절을, 아니면 프로스티드 블러를 유지합니다. 필터와 맵은 한 가지 요소 크기에 맞춰 그려지므로 크기가 바뀌면 다시 생성하세요.",
      ],
    },
    faq: [
      {
        q: "CSS로 글래스모피즘을 만들려면 어떻게 하나요?",
        a: "요소에 rgba(255, 255, 255, 0.1) 같은 반투명 배경을 주고, backdrop-filter: blur(12px) saturate(160%)를 추가하세요. Safari를 위해 -webkit- 접두사도 붙이고, 옅은 안쪽 하이라이트와 부드러운 그림자로 마무리하면 됩니다. 프로스티드 모드가 이 모두를 대신 작성해 줍니다.",
      },
      {
        q: "리퀴드 글래스 효과란 무엇인가요?",
        a: "소재가 콘텐츠를 흐리기만 하지 않고, 특히 가장자리 근처에서 뒤의 콘텐츠를 휘게 보이게 하는 유리 스타일입니다. Apple의 Liquid Glass 디자인으로 널리 알려졌습니다. 웹에서는 배경에 적용한 SVG 디스플레이스먼트 필터로 만듭니다.",
      },
      {
        q: "리퀴드 글래스는 Safari와 Firefox에서도 동작하나요?",
        a: "아직은 아닙니다. 두 브라우저는 backdrop-filter 안의 SVG 필터를 렌더링하지 않습니다. 생성된 코드는 Chromium 기반 브라우저를 감지해 거기서만 굴절을 적용하고, 그 외 브라우저에는 프로스티드 글래스 대체를 보여 줍니다.",
      },
      {
        q: "요소 크기를 바꾸면 굴절이 이상하게 보이는 이유는 무엇인가요?",
        a: "디스플레이스먼트 맵은 하나의 너비, 높이, 모서리 반경에 맞춰 그려집니다. 생성기의 크기를 실제 요소에 맞추거나, 사용하는 크기마다 필터를 다시 생성하세요.",
      },
      {
        q: "backdrop-filter는 성능에 나쁜가요?",
        a: "몇 개 요소에는 문제없지만 뒤의 콘텐츠가 바뀔 때마다 다시 그려집니다. 스크롤되거나 애니메이션이 있는 콘텐츠 위에 큰 유리 패널을 많이 두지 말고, 성능이 낮은 기기에서는 블러 반경을 적당히 유지하세요.",
      },
      {
        q: "이 리퀴드 글래스 생성기는 무료인가요?",
        a: "네. 무료이고 계정이 필요 없으며 브라우저 안에서만 동작합니다. 마지막 설정은 브라우저의 로컬 저장소에 보관됩니다.",
      },
    ],
  },
  mode: "유리 종류",
  modes: {
    liquid: "리퀴드",
    frosted: "프로스티드",
  },
  refractionSection: "굴절",
  refraction: "굴절",
  depth: "테두리 깊이",
  dispersion: "분산",
  surface: "표면",
  blur: "블러",
  saturation: "채도",
  tint: "틴트",
  highlight: "가장자리 하이라이트",
  shadow: "그림자",
  shape: "모양",
  width: "너비",
  height: "높이",
  radius: "모서리 반경",
  backdrop: "배경",
  backdrops: {
    abyss: "심해",
    spectrum: "프리즘",
    caustic: "크리스털",
    frost: "서리",
  },
  moving: "배경 움직이기",
  movingHint: "유리 뒤의 배경을 천천히 이동시킵니다",
  dragHint: "유리를 드래그하세요",
  previewLabel: "배경 위의 유리 패널",
  fallbackNotice:
    "이 브라우저는 굴절을 렌더링할 수 없어 프로스티드 대체 효과를 보고 계십니다. 리퀴드 글래스를 보려면 Chrome이나 Edge에서 이 페이지를 여세요.",
  presetHint: "프리셋 적용: {name}",
  presetApplied: "{name} 적용됨",
  resetToast: "글래스를 초기화했습니다",
  looks: "스타일",
  presets: {
    deepDome: "딥 돔",
    prismWarp: "프리즘 워프",
    clearCrystal: "클리어 크리스털",
    frostVeil: "프로스트 베일",
  },
  lookHints: {
    deepDome:
      "아래에 있는 모든 것이 흐려지지만 가장자리가 렌즈처럼 휘어 유리가 두꺼워 보입니다.",
    prismWarp: "진짜 프리즘처럼 가장자리의 빛을 무지개로 나눕니다.",
    clearCrystal:
      "가장자리는 강하게 휘지만 가운데는 선명하게 남아 비쳐 보이는 글자를 읽을 수 있습니다.",
    frostVeil: "뒤에 있는 것을 살짝만 흐리게 해서 글자를 계속 읽기 쉽습니다.",
  },
  customLook:
    "사용자 지정 설정입니다. 스타일을 고르면 그 스타일에서 다시 시작합니다.",
  // Comments written into the generated code.
  notes: {
    chromiumNote:
      "굴절: backdrop-filter 안의 SVG 필터는 Chromium에서만 렌더링됩니다.",
    sizeNote:
      "필터는 정확히 이 크기에 맞춰 그려집니다. 크기가 바뀌면 다시 생성하세요.",
    detectNote: "Chromium 기반 브라우저에서 굴절을 켭니다.",
    tailwindNote:
      "Tailwind는 프로스티드 스타일만 다룹니다. 굴절은 HTML 또는 React 탭을 사용하세요.",
  },
  tabs: {
    html: "HTML + CSS",
    react: "React",
    tailwind: "Tailwind",
  },
};
