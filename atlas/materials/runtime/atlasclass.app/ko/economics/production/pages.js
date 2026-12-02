// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["노동자 <i>L</i>", ...W.map(r => r.L)], [["총생산", ...W.map(r => r.tp)], ["한계생산", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["평균생산", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i>(상자)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["총수입", PR.tr, BE.tr, LO.tr], ["명시적 비용", PR.explicit, BE.explicit, LO.explicit], ["암묵적 비용", M.IMP, M.IMP, M.IMP],
  ["회계적 이윤", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["경제적 이윤", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "3장", title: "생산, 비용, 그리고 완전경쟁 모형", sub: "비용과 경쟁 기업",
    body: `
      <p class="lede">기업은 투입물을 산출물로 바꾸고, 그 대가를 치르며, 얼마나 만들지 선택합니다. 완전경쟁시장에서 기업은 가격을 선택하지 않습니다. 시장이 정합니다.</p>
<p>그림은 왼쪽에 가상의 딸기 시장, 오른쪽에 그 시장의 동일한 ${farms(n0)}개 농장 중 하나를 보여 줍니다. 시장의 공급과 수요가 가격, 곧 한 상자 ${usd(BE.P)}를 정합니다. 파란 점선이 그것을 농장으로 이어 주며, 농장은 그 가격에 원하는 만큼 팔 수 있지만 더 높은 가격으로는 한 상자도 팔 수 없습니다. 농장은 가격이 한계비용(빨간색)과 만나는 곳에서 하루 ${BE.q}상자를 만듭니다.</p>
<p>그다음 수요가 오릅니다. 가격이 ${usd(PR.P)}로 뛰고 농장은 더 만들며 경제적 이윤(빨간 직사각형)을 얻습니다. 이윤이 새 농장을 끌어들이고 공급이 오른쪽으로 이동하며 가격은 농장의 평균총비용 최저점인 ${usd(BE.P)}로 되돌아옵니다. 수요가 줄면 손실이 농장을 몰아내어 가격이 다시 돌아올 때까지 계속됩니다.</p>
<p>이 장은 그 그림을 바닥부터 쌓습니다. 노동자 한 명이 산출에 더하는 것(3.1), 단기(3.2)와 장기(3.3)의 생산 비용, 경제학자가 말하는 이윤(3.4), 기업이 산출량을 고르는 법(3.5), 가동을 멈추거나 떠나는 때(3.6), 그리고 완전경쟁시장이 왜 효율적으로 끝나는가(3.7)를 다룹니다. 이 쪽들의 모든 비용은 한 농장의 비용표에서 나오므로 쪽마다 숫자가 일치합니다. 이것은 AP 미시경제학의 3단원으로, 선택형 문항의 22–25%를 차지하는 시험에서 가장 큰 단원입니다.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "시장이 가격을 정하고 농장은 받아들인다",
  },
  {
    kicker: '3.1', title: "생산함수", sub: "투입이 들어가 산출이 나온다",
    body: `
      <p class="lede"><b>생산함수</b>는 투입물의 각 조합에서 기업이 얼마나 산출하는지를 말해 줍니다.</p>
<p>경제학자는 기업이 바꿀 수 있는 것에 따라 시간을 나눕니다.</p>
<ul>
<li><b>단기</b>에는 적어도 하나의 투입물이 <b>고정</b>되어 있으며 대개 자본(건물, 기계)입니다. 기업은 노동 같은 <b>가변</b> 투입물을 바꿔 산출을 바꿉니다.</li>
<li><b>장기</b>에는 모든 투입물이 가변적입니다. 기업은 더 큰 공장을 짓거나 하나를 닫을 수 있습니다. 고정 투입물이 없습니다.</li>
</ul>
<p>단기는 몇 개월이라는 숫자가 아닙니다. 푸드트럭은 일주일 만에 주방을 두 배로 늘릴 수 있지만 제철소는 몇 년이 걸립니다.</p>
<p>가상의 제과점은 주방 하나와 오븐(고정)을 가지고 제빵사(가변)를 고용합니다. <b>총생산</b>(TP)은 노동자 수마다의 산출입니다.</p>
${workTable}
<p>그림은 TP를 따라 노동자를 한 명씩 고용하며 걷습니다(빨간 계단이 그 노동자가 더하는 양). 산출은 처음에는 가파르게, 그다음 더 완만하게 늘어 노동자 ${M.TPMAX.L}명에서 빵 ${M.TPMAX.tp}개로 정점을 찍고, ${M.TPMAX.L + 1}번째 노동자가 주방을 붐비게 하면 줄어듭니다.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "노동자를 고용할 때의 총생산",
  },
  {
    kicker: '3.1', title: "한계생산과 평균생산", sub: "수확체감",
    body: `
      <p class="lede"><b>한계생산</b>(MP)은 투입물을 한 단위 더 쓸 때 늘어나는 산출입니다. MP = ΔTP ÷ ΔL. <b>평균생산</b>(AP)은 투입물 한 단위당 산출입니다. AP = TP ÷ L.</p>
<p>제과점의 1번째 노동자는 빵 ${W[1].mp}개, 2번째는 ${W[2].mp}개, 3번째는 ${W[3].mp}개를 더합니다. 한 명은 반죽하고 한 명은 빚고 한 명은 오븐을 맡는 식으로 노동자가 <b>전문화</b>하는 동안 MP는 오릅니다. ${M.DMR}번째는 ${W[M.DMR].mp}만 더하고, 그다음은 ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp}, ${f(W[M.DMR + 3].mp, 0)}입니다.</p>
<p>이 하락이 <b>수확체감</b>입니다. 다른 투입물은 고정한 채 한 투입물을 더하면 결국 추가 단위가 앞 단위보다 적은 산출을 더합니다. 노동자들이 같은 주방과 오븐을 나눠 씁니다. 단기의 개념이며, 장기에는 제과점이 두 번째 주방을 지을 수 있습니다.</p>
<p>아래 그래프에서 MP(빨간색)는 노동자 수 사이의 중간에 표시됩니다. 각 노동자의 MP가 둘 사이의 변화이기 때문입니다. 읽을 것은 세 가지입니다.</p>
<ul>
<li>MP가 양수인 동안 TP는 오르고, MP가 0이 되는 곳에서 TP가 가장 높으며, MP가 음수이면(${M.PF.n}번째 노동자, ${f(W[M.PF.n].mp, 0)}) TP가 줄어듭니다.</li>
<li>MP가 AP보다 높으면 평균을 끌어올리고 낮으면 끌어내립니다. 그래서 <b>MP는 AP의 최댓값에서 AP와 만납니다</b>: 노동자 ${M.APMAX.L}명일 때 노동자당 빵 ${g(M.APMAX.ap)}개.</li>
<li>수확체감은 MP가 음수가 되는 곳이 아니라 MP가 정점인 곳에서 시작됩니다.</li>
</ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP는 오르다가 체감하며 정점에서 AP와 만난다",
  },
  {
    kicker: '3.2', title: "고정비용, 가변비용, 총비용", sub: "단기의 생산 비용",
    body: `
      <p class="lede">단기에 기업의 <b>총비용</b>은 <b>고정비용</b>과 <b>가변비용</b>의 합입니다. TC = TFC + TVC.</p>
<ul>
<li><b>고정비용</b>은 산출에 따라 변하지 않습니다. 토지 임대료, 보험, 포장 창고의 대출. 산출이 <i>0일 때도 포함해</i> 모든 산출량에서 같습니다. 아무것도 따지 않는 농장도 이를 냅니다.</li>
<li><b>가변비용</b>은 산출과 함께 오릅니다. 따는 사람의 임금, 상자, 연료. 산출이 0이면 가변비용도 0입니다.</li>
</ul>
<p>여기서부터는 가상의 딸기 농장입니다. 하루 비용은 다음과 같습니다.</p>
${totTable}
<p>TFC는 ${usd(M.C.fc)}의 평평한 선입니다. TVC는 0에서 시작해 처음에는 천천히, 그다음 더 빠르게 오릅니다. TC는 TVC를 ${usd(M.C.fc)}만큼 올린 것입니다. 두 곡선은 모양과 모든 산출량에서의 기울기가 같고, 둘 사이의 간격은 늘 TFC입니다. 그림의 막대는 농장이 만드는 산출량에서 두 부분을 쌓은 것입니다.</p>
<p>장기에는 고정비용이 없습니다. 모든 비용이 가변적입니다(3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC는 TVC를 TFC만큼 올린 것",
  },
  {
    kicker: '3.2', title: "평균비용과 한계비용", sub: "MC는 AVC와 ATC의 최저점에서 만난다",
    body: `
      <p class="lede"><b>한계비용</b>은 한 단위를 더 만드는 추가 비용입니다. MC = ΔTC ÷ ΔQ. <b>평균비용</b>은 단위당 비용입니다. AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
${avgTable}
<p>TFC는 변하지 않으므로 MC는 ΔTVC ÷ ΔQ이기도 합니다. ${C[7].q}상자에서 ${C[8].q}상자로 가면 TC가 ${C[7].tc} → ${C[8].tc}로, TVC가 ${C[7].vc} → ${C[8].vc}으로 오르며 둘 다 ${C[8].mc}만큼입니다.</p>
<ul>
<li><b>AFC</b>는 모든 산출량에서 내려갑니다. 같은 ${usd(M.C.fc)}이 더 많은 상자에 나뉩니다.</li>
<li><b>MC</b>는 내려갔다가 오릅니다. 최저점은 ${M.MCMIN.q}상자입니다(곡선 위 ${usd(M.MCMIN.c)}). 빨간 점은 표의 MC이며 산출량 사이의 중간에 표시됩니다.</li>
<li><b>AVC</b>와 <b>ATC</b>는 U자형입니다. 둘 사이의 간격은 AFC이므로 산출이 늘수록 좁아집니다.</li>
</ul>
<p>한계가 평균을 끌어당깁니다. MC가 평균보다 낮은 동안은 평균을 끌어내리고, 높아지면 끌어올립니다. 그래서 <b>MC는 AVC와 ATC의 최소점에서 만납니다</b>. AVC는 ${M.SHUT.q}상자, ${usd(M.SHUT.c)}이고 ATC는 ${M.BE.q}상자, ${usd(M.BE.c)}입니다. 시험에서도 그렇게 그리세요. MC는 각 U의 바닥을 지나며 오르고, AVC의 바닥은 ATC의 바닥보다 왼쪽 아래에 있습니다.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC는 AVC와 ATC의 바닥을 지난다",
  },
  {
    kicker: '3.2', title: "한계비용이 오르는 이유", sub: "그리고 비용곡선을 이동시키는 것",
    body: `
      <p class="lede">한계비용은 한계생산의 거울상입니다. 수확체감이 MC 곡선을 우상향하게 만듭니다.</p>
<p>다시 제과점입니다. 노동자 한 명은 하루 ${usd(M.PF.wage)}가 듭니다. 빵 하나를 더 만드는 추가 비용은 임금을 그 노동자가 더하는 빵으로 나눈 값, MC = <i>w</i> ÷ MP입니다.</p>
<ul>
<li>3번째 노동자를 고용하면(MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = 빵 하나에 ${usd(mcw(3))}.</li>
<li>5번째(MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))}.</li>
<li>6번째(MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
</ul>
<p>MP가 오르면 MC는 내려갑니다. 노동자가 각자 한 가지 일을 잘하는 <b>전문화와 분업</b> 덕에 생기는 MC의 하락 구간입니다. MP가 체감하면 MC는 오릅니다.</p>
<p>투입물의 비용이나 생산성이 바뀌면 비용곡선이 이동합니다. 그림은 농장의 곡선(회색)과 비교해 세 경우를 보여 줍니다.</p>
<ul>
<li><b>가변 투입물이 더 비싸짐</b>(임금 ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}% 상승): MC, AVC, ATC가 위로 이동합니다. AFC는 움직이지 않습니다.</li>
<li><b>고정비용이 오름</b>(임대료 하루 ${usd(M.SHIFTS.cases[1].df)} 상승): AFC와 ATC만 위로 이동합니다. MC와 AVC는 가변비용만 세므로 움직이지 않습니다.</li>
<li><b>생산성이 오름</b>(더 나은 기술, 숙련된 노동자): 상자마다 투입이 줄어 MC, AVC, ATC가 아래로 이동합니다.</li>
</ul>
<p>두 번째 경우는 AP가 좋아하는 문제입니다. 정액세나 면허료는 고정비용이므로 MC와 따라서 이윤극대화 산출량(3.5)을 바꾸지 않습니다.</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "임금, 임대료, 기술",
  },
  {
    kicker: '3.3', title: "장기 비용", sub: "규모의 경제와 최소효율규모",
    body: `
      <p class="lede">장기에는 기업이 모든 투입물을 바꿀 수 있으므로 모든 비용이 가변적입니다. 기업은 공장의 크기를 선택합니다.</p>
<p>공장 크기마다 단기 ATC 곡선이 있습니다(회색). <b>장기 평균총비용</b> 곡선(LRATC, 빨간색)은 기업이 어떤 크기든 고를 수 있을 때 산출량마다의 가장 낮은 단위당 비용입니다. 그 모두의 아래를 지나며 각각에 닿습니다.</p>
<p>그 모양은 모든 투입물이 같은 비율로 늘 때 산출이 어떻게 되는가인 <b>규모에 대한 수익</b>에서 나옵니다.</p>
<ul>
<li><b>규모에 대한 수익 증가</b>: 모든 투입물을 두 배로 하면 산출이 두 배보다 많이 늘고 단위당 비용이 내려갑니다. <b>규모의 경제</b>입니다. 큰 기업은 노동자와 관리자를 전문화하고, 더 크고 효율적인 기계를 쓰며, 투입물을 대량으로 살 수 있습니다.</li>
<li><b>규모에 대한 수익 불변</b>: 산출이 두 배가 되고 LRATC는 평평합니다.</li>
<li><b>규모에 대한 수익 감소</b>: 산출이 두 배보다 적게 늘고 단위당 비용이 오릅니다. <b>규모의 비경제</b>입니다. 매우 큰 기업은 조율하기 어렵고 관리자가 아래에서 일어나는 일을 놓칩니다.</li>
</ul>
<p>LRATC가 최저점에 이르는 가장 작은 산출량이 <b>최소효율규모</b>(MES)입니다. 여기서는 하루 ${M.LR.mes}상자, 한 상자 ${usd(M.LR.min)}입니다. 농장의 공장(파란색, 비용표에서)은 바로 거기서 LRATC에 닿습니다.</p>
<p>MES는 시장에 몇 개의 기업이 있는지를 정하는 데 도움이 됩니다. 구매자는 ${usd(M.LR.min)}에 하루 ${M.E0.Q.toFixed(0)}천 상자를 원하며, 이는 최소효율규모의 농장 ${farms(n0)}개에 충분합니다. 완전경쟁에 필요한 많은 소규모 기업입니다. MES가 시장 전체의 수요에 비해 큰 항공기 제조처럼 소수의 기업만 낮은 비용으로 생산할 수 있는 경우 시장은 집중됩니다(4장).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "모든 공장 크기 아래의 LRATC",
  },
  {
    kicker: '3.4', title: "이윤의 종류", sub: "회계적, 경제적, 정상",
    body: `
      <p class="lede">이윤은 수입에서 비용을 뺀 값인데 어떤 비용일까요? 회계사는 돈을 지불한 <b>명시적 비용</b>을 뺍니다. 경제학자는 소유주가 이미 가진 자원의 기회비용인 <b>암묵적 비용</b>도 뺍니다.</p>
<ul>
<li><b>회계적 이윤</b> = 총수입 − 명시적 비용.</li>
<li><b>경제적 이윤</b> = 총수입 − 명시적 비용 − 암묵적 비용 = 회계적 이윤 − 암묵적 비용.</li>
</ul>
<p>농장 주인은 직접 농장에서 일하며 다른 곳에서 하루 ${usd(M.IMPLICIT.wage)}를 벌 수 있는 일을 포기하고, 하루 ${usd(M.IMPLICIT.interest)}의 이자를 벌 수 있는 저축을 농장에 넣어 두고 있습니다. 그녀의 암묵적 비용 하루 ${usd(M.IMP)}는 농장의 고정비용에 포함됩니다. 세 가격에서:</p>
${profTable}
<p>${usd(BE.P)}에서 농장의 회계적 이윤 ${usd(BE.acct)}는 암묵적 비용을 정확히 메웁니다. 경제적 이윤은 0입니다. <b>정상이윤</b>이며, 주인이 차선의 사업이 아니라 이 사업에 머물게 하는 수익입니다. 경제적 이윤이 0인 기업은 다른 어디서든 할 수 있는 만큼 잘하고 있는 것입니다.</p>
<p>기업은 회계적 이윤이 아니라 <b>경제적</b> 이윤에 반응합니다. ${usd(LO.P)}에서 농장은 ${usd(-LO.acct)}의 회계적 손실을 보이지만, 주인에게 다른 곳에서 더 잘할 수 있다고 알려 주는 것은 경제적 손실 ${usd(-LO.profit)}입니다. 사업이 회계적 이윤을 내면서도 경제적 의미에서는 손해를 볼 수 있고, 소유주는 장기에 그곳을 떠납니다(3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "수입, 비용, 두 종류의 이윤",
  },
  {
    kicker: '3.5', title: "이윤 극대화", sub: "MR = MC에서 생산",
    body: `
      <p class="lede">기업은 <b>한계수입이 한계비용과 같은</b> 산출량, MR = MC에서 이윤이 가장 큽니다.</p>
<p><b>한계수입</b>은 한 단위를 더 팔 때의 추가 수입 ΔTR ÷ ΔQ입니다. 경쟁시장의 농장은 모든 상자를 시장 가격에 팔므로 MR이 가격이며 여기서는 ${usd(M.MAXP)}입니다.</p>
<p>상자를 하나씩 생각해 봅니다. 다음 상자가 비용보다 수입에 더 많이 더하면(MR &gt; MC) 만들면 이윤이 오르므로 만듭니다. 비용에 더 많이 더하면(MR &lt; MC) 이윤이 줄므로 만들지 않습니다. 그래서 MR = MC가 될 때까지 늘립니다.</p>
${maxTable}
<p>${C[9].q}번째 상자는 비용이 ${usd(C[9].mc)}이고 ${usd(M.MAXP)}를 가져옵니다. 만듭니다. ${C[10].q}번째는 비용이 ${usd(C[10].mc)}입니다. 이윤이 ${usd(maxRows[4][3])}에서 ${usd(maxRows[5][3])}로 줄어듭니다. 표에서는 MR ≥ MC인 마지막 단위까지 생산합니다.</p>
<p>왼쪽 그래프는 같은 답을 총량으로 보여 줍니다. 이윤은 TR과 TC의 간격(빨간색)이고 두 곡선이 평행한 ${PR.q}상자에서 가장 큽니다. TR의 기울기가 MR이고 TC의 기울기가 MC입니다.</p>
<p>MR = MC는 <i>최선의</i> 산출량을 찾아 줄 뿐 이윤을 약속하지는 않습니다. 가격이 낮으면 최선이 손실일 수 있습니다(3.6). 그리고 MR = MC는 MC가 오르는 곳에서 성립합니다. MC가 내려가며 MR을 지나는 곳에서는 한 단위 더가 여전히 이윤을 더합니다.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "가장 넓은 간격은 MR = MC에서",
  },
  {
    kicker: '3.6', title: "생산할까 가동을 멈출까", sub: "단기 결정",
    body: `
      <p class="lede">단기에 기업은 가격이 평균가변비용을 충당하는 한 계속 생산합니다. 가격이 최소 AVC 아래로 내려가면 가동을 중단합니다.</p>
<p><b>가동을 중단한</b> 기업은 아무것도 생산하지 않아도 고정비용을 냅니다. 손실은 TFC입니다. 그래서 질문은 생산하는 것이 그보다 손실이 적은가입니다. 수입이 가변비용을 충당하면(TR ≥ TVC, 즉 P ≥ AVC) 언제나 그렇습니다. AVC 위의 모든 달러가 고정비용에 보태집니다.</p>
<ul>
<li><b>P &gt; ATC</b>(${usd(PR.P)}): 경제적 이윤. ${PR.q}상자를 생산합니다.</li>
<li><b>P = 최소 ATC</b>(${usd(BE.P)}): <b>손익분기점</b>, ${BE.q}상자. 정상이윤, 경제적 이윤 0.</li>
<li><b>최소 AVC ≤ P &lt; ATC</b>(${usd(LO.P)}): 손실이지만 계속 생산합니다. ${LO.q}상자에서 수입은 ${usd(LO.tr)}이고 가변비용은 ${usd(C[LO.q].vc)}이어서 ${usd(M.C.fc)}의 고정비용에 ${usd(LO.tr - C[LO.q].vc)}를 보탭니다. 손실 ${usd(-LO.profit)}이 가동 중단의 ${usd(M.C.fc)}보다 낫습니다.</li>
<li><b>P &lt; 최소 AVC</b>(${usd(SH.P)}): <b>가동 중단</b>. 어떤 산출도 가변비용을 충당하지 못하고 상자마다 손실이 깊어집니다. ${usd(M.C.fc)}만 잃고 더는 잃지 않습니다.</li>
</ul>
<p><b>가동 중단점</b>은 AVC의 최소점(${M.SHUT.q}상자, ${usd(M.SHUT.c)})입니다. 그래서 기업의 <b>단기 공급곡선</b>은 최소 AVC 위의 MC 곡선입니다. 가격마다 P = MC인 곳에서 공급하고 ${usd(M.SHUT.c)} 아래에서는 공급하지 않습니다. 모든 농장의 MC를 더하면 시장의 공급곡선이 됩니다.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "이윤, 손익분기, 손실, 가동 중단",
  },
  {
    kicker: '3.6', title: "진입 또는 퇴출", sub: "장기 결정",
    body: `
      <p class="lede">진입이나 퇴출에 장벽이 없는 장기에는 기업이 경제적 이윤이 있는 시장에 들어오고 경제적 손실을 예상하는 시장에서 떠납니다.</p>
<p>모든 농장이 우리 농장과 같다고 하고 그림의 순환을 따라가 보세요.</p>
<ol>
<li>시장은 장기 균형에서 출발합니다. 농장 ${farms(n0)}개, 가격 ${usd(M.E0.P)}, 하루 ${M.E0.Q.toFixed(0)}천 상자. 각 농장은 손익분기입니다.</li>
<li>모든 가격에서 수요가 ${M.MK.s}천 상자 늘어납니다. 단기에는 농장 수가 고정되어 있으므로 가격이 ${usd(M.ESR.P)}로 오르고 각 농장은 ${PR.q}상자를 만들어 하루 ${usd(PR.profit)}의 경제적 이윤을 얻습니다.</li>
<li>그 이윤은 신호입니다. 자원이 여기서 다른 곳보다 더 법니다. 새 농장이 <b>진입</b>하고 시장 공급이 오른쪽으로 이동하며, 가격은 ATC의 최소점인 ${usd(M.ELR.P)}로 돌아오고 이윤은 사라집니다. 이제 농장 ${farms(n1)}개가 ${M.ELR.Q.toFixed(0)}천 상자를 만듭니다.</li>
<li>수요가 다시 줄어듭니다. 더 커진 산업에서 가격은 ${usd(M.ELO.P)}로 떨어집니다. 각 농장은 하루 ${usd(-LO.profit)}를 잃지만 AVC는 충당하므로 당분간 계속 생산합니다.</li>
<li>장기에는 손실이 농장을 <b>퇴출</b>시킵니다. 가격이 다시 ${usd(M.E0.P)}가 될 때까지 공급이 왼쪽으로 이동합니다.</li>
</ol>
<p>진입과 퇴출은 <b>시장 공급곡선</b>을 움직이고, 각 기업은 자기 MC를 따라 미끄러질 뿐입니다. 경제적 이윤이 0일 때만 멈추므로 경쟁 기업은 장기에 정상이윤만 얻습니다.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "이윤은 진입을, 손실은 퇴출을 부른다",
  },
  {
    kicker: '3.7', title: "완전경쟁", sub: "가격수용자: P = MR = AR = D",
    body: `
      <p class="lede"><b>완전경쟁</b>시장에는 동일한 생산물을 파는 작은 기업이 많고 진입이나 퇴출의 장벽이 없습니다. 어떤 기업도 시장지배력이 없습니다.</p>
<ul>
<li><b>많은 판매자</b>는 각자 시장 가격을 바꾸기엔 너무 작고, 구매자도 많습니다.</li>
<li><b>동일한(표준화된) 생산물</b>: 한 농장의 딸기는 다른 농장의 딸기와 같습니다.</li>
<li><b>자유로운 진입과 퇴출</b>, 그리고 가격을 아는 구매자와 판매자.</li>
</ul>
<p>그래서 각 기업은 <b>가격수용자</b>입니다. 시장 가격에 원하는 만큼 팔 수 있고 그보다 높게는 팔 수 없습니다. 구매자는 옆 농장으로 갑니다. 수요곡선은 <b>완전 탄력적</b>이며 시장 가격에서의 수평선입니다.</p>
<p>모든 상자가 같은 가격에 팔리므로 상자마다 그 가격을 수입에 더하고(MR = P) 상자당 수입도 그 가격입니다(AR = TR ÷ Q = P). 경쟁 기업에서는 <b>P = MR = AR = D</b>, 하나의 선입니다.</p>
<p>AP 시험은 이를 그림처럼 <b>나란한 그래프</b>로 요구합니다. 시장(왼쪽)에는 우하향 수요와 우상향 공급이 있고 둘의 교차가 가격을 정합니다. 그 가격을 기업(오른쪽)으로 수평선 MR = D로 옮긴 뒤 그것이 MC와 만나는 산출량을 표시합니다. 시장의 수량은 <i>Q</i><sub>M</sub>, 기업의 수량은 <i>Q</i><sub>F</sub>로 표시합니다. 농장의 ${BE.q}상자는 시장의 ${M.E0.Q.toFixed(0)}천 상자에서 아주 작은 몫입니다.</p>
<p>가격은 정보를 전달합니다. 시장 가격은 구매자가 상자 하나를 더 얼마로 평가하는지를 각 농장에 알려 주고, 농장은 한계비용이 거기에 닿을 때까지 생산합니다. 다른 어떤 것도 알 필요가 없습니다.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "나란히: 시장과 기업",
  },
  {
    kicker: '3.7', title: "그래프에서의 이윤과 손실", sub: "직사각형: (P − ATC) × Q",
    body: `
      <p class="lede">기업 그래프에서 경제적 이윤이나 손실은 직사각형입니다. 높이는 선택한 산출량에서의 가격과 ATC의 차이이고 너비는 산출량입니다.</p>
<p>이윤 = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. 음영을 칠하려면 MR = MC인 Q를 찾고, 그 Q에서 ATC까지 올라가서, 가격선과 그 ATC 사이를 0에서 Q까지 칠합니다.</p>
<ul>
<li>${usd(PR.P)}에서: ${PR.q}상자, ATC ${usd(PR.atc)}. 이윤 (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}으로 TR − TC = ${PR.tr} − ${PR.tc}과 같습니다. 직사각형은 ATC 위, 가격 아래에 있습니다.</li>
<li>${usd(BE.P)}에서: ${BE.q}상자, ATC ${usd(BE.atc)}. 직사각형 없음: 경제적 이윤 0.</li>
<li>${usd(LO.P)}에서: ${LO.q}상자, ATC ${usd(LO.atc)}. 손실 (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. 직사각형은 ATC 아래, 가격 위에 있습니다.</li>
</ul>
<p>흔한 실수: P = ATC인 산출량이나 ATC가 가장 낮은 산출량을 쓰는 것(기업은 MR = MC에서 생산합니다), 높이를 ATC가 아닌 AVC까지 재는 것, ATC를 잘못된 산출량에서 읽는 것.</p>
<p>손실이 있어도 P ≥ AVC이면 농장은 계속 생산합니다. ${usd(LO.P)}에서 ${LO.q}상자의 AVC는 ${usd(LO.avc)}로 가격보다 낮으므로, 생산하면 ${usd(-LO.profit)}를 잃고 가동을 중단하면 ${usd(M.C.fc)}를 잃습니다.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "이윤 또는 손실 직사각형",
  },
  {
    kicker: '3.7', title: "장기 균형과 효율성", sub: "P = MC = 최소 ATC",
    body: `
      <p class="lede">장기 균형에서 완전경쟁시장은 <b>배분적으로</b>도 <b>생산적으로</b>도 효율적이며 모든 기업의 경제적 이윤은 0입니다.</p>
<ul>
<li><b>배분적 효율성</b>: 시장은 사회가 가장 높게 평가하는 수량, 곧 마지막 단위의 한계편익이 한계비용과 같은 수량을 만듭니다. 수요는 구매자의 한계편익, 공급은 기업의 한계비용을 나타냅니다. 균형에서 가격은 둘 모두와 같습니다. <b>P = MB = MC</b>, 여기서는 ${M.E0.Q.toFixed(0)}천 상자에서 ${usd(M.E0.P)}입니다. 균형에서 벗어나면 빨간 막대가 그 간격입니다. 균형을 넘으면 상자 하나가 구매자에게 가치보다 비용이 더 크고, 못 미치면 비용보다 가치가 큰 상자가 만들어지지 않습니다.</li>
<li><b>생산적 효율성</b>: 재화가 가능한 가장 낮은 비용, ATC의 최소점에서 만들어집니다. 장기에는 진입과 퇴출이 가격을 최소 ATC로 몰아가고 각 기업이 거기서 생산합니다. <b>P = 최소 ATC</b>, ${usd(BE.atc)}에서 ${BE.q}상자. 다른 산출량(농장의 빨간 막대)에서는 상자마다 비용이 더 듭니다.</li>
<li><b>경제적 이윤 0</b>: P = ATC. 정상이윤뿐입니다.</li>
</ul>
<p>세 가지는 한 점에서 함께 성립합니다. <b>P = MR = MC = 최소 ATC</b>. 배분적 효율성은 모든 기업이 이미 P = MC에서 생산하므로 단기 균형에서도 성립하고, 생산적 효율성은 진입과 퇴출이 가격을 최소 ATC로 가져오는 장기를 기다립니다.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = 최소 ATC",
  },
  {
    kicker: '3.7', title: "비용 불변, 증가, 감소", sub: "장기 공급곡선",
    body: `
      <p class="lede">진입 뒤 가격이 어디에 자리 잡는지는 산업의 성장이 기업의 비용을 바꾸는지에 달려 있습니다. <b>장기 공급곡선</b>(LRS)은 장기 균형들을 잇습니다.</p>
<p>그림에서 수요가 D<sub>0</sub>에서 D<sub>1</sub>로 오릅니다. 가격은 먼저 단기 공급을 따라 ${usd(M.ESR.P)}로 뛰고, 그다음 기업이 진입합니다. 어디서 끝나는지는 산업에 달려 있습니다.</p>
<ul>
<li><b>비용 불변 산업</b>: 진입이 투입물 가격을 바꾸지 않으므로 각 기업의 ATC는 그대로이고 가격은 ${usd(M.LRS.P[0])}로 돌아갑니다. LRS는 <b>수평</b>이고 산출은 ${M.LRS_Q[0].toFixed(0)}천 상자로 늘어납니다.</li>
<li><b>비용 증가 산업</b>: 새 기업이 희소한 투입물(농지, 따는 사람)의 가격을 올려 모든 기업의 비용곡선을 위로 이동시킵니다. 새 장기 가격은 더 높은 ${usd(M.LRS.P[1])}입니다. LRS는 <b>우상향</b>이고 산출은 ${M.LRS_Q[1].toFixed(0)}천입니다.</li>
<li><b>비용 감소 산업</b>: 더 큰 산업이 기업의 비용을 낮춥니다. 예를 들어 특수 투입물의 공급자가 커지고 싸집니다. 새 가격은 더 낮은 ${usd(M.LRS.P[2])}입니다. LRS는 <b>우하향</b>이고 산출은 ${M.LRS_Q[2].toFixed(0)}천입니다.</li>
</ul>
<p>각 경우에 기업은 (새) ATC의 최소점에서 경제적 이윤 0으로 끝납니다. 장기 가격은 산업이 장기 비용의 어느 곳에서 운영되는지에 따라 정해집니다. 이 장의 대부분은 비용 불변을 가정했고, 희소한 투입물을 쓰는 많은 산업은 비용 증가 산업입니다.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "수평, 상승, 하락",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `비용표에서 얻은 농장의 비용곡선. MC(빨간색)는 AVC와 최소점(${M.SHUT.q}상자, ${usd(M.SHUT.c)})에서, ATC와 최소점(${M.BE.q}상자, ${usd(M.BE.c)})에서 만납니다.`, facts: () => [["최소 AVC", usd(M.SHUT.c)], ["최소 ATC", usd(M.BE.c)], ["고정비용", usd(M.C.fc)]] },
  [`${K}price`]: { text: "농장이 시장에서 받아들이는 가격: 수요, 한계수입, 평균수입이 하나의 수평선입니다. 그 선이 MC와 만나는 곳에서 생산합니다.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "경제적 이윤 또는 손실: P = MC인 산출량에서의 (P − ATC) × Q. ATC 위면 이윤, 아래면 손실.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= 이윤", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `딸기의 시장 수요: Qd = ${M.MK.A} − P, 하루 천 상자 단위이며 취향, 소득 등 결정 요인이 바뀌면 이동합니다.`, facts: s => [["이동폭", `천 상자 ${f(side(s).s, 0)}`]] },
  msup: { text: "단기 시장 공급: 각 농장의 최소 AVC 위 MC에 농장 수를 곱한 값. 진입은 오른쪽으로, 퇴출은 왼쪽으로 이동시킵니다.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["각각 생산", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "시장균형: 모든 농장이 받아들이는 가격.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `천 상자 ${f(a.Q, 0)}`], ['now', a.phase]]; } },
  edem: { text: "시장 수요: 구매자가 상자 하나를 더 사기 위해 낼 금액, 곧 한계편익.", facts: () => [["평형에서", usd(M.E0.P)]] },
  esup: { text: `시장 공급: ${farms(n0)}개 농장의 한계비용의 합.`, facts: () => [["평형에서", usd(M.E0.P)]] },
  eeq: { text: "장기 균형: P = MB = MC, 배분적으로 효율적인 수량.", facts: () => [['price', usd(M.E0.P)], ['quantity', `천 상자 ${M.E0.Q.toFixed(0)}`]] },
  elost: { text: "균형에서 벗어난 탐침. 시장에서는 한계편익과 한계비용의 간격, 농장에서는 ATC가 최소점보다 얼마나 위인지.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["시장 Q", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["농장 Q", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "총생산: 주방이 고정된 제과점의 노동자 수마다의 산출.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "한계생산: 노동자 한 명을 더 쓸 때 늘어나는 빵. 오르다가 체감하고 음수가 됩니다.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "평균생산: 노동자당 빵. MP가 그 정점에서 만납니다.", facts: () => [["최고 AP", `노동자 ${M.APMAX.L}명에서 ${g(M.APMAX.ap)}`]] },
  workers: { text: "가변 투입물: 크기가 고정된 주방에 한 명씩 고용하는 제빵사.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `하루 ${usd(M.PF.wage)}`]] },
  totals: { text: `총고정비용, 총가변비용, 총비용. TC와 TVC는 모양이 같고 ${usd(M.C.fc)}만큼 떨어져 있습니다.`, facts: () => [['TFC', usd(M.C.fc)], ["8에서의 TVC", usd(C[8].vc)], ["8에서의 TC", usd(C[8].tc)]] },
  stack: { text: "현재 산출량에서의 총비용: 가변비용(파란색)이 고정비용(회색) 아래에 있음.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "한계비용: TC(와 TVC)의 기울기. 빨간 점: 표의 MC이며 산출량 사이의 중간.", facts: () => [["최저 MC", `${M.MCMIN.q}상자에서 ${usd(M.MCMIN.c)}`], ["AVC와 만남", `${M.SHUT.q} crates`], ["ATC와 만남", `${M.BE.q} crates`]] },
  avgs: { text: "ATC(검정), AVC(파랑), AFC(회색). ATC와 AVC의 간격이 AFC입니다.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC는 AVC와 ATC의 최저점에서 만납니다.", facts: () => [["최소 AVC", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["최소 ATC", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "현재 산출량에서의 모든 단위당 비용.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "변화 이전의 농장 비용곡선.", facts: () => [["최소 AVC", usd(M.SHUT.c)], ["최소 ATC", usd(M.BE.c)]] },
  shifted: { text: "변화 이후의 비용곡선. 가변 투입물의 가격은 MC, AVC, ATC를 움직이고, 고정비용은 AFC와 ATC만 움직입니다.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["8상자에서의 MC", usd(M.mc(8, a.k))], ["8상자에서의 ATC", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "장기 평균총비용: 모든 투입물을 바꿀 수 있을 때 산출량마다 상자당 가장 낮은 비용.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes}상자(MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "다른 공장 크기의 단기 ATC 곡선. LRATC가 아래에서 각각에 닿습니다.", facts: () => [["그려진 공장", M.LR.plants.join(', ')]] },
  farmplant: { text: "비용표에서 얻은 이 농장의 단기 ATC: 바닥이 최소효율규모에서 LRATC에 닿습니다.", facts: () => [["최소 ATC", `${M.BE.q}상자에서 ${usd(M.BE.c)}`]] },
  mes: { text: "최소효율규모: 장기 평균비용이 가장 낮은 가장 작은 산출량.", facts: () => [['MES', `하루 ${M.LR.mes}상자`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "LRATC를 따라 움직이는 기업 규모: 규모의 경제, 그다음 수익 불변, 그다음 비경제.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "총수입: 가격 × 수량.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "경제적 비용: 지불한 명시적 비용에 암묵적 비용(소유주가 포기한 임금과 이자)을 더한 것.", facts: () => [['implicit', usd(M.IMP)], ["$87에서의 명시적 비용", usd(PR.explicit)]] },
  acct: { text: "회계적 이윤: 수입에서 명시적 비용만 뺀 값.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "경제적 이윤: 수입에서 명시적 비용과 암묵적 비용을 뺀 값. 0이 정상이윤입니다.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `총수입(직선, 기울기 ${usd(M.MAXP)})과 총비용.`, facts: () => [["9에서의 TR", usd(PR.tr)], ["9에서의 TC", usd(PR.tc)]] },
  gap: { text: "이윤: TR과 TC의 수직 간격으로, 기울기인 MR과 MC가 같은 곳에서 가장 넓습니다.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "한계수입(가격)과 한계비용. 오르는 MC 위에서 둘이 만나는 곳에서 생산합니다.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR인 곳", `${PR.q} crates`]] },
  mprobe: { text: "상자 하나 더: MR ≥ MC인 동안 만들 가치가 있습니다.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "손익분기점(최소 ATC)과 가동 중단점(최소 AVC).", facts: () => [['break-even', `${M.BE.q}상자, ${usd(M.BE.c)}`], ['shutdown', `${M.SHUT.q}상자, ${usd(M.SHUT.c)}`]] },
  ldem: { text: "수요가 오르기 전과 후의 시장 수요.", facts: () => [['shift', `천 상자 ${M.MK.s}`]] },
  lsup: { text: "원래 농장들의 단기 공급. 수요가 이를 따라 오르면 가격이 먼저 오릅니다.", facts: () => [["단기 가격", usd(M.ESR.P)]] },
  lrs: { text: "장기 공급: 진입 전후의 장기 균형을 잇는 선.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["장기 가격", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
