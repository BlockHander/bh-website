// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "1장", title: "구조와 결합", sub: "탄소, 네 가지 방식으로 그리기",
    body: `
      <p class="lede">유기화학은 탄소 화합물의 화학입니다. 탄소는 결합을 네 개 만들며, 자기 자신과도 다른 원자와 똑같이 쉽게 결합하므로 어떤 크기의 사슬, 가지, 고리도 지을 수 있습니다.</p>
      <p>분자의 대부분은 거의 아무 일도 하지 않는 탄소와 수소의 뼈대입니다. 반응하는 부분은 <b>작용기</b>입니다. 이중 결합, 산소, 질소, 할로젠이 그것입니다. 같은 작용기를 가진 분자는 같은 방식으로 반응하므로, 이 과목은 작용기별로 짜여 있습니다.</p>
      <p>그림은 작은 분자 ${M.GROUPS.length}개를 차례로 보여 주며, 각 분자의 작용기가 빨간 구름 속에 놓입니다.</p>
      <p>이 단원에서는 유기 분자를 그리는 법, 탄소의 결합이 그런 방향을 향하는 이유, 형식 전하와 공명(곡선 화살표의 첫 사용), 작용기, 그리고 끓는점을 정하는 분자 사이의 힘을 다룹니다.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "작용기, 분자 하나씩",
  },
  {
    kicker: '1.1', title: "유기 분자 그리기", sub: "루이스 구조, 축약식, 골격식",
    body: `
      <p class="lede">유기 분자는 너무 커서 매번 모든 원자를 그릴 수 없습니다. 화학자는 탄소 골격을 그리고, 수소는 읽는 사람이 채워 넣게 합니다.</p>
      <p>이 분자는 1-펜탄올, ${M.PENTANOL.formula}입니다. 그리는 방법은 세 가지입니다.</p>
      <ul>
        <li><b>루이스 구조</b>: 모든 원자, 모든 결합, 모든 비공유 전자쌍.</li>
        <li><b>축약식</b>: ${M.PENTANOL.condensed}. 각 탄소를 그에 붙은 수소와 함께 왼쪽에서 오른쪽으로 씁니다.</li>
        <li><b>골격식(결합선식)</b>: 지그재그 선. 모든 꼭짓점과 선의 끝이 탄소입니다. 탄소에 붙은 수소는 그리지 않으며, 각 탄소는 결합 네 개를 채울 만큼의 수소를 가집니다. C와 H 이외의 원자와 거기에 붙은 H는 언제나 그립니다.</li>
      </ul>
      <p>지그재그는 단지 그리기의 약속이 아니라 실제 모양입니다. 각 탄소는 정사면체로 109.5°이므로, 쭉 펼친 사슬은 지그재그를 이루며, 그림에서 공이 사라지면서 이를 보여 줍니다.</p>
      <p><b>골격식 읽기.</b> 선이 두 개인 꼭짓점은 CH<sub>2</sub>, 선의 끝은 CH<sub>3</sub>, 선 세 개가 만나는 곳은 CH, 네 개가 만나는 곳은 수소가 없는 C입니다.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "1-펜탄올, 공-막대 모형과 골격식",
  },
  {
    kicker: '1.2', title: "혼성화와 모양", sub: "sp³, sp², sp",
    body: `
      <p class="lede">탄소의 원자가 오비탈은 2s와 2p 두 종류인데도 메테인의 네 결합은 모두 같고 정사면체의 꼭짓점을 향합니다. 오비탈이 섞이기 때문이며, 이를 <b>혼성화</b>라고 합니다.</p>
      <p>주위에 기가 네 개인 탄소는 109.5° 간격의 <b>sp³</b> 오비탈 네 개를 씁니다. 기가 세 개이면 한 평면에서 120° 간격의 <b>sp²</b> 오비탈 세 개를 쓰고, 평면에 수직인 p 오비탈 하나가 남습니다. 기가 두 개이면 180° 간격의 <b>sp</b> 오비탈 두 개와 p 오비탈 두 개를 가집니다.</p>
      <p>혼성 오비탈은 정면으로 겹쳐 <b>σ 결합</b>을 만듭니다. 이웃한 원자에 남은 p 오비탈은 옆으로 나란히 겹쳐 <b>π 결합</b>(파랑과 빨강 로브)을 만듭니다. 이중 결합은 σ 하나와 π 하나, 삼중 결합은 σ 하나와 π 둘입니다.</p>
      <table class="data">
        <tr><th>분자</th><th>탄소</th><th>모양, 각</th><th>C–C 결합</th><th>길이 (pm)</th><th>에너지 (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>같은 두 탄소 사이에 결합이 많을수록 더 짧고 더 강합니다. 그래도 π 결합은 σ 결합보다 약합니다. ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol로, σ 결합 하나가 더 더해질 때보다 작습니다. 드러나 있는 π 전자가 대부분의 알켄 반응이 공격하는 대상입니다.</p>
      <p>에테인의 탄소는 σ 결합을 축으로 자유롭게 회전합니다. 에텐을 돌리면 π 겹침이 끊어지므로, 이중 결합이 평평하게 붙잡고 있습니다.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "단일, 이중, 삼중 결합",
  },
  {
    kicker: '1.3', title: "형식 전하와 공명", sub: "첫 곡선 화살표",
    body: `
      <p class="lede">어떤 분자는 루이스 구조 하나로 그릴 수 없습니다. 아세트산 이온의 두 C–O 결합은 길이가 ${M.ACETATE_CO.real} pm으로 같으며, C–O 단일 결합(알코올에서 ${M.ACETATE_CO.single} pm)과 C=O 이중 결합(케톤에서 ${M.ACETATE_CO.double} pm)의 중간입니다.</p>
      <p><b>형식 전하</b>는 전자의 장부를 정리합니다.</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>아세트산 이온에서 단일 결합 산소: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. 이중 결합 산소: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. 알아 둘 만한 패턴은 다음과 같습니다. 결합이 세 개이고 비공유 전자쌍이 없는 탄소는 ${sgn(M.FC.Ccation)}(탄소 양이온), 결합이 네 개인 질소는 ${sgn(M.FC.Nammonium)}, 결합이 하나이고 비공유 전자쌍이 세 개인 산소는 ${sgn(M.FC.Osingle)}입니다.</p>
      <p><b>공명 구조</b>는 전자의 위치만 다르고 원자는 움직이지 않습니다. <b>곡선 화살표</b>는 전자쌍 하나의 이동을 나타냅니다. 비공유 전자쌍이나 결합에서 출발하여 전자쌍이 도착하는 곳을 가리킵니다. 그림에서는 아래쪽 산소의 비공유 전자쌍이 π 결합이 되고, 원래의 π 결합은 위쪽 산소의 비공유 전자쌍이 됩니다.</p>
      <p>실제 이온은 어느 구조도 아닙니다. 그것은 <b>공명 혼성체</b>이며, 각 C–O 결합은 1½개의 결합이고 각 산소가 전하의 절반을 가집니다. 전하를 더 많은 원자에 퍼뜨리면 에너지가 낮아집니다. 공명은 안정화를 일으키며, 이는 이후 모든 단원의 주제입니다.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "아세트산 이온의 두 공명 구조",
  },
  {
    kicker: '1.4', title: "작용기", sub: "분자가 하는 일과 그 이름",
    body: `
      <p class="lede">작용기는 어떤 뼈대에 붙어 있든 똑같이 행동하는 원자 집단입니다. 작용기를 배우면 처음 보는 분자도 대부분 익숙하게 느껴집니다.</p>
      <table class="data">
        <tr><th>작용기</th><th>원자</th><th>예</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>눈여겨볼 점이 세 가지 있습니다.</p>
      <ul>
        <li><b>카보닐</b> C=O는 다섯 가지에 들어 있습니다. 알데하이드, 케톤, 카복실산, 에스터, 아마이드입니다. 카보닐 탄소에 또 무엇이 붙어 있는지가 무엇인지를 결정합니다.</li>
        <li><b>알코올</b>은 sp³ 탄소에 OH가 붙은 것입니다. 벤젠 고리에 붙은 OH는 페놀이고, 카보닐 탄소에 붙은 OH는 카복실산입니다. 각각 다르게 행동합니다.</li>
        <li>알코올과 할로젠화 알킬은 붙어 있는 탄소에 따라 <b>1차</b>(1°, 다른 탄소 하나와 결합), <b>2차</b>(2°, 둘), <b>3차</b>(3°, 셋)로 나눕니다.</li>
      </ul>
      <p>IUPAC 이름에서는 작용기가 접미사를 정합니다. -ol(올), -al(알), -one(온), -oic acid(산), -oate(산 에스터), -amide(아마이드), -nitrile(나이트릴), -amine(아민). 에탄<b>올</b>, 에탄<b>알</b>, 프로판<b>온</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "열두 가지 작용기",
  },
  {
    kicker: '1.5', title: "분자 사이의 힘", sub: "알코올의 끓는점이 그렇게 높은 이유",
    body: `
      <p class="lede">이 다섯 분자는 몰질량이 거의 같아서 ${B('pentane').M} 또는 ${B('butanol').M} g/mol입니다. 그런데 끓는점은 ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C가 넘게 차이 납니다.</p>
      <ul>
        <li><b>런던 분산력</b>은 모든 분자 사이에 작용하며 접촉 면적에 따라 커집니다. 펜테인(${B('pentane').bp} °C)은 길어서 이웃과 길이 방향으로 맞닿습니다. 같은 분자식인 2,2-다이메틸프로페인(${B('neopentane').bp} °C)은 조밀한 공 모양입니다.</li>
        <li><b>쌍극자–쌍극자 힘</b>은 극성 분자에서 이에 더해집니다. 다이에틸 에터의 C–O 결합은 극성이지만 끓는점은 ${B('ether').bp} °C로 펜테인과 비슷합니다. 자기들끼리 수소 결합을 할 수 없기 때문입니다.</li>
        <li><b>수소 결합</b>은 O, N, F에 붙은 H와 다른 O, N, F의 비공유 전자쌍 사이에 생깁니다. 에터의 이성질체인 1-뷰탄올은 ${B('butanol').bp} °C에서 끓습니다. O–H 하나만으로 ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C가 더 높습니다.</li>
      </ul>
      <p>같은 힘이 용해도도 결정합니다. “비슷한 것이 비슷한 것을 녹인다.” 작은 알코올과 산은 수소 결합으로 물과 섞이지만, 긴 탄화수소 꼬리는 그렇지 못합니다. 곧은 사슬에서 CH<sub>2</sub>가 하나 늘 때마다 끓는점은 대략 30 °C 오르고 물에 대한 용해도는 낮아집니다.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "이성질체와 그에 가까운 다섯 분자의 끓는점",
  },
];

