// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "총생산", 'MP', "총수입", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "그 상자들의 MR", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "임금(공급)", "총비용", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "5장", title: "생산요소 시장", sub: "임금과 노동 수요",
    body: `
      <p class="lede">기업은 재화를 팔기도 하지만 사기도 합니다. 노동자, 기계, 토지를 삽니다. 이런 구매는 <b>생산요소시장</b>에서 이루어지고, 그 가격이 임금, 이자, 지대입니다.</p>
<p>그림은 가상의 딸기 따기 노동시장과 그 시장에서 고용하는 ${M.FIRMS}개 농장 중 하나입니다. 왼쪽에서는 노동의 수요와 공급이 하루 ${usd(E0.W)}의 임금을 정합니다. 오른쪽에서 농장은 그 임금을 주어진 것으로 받아들입니다. 농장에게 노동은 ${usd(E0.W)}에 원하는 만큼 공급됩니다. 다음 노동자가 임금보다 적게 벌어다 줄 때까지 고용하며, 그 수는 ${H}명입니다. 농장 일을 원하는 사람이 늘면 시장 공급이 오른쪽으로 이동하고 임금이 내려가며 농장은 더 많이 고용합니다.</p>
<p>이 그래프 한 쌍이 이 장의 핵심입니다. 노동자의 가치는 <b>한계수입생산</b>, 즉 그가 더 만드는 생산물에 그 판매 가격을 곱한 값입니다. 기업은 그것이 노동자의 비용인 <b>한계자원비용</b>과 같아질 때까지 고용합니다. 경쟁적인 노동시장에서 그 비용은 임금입니다. 한 기업만이 고용주인 <b>수요독점</b>에서는 임금보다 크고, 기업은 더 적게 고용하고 더 적게 지급합니다.</p>
<p>이것은 AP 미시경제학의 5단원으로, 선택형 문항의 10–13%를 차지합니다. 3단원의 비용곡선과 한계적 사고 위에서 움직이되, 이제 기업이 구매자라는 점만 다릅니다.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "시장이 임금을 정하고 농장은 그것을 받아들인다",
  },
  {
    kicker: '5.1', title: "생산요소 시장", sub: "파생수요와 누가 누구에게 지급하는가",
    body: `
      <p class="lede">생산요소시장에서는 생산물시장의 역할이 뒤바뀝니다. <b>가계는 생산요소를 팔고</b> <b>기업은 그것을 삽니다</b>.</p>
