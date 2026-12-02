// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "6단원", title: "알켄과 알카인", sub: "π 결합을 가로질러 첨가하기",
    body: `
      <p class="lede">C=C 이중 결합은 σ 결합 하나와 π 결합 하나로 이루어져 있으며, π 전자는 평면의 위와 아래에 드러나 있습니다. 전자를 원하는 친전자체가 이 전자를 공격합니다. π 결합이 끊어지고 새 σ 결합 두 개가 생기는 것이 <b>첨가</b>입니다.</p>
      <p>그림은 프로펜에 HBr이 첨가되는 모습입니다. H는 한쪽 탄소에, Br은 다른 쪽 탄소에 붙는데, 어느 쪽이 어디로 가는지는 우연이 아닙니다.</p>
      <p>이 단원에서는 알켄이 얼마나 안정한지, HX와 물의 첨가(그리고 H가 그 자리로 가는 이유), 할로젠의 첨가, 한쪽 면에서의 첨가, 이중 결합의 절단, 알카인의 삼중 결합을 다룹니다.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "프로펜에 HBr이 첨가된다",
  },
  {
    kicker: '6.1', title: "알켄의 안정성", sub: "수소화 열",
    body: `
      <p class="lede">C=C에 H<sub>2</sub>가 첨가되면 열이 나옵니다. 수소화되어 같은 알케인이 되는 알켄은 모두 같은 에너지에서 끝나므로, 방출된 열은 알켄이 원래 얼마나 안정했는지를 비교해 줍니다. <b>열이 적을수록 더 안정합니다.</b></p>
      <p>막대의 값은 kJ/mol 단위로 에틸렌 ${dH('ethene')}, 프로펜 ${dH('propene')}, cis-2-뷰텐 ${dH('cisbutene')}, trans-2-뷰텐 ${dH('transbutene')}, 3치환 알켄 ${dH('trisub')}, 4치환 알켄 ${dH('tetrasub')}입니다.</p>
      <p><b>C=C에 알킬기가 많을수록 더 안정합니다.</b> 알킬기는 sp² 탄소에 전자 밀도를 주고(초공액 효과), sp²–sp³ 결합은 sp³–sp³ 결합보다 더 강합니다.</p>
      <p><b>trans가 cis보다 안정합니다.</b> 2-뷰텐에서 약 ${M.cisTrans()} kJ/mol 차이입니다. cis 이성질체에서는 두 메틸기가 같은 쪽에서 서로 밀치기 때문입니다.</p>
      <p>이중 결합에 붙은 알킬기의 수로 보면 안정성 순서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "수소화 열",
  },
  {
    kicker: '6.2', title: "HX 첨가", sub: "마르코브니코프 규칙",
    body: `
      <p class="lede">HBr, HCl, HI는 두 단계로 첨가됩니다. π 전자가 H<sup>+</sup>를 받아 탄소 양이온이 남고, 이어서 할라이드 이온이 거기에 결합합니다.</p>
      <p><b>마르코브니코프 규칙.</b> H는 이미 H가 더 많은 알켄 탄소에 붙고, 그래서 할로젠은 더 많이 치환된 탄소에 놓입니다. 프로펜에서는 1-브로모프로페인이 아니라 2-브로모프로페인이 생깁니다.</p>
      <p><b>이유.</b> CH<sub>2</sub> 쪽 끝에 H가 붙으면 <b>2차</b> 탄소 양이온이 남고, 가운데 탄소에 붙으면 <b>1차</b> 양이온이 남습니다. 2차 양이온이 더 안정하며, 하몬드 가설에 따라 이를 만드는 단계의 장벽이 더 낮습니다(에너지 도표: 검정색 대 파란색).</p>
      <p>현대적인 표현은 이렇습니다. 친전자체는 더 안정한 탄소 양이온이 만들어지도록 첨가됩니다.</p>
      <p><b>자리 옮김</b>은 SN1에서처럼 여기서도 일어납니다. 하이드라이드 이동이나 메틸 이동으로 처음 양이온이 더 안정한 양이온이 된다면, 생성물의 일부는 이동한 양이온에서 나옵니다.</p>
      <p><b>예외.</b> 과산화물이 있을 때 HBr은 라디칼 연쇄 반응으로 반대 방향(역마르코브니코프)으로 첨가됩니다. 이때는 Br 원자가 먼저 첨가되기 때문입니다.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "HBr의 마르코브니코프 첨가",
  },
  {
    kicker: '6.3', title: "물 첨가", sub: "알코올로 가는 세 가지 경로",
    body: `
      <p class="lede">알켄에 물이 첨가되면 알코올이 됩니다. OH가 어디에 붙는지, 그리고 탄소 골격이 자리 옮김을 할 수 있는지가 다른 세 가지 표준 경로가 있습니다.</p>
      <ul>
        <li><b>산 촉매 수화</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): 탄소 양이온을 거치므로 마르코브니코프 방식이며 자리 옮김이 일어날 수 있습니다.</li>
        <li><b>옥시수은화-탈수은화</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, 그다음 NaBH<sub>4</sub>): 자유 탄소 양이온 대신 다리 모양의 머큐리늄 이온을 거칩니다. 마르코브니코프 방식이며 자리 옮김이 없습니다.</li>
        <li><b>하이드로보레이션-산화</b> (BH<sub>3</sub>, 그다음 H<sub>2</sub>O<sub>2</sub>, NaOH): B와 H가 함께 한쪽 면에서(<b>syn</b>) 첨가되며, B는 입체 장애가 더 적은 탄소에 붙습니다. 산화되면 B가 있던 자리에 같은 입체 배열로 OH가 놓입니다. <b>역마르코브니코프</b> 방식입니다.</li>
      </ul>
      <p>프로펜에서 앞의 둘은 2-프로판올을, 하이드로보레이션은 1-프로판올을 줍니다.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "마르코브니코프 방식인가 아닌가",
  },
  {
    kicker: '6.4', title: "할로젠 첨가", sub: "브로모늄 이온, 그리고 anti 첨가",
    body: `
      <p class="lede">Br<sub>2</sub>와 Cl<sub>2</sub>는 C=C에 첨가되어 1,2-다이할라이드를 만듭니다. Br<sub>2</sub>가 다가오면 π 전자가 그쪽으로 밀려 들어가 Br 하나가 결합하고 다른 하나는 Br<sup>−</sup>로 떠납니다.</p>
      <p>결합한 브로민은 두 탄소를 다리처럼 잇습니다. 열린 탄소 양이온이 아니라 세 원소로 이루어진 고리인 <b>브로모늄 이온</b>입니다. 이것이 예전 이중 결합의 한쪽 면을 덮습니다.</p>
      <p>그러면 브로민화 이온이 SN2에서처럼 <b>반대쪽 면</b>에서 탄소를 공격하여 고리를 엽니다. 두 Br은 서로 반대쪽 면에 놓이게 됩니다. 이것이 <b>anti 첨가</b>입니다. 사이클로헥센에서는 trans-1,2-다이브로모사이클로헥세인만 생깁니다.</p>
      <p><b>물속에서는</b> 엄청나게 많은 용매가 브로민화 이온 대신 브로모늄 이온을 엽니다. 그 결과가 <b>할로하이드린</b>이며, Br과 OH는 anti이고 OH는 더 많이 치환된 탄소에 붙습니다(그 탄소가 양전하를 더 많이 띠기 때문입니다).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Br₂의 anti 첨가",
  },
  {
    kicker: '6.5', title: "syn 첨가와 절단", sub: "수소화, 에폭사이드, 다이올, 오존 분해",
    body: `
      <p class="lede">어떤 시약은 새로운 두 기를 같은 면에서 붙입니다. 이것이 <b>syn 첨가</b>입니다.</p>
      <ul>
        <li><b>수소화</b> (Pd, Pt 또는 Ni과 H<sub>2</sub>). 금속이 표면에서 H<sub>2</sub>를 H 원자로 쪼개고, 알켄이 그 위에 납작하게 누워 아래쪽에서 둘을 모두 받습니다.</li>
        <li><b>에폭시화</b> (mCPBA 같은 과산): C=C에 O 하나가 첨가되어 세 원소 고리가 생깁니다. 에폭사이드를 물과 산으로 열면 anti 다이올이 됩니다.</li>
        <li><b>다이하이드록시화</b> (OsO<sub>4</sub>, 그다음 NaHSO<sub>3</sub>): 고리형 오스메이트를 거쳐 OH 두 개가 syn으로 붙습니다.</li>
      </ul>
      <p><b>오존 분해</b>는 이중 결합을 완전히 끊습니다. O<sub>3</sub>를 쓰고 이어서 약한 환원제(Zn 또는 (CH<sub>3</sub>)<sub>2</sub>S)를 쓰면 각 알켄 탄소가 C=O가 됩니다. 2-메틸-2-뷰텐은 아세톤과 아세트알데하이드를 줍니다. 카보닐 조각을 거꾸로 읽으면 이중 결합이 어디에 있었는지 알 수 있습니다.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "금속 표면에서의 수소화",
  },
  {
    kicker: '6.6', title: "알카인", sub: "π 결합 두 개, 그리고 산성인 H",
    body: `
      <p class="lede">C≡C 삼중 결합은 σ 결합 하나와 π 결합 둘로 이루어져 있고 두 탄소는 sp이며 직선형입니다. 알카인은 알켄이 하는 첨가를 대부분 하며, 종종 두 번 합니다.</p>
      <p><b>반만 환원하기.</b> <b>린들러 촉매</b>(납과 퀴놀린으로 독을 입힌 Pd)위의 H<sub>2</sub>는 H<sub>2</sub> 한 분자를 syn으로 첨가하여 <b>cis</b> 알켄이 됩니다. <b>액체 암모니아 속의 나트륨</b>은 전자, 양성자, 전자, 양성자 순으로 첨가하며, 중간체는 두 기가 서로 떨어진 상태로 안정화됩니다. 그래서 <b>trans</b> 알켄이 됩니다. 일반적인 Pd와 H<sub>2</sub>는 알케인까지 끝까지 갑니다.</p>
      <p><b>수화</b>(H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>)는 에놀을 만들고 이것이 케톤이 됩니다. 말단 알카인은 메틸 케톤을 줍니다.</p>
      <p><b>말단 알카인은 산입니다.</b> ≡C–H의 pKa는 약 ${M.ALKYNE.pKa.ethyne}로, 알켄의 C–H의 ${M.ALKYNE.pKa.ethene}과 비교됩니다. 전자쌍을 가진 sp 오비탈은 절반이 s 성질이어서 핵에 가깝기 때문입니다. NaNH<sub>2</sub>(암모니아의 pKa는 ${M.ALKYNE.pKa.ammonia})가 이 H를 떼어 내며, 생긴 아세틸라이드 음이온은 친핵체로서 1차 할로젠화 알킬과 SN2로 새 C–C 결합을 만듭니다.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "알카인에서 cis 또는 trans 알켄으로",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "각 알켄에 H₂가 첨가될 때 방출되는 열. 모두 알케인으로 끝나므로, 열이 적다는 것은 알켄의 에너지가 처음부터 낮았다는 뜻입니다. 즉 더 안정합니다.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "위에 나타낸 알켄과 그 수소화 열.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, 이중 결합의 알킬기 수(탄소는 빨간색): ${h.subs}.`, facts: () => [["수소화 열", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "프로펜과 HBr. H(빨강)는 CH₂ 쪽 끝에 첨가되고, Br(파랑)은 가운데 탄소에 놓입니다.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "2차 탄소 양이온과 그 비어 있는 p 오비탈. 알킬기 두 개가 이를 안정화합니다.", facts: () => [['type', "2차 (2°)"]] },
  arrows: { text: "첫 번째 화살표: π 전자쌍이 HBr에서 양성자를 가져갑니다. 두 번째: 브로민화 이온의 전자쌍이 양이온과 결합합니다.", facts: () => [['steps', '2']] },
  paths: { text: "가능한 두 경로의 에너지: 2차 양이온을 거치는 경로(검정)와 1차 양이온을 거치는 경로(파랑). 더 낮은 경로가 우세합니다.", facts: () => [["더 빠른 경로", "2° 양이온을 거침"]] },
  alkene: { text: "프로펜: 물이 첨가되는 이중 결합(파랑).", facts: () => [] },
  markov: { text: "2-프로판올: OH가 더 많이 치환된 탄소에 붙음. 산 촉매 수화 또는 옥시수은화에서 생김.", facts: () => [['rule', "마르코브니코프"]] },
  boron: { text: "1-프로판올: OH가 끝 탄소에 붙음. 하이드로보레이션-산화에서 생김.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "어떤 경로가 어떤 알코올을 만드는지. 화살표는 위에 이름이 적힌 경로를 가리킵니다.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "에틸렌과 Br₂. 첫 번째 Br(빨강)이 두 탄소를 다리처럼 잇고, 두 번째는 브로민화 이온(파랑)으로 떠났다가 아래에서 돌아옵니다.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "브로민화 이온이 다리 역할을 하는 Br의 반대쪽 면에서 탄소를 공격하여 고리를 엽니다.", facts: () => [['addition', 'anti']] },
  metal: { text: "촉매의 표면. H₂에서 쪼개진 H 원자를 붙잡고 있습니다.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "에틸렌이 납작하게 내려앉아 금속 쪽에서 H 두 개(빨강)를 받고 에테인이 되어 떠납니다.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "2-뷰타인. 두 sp 탄소(빨강)와 그 이웃들이 한 직선 위에 놓입니다.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "린들러 촉매에서 H₂로 생긴 cis-2-뷰텐: H 두 개가 한쪽 면에서 첨가됩니다.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "액체 암모니아 속의 나트륨으로 생긴 trans-2-뷰텐.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "같은 알카인의 두 가지 환원: cis 알켄과 trans 알켄으로.", facts: () => [] },
};
