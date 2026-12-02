// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "11장", title: "에놀과 에놀레이트", sub: "C=O 옆의 탄소",
    body: `
      <p class="lede">지금까지는 카보닐 탄소가 표적이었습니다. 이 단원은 그 이웃인 <b>α 탄소</b>에 관한 이야기입니다. 거기에 붙은 H는 약하게 산성이며, 이를 떼어 내면 α 탄소가 친핵체가 됩니다.</p>
      <p>그림은 가장 유명한 결과인 알돌 반응을 보여 줍니다. 에놀레이트가 된 아세트알데하이드 한 분자가 다른 한 분자에 첨가됩니다. 작은 분자 두 개가 새로운 C–C 결합을 가진 더 큰 분자 하나가 됩니다.</p>
      <p>이 단원에서는 에놀, α 수소의 산성도, 알킬화, 알돌 반응, 그리고 클라이젠 축합과 그것이 만드는 1,3-다이카보닐 화합물을 다룹니다.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "알데하이드 두 개가 하나가 된다",
  },
  {
    kicker: '11.1', title: "케토–에놀 호변 이성질화", sub: "H가 이동하고, C=O가 C=C가 된다",
    body: `
      <p class="lede">α 수소가 있는 카보닐 화합물은 <b>에놀</b>과 평형을 이룹니다. H가 산소로 옮겨 갔고, C=O는 OH가 붙은 C=C가 되었습니다.</p>
      <p>두 형태는 <b>호변 이성질체</b>, 곧 빠르게 서로 바뀌는 구조 이성질체입니다. 공명 구조가 아닙니다. 실제로 원자 하나가 움직입니다. 산이나 염기가 이 변화를 촉매합니다.</p>
      <p>단순한 케톤에서는 케토 형태가 압도적입니다. 사이클로헥산온은 에놀이 약 ${CY.pct}%에 불과합니다. 1,3-다이카보닐은 다릅니다. 2,4-펜테인다이온은 ${AC.pct}%가 에놀인데, C=C가 다른 C=O와 콘주게이션되어 있고 OH의 수소가 그 O와 수소 결합을 하기 때문입니다.</p>
      <p>에놀이 극미량이어도 중요한데, 에놀의 C=C가 전자가 풍부해서 α 탄소에서 친전자체와 반응하기 때문입니다. 산 촉매 α-할로젠화(아세트산 속의 Br<sub>2</sub>)가 이렇게 일어납니다.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "아세톤과 그 에놀",
  },
  {
    kicker: '11.2', title: "α 수소의 산성도", sub: "에놀레이트 이온",
    body: `
      <p class="lede">α 수소를 떼어 내면 <b>에놀레이트</b>가 됩니다. 음전하가 공명으로 α 탄소와 산소에 나뉘며, 그래서 그 C–H가 산성을 띠는 것입니다.</p>
      <p>아세트알데하이드의 α 수소는 pKa가 약 ${pk(3)}, 아세톤은 ${pk(4)}, 에스터는 약 ${pk(5)}입니다. C=O 두 개 사이의 H는 훨씬 더 산성입니다. 2,4-펜테인다이온 ${pk(0)}, 아세토아세트산 에틸 ${pk(1)}, 말론산 다이에틸 ${pk(2)}. 여기서는 전하가 산소 두 개에 퍼집니다.</p>
      <p>어떤 염기를 쓸까요? 수산화 이온(물, pKa ${B.water})이나 에톡사이드(에탄올, ${B.ethanol})로는 단순한 케톤의 에놀레이트가 조금밖에 만들어지지 않습니다. 그 산의 pKa가 ${B.diisopropylamine}인 리튬 다이아이소프로필아마이드 <b>LDA</b>는 완전히 떼어 냅니다.</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "α H는 얼마나 산성인가?",
  },
  {
    kicker: '11.3', title: "에놀레이트의 알킬화", sub: "SN2로 새 C–C 결합 만들기",
    body: `
      <p class="lede">에놀레이트는 C와 O, 두 개의 친핵성 끝을 가지고 있습니다. 할로젠화 알킬과는 거의 언제나 SN2 반응으로 탄소를 통해 결합합니다.</p>
      <p>일반적인 방법은 THF 속의 LDA로 에놀레이트를 완전히 만든 다음 메틸 또는 1차 할로젠화 알킬을 쓰는 것입니다. 2차와 3차 할로젠화물은 SN2에서 늘 그렇듯 실패하는데, 에놀레이트가 강한 염기여서 대신 제거 반응을 일으키기 때문입니다.</p>
      <p>비대칭 케톤에서는 LDA가 치환이 더 적고 입체 장애가 더 적은 쪽의 H를 가장 빨리 떼어 냅니다.</p>
      <p>염기성 조건에서는 할로젠이 α 탄소에 거듭 첨가되는데, 할로젠이 하나 붙을 때마다 다음 H가 더 산성이 되기 때문입니다. 할로젠이 과량이고 NaOH가 있으면 메틸 케톤은 끝까지 갑니다. <b>할로폼 반응</b>이 카복실산 이온과 CHX<sub>3</sub>를 줍니다.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "에놀레이트의 두 끝",
  },
  {
    kicker: '11.4', title: "알돌 반응", sub: "에놀레이트가 카보닐에 첨가된다",
    body: `
      <p class="lede">염기가 조금 있으면 알데하이드의 일부가 에놀레이트가 되고, 이 에놀레이트가 아직 알데하이드로 남아 있는 분자의 C=O에 첨가됩니다. 생성물은 β 탄소에 OH를 가진 β-하이드록시 알데하이드, 곧 <b>알돌</b>입니다.</p>
      <p>아세트알데하이드는 3-하이드록시뷰탄알을 줍니다. 새 결합은 한 분자의 α 탄소와 다른 분자의 카보닐 탄소를 잇습니다.</p>
      <p>이 첨가는 가역적입니다. 대부분의 알데하이드에서는 알돌 쪽이 유리하고, 대부분의 케톤에서는 원래의 케톤 쪽이 유리한데, 케톤의 C=O가 더 붐비기 때문입니다.</p>
      <p>산이나 염기와 함께 가열하면 물이 빠져 α,β-불포화 카보닐이 되며, 여기서는 2-뷰텐알입니다. 그 C=C는 C=O와 콘주게이션되어 있으므로, 이 탈수는 불리한 알돌조차 앞으로 끌고 갑니다. 알돌과 탈수를 합한 것이 <b>알돌 축합</b>입니다.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "알돌, 그다음 물이 떠난다",
  },
  {
    kicker: '11.5', title: "클라이젠 축합", sub: "그리고 1,3-다이카보닐",
    body: `
      <p class="lede">알돌의 에스터 버전입니다. 에스터 에놀레이트가 두 번째 에스터의 C=O에 첨가되고, 정사면체 중간체가 알콕사이드를 내보냅니다. 아세트산 에틸 두 분자와 소듐 에톡사이드는 β-케토 에스터인 <b>아세토아세트산 에틸</b>을 줍니다.</p>
      <p>생성물의 CH<sub>2</sub>는 C=O 두 개 사이에 있으므로(pKa ${pk(1)}) 에톡사이드(에탄올, ${B.ethanol})가 그 H를 거의 완전히 떼어 냅니다. 이 마지막 단계가 평형 전체를 앞으로 끌고 가며, 산 처리를 하면 중성 생성물이 돌아옵니다.</p>
      <p>이 산성 CH<sub>2</sub> 덕분에 1,3-다이카보닐이 유용합니다. <b>아세토아세트산 에스터 합성</b>에서는 에톡사이드가 에놀레이트를 만들고, 할로젠화 알킬이 C에 붙고, 이어서 가수분해와 가열로 CO<sub>2</sub>를 잃어 메틸 케톤이 됩니다. <b>말론산 에스터 합성</b>은 말론산 다이에틸에서 같은 일을 하여 카복실산을 줍니다.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "아세토아세트산 에틸",
  },
];