<p>각 요소는 고유한 가격을 받습니다. <b>노동</b>은 <b>임금</b>, <b>자본</b>은 <b>이자</b>, <b>토지</b>는 <b>지대</b>를 받습니다. 이 가격들은 신호입니다. 간호사의 높은 임금은 학생들에게 간호사 교육을 받으라고 알리고, 높은 지대는 땅 주인에게 그 용도로 땅을 쓰라고 알립니다.</p>
<p>기업이 노동자를 원하는 것은 그 사람 자체가 아니라 그가 만드는 것 때문입니다. 노동에 대한 기업의 수요는 <b>파생수요</b>, 즉 생산물에 대한 수요에서 파생된 수요입니다. 딸기를 원하는 사람이 없다면 딸기 따는 사람을 원하는 사람도 없습니다. 기업의 고용 결정은 세 가지에 달려 있습니다. 노동자의 생산성, 그가 만드는 것의 가격, 그리고 그의 비용입니다.</p>
<p>다른 시장처럼 다른 조건이 같다면 다음과 같습니다.</p>
<ul>
<li>임금이 오르면 노동 <b>수요량</b>이 줄어듭니다. 이제 각 노동자가 기업에 더 많이 벌어 줘야 고용할 가치가 있습니다.</li>
<li>임금이 오르면 노동 <b>공급량</b>이 늘어납니다. 높은 임금은 다른 일자리와 여가에서 사람을 끌어옵니다.</li>
</ul>
<p>그림은 임금을 균형 ${usd(E0.W)}에서 벗어나게 붙잡아 둡니다. 균형보다 높으면 농장이 고용하려는 수보다 일하려는 사람이 더 많습니다. 노동 초과 공급, 곧 실업입니다. 낮으면 농장이 일손이 부족합니다. 어느 쪽이든 그 차이가 임금을 되돌려 놓습니다.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "노동 수요량과 공급량",
  },
  {
    kicker: '5.1', title: "총생산과 한계생산", sub: "노동자마다 더하는 양",
    body: `
      <p class="lede"><b>노동의 한계생산</b>(MP)은 다른 모든 투입을 고정하고 노동자를 한 명 더 고용할 때 총생산의 변화입니다.</p>
<p>농장의 밭과 장비는 고정되어 있습니다. 고용표는 다음과 같습니다.</p>
${hireTable}
<p>첫 번째 노동자는 하루에 ${M.MP[0]}상자를 땁니다. 두 번째는 ${M.MP[1]}상자를 더해 총생산이 ${M.TP[1]}에서 ${M.TP[2]}로 늘어납니다. 그 뒤의 노동자는 점점 적게 더합니다. ${M.MP.join(', ')}. 이것이 <b>수확체감</b>입니다(3단원). 밭이 고정되어 있으니 새 노동자마다 일할 공간과 식물이 줄어듭니다.</p>
<p>그림은 총생산을 따라 노동자를 한 명씩 걸어갑니다. 파란색: 노동자 한 명 추가. 빨간색: 그 노동자가 더하는 상자이며 단계마다 앞보다 짧아집니다. 오른쪽에서 그 단계들이 막대로 서 있습니다. 한계생산이 내려가고, 그 하락이 노동 수요를 우하향하게 만듭니다.</p>
<p>마지막 두 열은 가격을 붙인 것이며, 다음 쪽의 주제입니다.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "노동자마다 덜 더한다",
  },
  {
    kicker: '5.1', title: "한계수입생산", sub: "MRP = MP × P",
    body: `
      <p class="lede">노동자의 <b>한계수입생산</b>(MRP)은 그를 고용할 때 총수입의 변화입니다. MRP = ΔTR ÷ ΔL. 이는 그의 한계생산에 한계수입을 곱한 값, MRP = MP × MR과 같습니다.</p>
<p>농장은 완전경쟁시장에서 팔므로 얼마를 팔든 한 상자에 ${usd(P)}를 받고, 따라서 한계수입은 가격이고 MRP = MP × P입니다. (이를 <b>한계생산물가치</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P라고도 합니다.)</p>
<p>두 번째 노동자는 ${M.MP[1]}상자를 더합니다. ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. 표에서 총수입은 ${usd(M.TR[1])}에서 ${usd(M.TR[2])}로 늘어 똑같이 ${usd(M.MRP[1])}입니다. 각 노동자의 MRP: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
<p>그림은 한계생산(상자)의 파란 막대에 가격을 곱해 MRP(달러)의 빨간 막대로 바꿉니다. 모양은 같고 단위만 새롭습니다. MP가 내려가기 때문에 MRP도 내려갑니다.</p>
<p>MRP 곡선은 기업의 <b>노동 수요곡선</b>입니다. 각 노동자가 기업에 얼마의 가치가 있는지, 따라서 임금마다 몇 명을 고용할지를 알려 줍니다. 딸기 가격이 오르거나 노동자의 생산성이 높아지면 모든 막대가 올라갑니다.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP에 가격을 곱한 값",
  },
  {
    kicker: '5.1', title: "한계자원비용", sub: "노동자 한 명을 더 쓰는 비용",
    body: `
      <p class="lede"><b>한계자원비용</b>(MRC, 한계요소비용 MFC라고도 함)은 생산요소를 한 단위 더 고용할 때 총비용의 변화입니다. MRC = ΔTC ÷ ΔL.</p>
<p>농장은 따는 사람을 고용하는 ${M.FIRMS}개 농장 중 하나입니다. 임금을 움직일 수 없을 만큼 작아서 하루 ${usd(W)}에 한 명이든 7명이든 고용할 수 있습니다. 그래서 노동자는 모두 정확히 ${usd(W)}를 비용에 더합니다. MRC = <i>W</i>.</p>
<p>노동자 한 명씩 비교해 봅시다. 그림이 노동자를 차례로 가리킵니다.</p>
<ul>
<li>노동자 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. 이윤에 ${usd(M.MRP[0] - W)}를 더하니 고용합니다.</li>
<li>노동자 ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. 고용해도 이윤이 변하지 않습니다. 관례적으로 기업은 그를 고용하며, MRP ≥ MRC인 마지막 노동자입니다.</li>
<li>노동자 ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. 농장에 ${usd(W - M.MRP[H])}의 손실을 줍니다. 멈춥니다.</li>
</ul>
<p>고용된 막대는 각각 둘로 나뉩니다. 임금까지의 파란색은 노동자가 받는 돈입니다. 그 위의 빨간색은 임금을 넘어 이윤에 더하는 몫으로, 모두 합해 하루 ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)}입니다.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "노동자마다 MRP와 MRC 비교",
  },
  {
    kicker: '5.2', title: "노동 수요의 이동", sub: "생산물 가격과 생산성",
    body: `
      <p class="lede">임금이 바뀌면 기업은 노동 수요곡선 <b>위를 따라</b> 움직입니다. 모든 임금에서 MRP를 바꾸는 요인이 바뀌면 곡선이 <b>이동</b>합니다.</p>
<p>MRP = MP × P이므로, 어느 한쪽이 바뀌면 노동 수요가 이동합니다.</p>
<ul>
<li><b>생산물 가격.</b> 노동 수요는 생산물 수요에서 파생됩니다. 딸기가 더 비싸게 팔리면 따는 사람 모두의 MRP가 올라 수요가 오른쪽으로 이동합니다. 덜 받으면 왼쪽으로 이동합니다.</li>
<li><b>생산성.</b> 더 좋은 도구, 함께 일할 자본 증가, 더 많은 훈련: 노동자가 더 많이 만들어 MP와 MRP가 오르고 수요가 오른쪽으로 이동합니다.</li>
<li><b>다른 투입요소의 가격.</b> 따는 사람을 대체하는 기계가 싸지면 농장은 기계를 더 쓰고 사람을 덜 씁니다(대체재). 노동자가 함께 쓰는 기계가 싸지면 둘 다 더 씁니다(보완재).</li>
<li>시장에서 고용하는 <b>기업의 수</b>.</li>
</ul>
<p>그림에서 수요는 모든 임금에서 ${M.SH * 100}명 이동합니다. 오른쪽: 임금이 ${usd(SE.dUp.W)}로, 고용이 ${SE.dUp.L * 100}로 오릅니다. 왼쪽: 임금이 ${usd(SE.dDown.W)}로, 고용이 ${SE.dDown.L * 100}로 떨어집니다. 수요가 이동하면 임금과 고용은 <b>같은</b> 방향으로 움직입니다.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "노동 수요가 이동한다",
  },
  {
    kicker: '5.2', title: "노동 공급의 이동", sub: "누가 이 일을 원하는가",
    body: `
      <p class="lede">임금마다 그 일을 할 의향이 있는 사람 수가 바뀌면 노동 공급이 <b>이동</b>합니다. 결정 요인은 다음과 같습니다.</p>
<ul>
<li><b>이민</b>과 생산가능인구의 규모, 그리고 그 <b>연령 분포</b>(은퇴 물결은 공급을 왼쪽으로 이동시킵니다).</li>
<li><b>교육과 훈련</b>: 간호사를 더 길러 내면 간호사 공급이 오른쪽으로 이동합니다.</li>
<li><b>근로 조건</b>: 더 안전하거나 쾌적한 일은 같은 임금에도 더 많은 사람을 끌어옵니다.</li>
<li><b>대안</b>: 노동자가 할 수 있는 다른 일자리의 임금이 오르면 이 일자리의 공급은 왼쪽으로 이동합니다.</li>
<li><b>여가에 대한 선호</b>, 그리고 누가 어떤 일을 하는가에 대한 <b>문화적 기대</b>.</li>
</ul>
<p>그림에서 공급은 모든 임금에서 ${M.SH * 100}명 이동합니다. 농장 일을 원하는 사람이 늘 때처럼 오른쪽으로 가면 임금이 ${usd(SE.sUp.W)}로 내려가고 고용이 ${SE.sUp.L * 100}로 늘어납니다. 왼쪽이면 임금이 ${usd(SE.sDown.W)}로 오르고 고용이 ${SE.sDown.L * 100}로 줄어듭니다. 공급이 이동하면 임금과 고용은 <b>반대</b> 방향으로 움직입니다.</p>
<p>임금 자체의 변화는 둘 다 아닙니다. 공급곡선을 따라 움직이는 것, 즉 노동 공급량의 변화입니다.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "노동 공급이 이동한다",
  },
  {
    kicker: '5.3', title: "완전경쟁 노동시장", sub: "시장이 임금을 정하고 기업은 받아들인다",
    body: `
      <p class="lede"><b>완전경쟁 노동시장</b>에서는 많은 기업이 같은 종류의 노동자를 고용하고 많은 노동자가 그것을 제공합니다. 어떤 기업도 임금을 움직일 수 없습니다. 모두 <b>임금수용자</b>입니다.</p>
<p>AP 시험에서는 이것을 두 그래프를 나란히 그립니다. 왼쪽은 시장입니다. 우하향하는 수요 <i>D</i><sub>L</sub>과 우상향하는 공급 <i>S</i><sub>L</sub>이 임금 <i>W</i>* = ${usd(E0.W)}, 노동자 ${E0.L * 100}명에서 만납니다. 오른쪽은 기업 하나입니다. 그 임금에서 원하는 만큼 고용할 수 있으므로 기업에 대한 노동 공급은 <i>W</i>*에서 <b>수평</b>이고, 이것이 기업의 MRC이기도 합니다. 표기는 <i>S</i> = MRC = <i>W</i>입니다.</p>
<p>기업은 수요인 MRP가 그 선과 만나는 곳에서 고용합니다. <b>MRP = MRC = <i>W</i></b>. 그곳이 ${H}명이고, ${M.FIRMS}개 농장이 합쳐서 ${M.FIRMS * H}명을 고용하며 이것이 시장 수량입니다.</p>
<p>그림에서 시장 공급이 오른쪽으로 이동하면 임금이 ${usd(SE.sUp.W)}로 내려가고, 농장의 빨간 선도 함께 내려가며 농장은 ${M.lOf(SE.sUp.W)}명을 고용합니다. 왼쪽으로 이동하면 임금이 ${usd(SE.sDown.W)}로 오르고 ${M.lOf(SE.sDown.W)}명을 고용합니다. 시장은 임금을 바꾸고, 기업은 고용 수를 바꿉니다.</p>
<p>기업이 생산물시장에서 가격을 정하더라도 노동시장에서는 임금을 받아들일 수 있습니다. 지역 독점기업도 현행 임금으로 계산원을 고용할 수 있습니다.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "시장과 기업을 나란히",
  },
  {
    kicker: '5.3', title: "몇 명을 고용할까", sub: "MRP는 기업의 노동 수요",
    body: `
      <p class="lede">완전경쟁 노동시장의 기업은 노동의 한계수입생산이 시장 임금 이상인 동안 노동자를 고용하고, MRP = <i>W</i>인 곳에서 멈춥니다.</p>
<p>그림은 임금을 바꾸며 농장이 고르게 합니다.</p>
${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["고용 노동자", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
<p>임금마다 농장은 MRP 막대를 따라 내려가 임금 이상인 마지막 막대까지 고용합니다. 그래서 임금마다 고용 수는 MRP 곡선에서 읽습니다. <b>MRP는 기업의 노동 수요곡선</b>이며, 한계생산이 줄기 때문에 우하향합니다.</p>
<p>이보다 한 명 적게 고용하면 MRP가 임금을 넘는 노동자를 포기하므로 이윤을 잃습니다. 한 명 더 고용하면 MRP가 임금보다 낮은 노동자를 더하므로 다시 이윤을 잃습니다. 생산요소시장에서 이윤을 극대화하는 규칙은 생산물시장의 MR = MC(3단원)와 같은 한계 원칙을 투입요소 쪽에서 본 것입니다.</p>
<p>시험에서는 MRP가 임금 이상인 마지막 노동자를 찾습니다. 임금 ${usd(W)}이면 노동자 ${H}이고 그의 MRP는 ${usd(M.MRP[H - 1])}입니다. 노동자 ${H + 1}의 MRP는 ${usd(M.MRP[H])}입니다.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "임금이 내려가면 농장은 더 고용한다",
  },
  {
    kicker: '5.3', title: "기업이 가격을 정할 때", sub: "MRP = MP × MR",
    body: `
      <p class="lede">기업이 더 팔려면 가격을 내려야 한다면 한계수입은 가격보다 낮고 MRP는 MP × MR이 되어, MP × P보다 낮고 더 빨리 떨어집니다.</p>
<p>(가상으로) 농장이 이 종류 딸기의 유일한 판매자여서 더 팔려면 가격을 내려야 한다고 해 봅시다. 노동자는 똑같이 따지만, 상자가 늘 때마다 들어오는 수입은 줄어듭니다.</p>
${mrTable}
<p>빨간 막대는 MP × MR이고 회색 유령은 앞의 MP × P입니다. 시장 임금 ${usd(W)}에서 농장은 이제 ${H}명이 아니라 ${M.HIRE_MR}명만 고용합니다(MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}). 파는 전량에 받는 가격은 고용이 늘수록 떨어져 노동자 ${M.HIRE_MR}명에서 한 상자 ${usd(M.TR_MR[1] / M.TP[1])}에서 ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])}가 됩니다.</p>
<p>규칙은 바뀌지 않습니다. MRP = MRC인 곳에서 고용합니다. 다만 MRP를 MR로 계산합니다. 이 기업은 여전히 임금수용자입니다. <b>생산물</b>시장에서는 불완전경쟁이고 <b>노동</b>시장에서는 완전경쟁이며, 두 질문은 별개입니다.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP에 MR을 곱한 값",
  },
  {
    kicker: '5.3', title: "최소비용 조합", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">가장 낮은 비용으로 생산하려면 기업은 각 투입요소에 쓴 마지막 1달러가 같은 한계생산을 가져오도록 투입요소를 씁니다. MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
<p>이제 농장은 따는 기계도 하루 <i>r</i> = ${usd(M.RENT)}에 빌릴 수 있습니다. 각 투입요소의 한계생산과 달러당 한계생산(AP 표에서는 각각 따로 나옵니다)은 다음과 같습니다.</p>
${costTable}
<p>왜 같아야 할까요? MP<sub>L</sub>/<i>W</i>가 ${g(M.perL[0])}이고 MP<sub>K</sub>/<i>r</i>가 ${g(M.perK[2])}이라고 합시다. 기계에서 노동자로 1달러를 옮기면 잃는 것보다 더 많은 상자를 얻어, 같은 생산량에 더 낮은 비용이 듭니다. 각각의 마지막 1달러가 같은 생산량을 사야 바꿔서 얻을 것이 없습니다.</p>
<p>그림은 두 투입요소에 걸쳐 수준선을 낮추고 각각 그 수준까지 씁니다. 달러당 ${g(M.COST_STOPS[0])}상자일 때: 노동자 ${M.useAt(M.perL, M.COST_STOPS[0])}명, 기계 ${M.useAt(M.perK, M.COST_STOPS[0])}대. ${g(M.COST_STOPS[1])}일 때: ${M.useAt(M.perL, M.COST_STOPS[1])}과 ${M.useAt(M.perK, M.COST_STOPS[1])}. ${g(M.COST_STOPS[2])}일 때: ${M.useAt(M.perL, M.COST_STOPS[2])}과 ${M.useAt(M.perK, M.COST_STOPS[2])}. 각각이 그 생산량을 만드는 최소비용 방법입니다. 어느 것이 최선인지는 상자 가격에 달려 있으며, 다음 쪽에서 봅니다.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "각 투입요소의 마지막 1달러",
  },
  {
    kicker: '5.3', title: "이윤극대화 조합", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">이윤을 극대화하려면 기업은 각 투입요소를 MRP가 그 가격과 같아질 때까지 씁니다. MRP<sub>L</sub> = <i>W</i>, MRP<sub>K</sub> = <i>r</i>. 나누면 MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
<p>각 한계생산에 상자 가격 ${usd(P)}를 곱합니다.</p>
${profitTable}
<p>비율이 1보다 크면 그 투입요소에 쓴 마지막 1달러가 1달러보다 많이 돌아왔다는 뜻이므로 더 씁니다. 1보다 작으면 덜 씁니다. 농장은 둘 다 1에서 멈춥니다. <b>노동자 ${B.L}명</b>(MRP ${usd(M.MRP[B.L - 1])} = 임금)과 <b>기계 ${B.K}대</b>(MRP ${usd(M.MRPK[B.K - 1])} = 임대료)입니다.</p>
<p>이윤을 극대화하는 조합은 모두 최소비용이지만, 최소비용 조합이 모두 이윤을 극대화하는 것은 아닙니다. 노동자 ${B.L}명과 기계 ${B.K}대에서 MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])}이고 MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}입니다. 그러나 노동자 ${M.useAt(M.perL, M.COST_STOPS[0])}명과 기계 ${M.useAt(M.perK, M.COST_STOPS[0])}대에서는 비율이 ${g(M.PROFIT_STOPS[0])}로 같아도 각 투입요소가 비용보다 더 많이 돌려주므로 농장은 확장해야 합니다.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "모든 투입요소를 비율 1로",
  },
  {
    kicker: '5.4', title: "수요독점", sub: "노동의 구매자가 하나",
    body: `
      <p class="lede"><b>수요독점</b>은 구매자가 하나뿐인 시장입니다. 여기서는 마을의 유일한 고용주입니다. 고용주는 우상향하는 노동 공급 전체를 마주하므로, 노동자 한 명을 더 고용하려면 모두의 임금을 올려야 합니다.</p>
<p>가상의 마을 노동 공급: <i>L</i>명을 끌어들이려면 고용주는 모두에게 하루 ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i>을 지급해야 합니다.</p>
${monoTable}
<p>네 번째 노동자에게는 ${usd(M.sW(4))}가 필요하고, 이미 있는 세 명도 ${usd(M.sW(3))}에서 ${usd(M.sW(4))}로 올려야 합니다. 총비용은 ${usd(M.TC[3])}에서 ${usd(M.TC[4])}로 늘어납니다. 네 번째 노동자의 MRC는 ${usd(M.MRC[3])}이며, 그의 임금에 인상분 3 × ${usd(M.SUP.b)}를 더한 값입니다.</p>
<p>그림은 막대를 그렇게 쌓습니다. 파란색은 공급곡선에서 읽은 새 노동자의 임금이고, 그 위의 빨간색은 나머지 모두의 인상분입니다. 막대 윗부분은 공급곡선 <b>위에</b> 있고 두 배 빠르게 오르는 <b>MRC 곡선</b>을 그립니다. 수요독점에서 노동자의 한계자원비용은 그의 임금보다 큽니다.</p>
<p>(첫 번째 노동자는 같습니다. 올려 줄 사람이 없기 때문입니다.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "임금에 모두의 인상분을 더한 값",
  },
  {
    kicker: '5.4', title: "더 적은 노동자, 더 낮은 임금", sub: "수요독점의 결과",
    body: `
      <p class="lede">수요독점기업은 <b>MRP = MRC</b>인 곳에서 고용한 뒤, 그만큼의 인원을 끌어들이는 가장 낮은 임금을 <b>공급곡선</b>까지 내려 읽어 지급합니다.</p>
<p>앞쪽의 표에서(MRP는 앞의 농장 것입니다):</p>
<ul>
<li>MRP ≥ MRC인 동안 고용합니다. 노동자 ${MO.L}은 MRP ${usd(M.MRP[MO.L - 1])}, MRC ${usd(MO.mrc)}이고, 노동자 ${MO.L + 1}은 MRP ${usd(M.MRP[MO.L])}이지만 MRC ${usd(M.MRC[MO.L])}입니다. 따라서 <i>Q</i><sub>m</sub> = ${MO.L}.</li>
<li>임금: 노동자 ${MO.L}명은 ${usd(MO.W)}에 오므로 <i>W</i><sub>m</sub> = ${usd(MO.W)}이며 ${usd(MO.mrc)}이 아닙니다.</li>
</ul>
<p>같은 공급에 직면한 경쟁적 노동시장은 MRP가 공급과 만나는 곳, ${usd(CO.W)}에서 노동자 ${CO.L}명으로 자리 잡습니다. 수요독점은 <b>더 적은 노동자</b>(${MO.L} 대 ${CO.L})를 <b>더 낮은 임금</b>(${usd(MO.W)} 대 ${usd(CO.W)})으로 고용합니다. ${MO.L}번째 노동자는 ${usd(M.MRP[MO.L - 1])}를 벌어 오지만 ${usd(MO.W)}를 받습니다.</p>
<p>그리는 법: MRP는 우하향하고 공급은 우상향하며, MRC는 공급에서 시작해 그 위로 올라갑니다. MRP = MRC 아래에 <i>Q</i><sub>m</sub>을 표시한 뒤 곧장 공급까지 내려가 <i>W</i><sub>m</sub>을 읽습니다. 가장 흔한 실수는 임금을 MRC나 MRP에서 읽는 것입니다.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, 임금은 공급에서",
  },
  {
    kicker: '5.4', title: "최저임금", sub: "수요독점에서, 그리고 경쟁시장에서",
    body: `
      <p class="lede">수요독점 임금보다 높은 최저임금은 수요독점기업의 MRC를 바꿉니다. 최저임금에서 일할 의향이 있는 수까지는 모든 노동자의 비용이 최저임금 그대로입니다. 잘 정하면 임금과 고용이 <b>모두</b> 오릅니다.</p>
<p>최저임금이 ${usd(M.FLOORS[1])}이면 고용주는 아무의 임금도 올리지 않고 노동자 ${F1.willing}명까지 고용할 수 있습니다. 거기까지 MRC는 ${usd(M.FLOORS[1])}로 평평합니다. MRP가 그것과 만나는 곳에서 고용하며, <b>${usd(F1.W)}에 노동자 ${F1.L}명</b>으로 최저임금이 없을 때의 ${usd(MO.W)}에 ${MO.L}명보다 많습니다. 이것이 경쟁시장의 결과입니다.</p>
<p>너무 높게 정하면 최저임금은 일자리를 줄입니다. ${usd(M.FLOORS[2])}에서는 ${F2.willing}명이 일하고 싶어 하지만 노동자 ${F2.L} 뒤에는 MRP가 ${usd(M.FLOORS[2])} 아래로 떨어져 ${F2.L}명이 고용되고 ${F2.willing - F2.L}명은 일자리를 얻지 못합니다. 최저임금이 전혀 없을 때보다 더 많이 고용되지는 않지만 임금은 더 높습니다. 더 높게 정하면 수요독점이 준 것보다 일자리가 줄어듭니다. 고용은 최저임금이 MRP가 공급과 만나는 임금 ${usd(CO.W)}일 때 가장 큽니다.</p>
<p><b>완전경쟁</b> 노동시장에는 그런 범위가 없습니다. 균형보다 높은 구속력 있는 최저임금(5.1)은 노동 공급량을 늘리고 수요량을 줄입니다. 일자리가 줄고 노동 초과 공급, 곧 실업이 생깁니다.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "임금의 하한",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["이동폭", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "딸기 따는 사람의 시장: 수요는 농장들의 MRP 곡선의 합이고, 공급은 임금마다 따려는 사람입니다. 둘이 만나는 곳이 모든 농장이 지급하는 임금을 정합니다.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["공급 이동량", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "농장이 받아들이는 임금: 시장 임금에서 원하는 만큼 고용할 수 있으므로 수평입니다. 농장에 대한 노동 공급이자 한계자원비용입니다.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "농장의 노동 수요: 노동자마다의 한계수입생산 MP × P. 한계생산이 줄어 우하향합니다.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "농장은 MRP = MRC = W인 곳에서 고용합니다.", facts: s => [['wage', usd(side(s).W)], ["고용 노동자", g(side(s).l)]] },
  lmkt: { text: "노동 수요는 우하향합니다. 높은 임금은 노동자마다 MRP로 되벌어야 합니다. 공급은 우상향합니다. 높은 임금은 더 많은 사람을 그 일로 끌어옵니다.", facts: () => [["균형 임금", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "균형보다 높게 유지된 임금에서는 고용되는 사람보다 일하려는 사람이 더 많습니다. 노동 초과 공급(실업)입니다. 낮으면 기업이 일손이 부족합니다. 화살표는 임금에 가해지는 압력입니다.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["노동 수요량", `${g(M.qD(w) * 100)}`], ["노동 공급량", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "균형에서 벗어나 유지된 임금과 그것이 각 곡선과 만나는 곳.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "총생산: 고정된 밭에서 노동자 수마다 하루에 따는 상자. 오르지만 갈수록 더 느리게 오릅니다.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "각 점 쌍 사이: 노동자 한 명 추가(파란색)와 그 노동자가 더하는 상자(빨간색), 곧 그의 한계생산. 빨간 단계가 짧아집니다. 수확체감입니다.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m}상자`]) },
  tpwalker: { text: "농장의 노동력과 생산량을 노동자 한 명씩.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["하루 상자", g(M.tpOf(x))]]; } },
  mpbars: { text: "노동자마다의 한계생산(하루 상자): 내려갑니다.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "한계생산: 노동자마다 더하는 상자.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `한계수입생산: 노동자마다의 한계생산에 상자 가격 $${P}를 곱한 값. 그를 고용할 때 총수입의 변화.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P: 농장이 절대 내려가지 않는 가격에 팔 때처럼.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "농장이 더 팔려면 가격을 내려야 할 때의 MRP: MP × MR로 MP × P보다 낮음.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "시장 임금: MRP가 이 이상인 동안 고용합니다.", facts: () => [['wage', usd(W)], ["고용됨, MP × P", `${H}`], ["고용됨, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "MRP 곡선: 농장이 노동자마다 지불할 최대 금액이며 농장의 노동 수요곡선입니다.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "고용된 노동자마다 MRP 중 임금을 넘는 부분: 농장의 이윤에 더하는 양.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["임금 이상으로 더한 양", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "고용된 노동자마다 MRP 중 임금으로 그에게 지급되는 부분.", facts: () => [["MRC = W", "모든 노동자에게 시장 임금"]] },
  hghost: { text: "고용되지 않은 노동자: MRP가 임금보다 낮습니다.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "임금: 경쟁적 노동시장에서 모든 노동자의 한계자원비용.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "따져 보는 노동자: MRP가 MRC 이상이면 고용합니다.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "이동 전의 수요, 공급, 균형.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "노동 수요: 생산물 가격, 생산성, 다른 투입요소의 가격, 기업 수에 따라 이동합니다.", facts: shiftFacts('ld', true) },
  ldeq: { text: "새 균형: 수요가 이동하면 임금과 고용은 같은 방향으로 움직입니다.", facts: shiftFacts('ld', true) },
  ls0: { text: "이동 전의 수요, 공급, 균형.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "노동 공급: 이민, 교육, 근로 조건, 연령 분포, 다른 선택지, 여가 선호, 문화적 기대에 따라 이동합니다.", facts: shiftFacts('ls', false) },
  lseq: { text: "새 균형: 공급이 이동하면 임금과 고용은 반대 방향으로 움직입니다.", facts: shiftFacts('ls', false) },
  costL: { text: `임금 달러당 노동자마다의 한계생산($${W}). 빨간색: 이 수준에서 쓰이는 노동자.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `기계마다 임대료 달러당 한계생산($${M.RENT}). 파란색: 이 수준에서 쓰이는 기계.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "마지막 1달러의 한계생산이며 두 투입요소에서 같음: 최소비용 원칙.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `노동자마다 임금 달러당 MRP($${W}). 1보다 크면 비용보다 더 많이 되벌어 옴.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `기계마다 임대료 달러당 MRP($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "각 투입요소에 쓴 마지막 1달러의 수입. 둘 다 1일 때 이윤이 가장 큽니다.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `마을의 유일한 고용주에 대한 노동 공급: L명을 끌어들이려면 모두에게 하루 $${M.SUP.a} + $${M.SUP.b}L을 지급해야 합니다.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "한계자원비용: 노동자 한 명을 더 쓸 때 임금 총액의 변화. 고용할 때마다 모두의 임금이 오르므로 공급 위에 있습니다.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "공급곡선에서 읽은 새 노동자의 임금.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["그의 임금", usd(M.sW(n))]]; } },
  mraise: { text: "한 명을 더 고용할 때 이미 일하는 모두에게 지급하는 인상분. 임금에 이것을 더한 것이 MRC입니다.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "농장의 MRP(노동 수요)와 마을의 노동 공급.", facts: () => [["MRP가 공급과 만남", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: 공급 위에 있음. 수요독점기업은 그것이 MRP와 만나는 곳에서 고용합니다.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "수요독점기업은 MRP = MRC인 곳에서 고용하고 공급에서 읽은 임금을 지급합니다.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["마지막 노동자의 MRP", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "같은 공급에서의 경쟁적 결과: MRP가 공급과 만나는 곳.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "경쟁적 결과에서 수요독점으로: 더 적은 노동자, 더 낮은 임금.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "수요독점기업의 MRP, 노동 공급, 그리고 하한이 없을 때의 MRC.", facts: () => [["하한 없음", `${usd(MO.W)}에 노동자 ${MO.L}명`]] },
  ffloor: { text: "최저임금. 공급과 만나는 곳까지는 노동자마다 비용이 최저임금뿐입니다: 새로운 MRC.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "최저임금에서 일할 의향이 있지만 고용주가 고용하지 않는 사람들: 이들의 MRP는 최저임금보다 낮습니다.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `일자리 없는 ${g(F2.willing - F2.L)}명`]] },
  fpt: { text: "MRP가 새 MRC와 만나는 곳의 고용과 지급 임금.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
