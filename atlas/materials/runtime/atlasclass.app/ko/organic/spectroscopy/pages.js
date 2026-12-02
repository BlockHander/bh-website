// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "7장", title: "분광학", sub: "화학자가 구조를 보는 방법",
    body: `
      <p class="lede">아세트산 에틸을 보고 그 원자를 본 사람은 아무도 없습니다. 그 구조를 아는 것은 빛, 자석, 전자빔에 대해 오직 그 구조만이 낼 수 있는 방식으로 반응하기 때문입니다.</p>
      <p>그림은 그 양성자 NMR 스펙트럼입니다. 수소의 종류마다 하나씩 세 개의 신호가 있고, 높이의 비는 3 : 2 : 3이며, 모양은 각 묶음의 이웃을 알려 줍니다.</p>
      <p>이 단원에서는 네 가지 표준 도구를 다룹니다. <b>질량 분석법</b>(분자의 질량과 조각), <b>적외선</b>(어떤 결합이 있는지), <b>¹H NMR</b>과 <b>¹³C NMR</b>(수소와 탄소가 어떻게 이어져 있는지).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "아세트산 에틸의 ¹H NMR 스펙트럼",
  },
  {
    kicker: '7.1', title: "질량 분석법", sub: "질량, 그리고 동위 원소",
    body: `
      <p class="lede">질량 분석기는 각 분자에서 전자를 하나 떼어 내 라디칼 양이온인 <b>분자 이온</b> M<sup>+</sup>를 만듭니다. 이온은 질량 대 전하비 <i>m/z</i>로 분류되며, 전하가 1이면 그것이 곧 질량입니다.</p>
      <p>많은 분자 이온이 부서지며, 그 조각도 기록됩니다. 가장 높은 봉우리는 <b>기준 봉우리</b>로 100으로 정합니다. 2,2-다이메틸프로페인은 M<sup>+</sup>가 전혀 나타나지 않습니다. 곧바로 tert-뷰틸 양이온 <i>m/z</i> 57로 쪼개지기 때문입니다.</p>
      <p><b>동위 원소는 지문을 남깁니다.</b> 염소는 ³⁵Cl이 ${M.ISO.Cl[0][1]}%, ³⁷Cl이 ${M.ISO.Cl[1][1]}%이므로 Cl이 하나인 화합물은 M과 M+2가 약 3 : 1로 나타납니다(CH<sub>3</sub>Cl: 50과 52). 브로민은 ⁷⁹Br과 ⁸¹Br이 각각 약 절반이어서 M과 M+2가 거의 1 : 1입니다(CH<sub>3</sub>Br: 94와 96). 탄소는 1.1%가 ¹³C이며 작은 M+1을 더합니다.</p>
      <p><b>고분해능</b> 기기는 질량을 소수점 아래 네 자리까지 측정하여, 정수 질량이 같은 분자식도 구별할 수 있습니다.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "CH₃Cl과 CH₃Br의 분자 이온",
  },
  {
    kicker: '7.2', title: "적외선 분광법", sub: "어떤 결합이 있는가",
    body: `
      <p class="lede">결합은 진동하며, 각 결합은 결합의 세기와 연결된 원자의 질량으로 정해지는 진동수로 신축합니다. 두 추 사이의 용수철과 같습니다. 그 진동수의 적외선은 흡수됩니다.</p>
      <p>IR 스펙트럼은 진동수에 비례하는 <b>파수</b> 1/λ(cm<sup>−1</sup>)에 대해 그립니다. 더 강한 결합과 더 가벼운 원자는 더 빠르게 진동하므로 파수가 더 높습니다.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, 수소 결합 때문에 넓음.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, 거의 모든 유기 화합물에 있음.</li>
        <li><b>C=O</b>: 1670에서 1780 사이의 강하고 날카로운 띠. 케톤은 ${ir('C=O').at} 근처, 에스터는 1735 근처, 포화 알데하이드는 1730 근처.</li>
        <li><b>C≡C</b>: 2100–2260. <b>N–H</b>: 3300–3500, O–H보다 날카로움.</li>
      </ul>
      <p>그래서 한 번만 봐도 답이 나옵니다. C=O가 있는가? O–H가 있는가? 1500 cm<sup>−1</sup> 아래에는 복잡한 <b>지문 영역</b>이 있는데, 화합물마다 고유하지만 띠 하나하나를 읽기는 어렵습니다.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "신축하는 결합과 그 띠",
  },
  {
    kicker: '7.3', title: "¹H NMR: 화학적 이동", sub: "각 종류의 H가 나타나는 곳",
    body: `
      <p class="lede">강한 자기장 속에서 각 ¹H 핵은 장과 같은 방향 또는 반대 방향으로 정렬할 수 있으며, 알맞은 진동수의 라디오파가 이를 뒤집습니다. 각 H 주위의 전자가 그것을 조금 가려 주므로, 환경이 다른 H는 조금씩 다른 진동수에서 흡수합니다.</p>
      <p><b>화학적 이동</b> δ는 기준 물질 테트라메틸실레인(δ 0)으로부터 ppm 단위로 그 위치를 알려 줍니다. 근처의 전기 음성도가 큰 원자와 π 결합은 전자 밀도를 끌어갑니다. 그러면 H는 <b>가려짐이 줄어</b> 더 왼쪽(더 큰 δ)에 나타납니다.</p>
      <p>아세트산 에틸에는 세 종류의 H가 있습니다.</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (알킬 CH<sub>3</sub>, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p><b>동등한 H</b>는 하나의 신호를 줍니다. 각 신호 아래의 <b>면적</b>은 그 신호의 H 수에 비례합니다. 여기서는 3 : 2 : 3입니다. 더 바깥쪽에는 바이닐 H 4.5–6.5, 방향족 6.5–8.0, 알데하이드 9.7–10.0, 카복실산 11–12가 있습니다.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "세 종류의 H, 세 개의 신호",
  },
  {
    kicker: '7.4', title: "¹H NMR: 갈라짐", sub: "이웃 세기",
    body: `
      <p class="lede">각 H는 다음 탄소에 붙은 H의 작은 자석도 느끼며, 이 자석은 장과 같은 방향이거나 반대 방향일 수 있습니다. 그래서 신호가 여러 선으로 갈라집니다.</p>
      <p><b>n + 1 규칙.</b> 인접한 탄소에 동등한 이웃 H가 <i>n</i>개 있는 H 묶음은 <i>n</i> + 1개의 선을 주며, 세기는 파스칼의 삼각형을 따릅니다.</p>
      <table class="data"><tr><th>이웃 <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>선</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>이름</td><td>단일선</td><td>이중선</td><td>삼중선</td><td>사중선</td></tr></table>
      <p>아세트산 에틸의 O–CH<sub>2</sub>에는 이웃(CH<sub>3</sub>)이 셋 있어서 <b>사중선</b>입니다. 그 CH<sub>3</sub>에는 이웃(CH<sub>2</sub>)이 둘 있어서 <b>삼중선</b>입니다. 아세틸 CH<sub>3</sub>는 다음 탄소에 H가 없으므로 <b>단일선</b>입니다. 면적이 2 : 3인 사중선과 삼중선은 에틸기의 특징입니다.</p>
      <p>선 사이의 간격이 <b>결합 상수</b> <i>J</i>이며 여기서는 ${M.J} Hz입니다. 서로를 갈라지게 하는 두 묶음은 같은 <i>J</i>를 가집니다. 이 값은 장의 세기와 무관하므로, 더 강한 자석에서는 ppm으로 나타낸 선들이 더 가까이 모입니다. ${M.MHZ} MHz에서 ${M.J} Hz는 ${(M.J / M.MHZ).toFixed(2)} ppm입니다.</p>
      <p>O나 N에 붙은 H는 보통 빠르게 교환되어 갈라지지도, 갈라지게 하지도 않습니다.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "사중선과 삼중선",
  },
  {
    kicker: '7.5', title: "¹³C NMR", sub: "탄소의 종류마다 선 하나",
    body: `
      <p class="lede">탄소의 1.1%만이 ¹³C이며, ¹H처럼 핵 스핀을 가집니다. 스펙트럼은 보통 각 종류의 탄소가 갈라짐 없이 선 하나를 주도록 측정합니다.</p>
      <p>범위는 더 넓어서 0에서 220 ppm입니다. sp³ 탄소는 0에서 90, sp² 탄소는 110에서 220이며, 카보닐 탄소는 가장 왼쪽인 160에서 220에 있습니다. 아세트산 에틸: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>선의 수를 세면 탄소의 종류 수를 알 수 있습니다.</b> 대칭 때문에 탄소가 동등해지는 경우가 있습니다. 벤젠은 선 하나를 주고, 탄소 여섯 개짜리 사슬인 헥세인은 선 셋만 줍니다.</p>
      <p>선의 높이는 ¹H 면적과 달리 탄소의 수에 비례하지 않습니다. C=O처럼 H가 없는 탄소는 보통 약합니다.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "아세트산 에틸의 ¹³C 스펙트럼",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "클로로메테인. Cl(빨강)은 ³⁵Cl이거나 ³⁷Cl입니다.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "브로모메테인. Br(빨강)은 ⁷⁹Br이거나 ⁸¹Br이며, 거의 같은 비율입니다.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "CH₃Cl의 분자 이온: ³⁵Cl이면 50, ³⁷Cl이면 52, 약 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "CH₃Br의 분자 이온: 94와 96, 거의 같음.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "에탄올: O–H가 신축하며 3400 cm⁻¹ 근처에서 흡수합니다.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "아세톤: C=O 신축이 1715 cm⁻¹에서 강하게 흡수하고, C–H는 2900 근처에서 흡수합니다.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "흔한 결합이 흡수하는 곳. 스펙트럼처럼 파수는 오른쪽으로 갈수록 줄어듭니다.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "지금 신축하는 결합의 띠.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "아세트산 에틸. 강조된 신호의 H는 빨강.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "전체 ¹H 스펙트럼: 1.26의 삼중선, 2.04의 단일선, 4.12의 사중선.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "강조된 신호와 그 신호를 만드는 H.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "에틸기: 강조된 H(빨강)가 이웃(파랑)에 의해 갈라집니다.", facts: () => [['CH₂', "이웃 3개: 사중선"], ['CH₃', "이웃 2개: 삼중선"]] },
  quartet: { text: "O–CH₂ 신호의 확대: 선 네 개, 1 : 3 : 3 : 1, 7.2 Hz 간격.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "CH₃ 신호의 확대: 선 세 개, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "아세트산 에틸의 서로 다른 탄소 네 개. 강조된 탄소는 빨강.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "¹³C 스펙트럼: 탄소의 종류마다 선 하나.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "분자에서 강조된 탄소의 선.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
