// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "10장", title: "카복실산과 그 유도체", sub: "첨가한 뒤, 떠난다",
    body: `
      <p class="lede">산 염화물, 산 무수물, 에스터, 아마이드는 모두 떠날 수 있는 기가 붙은 C=O를 가지고 있습니다. 그래서 친핵체의 행동이 달라집니다. 친핵체가 첨가되고, 이어서 C=O가 되살아나며 그 기를 밀어냅니다.</p>
      <p>그림이 이를 보여 줍니다. 메톡사이드가 염화 아세틸에 첨가되어 정사면체 중간체가 만들어지고, 염화 이온이 떠납니다. 생성물은 에스터인 아세트산 메틸입니다.</p>
      <p>이 단원에서는 카복실산 자체, 반응성의 순서, 첨가-제거 메커니즘, 에스터 만들기, 그리고 사다리의 맨 아래에 있는 아마이드와 나이트릴을 다룹니다.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "메톡사이드가 염화 이온을 대신한다",
  },
  {
    kicker: '10.1', title: "카복실산", sub: "C=O에 붙은 OH",
    body: `
      <p class="lede">카복실산 RCO<sub>2</sub>H는 알코올보다 훨씬 산성이 강합니다. 아세트산의 pKa는 ${M.ACID.pKa}이고, 에탄올은 약 ${M.ACID.ethanolPKa}입니다.</p>
      <p>이유는 음이온에 있습니다. 카복실산 이온 RCO<sub>2</sub><sup>−</sup>에서는 음전하가 공명을 통해 두 산소에 똑같이 나뉘고, 알콕사이드에서는 한 산소에 머뭅니다.</p>
      <p>pH 7에서 아세트산의 99% 넘게 이온화되어 있습니다(${(100 * M.ionized(7)).toFixed(1)}%). 그래서 세포 속의 산은 음이온 이름으로 불립니다. 아세트산 이온, 피루브산 이온, 젖산 이온처럼요.</p>
      <p>카복실산은 <b>수소 결합 두 개</b>로 짝을 이룹니다. 각 O–H가 상대 분자의 C=O와 결합합니다. 그래서 아세트산의 끓는점은 ${M.ACID.bp} °C로, 몰질량만으로 짐작하는 값보다 훨씬 높습니다.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "아세트산 이합체",
  },
  {
    kicker: '10.2', title: "유도체와 그 순서", sub: "이탈기가 좋을수록 더 빠르다",
    body: `
      <p class="lede">각 유도체는 RC(=O)–Y입니다. Y<sup>−</sup>가 약한 염기일수록 더 쉽게 떠나고, 그 짝산의 pKa는 더 낮습니다.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): ${l.lg}(으)로 떠남. ${l.acid}의 pKa는 ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>그래서 산 염화물이 가장 빠르게, 아마이드가 가장 느리게 반응합니다. 반응성이 큰 유도체는 반응성이 작은 유도체로 곧바로 바꿀 수 있지만, 그 반대는 안 됩니다. 산 염화물에 알코올을 넣으면 에스터가, 암모니아를 넣으면 아마이드가 생깁니다.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "반응성의 사다리",
  },
  {
    kicker: '10.3', title: "첨가, 그다음 제거", sub: "친핵성 아실 치환",
    body: `
      <p class="lede">친핵체는 케톤에서처럼 카보닐 탄소에 첨가됩니다. π 전자쌍이 O로 옮겨 가고, 탄소는 <b>정사면체 중간체</b>가 됩니다.</p>
      <p>케톤은 여기서 멈춥니다. 하지만 여기서는 탄소에 떠날 수 있는 기가 붙어 있어서, O<sup>−</sup>가 전자쌍을 다시 내려보내 C=O가 되살아나고 Y<sup>−</sup>가 떠납니다. Nu가 Y를 대신하는 것입니다.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>두 단계, 두 개의 언덕, 그 사이의 중간체. 대표적인 반응은 다음과 같습니다.</p>
      <ul>
        <li><b>가수분해:</b> 물이 산을 만듭니다. 에스터에는 산이나 염기가, 아마이드에는 오랜 가열이 필요합니다.</li>
        <li><b>비누화:</b> NaOH가 에스터를 카복실산 이온과 알코올로 바꾸며, 산이 곧바로 탈양성자화되므로 비가역적입니다.</li>
        <li><b>환원:</b> LiAlH<sub>4</sub>는 에스터를 1차 알코올로, 아마이드를 아민으로 바꿉니다.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "두 단계, 하나의 중간체",
  },
  {
    kicker: '10.4', title: "피셔 에스터화", sub: "산, 알코올, 그리고 평형",
    body: `
      <p class="lede">카복실산과 알코올을 산 촉매와 함께 가열하면 에스터와 물이 생깁니다. 촉매가 C=O에 양성자를 붙여 주어서 약한 친핵체도 첨가될 수 있습니다.</p>
      <p>모든 단계가 가역적이며 평형 상수는 ${M.FISCHER.K} 근처입니다. 각각 1당량씩 쓰면 산의 약 ${(100 * M.esterYield(1)).toFixed(0)}%만 에스터가 됩니다.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>더 많이 얻으려면 르샤틀리에 원리를 씁니다. 알코올을 많이 넣거나, 생기는 물을 제거합니다. 알코올 10당량이면 약 ${(100 * M.esterYield(10)).toFixed(0)}%가 에스터입니다. 그래프는 K = ${M.FISCHER.K}로 가정했습니다.</p>
      <p>에스터는 과일에 향을 줍니다. 반대 반응인 산 촉매 가수분해는 많은 물에서 같은 메커니즘이 거꾸로 일어나는 것입니다.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "알코올이 많을수록 에스터도 많다",
  },
  {
    kicker: '10.5', title: "아마이드와 나이트릴", sub: "가장 반응성이 낮다",
    body: `
      <p class="lede">아마이드에서는 N의 비공유 전자쌍이 C=O와 공유됩니다. 한 공명 구조에서는 C와 N 사이가 이중 결합이고 O에 음전하가 놓입니다.</p>
      <p>그 결과는 세 가지입니다. C–N 결합이 부분 이중 결합 성질을 띠어서 이 부분이 평평하고 자유롭게 회전하지 못합니다. N의 전자쌍이 쓰이고 있으므로 N은 염기성이 없습니다. 그리고 카보닐 탄소는 모든 유도체 가운데 친전자성이 가장 낮습니다.</p>
      <p>이런 안정성 덕분에 단백질이 아마이드 결합(펩타이드 결합)으로 이어져 있습니다. 효소 없이도 물속에서 몇 년을 버팁니다.</p>
      <p><b>나이트릴</b> R–C≡N은 산과 산화 수준이 같습니다. 산이나 염기로 가수분해하면 (아마이드를 거쳐) 카복실산이 되고, LiAlH<sub>4</sub>로 환원하면 1차 아민이 됩니다.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "아세트아마이드의 공유된 전자쌍",
  },
];

