// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "6단원", title: "산화적 인산화", sub: "전자는 산소로, 양성자는 막 건너편으로, ATP가 만들어진다",
    body: `
      <p class="lede">해당 과정과 시트르산 회로는 포도당을 완전히 산화하지만, 그 과정에서 만드는 ATP는 4개뿐이다. 나머지 에너지는 거의 전부 NADH와 FADH<sub>2</sub>에 실린 전자 속에 있다. 산화적 인산화는 그 전자를 ATP로 바꾼다.</p>
      <p>이 과정은 서로 짝지어진 두 부분으로 일어나며, 둘 다 미토콘드리아 내막에서 일어난다. <b>호흡 사슬</b>은 NADH에서 O<sub>2</sub>로 전자를 넘기면서 그 에너지로 기질에서 양성자를 밖으로 펌프한다. <b>ATP 합성효소</b>는 양성자가 되돌아 흐르게 하고, 그 에너지로 ATP를 만든다.</p>
      <p>두 부분을 잇는 것은 화학적 중간 산물이 아니라 막 양쪽의 양성자 기울기이다. 피터 미첼은 이 <b>화학 삼투</b> 가설을 1961년에 거센 반대 속에서 제안했고, 이로 1978년 노벨상을 받았다.</p>
      <p>이 장에서는 전자를 따라 산화 환원 사다리를 내려가고, 사슬을 지나 기울기로 들어가고, ATP를 만드는 터빈을 거친다. 그다음 포도당 1분자당 ATP를 합산하고 독극물이 하는 일을 살펴본다.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "호흡 사슬",
  },
  {
    kicker: '6.1', title: "전자는 내리막으로 떨어진다", sub: "환원 전위와 자유 에너지",
    body: `
      <p class="lede">전자 운반체마다 <b>표준 환원 전위</b> <i>E</i>°′가 있는데, 이는 전자를 얼마나 세게 붙드는지를 나타낸다. 전자는 <i>E</i>°′가 낮은 운반체에서 <i>E</i>°′가 높은 운반체로 저절로 흐르며 자유 에너지를 방출한다.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>여기서 <i>n</i>은 전자의 수이고 <i>F</i> = ${M.F} kJ/(V·mol)는 패러데이 상수이다.</p>
      <table class="data">
        <tr><th>짝</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>풀이 예.</b> NADH에서 산소로 가는 전자 2개: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. 그러면 Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol로, 세포에서 약 50 kJ/mol인 ATP 여러 개를 만들기에 충분하고도 남는다.</p>
      <p>사슬은 이 에너지를 한꺼번에가 아니라 단계적으로 방출하므로, 각 단계의 몫을 붙잡을 수 있다.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "사다리를 내려가며",
  },
  {
    kicker: '6.2', title: "호흡 사슬", sub: "복합체 네 개와 이동성 운반체 두 개",
    body: `
      <p class="lede">사슬은 내막에 있는 큰 단백질 복합체 네 개와, 이들을 잇는 움직이는 작은 운반체 두 개로 이루어진다. 막 안에서는 유비퀴논(Q)이, 막의 바깥면에서는 사이토크롬 <i>c</i>가 전자를 나른다.</p>
      <table class="data">
        <tr><th>복합체</th><th>하는 일</th><th>전자 2 e<sup>−</sup>당 방출되는 H<sup>+</sup></th></tr>
        <tr><td>I, NADH 탈수소효소</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, 숙신산 탈수소효소</td><td>숙신산 → Q (FADH<sub>2</sub>를 거침)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, 사이토크롬 <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → cyt <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, 사이토크롬 산화효소</td><td>cyt <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>NADH의 전자는 I, III, IV를 지나므로 ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>H<sup>+</sup> ${M.H_NADH}개</b>가 펌프된다. 숙신산의 전자는 시트르산 회로 자체의 숙신산 탈수소효소인 복합체 II로 들어가 복합체 I을 건너뛰므로 <b>H<sup>+</sup> ${M.H_SUCC}개</b>이다. FADH<sub>2</sub>가 NADH보다 가치가 낮은 이유가 이것이다.</p>
      <p>복합체 IV는 전자 4개를 O<sub>2</sub> 하나에 넘겨 H<sub>2</sub>O 2개를 만든다. 산소는 마지막 전자 받개이다. 산소가 없으면 사슬 전체가 멈추고, NADH는 여기서 더는 다시 산화될 수 없다.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "전자는 통과하고, 양성자는 밖으로",
  },
  {
    kicker: '6.3', title: "양성자 구동력", sub: "막을 가로지르는 배터리",
    body: `
      <p class="lede">양성자를 기질 밖으로 펌프하면 기울기가 두 가지 동시에 생긴다. 농도 기울기(기질이 더 알칼리성이 됨)와 전기적 기울기(바깥쪽이 양전하를 띰)이다.</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>풀이 예.</b> 호흡하는 미토콘드리아에서 ΔpH는 약 ${M.PMF.dpH}이고 Δψ는 약 ${M.PMF.dpsi} V이다. 37 °C에서 화학적 부분은 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol이고, 전기적 부분은 ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol이다. 밖으로 펌프된 양성자 하나는 약 <b>${M.dGH.toFixed(0)} kJ/mol</b>을 저장하며, 그 대부분은 전압의 형태이다.</p>
      <p>NADH 하나에서는 양성자 ${M.H_NADH}개가 전자가 방출한 ${Math.abs(M.dGtotal).toFixed(0)} 중 ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol을 저장한다.</p>
      <p>내막은 양성자를 거의 통과시키지 않으므로, 양성자가 ATP 합성효소를 통해 돌아올 때까지 기울기가 유지된다. 측정된 Δψ는 약 0.15에서 0.20 V이며, 두께가 겨우 5 nm쯤인 막에 걸리면 이는 센티미터당 수십만 볼트의 전기장에 해당한다.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "막 양쪽의 전하와 pH",
  },
  {
    kicker: '6.4', title: "ATP 합성효소", sub: "거꾸로 돌아가는 회전 모터",
    body: `
      <p class="lede">ATP 합성효소는 터빈이다. 막 부분인 F<sub>o</sub>를 통해 기질로 되돌아 흐르는 양성자가 c 소단위체로 된 고리와 거기에 붙은 γ 축을 돌린다. 축은 ATP가 만들어지는 F<sub>1</sub> 안에서 회전한다.</p>
      <p><b>결합 변화 기작</b>(폴 보이어). F<sub>1</sub>에는 촉매 기능을 하는 β 소단위체가 3개 있다. 비대칭인 γ 축은 어느 순간에나 각각을 서로 다른 모양으로 만든다.</p>
      <ul>
        <li><b>느슨함</b>(L): ADP와 P<sub>i</sub>를 결합한다.</li>
        <li><b>단단함</b>(T): ATP를 만든다. 이 자리 안에서 ATP는 ADP + P<sub>i</sub>와 거의 평형을 이룬다.</li>
        <li><b>열림</b>(O): 완성된 ATP를 내보낸다.</li>
      </ul>
      <p>γ가 120° 돌 때마다 모든 자리가 한 단계씩 넘어가므로 <b>한 바퀴에 ATP ${M.SYN.perTurn}개</b>이다. 에너지는 결합을 만드는 데가 아니라 단단히 붙은 ATP를 떼어 내는 데 쓰인다. 1997년에 노지와 동료들은 형광 액틴 필라멘트를 γ에 붙이고 현미경으로 그것이 회전하는 것을 관찰했다.</p>
      <p><b>ATP당 양성자.</b> 포유류의 c 고리는 소단위체가 ${M.SYN.c}개이므로 한 바퀴에 양성자 ${M.SYN.c}개가 들고 ATP ${M.SYN.perTurn}개가 만들어진다. ATP당 ${(M.SYN.c / M.SYN.perTurn).toFixed(2)}개이다. P<sub>i</sub>를 기질로 들여오는 데 하나가 더 들므로 약 ${M.hPerATP.toFixed(1)}개가 되며, 보통 <b>4</b>로 반올림한다.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "터빈이 돈다",
  },
  {
    kicker: '6.5', title: "ATP 집계", sub: "포도당 1분자가 만드는 ATP의 양",
    body: `
      <p class="lede">ATP당 양성자가 약 4개일 때 NADH(양성자 ${M.H_NADH}개)는 ATP ${M.PO.nadh}개의 가치가 있고, FADH<sub>2</sub>(${M.H_SUCC}개)는 ${M.PO.fadh2}개의 가치가 있다. 이것이 <b>P/O 비</b>, 즉 전자 한 쌍이 산소로 갈 때 만들어지는 ATP이다.</p>
      <table class="data">
        <tr><th>공급원, 포도당 1분자당</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>합계</th><th>${M.total(1)} 또는 ${M.total(2)}</th></tr>
      </table>
      <p>해당 과정에서 만들어진 NADH는 세포질 기질에 있고, 내막에는 이를 위한 운반체가 없다. 그 전자는 셔틀을 통해 들어온다. <b>말산–아스파르트산 셔틀</b>(간, 심장)은 전자를 기질의 NAD<sup>+</sup>에 전달하며, 각각 ATP ${M.PO.nadh}개의 가치가 있다. <b>글리세롤 3-인산 셔틀</b>(골격근, 뇌)은 전자를 FAD에 전달하고 이어서 Q에 전달하므로 가치가 ${M.PO.fadh2}개뿐이다.</p>
      <p>${M.total(1)} 중 기질 수준 인산화로 나오는 것은 4개뿐이다(해당 과정 2개, 회로의 GTP 2개). 나머지 ${M.total(1) - 4}개, 거의 90%는 ATP 합성효소가 만든다.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "포도당 1분자당 ATP",
  },
  {
    kicker: '6.6', title: "독극물과 짝풀림제", sub: "흐름을 막거나, 단락시키거나",
    body: `
      <p class="lede">사슬과 합성효소가 짝지어져 있으므로 어느 하나를 막으면 둘 다 멈추고, 짝지음을 끊으면 사슬은 ATP를 만들지 않고 돌아간다.</p>
      <p><b>사슬의 저해제</b>는 복합체 하나에서 전자 흐름을 멈춘다. 그 위쪽은 모두 환원된 채로 남고, 아무것도 펌프되지 않으며, ATP 합성이 멈춘다.</p>
      <table class="data">
        <tr><th>차단 대상</th><th>저해제</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP 합성효소 (F<sub>o</sub>)</td><td>올리고마이신</td></tr>
      </table>
      <p>시안화물은 산소가 결합해야 할 복합체 IV의 헴 <i>a</i><sub>3</sub> 철에 결합하며, 그래서 몇 분 안에 사람을 죽인다. 올리고마이신은 ATP 합성효소의 양성자 통로를 막는다. 양성자가 되돌아갈 길이 없으면 펌프가 그에 맞서 밀어낼 수 없을 때까지 기울기가 커지고, 전자 흐름도 멈춘다.</p>
      <p><b>짝풀림제</b>는 양성자가 ATP 합성효소를 거치지 않고 막을 가로질러 되돌아가게 한다. 막에 녹는 약산인 2,4-다이나이트로페놀(DNP)이 양성자를 실어 나른다. 이것은 1930년대에 다이어트 약으로 팔렸고, 몸을 과열시켜 사람들을 죽게 했다. 갈색 지방은 일부러 같은 일을 한다. <b>UCP1</b>(열발생 단백질)이 양성자 누출 통로를 열어 에너지가 열로 나오게 하며, 이것이 신생아와 겨울잠 자는 동물을 따뜻하게 지켜 준다.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "시안화물이 사슬을 멈춘다",
  },
];

export const PLATES = {
  rungs: { text: "표준 환원 전위 순으로 늘어놓은 운반체들. 전자는 위쪽(낮은 E°′)에서 아래쪽(높은 E°′)으로 떨어진다.", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "NADH 하나에서 나온 전자 2개가 산소로 가는 길에 단계적으로 방출된다.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "실제 미토콘드리아에서는 크리스타로 접혀 있으며 양성자를 거의 통과시키지 않는 미토콘드리아 내막.", facts: () => [] },
  complexes: { text: "복합체 I부터 IV. I, III, IV는 양성자 펌프이고, II는 숙신산의 전자를 Q로 넣어 준다.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "유비퀴논은 막 안에서 I과 II로부터 III까지 전자를 나르고, 사이토크롬 c는 바깥면에서 III에서 IV까지 전자를 나른다.", facts: () => [] },
  electrons: { text: "NADH 하나에서 나온 전자 쌍이 운반체에서 운반체로 옮겨 가는 모습.", facts: s => [['stage', ['NADH', "복합체 I", 'Q', "복합체 III", "cyt c", "복합체 IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "전자 쌍이 지나갈 때 각 복합체가 기질에서 막 사이 공간으로 펌프하는 양성자.", facts: () => [["NADH당", `${M.H_NADH}`], ["숙신산당", `${M.H_SUCC}`]] },
  poison: { text: "시안화물이 복합체 IV를 붙잡고 있다. 전자는 사이토크롬 c에서 대기하고, 어디에서도 양성자가 펌프되지 않는다.", facts: () => [] },
  gradient: { text: "안쪽보다 바깥쪽에 양성자가 더 많고 바깥쪽이 양전하를 띤다. 둘 다 양성자를 기질 안으로 되밀어 넣는다.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "양성자 하나가 안으로 돌아갈 때의 자유 에너지를 농도 부분과 전압 부분으로 나눈 것.", facts: () => [["ΔpH 부분", `${M.dGchem.toFixed(1)} kJ/mol`], ["Δψ 부분", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "양성자 통로인 Fo가 박혀 있는 내막.", facts: () => [] },
  rotor: { text: "c 고리와 γ 축이 함께 돈다. γ의 굽은 부분이 각 β 자리를 다음 모양으로 밀어 넣는다.", facts: () => [["c 소단위체", `${M.SYN.c}`], ["한 바퀴당 H⁺", `${M.SYN.c}`]] },
  f1: { text: "F₁ 머리: α 소단위체 3개와 β 소단위체 3개. 옅은 색: 열림, 연한 파랑: 느슨함으로 ADP + Pᵢ를 붙들고 있음, 진한 파랑: 단단함으로 ATP를 만드는 중.", facts: () => [["한 바퀴당 ATP", `${M.SYN.perTurn}`]] },
  hplus: { text: "양성자가 자신의 기울기를 따라 되돌아 흐르며, 하나가 지날 때마다 고리가 c 소단위체 하나씩 돈다.", facts: () => [["ATP당", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "열린 자리에서 ATP가 방출된다.", facts: () => [] },
  sources: { text: "말산–아스파르트산 셔틀을 쓸 때, 포도당 1분자에서 나오는 모든 ATP를 공급원별로 나타낸 것.", facts: () => [['total', `${M.total(1)} (글리세롤 3-인산 셔틀을 쓰면 ${M.total(2)})`]] },
};
