// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "1장", title: "디자인의 요소와 원리", sub: "작품의 부분들과 그것이 배열되는 방식",
    body: `
      <p class="lede">동굴 벽화에서 비디오 게임 포스터까지, 모든 작품은 같은 몇 가지 부분으로 만들어집니다. 예술가들은 이를 <b>미술의 요소</b>라고 부릅니다.</p>
      ${dl(M.ELEMENTS)}
      <p><b>디자인의 원리</b>는 예술가가 그 요소들을 배열하는 방법입니다. 무엇을 두드러지게 할지, 무엇을 되풀이할지, 무게를 어디에 둘지입니다. 이 단원은 그중 다섯 가지를 차례로 다룹니다. 강조, 통일과 변화, 대비, 균형, 비례입니다.</p>
      <p>용어를 알면 두 가지 일을 할 수 있습니다. 미술 작품을 만들 때는 의도를 가지고 계획할 수 있습니다. 미술 작품을 볼 때는 무엇이 보이는지, 왜 효과가 있는지 설명할 수 있습니다.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "일곱 가지 요소",
  },
  {
    kicker: '1.1', title: "강조", sub: "초점: 눈이 가장 먼저 보는 것",
    body: `
      <p class="lede"><b>강조</b>는 작품의 한 부분을 두드러지게 합니다. 그 부분이 <b>초점</b>입니다.</p>
      <p>눈은 <b>다른</b> 것으로 먼저 갑니다. 그림에서 원반 ${M.CELLS - 1}개는 서로 같고 하나는 다릅니다. 그 하나를 세 가지 방법으로 차례로 다르게 만듭니다.</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>화가들도 빛, 색, 배치로 같은 일을 합니다. 초점은 정중앙보다 덜 딱딱해 보이도록 중심에서 조금, 안쪽으로 3분의 1쯤 되는 곳에 놓는 일이 많습니다.</p>
      <p>초점이 하나면 분명합니다. 다섯 개가 모두 주목해 달라고 외치면 어느 것도 이기지 못합니다.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "초점이 된 원반 하나",
  },
  {
    kicker: '1.2', title: "통일과 변화", sub: "어울리면서도 계속 흥미롭게",
    body: `
      <p class="lede"><b>통일</b>은 작품의 모든 부분이 서로 어울린다는 느낌입니다. <b>변화</b>는 차이를 써서 작품을 계속 흥미롭게 하는 것입니다.</p>
      <p>그림은 사각형이라는 모티프 하나를 ${M.MOTIFS}번 되풀이합니다. 모두 같으면 통일되어 있지만 지루합니다. 그다음 사각형들은 크기가 달라지고, 돌아가고, 하나는 색이 바뀝니다. 모양이 같아서 여전히 한 가족으로 읽힙니다.</p>
      <p>통일을 만드는 방법은 모양, 색, 선을 되풀이하기, 제한된 팔레트 쓰기, 줄 맞추기입니다. 변화를 더하는 방법은 크기, 방향, 색, 질감을 바꾸기입니다.</p>
      <p>통일이 너무 많으면 지루하고, 변화가 너무 많으면 어지럽습니다. 좋은 작품은 대부분 그 중간에 있습니다.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "같은 모티프, 그다음 달라진 모티프",
  },
  {
    kicker: '1.3', title: "대조", sub: "나란히 놓인 강한 차이",
    body: `
      <p class="lede"><b>대비</b>는 나란히 놓인 두 사물 사이의 강한 차이입니다. 밝음과 어두움, 큼과 작음, 거침과 매끄러움, 따뜻함과 차가움입니다.</p>
      <p>명도 대비가 가장 강한 종류입니다. <b>명도 단계</b>는 흰색에서 검은색까지 단계별로 이어지며, 이 눈금은 ${M.STEPS}입니다. 그림의 검은 사각형은 검은색 그대로 있고, 그 뒤의 바탕이 흰색에서 검은색으로 단계를 밟아 갑니다.</p>
      <p>흰 바탕에서는 사각형이 ${M.contrastOf(0, M.FIG_STEP)}단계 떨어져 있어 툭 튀어나옵니다. 검은 바탕에서는 ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)}단계 떨어져 있어 사라집니다.</p>
      <p>그래서 예술가들은 명도부터 확인합니다. 그림을 실눈으로 보면, 대비가 가장 큰 부분에 눈이 닿습니다.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "변하는 바탕 위의 검은 사각형",
  },
  {
    kicker: '1.4', title: "저울", sub: "대칭과 비대칭",
    body: `
      <p class="lede"><b>균형</b>은 시각적 무게가 작품 전체에 어떻게 퍼져 있는가입니다. 어느 쪽도 쓰러질 것처럼 느껴지지 않게 합니다.</p>
      <p><b>대칭</b> 균형은 나비처럼 한쪽을 다른 쪽에 거울처럼 비춥니다. 무게가 같은 두 모양이 가운데에서 같은 거리에 있습니다. 차분하고 격식 있게 느껴집니다.</p>
      <p><b>비대칭</b> 균형은 서로 다른 것들을 쓰면서도 여전히 고르게 느껴지게 합니다. 시소처럼요. 작고 어두운 모양은 크기가 말해 주는 것보다 시각적 무게가 더 커서, 더 멀리 놓으면 크고 밝은 모양과 균형을 이룰 수 있습니다. 그림에서 한쪽: ${M.ASYM.big.w} × ${M.ASYM.big.d}, 다른 쪽: ${M.ASYM.small.w} × ${M.ASYM.small.d}. 둘 다 ${M.torque(M.ASYM.big)}입니다.</p>
      <p>어두운 명도, 선명한 색, 세부 묘사, 따로 떨어져 있음은 모두 시각적 무게를 더합니다. 비대칭 균형은 보통 더 생동감 있게 느껴집니다.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "시각적 무게의 시소",
  },
  {
    kicker: '1.5', title: "비례와 스케일", sub: "부분과 부분, 그리고 크기와 세상",
    body: `
      <p class="lede"><b>비례</b>는 한 부분을 다른 부분이나 전체와 견준 크기입니다. <b>규모</b>는 우리가 기대하는 크기나 사람의 몸과 견준 사물의 크기입니다.</p>
      <p>예술가들은 몸을 그 몸의 머리로 잽니다. 성인의 몸은 키가 대략 <b>머리 ${M.HEADS}개</b> 높이입니다(실제 사람은 7에서 8 정도로 다양합니다). 눈은 머리의 <b>가운데</b> 쯤에 있으며, 초보자가 그리는 것보다 낮습니다.</p>
      <p>비례를 일부러 깨뜨리는 것도 하나의 도구입니다. 만화는 인물이 어리거나 우스꽝스럽게 보이도록 아주 큰 머리를 줍니다. 다리만 한 숟가락처럼 일상 사물을 거대하게 만든 조각은 규모 때문에 우리를 놀라게 합니다.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "키가 머리 7½개 높이인 인체",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "미술의 요소"]] }])),
  grid: { text: `서로 같은 원반 ${M.CELLS - 1}개. 모두 같기 때문에 다른 원반 하나가 두드러집니다.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "같다"], ['value', 'dark']] },
  focal: { text: "초점: 다른 원반.", facts: s => [["다르게 만든 방법", M.WAYS[M.emphAt(s).k][0]], ['place', "중심에서 벗어남"]] },
  motif: { text: `사각형 하나를 ${M.MOTIFS}번 되풀이함. 반복은 통일을 만드는 가장 간단한 방법입니다.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "타일 하나가 모양은 그대로 두고 색만 바뀜: 통일된 한 가족 안의 변화.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `흰색에서 검은색까지 ${M.STEPS}단계의 명도 단계.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "흰색과 검은색"]] },
  ground: { text: "바탕(배경)이 흰색에서 검은색으로, 다시 흰색으로 단계를 밟습니다.", facts: s => [["바탕 단계", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "검은 사각형. 얼마나 두드러지는지는 뒤의 바탕에 달려 있습니다.", facts: s => [["그 단계", `${M.FIG_STEP}`], ["단계 떨어짐", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "시소의 받침점처럼 그린 그림의 가운데.", facts: () => [["수평이 되는 때", "무게 × 거리가 같음"]] },
  left: { text: "왼쪽: 비대칭 배치에서 가운데 가까이에 있는 크고 밝은 모양.", facts: () => [["무게 × 거리", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "오른쪽: 가운데에서 멀리 있는 작고 어두운 모양.", facts: () => [["무게 × 거리", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `서 있는 성인 인체, 키가 약 머리 ${M.HEADS}개 높이.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "머리의 가운데"]] },
  heads: { text: "자로 쓴 머리: 인체 옆에 머리를 쌓아 비례를 확인합니다.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
