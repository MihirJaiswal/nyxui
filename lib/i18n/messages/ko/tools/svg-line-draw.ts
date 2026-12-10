/** Korean strings for the svgLineDraw tool. See ../../en/tools/svg-line-draw.ts. */
import type { Messages } from "../../index";

export const svgLineDraw: Messages["tools"]["svgLineDraw"] = {
  meta: {
    title: "SVG 라인 드로잉",
    h1: "SVG 선 그리기 애니메이션 생성기",
    summary:
      "손으로 그린 선이 스스로 그려지는 모습을 만들고 코드를 복사하세요.",
    seoTitle: "SVG 선 그리기 애니메이션 생성기 · SVG 패스 애니메이션",
    seoDescription:
      "SVG 경로를 직접 그리거나 붙여 넣고 스스로 그려지는 애니메이션을 만드세요. motion pathLength React, CSS stroke-dashoffset 키프레임, SVG로 무료 내보내기.",
  },
  seo: {
    howTo: [
      "캔버스를 누른 채 드래그해 선을 그리거나, 예제를 불러오거나, 기존 경로 데이터를 붙여 넣으세요.",
      "스무딩을 조정한 뒤 편집 모드로 바꿔 점과 핸들을 드래그해 모양을 다듬으세요.",
      "선 색상, 두께, 선 끝 모양, 선 연결 모양을 설정하세요.",
      "길이, 이징, 반복 방식(한 번, 반복, 그리고 지우기)을 고른 뒤 미리보기에서 확인하세요.",
      "React, CSS, SVG 코드를 복사하거나 .svg 파일을 다운로드하세요.",
    ],
    features: [
      "손으로 그린 선을 단순화해 부드러운 3차 베지어 SVG 경로로 피팅",
      "점과 곡선 핸들을 옮길 수 있는 편집 모드(키보드로 미세 조정 가능)",
      "React 내보내기: pathLength를 애니메이션하는 motion/react 컴포넌트",
      'CSS 내보내기: pathLength="1"과 stroke-dasharray, stroke-dashoffset @keyframes',
      "한 번, 반복, 그리고 지우기 모드와 길이, 지연, 이징, 여러 선의 시차 설정",
      "바로 쓰는 예제, 경로 데이터 붙여 넣기, 정적인 SVG 출력",
    ],
    explainer: {
      title: "SVG 선 그리기 애니메이션은 어떻게 동작하나요?",
      body: [
        "선 그리기 애니메이션은 선의 두 가지 속성을 사용합니다. stroke-dasharray는 선을 대시와 간격으로 나누는데, 대시 하나가 경로 전체만큼 길면 선은 실선처럼 보입니다. stroke-dashoffset은 대시 패턴이 시작하는 위치를 옮깁니다. 오프셋을 경로 길이와 같게 두면 보이는 대시가 경로 밖으로 밀려나 간격만 남습니다. 오프셋을 길이에서 0까지 애니메이션하면 선이 처음부터 끝까지 스스로 그려지는 것처럼 보입니다.",
        'getTotalLength()로 경로마다 길이를 잴 수도 있지만, 경로에 pathLength="1"을 지정하는 편이 더 간단합니다. 브라우저가 경로 길이를 1로 취급하므로 stroke-dasharray: 1 1과 1에서 0으로 가는 오프셋 애니메이션이 어떤 모양에도 맞습니다. CSS 내보내기가 이 방식을 씁니다. React에서는 Motion의 motion.path에 있는 pathLength 속성이 같은 역할을 하며, 0에서 1로 애니메이션하면 대시 값은 Motion이 처리합니다.',
      ],
    },
    faq: [
      {
        q: "React에서 SVG 경로가 그려지는 애니메이션은 어떻게 만드나요?",
        a: "경로를 motion/react의 motion.path로 렌더링하고 pathLength를 0에서 1로 애니메이션하세요. React 탭에는 설정한 타이밍이 들어간 컴포넌트가 있고, 사용자가 동작 줄이기를 선호하면 완성된 선을 바로 보여 줍니다.",
      },
      {
        q: "CSS로 손그림 같은 선 애니메이션을 만들려면?",
        a: '경로에 pathLength="1"을 추가하고 stroke-dasharray: 1 1과 stroke-dashoffset: 1을 지정한 뒤 @keyframes로 오프셋을 0까지 애니메이션하세요. 여기서 선을 그리면 CSS 탭이 마크업과 스타일시트를 만들어 줍니다.',
      },
      {
        q: "stroke-dashoffset 애니메이션이 작동하지 않는 이유는?",
        a: '대개 대시 값이 경로 길이와 맞지 않아 선이 처음부터 보이거나 아예 나타나지 않습니다. pathLength="1"을 지정하거나 getTotalLength()로 얻은 길이를 사용하세요. 경로에 stroke가 있고 fill="none"인지도 확인하세요.',
      },
      {
        q: "이 SVG 선 그리기 도구는 무료인가요?",
        a: "네. 가입 없이 브라우저에서 동작하며, 내보낸 코드는 어떤 프로젝트에서든 자유롭게 쓸 수 있습니다.",
      },
      {
        q: "애니메이션 속도를 조절할 수 있나요?",
        a: "네. 길이와 지연을 설정하고 이징 곡선과 반복 사이의 일시 정지 시간을 고를 수 있습니다. 선이 여러 개라면 시차를 두고 하나씩 그리거나 동시에 그릴 수 있습니다.",
      },
      {
        q: "기존 SVG 경로에 애니메이션을 넣을 수 있나요?",
        a: "네. 경로의 d 속성(필요하면 viewBox도)을 경로 붙여 넣기에 입력하면, 직접 그린 선처럼 스타일을 정하고 내보낼 수 있습니다.",
      },
    ],
  },
  modes: {
    label: "모드",
    draw: "그리기",
    edit: "편집",
    preview: "미리보기",
  },
  canvas: {
    label: "그리기 캔버스. 누른 채 드래그하면 선이 그려집니다.",
    drawHint: "아무 곳에서나 누른 채 드래그해 그리세요",
    editHint:
      "점이나 핸들을 드래그하세요. 화살표 키로 포커스된 점을 옮기고(Shift는 10), Delete로 점을 지웁니다.",
    emptyEdit: "아직 편집할 것이 없습니다. 선을 그리거나 예시를 고르세요.",
    emptyPreview: "아직 재생할 것이 없습니다. 선을 그리거나 예시를 고르세요.",
    anchor: "선 {stroke}의 점 {index}",
    handleIn: "선 {stroke}, 점 {index}의 들어오는 핸들",
    handleOut: "선 {stroke}, 점 {index}의 나가는 핸들",
    replay: "다시 재생",
    play: "한 번 재생",
    stats: "선: {strokes} · 점: {points}",
  },
  drawing: {
    title: "그리기",
    smoothing: "매끄럽게",
    smoothingHint:
      "손으로 그린 선은 편집하기 전까지 이 값으로 다시 맞춰집니다.",
    decimals: "경로 데이터 소수 자릿수",
  },
  stroke: {
    title: "선",
    width: "두께",
    linecap: "선 끝",
    linejoin: "모서리",
    caps: {
      butt: "평평",
      round: "둥글게",
      square: "사각",
    },
    joins: {
      miter: "뾰족",
      round: "둥글게",
      bevel: "깎기",
    },
    dashed: "점선",
    dash: "선 길이",
    gap: "간격",
  },
  animation: {
    title: "애니메이션",
    duration: "길이",
    delay: "지연",
    easing: "이징",
    easings: {
      linear: "선형",
      easeIn: "이즈 인",
      easeOut: "이즈 아웃",
      easeInOut: "이즈 인아웃",
      spring: "통통 튀는 오버슈트",
      expo: "지수 아웃",
      sharp: "날카로운 인아웃",
    },
    repeat: "반복",
    repeats: {
      once: "한 번",
      loop: "반복",
      yoyo: "그리고 지우기",
    },
    pause: "반복 사이 쉬는 시간",
    order: "여러 선",
    orders: {
      sequential: "하나씩",
      together: "동시에",
    },
    stagger: "시차",
    reverse: "방향 반전",
    reverseHint: "각 선을 끝점부터 그립니다.",
  },
  paste: {
    title: "경로 붙여넣기",
    d: "경로 데이터(d)",
    viewBox: "viewBox(선택)",
    load: "경로 불러오기",
    loaded: "경로를 불러왔습니다",
    errors: {
      empty: "먼저 경로 데이터를 붙여넣으세요.",
      invalid:
        "올바른 SVG 경로 데이터가 아닙니다. M으로 시작하고 L, C, Q, A, Z 같은 명령을 써야 합니다.",
      noSegments: "이 경로에는 그릴 수 있는 구간이 없습니다.",
      viewBox:
        "viewBox에는 숫자 네 개가 필요하며 너비와 높이는 0보다 커야 합니다.",
    },
    dPlaceholder: "M10 80 C40 10 65 10 95 80 S150 150 180 80",
    viewBoxPlaceholder: "0 0 200 160",
  },
  examples: {
    title: "예시",
    load: "예시 불러오기: {name}",
    loaded: "{name} 불러옴",
  },
  saved: {
    title: "저장한 경로",
    placeholder: "이 그림의 이름",
    nameLabel: "그림 이름",
    nothingToSave: "저장하기 전에 무언가를 그려 주세요.",
    savedToast: "“{name}” 저장됨",
    loadedToast: "“{name}” 불러옴",
    load: "{name} 불러오기",
    delete: "{name} 삭제",
    count: "선 {count}개",
  },
  code: {
    react: "React",
    css: "CSS",
    svg: "SVG",
    download: ".svg 다운로드",
    empty: "<!-- 무언가를 그리면 코드가 나타납니다 -->",
  },
  cleared: "캔버스를 비웠습니다",
};