export const PLATES = {
  molecule: { text: "작용기 하나를 가진 작은 분자. 나머지는 수소가 붙은 탄소 골격으로, 대부분 따라다니기만 합니다.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "작용기: 결합이 극성이거나 약한(π) 원자들이므로 반응이 일어나는 곳입니다.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "1-펜탄올을 모두 그린 모습, 그다음 골격식. 탄소는 꼭짓점이 되고 탄소에 붙은 수소는 생략됩니다.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "하이드록시기. 헤테로원자(C와 H가 아닌 것)와 거기에 붙은 수소는 언제나 적어 줍니다.", facts: () => [['group', "알코올, −OH"], ["붙어 있는 탄소", "1차 (1°)"]] },
  ethane: { text: "에테인: σ 결합 하나로 이어진 sp³ 탄소 두 개. 오른쪽 메틸기는 이를 축으로 자유롭게 회전합니다.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "에텐: sp² 탄소 두 개, 여섯 원자가 모두 한 평면에 있음.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "에타인: sp 탄소 두 개가 일직선 위에 있음.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "에텐의 π 결합: 각 탄소의 p 오비탈 하나가 분자 평면의 위와 아래에서 나란히 겹침. 분자를 비틀면 이들이 떨어져 나감.", facts: () => [["σ 결합", '5'], ["π 결합", '1']] },
  pi2: { text: "에타인의 π 결합 두 개는 서로 직각을 이루며, C–C 축을 전자 밀도의 원통으로 감싼다.", facts: () => [["σ 결합", '3'], ["π 결합", '2']] },
  acetate: { text: "아세트산의 짝염기인 아세트산 이온. 실제 이온에서는 두 산소가 동등합니다.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["C–O 결합 차수", o.map(x => x.toFixed(2)).join(' and ')], ["측정된 C–O", `둘 다 ${M.ACETATE_CO.real} pm`]]; } },
  charge: { text: "−1 전하. 각 공명 구조에서는 단일 결합 산소에 있고, 혼성체에서는 각 산소에 절반씩 있습니다.", facts: () => [["단일 결합 O", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["이중 결합 O", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "곡선 화살표 두 개: 전하를 띤 산소의 비공유 전자쌍이 C=O의 π 결합이 되고, 원래의 π 결합은 다른 산소의 비공유 전자쌍이 됩니다. 원자는 제자리에 있고 전자만 움직입니다.", facts: () => [['tail', "전자쌍이 출발하는 곳: 비공유 전자쌍 또는 결합"], ['head', "전자쌍이 도착하는 곳"]] },
  bars: { text: "1 atm에서의 끓는점. C₅H₁₂ 이성질체 셋은 모양만 다르며, 마지막 둘은 C₄H₁₀O의 이성질체입니다.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "그래프 위에 나타낸 분자와 그 끓는점.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["끓는점", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "분자를 차례로: 가지 달림, 곧은 사슬, O–H 없는 극성, O–H 있는 분자.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["몰 질량", `${b.M} g/mol`]]; } },
};
