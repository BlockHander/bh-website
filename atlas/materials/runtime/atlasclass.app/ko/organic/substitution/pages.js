// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "5장", title: "치환 반응과 제거 반응", sub: "이탈기를 가진 탄소에서 일어나는 일",
    body: `
      <p class="lede">할로젠과 결합한 탄소는 약간 양전하를 띠며, 할라이드 이온은 결합 전자와 함께 떠날 수 있습니다. 그다음에는 두 가지 일이 일어날 수 있습니다. <b>친핵체</b>가 할라이드 이온의 자리를 차지하거나(치환), <b>염기</b>가 이웃한 H를 떼어 내어 이중 결합이 생깁니다(제거).</p>
      <p>그림은 가장 간단한 경우를 보여 줍니다. 브로모메테인에서 수산화 이온이 브로민화 이온을 한 단계에 매끄럽게 대신합니다.</p>
      <p>각 종류에는 느린 단계에 무엇이 관여하느냐에 따라 이름 붙은 두 가지 메커니즘이 있습니다. <b>SN2</b>와 <b>E2</b>(화학종 둘, 한 단계), <b>SN1</b>과 <b>E1</b>(화학종 하나, 탄소 양이온을 거침). 이 단원에서는 각각, 무엇이 속도를 정하는지, 그리고 주어진 기질과 시약이 어느 쪽을 택할지 가리는 법을 다룹니다.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "SN2 반응",
  },
  {
    kicker: '5.1', title: "SN2 반응", sub: "한 단계, 뒤쪽에서",
    body: `
      <p class="lede"><b>SN2</b>는 치환(substitution), 친핵성(nucleophilic), 이분자(bimolecular)를 뜻합니다. 이탈기가 떠나는 동안 친핵체의 비공유 전자쌍이 탄소를 공격하며, 모두 한 단계에 일어납니다.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>뒤쪽 공격.</b> 친핵체는 이탈기의 반대쪽에서 C–Br 반결합성 오비탈로 들어옵니다. <b>전이 상태</b>에서 탄소는 둘과 부분적으로 결합하고 있으며, 나머지 세 기는 그 사이에서 평평하게 놓입니다.</p>
      <p><b>반전.</b> 세 기가 바람 속의 우산처럼 뒤집힙니다. 입체 중심에서는 배치가 반전됩니다(<b>발덴 반전</b>). (R)-2-브로모뷰테인과 수산화 이온은 (S)-2-뷰탄올을 줍니다.</p>
      <p><b>속도론.</b> 두 화학종이 모두 하나의 전이 상태에 들어 있으므로 속도는 둘 모두에 의존합니다.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>어느 쪽 농도든 두 배로 하면 속도도 두 배가 됩니다. 에너지 도표에는 봉우리가 하나 있고 중간체는 없습니다.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: 뒤쪽 공격과 반전",
  },
  {
    kicker: '5.2', title: "SN2를 빠르게 하는 것", sub: "기질, 친핵체, 이탈기, 용매",
    body: `
      <p class="lede">SN2의 속도를 정하는 것은 네 가지입니다.</p>
      <p><b>기질.</b> 친핵체는 탄소의 뒤쪽에 닿아야 합니다. 거기에 붙은 알킬기 하나하나가 방해가 됩니다. 메틸 &gt; 1차 &gt; 2차이며, 3차 할로젠화물은 SN2로는 전혀 반응하지 않습니다. 바이닐 할로젠화물과 아릴 할로젠화물도 마찬가지입니다.</p>
      <p><b>친핵체.</b> CH<sub>3</sub>Br에서 물에 대한 상대 속도(막대, 로그 눈금)는 수산화 이온 ${n(ho)}, 염화 이온 ${n(cl)}, 아이오딘화 이온 ${n(iod)}입니다. 음이온은 중성인 짝산보다 낫고(H<sub>2</sub>O보다 HO<sup>−</sup>), 물이나 알코올 속에서는 더 크고 분극이 잘 되는 원자가 유리합니다(Cl<sup>−</sup>보다 I<sup>−</sup>).</p>
      <p><b>이탈기.</b> 좋은 이탈기는 약한 염기로, 스스로 안정합니다. TsO<sup>−</sup>(토실레이트) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup>, NH<sub>2</sub><sup>−</sup>는 너무 염기성이 강해서 떠나지 못합니다. 알코올은 OH가 양성자를 받거나 토실레이트로 바뀐 뒤에야 반응합니다.</p>
      <p><b>용매.</b> 물과 알코올은 음이온 친핵체와 수소 결합을 하여 이를 느리게 만듭니다. 극성 비양성자성 용매(DMSO, DMF, 아세토나이트릴)는 음이온을 가두지 않고 염을 녹입니다. 1-브로모뷰테인과 아지드 이온의 반응은 HMPA에서 메탄올에서보다 ${n(M.SOLVENT.aprotic)}배 빠릅니다.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "붐빔과 친핵체",
  },
  {
    kicker: '5.3', title: "SN1 반응", sub: "두 단계, 탄소 양이온을 거침",
    body: `
      <p class="lede"><b>SN1</b>은 치환(substitution), 친핵성(nucleophilic), 일분자(unimolecular)입니다. 이탈기가 먼저 스스로 떠나고, 친핵체는 그 뒤에 탄소 양이온에 첨가됩니다.</p>
      <ol>
        <li><b>이온화</b>(느림): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>포획</b>(빠름): 물이 탄소 양이온에 첨가된 뒤 양성자를 잃어 알코올이 됩니다.</li>
      </ol>
      <p>느린 단계에는 기질만 들어 있으므로</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>이며 친핵체의 농도는 중요하지 않습니다. 도표에는 봉우리가 둘 있고 그 사이 골짜기에 탄소 양이온이 있습니다.</p>
      <p><b>입체화학.</b> 탄소 양이온은 평평하므로 친핵체는 어느 면에든 첨가될 수 있습니다. 입체 중심에서는 두 배치가 섞인, 라세미에 가까운 혼합물이 생기며, 떠나는 할라이드 이온이 앞쪽 면을 아직 가리고 있기 때문에 반전이 조금 더 많은 경우가 흔합니다.</p>
      <p><b>SN1에 유리한 조건</b>은 SN2의 반대입니다. 3차 기질(물에서 브로민화 tert-뷰틸은 CH<sub>3</sub>Br보다 ${n(M.SN1_FACTOR.vsMethyl)}배 넘게 빠르게 반응), 물과 알코올 같은 약한 친핵체, 그리고 이온을 안정화하는 극성 양성자성 용매입니다. 염화 tert-뷰틸은 에탄올에서보다 물에서 ${n(M.SN1_FACTOR.solvent)}배 빠르게 이온화됩니다.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: 이온화, 그다음 포획",
  },
  {
    kicker: '5.4', title: "탄소 양이온", sub: "안정성과 자리 옮김",
    body: `
      <p class="lede">탄소 양이온의 탄소는 sp²이며 평평하고 <b>비어 있는 p 오비탈</b>을 가집니다. 여기에 전자 밀도를 대 주는 것은 모두 양이온을 안정화합니다.</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>초공액 효과.</b> 이웃한 탄소의 C–H 결합이 비어 있는 오비탈과 나란히 놓이면 자기 전자쌍을 조금 나눠 줍니다. 메틸 하나가 이런 결합을 셋 제공합니다. 3차 양이온은 ${M.neighborCH(3)}개, 메틸 양이온은 하나도 없습니다(막대). 알킬기는 σ 결합을 통해서도 밀도를 밀어 넣습니다(유발 효과).</p>
      <p><b>공명</b>이 가장 크게 도와줍니다. 알릴 양이온이나 벤질 양이온은 전하를 여러 탄소에 퍼뜨립니다. 1차 알릴 양이온은 2차 알킬 양이온과 비슷하게 안정합니다.</p>
      <p><b>하몬드 가설.</b> 에너지가 올라가는 단계의 전이 상태는 에너지가 높은 생성물을 닮습니다. 그래서 탄소 양이온을 안정화하는 것은 그것을 만드는 장벽도 낮춥니다. 양이온이 안정할수록 SN1과 E1이 더 빠릅니다.</p>
      <p><b>자리 옮김.</b> 전하를 더 잘 지닐 수 있는 탄소 옆에 있는 탄소 양이온은 수소(전자쌍과 함께, <b>하이드라이드 이동</b>)나 메틸을 건너 옮길 수 있습니다. 3차 C–H 옆의 2차 양이온은 3차 양이온이 됩니다. SN1과 E1의 생성물은 자리 옮김을 한 양이온에서 나오는 경우가 많습니다.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "메틸에서 3차까지의 탄소 양이온",
  },
  {
    kicker: '5.5', title: "E2 반응", sub: "한 단계, 그리고 자이체프 규칙",
    body: `
      <p class="lede"><b>E2</b>(제거, 이분자)에서는 염기가 이탈기 옆 탄소에서 양성자를 떼어 내며, C=C가 만들어지고 이탈기가 떠나는 것이 모두 한꺼번에 일어납니다.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> H와 이탈기는 C–C 결합의 반대쪽에서 한 평면에 놓입니다. 그러면 C–H 오비탈이 C–Br 반결합성 오비탈로 흘러 들어가도록 정렬되고, 남는 두 오비탈이 π 결합이 됩니다. 사이클로헥세인에서는 둘 다 축 방향이어야 합니다.</p>
      <p><b>C–H 결합은 느린 단계에서 끊어집니다.</b> 그 H를 중수소로 바꾸면 반응이 ${M.E2.kie}배 느려집니다(중수소 동위 원소 효과).</p>
      <p><b>자이체프 규칙.</b> 염기가 둘 이상의 탄소에서 H를 가져갈 수 있을 때는 대개 더 많이 치환된(더 안정한) 알켄이 우세합니다. 2-브로모-2-메틸뷰테인과 소듐 에톡사이드는 2-메틸-2-뷰텐 ${M.ZAITSEV.ethoxide.more}%와 2-메틸-1-뷰텐 ${M.ZAITSEV.ethoxide.less}%를 줍니다.</p>
      <p>부피가 큰 염기인 포타슘 tert-뷰톡사이드는 더 드러나 있는 CH<sub>3</sub>에 더 쉽게 닿아 결과가 뒤집힙니다. 덜 치환된 알켄(호프만 생성물)이 ${M.ZAITSEV.tbutoxide.less}%입니다.</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: anti-periplanar 제거",
  },
  {
    kicker: '5.6', title: "E1, 그리고 경로 고르기", sub: "기질과 시약이 결정하는 것",
    body: `
      <p class="lede"><b>E1</b>은 SN1처럼 시작합니다. 느린 단계에서 이탈기가 이온화됩니다(속도 = <i>k</i>[RX]). 그다음 약한 염기, 흔히 용매가 탄소 양이온 옆의 양성자를 가져가고 π 결합이 생깁니다. 자이체프 규칙을 따르며 SN1과 경쟁하고, 온도가 높아지면 우세해집니다.</p>
      <p><b>어느 메커니즘일까?</b> 기질에서 시작한 뒤 시약을 봅니다.</p>
      <table class="data">
        <tr><th>기질</th><th>강한 염기 (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>좋은 친핵체, 약한 염기 (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>약함 (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>메틸</td><td>SN2</td><td>SN2</td><td>느리거나 없음</td></tr>
        <tr><td>1차</td><td>SN2 (부피가 큰 염기면 E2)</td><td>SN2</td><td>느리거나 없음</td></tr>
        <tr><td>2차</td><td>대부분 E2</td><td>SN2</td><td>SN1과 E1, 느리게</td></tr>
        <tr><td>3차</td><td>E2</td><td>SN1과 E1</td><td>SN1과 E1</td></tr>
      </table>
      <p>열은 치환보다 제거에 유리합니다. 제거는 쓰는 분자보다 더 많은 분자를 만들기 때문입니다.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: 탄소 양이온에서 양성자가 떠난다",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "브로모메테인(H 세 개와 Br이 붙은 C, 파랑)에 수산화 이온(O, 빨강)이 뒤쪽에서 다가옴.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["속도 법칙", 'k[RX][Nu⁻]']] },
  nu: { text: "곡선 화살표: O의 비공유 전자쌍이 C–O 결합을 만들고, C–Br 전자쌍은 브로민화 이온과 함께 떠난다.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "반응 경로를 따른 에너지: 전이 상태 하나, 중간체 없음.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "브로모메테인: 탄소의 뒤쪽을 막는 것이 없음.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "1차 할로젠화물인 브로모에테인: 뒤쪽 가까이에 메틸 하나, 여전히 빠름.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2차 할로젠화물인 2-브로모프로페인: 메틸 두 개가 뒤쪽을 붐비게 함.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "브로민화 tert-뷰틸: 메틸 세 개가 탄소의 뒤쪽을 벽처럼 막음. SN2는 없음.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "각 친핵체가 CH₃Br에서 브로민화 이온을 밀어내는 속도, 물에 대한 상대값, 로그 눈금.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "수산화 이온: 음이온이므로 친핵체로서 물보다 훨씬 강함.", facts: () => [["상대 속도", n(ho)]] },
  tbubr: { text: "물속의 브로민화 tert-뷰틸. 먼저 C–Br 결합이 스스로 끊어지고, 그다음 물 분자가 양이온에 첨가됨.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["속도 법칙", 'k[RX]']] },
  cation: { text: "tert-뷰틸 양이온: 평평한 sp², 위와 아래로 열린 비어 있는 p 오비탈.", facts: () => [['charge', "C의 +1"], ['faces', "2, 똑같이 열려 있음"]] },
  sn1e: { text: "반응 경로를 따른 에너지: 첫 번째 봉우리인 이온화가 가장 높고, 탄소 양이온은 골짜기에 있음.", facts: () => [["느린 단계", 'ionization']] },
  methyl: { text: "메틸 양이온: 도와줄 이웃 C–H 결합이 없음. 너무 불안정해서 용액에서는 생기지 않음.", facts: () => [["C⁺ 옆의 C–H", '0']] },
  primary: { text: "1차인 에틸 양이온: 메틸기 하나, 바로 옆에 C–H 결합 세 개.", facts: () => [["C⁺ 옆의 C–H", '3']] },
  secondary: { text: "2차인 아이소프로필 양이온: 이웃 C–H 결합 여섯 개.", facts: () => [["C⁺ 옆의 C–H", '6']] },
  tertiary: { text: "3차인 tert-뷰틸 양이온: 이웃 C–H 결합 아홉 개, 넷 가운데 가장 안정함.", facts: () => [["C⁺ 옆의 C–H", '9']] },
  p0: { text: "메틸 양이온의 비어 있는 p 오비탈.", facts: () => [] },
  p1: { text: "에틸 양이온의 비어 있는 p 오비탈.", facts: () => [] },
  p2: { text: "아이소프로필 양이온의 비어 있는 p 오비탈.", facts: () => [] },
  p: { text: "tert-뷰틸 양이온의 비어 있는 p 오비탈: 메틸 셋의 C–H 결합이 전자 밀도를 이쪽으로 기울임.", facts: () => [] },
  count: { text: "양이온 탄소 옆 탄소들의 C–H 결합, 알킬기당 셋.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "브로모에테인과 수산화 이온. 염기가 가져가는 H(파랑)가 Br과 anti-periplanar.", facts: () => [["이면각 H–C–C–Br", '180°'], ["속도 법칙", 'k[RX][base]']] },
  anti: { text: "한 단계에 화살표 셋: 염기가 H를 가져가고, C–H 전자쌍이 π 결합이 되고, C–Br 전자쌍이 Br과 함께 떠남.", facts: () => [["동위 원소 효과", `${M.E2.kie}`]] },
  e2e: { text: "반응 경로를 따른 에너지: SN2처럼 한 단계.", facts: () => [] },
  tbucation: { text: "tert-뷰틸 양이온과 염기로 작용하는 물 분자.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "비어 있는 p 오비탈. 이와 나란히 놓인 C–H 결합이 전자쌍을 내놓아 π 결합을 만듭니다.", facts: () => [] },
  arrows: { text: "화살표 둘: 물의 비공유 전자쌍이 양성자를 가져가고, C–H 전자쌍이 C=C를 만듭니다.", facts: () => [["속도 법칙", "k[RX]: 그 앞의 이온화가 느리다"]] },
};
