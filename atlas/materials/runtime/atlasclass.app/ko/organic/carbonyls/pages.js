// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "9장", title: "알데하이드와 케톤", sub: "친핵체가 C=O를 만날 때",
    body: `
      <p class="lede">카보닐기 C=O는 유기화학에서 가장 중요한 작용기입니다. 그 탄소는 전자가 부족하고, 평평한 이 기의 위나 아래에서 오는 공격에 열려 있습니다.</p>
      <p>그림은 기본 동작을 보여 줍니다. 친핵체, 여기서는 하이드라이드가 아세톤의 탄소에 첨가되고, C=O의 π 전자는 산소로 이동하며, 이어서 산이 그 O에 H를 붙입니다.</p>
      <p>이 단원에서는 카보닐기 자체, 하이드라이드·유기금속 화합물·사이안화 이온의 친핵성 첨가, 물과 알코올의 가역적 첨가, 아민에서 생기는 이민, 그리고 C=O를 C=C로 바꾸는 위티히 반응을 다룹니다.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "아세톤에 하이드라이드가 첨가된다",
  },
  {
    kicker: '9.1', title: "카보닐기", sub: "극성이고, 평평하며, 공격에 열려 있다",
    body: `
      <p class="lede">알데하이드는 사슬 끝에 C=O가 있고(RCHO), 케톤은 탄소 두 개 사이에 C=O가 있습니다(R<sub>2</sub>C=O).</p>
      <p>카보닐 탄소는 sp²이며, 세 σ 결합이 약 120°로 한 평면에 놓이고 π 결합이 그 위아래에 있습니다. 산소는 결합 전자를 자기 쪽으로 끌어당깁니다. O에는 δ−, C에는 δ+. C<sup>+</sup>–O<sup>−</sup> 공명 구조도 같은 것을 말해 줍니다.</p>
      <p>그래서 이 탄소는 <b>친전자체</b>이며 친핵체가 여기에 첨가됩니다. 비공유 전자쌍이 두 개인 산소는 약한 염기여서 산이 양성자를 붙이고, 그러면 탄소는 더욱 친전자성이 됩니다.</p>
      <p><b>알데하이드가 케톤보다 빨리 반응합니다.</b> 이유는 두 가지입니다. 입체적으로 H는 알킬기보다 작아서 탄소에 다가가기 쉽습니다. 전자적으로 알킬기는 전자 밀도를 주어 δ+를 누그러뜨리는데, 알데하이드에는 하나, 케톤에는 둘이 있습니다.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "극성 C=O",
  },
  {
    kicker: '9.2', title: "친핵성 첨가", sub: "하이드라이드, 그리냐르 시약, 사이안화 이온",
    body: `
      <p class="lede">친핵체는 평면의 위나 아래에서 카보닐 탄소에 다가오며, C=O 결합에 대해 약 ${M.ANGLE}°의 각으로 비어 있는 π* 오비탈로 들어갑니다. 결합이 생기면 π 전자는 O로 이동합니다. 탄소는 sp³가 되어 <b>정사면체 알콕사이드</b>가 됩니다. 그다음 산이 O에 양성자를 붙입니다.</p>
      <ul>
        <li><b>하이드라이드</b>(NaBH<sub>4</sub> 또는 LiAlH<sub>4</sub>)는 알데하이드를 1차 알코올로, 케톤을 2차 알코올로 환원합니다.</li>
        <li><b>그리냐르 시약</b> RMgBr는 탄소 사슬을 붙입니다. 폼알데하이드는 1차 알코올을, 다른 알데하이드는 2차 알코올을, 케톤은 3차 알코올을 줍니다. 강한 염기이므로 물과 알코올이 없어야 합니다.</li>
        <li><b>사이안화 이온</b>(HCN과 약간의 염기)은 한 탄소에 OH와 CN이 붙은 <b>사이아노하이드린</b>을 줍니다.</li>
      </ul>
      <p>염기성이 강한 친핵체(H<sup>−</sup>, R<sup>−</sup>)는 비가역적으로 첨가됩니다. 더 약한 친핵체(물, 알코올, CN<sup>−</sup>)는 가역적으로 첨가되며, 평형이 얼마나 치우치는지는 카보닐에 따라 달라집니다.</p>
      <p>평평한 C=O의 두 면은 위와 아래가 똑같이 열려 있으므로, 키랄한 무언가가 이끌지 않는 한 새 입체 중심은 라세미 혼합물로 만들어집니다.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "첨가, 그다음 양성자 첨가",
  },
  {
    kicker: '9.3', title: "수화물과 아세탈", sub: "물과 알코올은 가역적으로 첨가된다",
    body: `
      <p class="lede">물이 C=O에 첨가되어 <b>수화물</b>(gem-다이올, 한 탄소에 OH 두 개)이 되며, 산이나 염기가 촉매합니다. 평형 상수는 이 반응이 얼마나 진행되는지 알려 줍니다.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>폼알데하이드는 K가 약 ${HF.K.toLocaleString('en-US')}로 수화물 ${pct(HF.K)}%입니다. 아세트알데하이드는 K가 약 ${HA.K.toFixed(0)}로 대략 절반입니다. 아세톤은 K가 약 ${HK.K}로 ${pct(HK.K)}%입니다. 이 순서가 곧 반응성의 순서이며, 알데하이드가 케톤보다 앞섭니다.</p>
      <p><b>알코올</b>도 같은 방식으로 첨가됩니다. 하나가 붙으면 헤미아세탈이 되는데 대개 불안정합니다. 산과 두 번째 알코올(또는 다이올)이 있으면 OH가 양성자를 받아 물로 떠나고 두 번째 OR이 붙어 <b>아세탈</b>, 곧 한 탄소에 OR 두 개가 붙은 화합물이 됩니다.</p>
      <p>모든 단계가 가역적입니다. 물을 제거하면 아세탈 생성이 진행되고, 물과 산을 넣으면 되돌려집니다. 아세탈은 염기, 하이드라이드, 그리냐르 시약에 안정하므로, 케톤을 아세탈로 바꿔 두면 분자의 나머지가 반응하는 동안 <b>보호</b>되고, 그다음 수용액 산으로 다시 드러낼 수 있습니다.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "물이 얼마나 첨가되는가",
  },
  {
    kicker: '9.4', title: "이민과 에나민", sub: "아민이 첨가되고, 그다음 물이 떠난다",
    body: `
      <p class="lede">1차 아민 RNH<sub>2</sub>가 C=O에 첨가되고, 첨가 생성물(카비놀아민)이 물을 잃어 <b>이민</b> C=NR이 됩니다. 그림의 이민은 아세톤과 메틸아민에서 생긴 것입니다.</p>
      <p>속도는 pH에 따라 달라지며 pH ${M.BEST_PH} 근처에서 최대가 됩니다. OH가 물로 떠나려면 양성자가 붙어야 하므로 산이 필요합니다. 하지만 산이 너무 많으면 아민이 친핵체가 아닌 암모늄 이온이 됩니다. 가장 빠른 속도는 그 타협점입니다(곡선은 개략도입니다).</p>
      <p>2차 아민 R<sub>2</sub>NH는 N에 잃을 두 번째 H가 없으므로, 마지막 단계에서 이웃한 탄소에서 H를 떼어 냅니다. 이것이 <b>에나민</b> C=C–NR<sub>2</sub>입니다.</p>
      <p>이민은 많은 효소가 카보닐 화합물을 붙잡는 방식입니다. 라이신 곁사슬과의 C=N이 기질을 제자리에 잡아 줍니다.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "이민 생성과 pH",
  },
  {
    kicker: '9.5', title: "위티히 반응", sub: "C=O가 C=C가 된다",
    body: `
      <p class="lede">Ph<sub>3</sub>P=CH<sub>2</sub> 같은 <b>인 일라이드</b>는 양전하를 띤 인 옆에 친핵성 탄소를 가지고 있습니다. 이것이 알데하이드나 케톤에 첨가되면 O는 P와 결합하게 됩니다.</p>
      <p>생긴 4원 고리(옥사포스페테인)는 알켄과 트라이페닐포스핀 옥사이드 Ph<sub>3</sub>P=O로 쪼개지는데, 매우 강한 P=O 결합이 이 반응을 이끕니다.</p>
      <p>C=C는 정확히 C=O가 있던 자리에 만들어집니다. 아세톤과 Ph<sub>3</sub>P=CH<sub>2</sub>는 2-메틸프로펜을 줍니다. 사이클로헥산온은 메틸렌사이클로헥세인만 주는 반면, 그리냐르 시약을 첨가한 뒤 물을 제거하면 알켄의 혼합물이 생깁니다.</p>
      <p>일라이드는 트라이페닐포스핀과 할로젠화 알킬(SN2)로 만들고, 이어서 강한 염기로 P 옆의 H를 떼어 냅니다.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "위티히 반응",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["C=O 각도", "약 120°, 평평함"]] }],
    [`${p.key}q`, { text: "결합의 극성: 산소(빨강)에 δ−, 탄소(파랑)에 δ+.", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "π 결합의 p 오비탈이 평면 위와 아래에 있음: 친핵체가 공격하는 곳.", facts: () => [] }],
  ])),
  hydride: { text: "아세톤과 하이드라이드. H⁻(빨강)가 카보닐 C(파랑)에 첨가되고, O가 π 전자쌍을 받음.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `약 ${M.ANGLE}°`]] },
  nu: { text: "화살표 두 개: 친핵체의 전자쌍이 C로, π 전자쌍이 O로.", facts: () => [] },
  logk: { text: "세 가지 카보닐의 수화 상수, 로그 눈금.", facts: () => M.HYD.map(h => [h.name, `수화물 ${pct(h.K)}%`]) },
  thisk: { text: "위에서 강조된 카보닐의 수화 상수.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["평형에서의 수화물", `${pct(h.K)}%`]] }])),
  imine: { text: "N-메틸-2-프로판이민: 아세톤의 O가 N–CH₃로 바뀜(N은 빨강).", facts: () => [['bond', 'C=N']] },
  rate: { text: "pH에 따른 이민 생성 속도: 개략도, 4.5 근처에서 최대.", facts: () => [["최적 pH", `${M.BEST_PH}`]] },
  ketone: { text: "아세톤. O(빨강)가 인과 함께 떠납니다.", facts: () => [] },
  alkene: { text: "2-메틸프로펜: 아세톤의 O가 있던 자리에 일라이드의 CH₂(파랑)가 있음.", facts: () => [] },
  swap: { text: "위티히 반응: Ph₃P=CH₂가 자기 CH₂를 O와 맞바꿈.", facts: () => [['by-product', 'Ph₃P=O']] },
};