export const PLATES = {
  acetone: { text: "아세톤이 에놀이 되었다가 되돌아오는 모습.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H(빨강)가 α 탄소(파랑)에서 산소로 이동합니다.", facts: () => M.ENOL.map(e => [e.name, `에놀 ${e.pct}%`]) },
  enolate: { text: "아세톤의 에놀레이트, CH₂=C(O⁻)CH₃.", facts: () => [["아세톤 α-H pKa", `${pk(4)}`]] },
  ends: { text: "α 탄소(빨강)와 산소(파랑)가 나눠 가진 전하.", facts: () => [["알킬화되는 곳", 'carbon']] },
  pkas: { text: "여섯 화합물에서 가장 산성인 α 수소의 pKa.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "위에 이름이 적힌 화합물.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "각 염기의 짝산의 pKa. 염기는 자기 선보다 아래에 있는 화합물에서만 H를 완전히 떼어 냅니다.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "친핵체로서의 아세트알데하이드: α 탄소(빨강).", facts: () => [["α-H pKa", `${pk(3)}`]] },
  acceptor: { text: "친전자체로서의 아세트알데하이드: 카보닐 탄소(파랑).", facts: () => [] },
  aldol: { text: "3-하이드록시뷰탄알: 새 C–C 결합이 빨강과 파랑을 잇습니다.", facts: () => [['type', "β-하이드록시 알데하이드"]] },
  enal: { text: "알돌이 물을 잃은 뒤의 2-뷰텐알.", facts: () => [['type', "α,β-불포화 알데하이드"]] },
  ketoester: { text: "클라이젠 축합으로 만든 아세토아세트산 에틸. 두 산성 H는 빨강.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "에놀레이트의 전하: α 탄소(빨강)와 두 산소(파랑)가 나눠 가짐.", facts: () => [] },
};