export const PLATES = {
  acyl: { text: "염화 아세틸과 메톡사이드. 메톡사이드의 O(빨강)가 첨가되고, Cl(파랑)이 떠납니다.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "먼저 친핵체의 전자쌍이 C로, π 전자쌍이 O로 이동합니다. 그다음 O의 전자쌍이 되돌아 내려오고 C–Cl 전자쌍이 떠납니다.", facts: () => [] },
  profile: { text: "반응 경로를 따른 자유 에너지(개략도): 두 개의 언덕과 그 사이의 정사면체 중간체.", facts: () => [['steps', '2']] },
  dimer: { text: "마주 보고 붙어 있는 아세트산 분자 두 개.", facts: () => [["끓는점", `${M.ACID.bp} °C`]] },
  hbonds: { text: "수소 결합 두 개(빨강): 각 O–H가 상대의 C=O와 결합합니다.", facts: () => [["아세트산의 pKa", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. 이탈기는 파란색입니다.`, facts: () => [["떠나는 형태", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "각 이탈기의 짝산의 pKa. 낮을수록 약한 염기이며 더 좋은 이탈기입니다.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "왼쪽에서 강조된 유도체.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "아세트산과 에탄올의 에스터인 아세트산 에틸.", facts: () => [] },
  yield: { text: `평형에서 에스터가 된 산의 비율, K = ${M.FISCHER.K}, 알코올의 당량에 따른 변화.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "아세트아마이드: 평평하며, C–N이 부분적으로 이중 결합입니다.", facts: () => [] },
  share: { text: "N의 비공유 전자쌍(파랑)이 공명에 맞춰 O(빨강) 쪽으로 이동합니다.", facts: () => [['C–N', "부분 이중 결합"]] },
};
