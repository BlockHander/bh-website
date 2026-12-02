// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["자전거(백 대)", ...T.map(p => p.bikes)], ["빵(천 개)", ...T.map(p => p.bread)], ["포기한 빵", '–', ...M.OC]]);
const shapeTable = tbl(["자전거 100대당 포기한 빵", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["톤, 모든 자원을 한 재화에", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["기회비용", "옥수수 1톤당", "철강 1톤당"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "무역 없이", "무역 시", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `옥수수 ${a[0]}, 철강 ${a[1]}`, `옥수수 ${c[0]}, 철강 ${c[1]}`, `+옥수수 ${c[0] - a[0]}, +철강 ${c[1] - a[1]}`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["총편익", ...M.TB], ["총비용", ...M.TC], ["순편익", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["한계편익", ...M.MB], ["한계비용", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["총효용", ...M.TUX], ["한계효용", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["타코의 MU", ...M.MUX.slice(0, M.NX)], [`달러당 MU (÷ ${M.PX})`, ...M.MUPX], ["스무디의 MU", ...M.MUY], [`달러당 MU (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "1장", title: "기본 경제 개념", sub: "희소성, 선택, 그리고 한계",
    body: `
      <p class="lede">모든 것이 충분한 적은 없으므로 모든 선택은 무언가를 포기하는 일입니다. 미시경제학은 그런 선택을 연구합니다. 사람, 기업, 시장이 가진 것으로 무엇을 할지 어떻게 결정하는지를 다룹니다.</p>
<p>그림은 이 과정 전체를 움직이는 도구를 보여 줍니다. 가상의 한 마을이 쓰레기 청소팀을 몇 팀 고용할지 정하고 있습니다. 팀이 하나 늘 때마다 마을에 더해 주는 편익은 앞의 팀보다 적고(파란색: 한 달에 ${M.MB.join(', ')}천 달러) 비용은 더 큽니다(빨간색: ${M.MC.join(', ')}). 하나씩 따져 보세요. 추가 편익이 추가 비용을 넘는 동안 고용합니다. 그러면 ${M.QSTAR}팀입니다. ${M.QSTAR + 1}번째 팀은 $${M.MB[M.QSTAR]}천을 더하지만 $${M.MC[M.QSTAR]}천이 듭니다.</p>
<p>이 장은 그 생각을 차근차근 쌓아 올립니다. 자원은 <b>희소</b>하므로 하나를 고르면 <b>기회비용</b>이 생기고, 이는 <b>생산가능곡선</b>으로 그려집니다. 생산자마다 기회비용이 다르므로 <b>특화와 교역</b>으로 이익을 얻습니다. 그리고 합리적인 결정은 비용과 편익을 <b>한계에서</b> 비교합니다. 청소팀 하나 더, 타코 하나 더, 1달러 더 같은 식입니다.</p>
<p>이것은 AP 미시경제학의 1단원으로, 선택형 문항의 12–15%를 차지합니다. 이후 모든 단원이 이 한계 원칙을 씁니다. 기업은 한계수입이 한계비용과 같은 곳에서 생산하고(3단원과 4단원), 노동자의 한계수입생산이 한계자원비용과 같은 곳에서 고용하며(5단원), 사회는 한계사회편익이 한계사회비용과 같을 때 가장 좋습니다(6단원).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "청소팀 하나 더, 아니면 그만",
  },
  {
    kicker: '1.1', title: "희소성", sub: "한정된 자원, 무한한 욕구",
    body: `
      <p class="lede"><b>희소성</b>: 사회의 욕구와 필요가 그것을 채울 수 있는 자원보다 큰 상태입니다. 자원이 희소하므로 한 방식으로 쓰면 다른 방식으로는 쓸 수 없습니다. 모든 선택은 <b>상충관계</b>입니다.</p>
<p>자원은 <b>생산요소</b>이며, 각각 고유한 소득을 받습니다.</p>
<ul>
<li><b>토지</b>: 농지부터 물과 광물까지의 천연자원. <b>지대</b>를 받습니다.</li>
<li><b>노동</b>: 육체적, 정신적 인간의 노력. <b>임금</b>을 받습니다. 노동자의 기술과 훈련은 <b>인적 자본</b>입니다.</li>
<li><b>자본</b>: 다른 재화를 만들기 위해 만든 재화(오븐, 기계, 건물). <b>이자</b>를 받습니다. 여기서 돈은 자본이 아니며, 자본을 사는 수단입니다.</li>
<li><b>기업가정신</b>: 다른 요소들을 결합하고 사업의 위험을 지는 일. <b>이윤</b>을 받습니다.</li>
</ul>
<p>그림에서 가상의 마을은 자원 ${M.RES.n}단위를 가집니다. 각 단위는 제과점이나 자전거 공장 중 한 곳에서만 일합니다. 하나를 자전거(빨간색)로 옮기면 빵이 줄어듭니다. 어떻게 나누어도 생산량은 사람들이 원하는 양(회색)에 미치지 못합니다. 원하는 양은 빵 ${M.WANT.bread}천 개와 자전거 ${M.WANT.bikes}백 대인데, 마을이 최대로 만들 수 있는 양은 ${M.MAXY}과 ${M.MAXX}입니다.</p>
<p>대부분의 요소는 희소하지만 모든 자원이 그런 것은 아닙니다. 빵을 만드는 조리법은 <b>확립된 지식</b>입니다. 그것을 쓰는 제과점이 있어도 자전거 공장과 다른 모든 사람에게 그대로 남습니다. 지식은 <b>비경합적</b>이므로 희소할 필요가 없습니다. 파란 종이는 두 가게에 동시에 있습니다.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "두 가지로 나뉘는 자원",
  },
  {
    kicker: '1.2', title: "자원 배분과 경제체제", sub: "무엇을, 어떻게, 누구를 위해",
    body: `
      <p class="lede">희소한 자원은 배분해야 합니다. 모든 사회는 세 가지 질문에 답합니다. 어떤 재화와 서비스를 <b>무엇을</b> 생산할지, <b>어떻게</b> 생산할지, 그리고 <b>누가</b> 소비할지입니다.</p>
<p>그 답은 <b>경제체제</b>에 따라 달라집니다. 체제마다 고유한 제도가 있고, 누가 자원으로 무엇을 할지와 누가 생산물을 받을지를 조정하는 방식도 다릅니다.</p>
<ul>
<li><b>계획경제</b>: 정부가 대부분의 자원을 소유하고 중앙 계획으로 결정합니다. 소련에서는 계획 기관인 고스플란이 공장의 생산 목표를 정했습니다. 계획이 조정합니다.</li>
<li><b>시장경제</b>: 사유재산과 자발적 교환 아래에서 개인과 기업이 결정합니다. 가격이 조정합니다. 가격이 오르면 생산자는 더 만들고 구매자는 덜 쓰라는 신호입니다. 아무도 계획할 필요가 없습니다.</li>
<li><b>혼합경제</b>: 시장이 대부분을 결정하고, 정부는 일부 재화를 공급하고 규칙을 정하며 소득을 재분배합니다. 실제 경제는 모두 혼합경제이며, 그 비율이 서로 다를 뿐입니다.</li>
</ul>
<p>그림에서 막대 하나하나는 세 질문 중 하나입니다. 계획이 답하면 회색, 가격이 답하면 파란색입니다. 빨간 표시가 계획경제에서 시장경제로 움직입니다. 혼합경제에서는 막대마다 다릅니다. 소득을 재분배하는 정부는 ‘어떻게’보다 ‘누구를 위해’를 더 많이 직접 정합니다.</p>
<p>이 과정의 나머지는 시장이 세 질문에 어떻게 답하는지, 그리고 언제 잘못 답하는지(6단원)를 다룹니다.</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "계획이냐 가격이냐",
  },
  {
    kicker: '1.3', title: "생산가능곡선", sub: "기회비용을 그림으로",
    body: `
      <p class="lede">어떤 선택의 <b>기회비용</b>은 포기한 차선책의 가치입니다. <b>생산가능곡선</b>(PPC)은 두 재화 사이의 상충관계를 보여 줍니다.</p>
<p>PPC는 자원과 기술이 고정되어 있고 모든 자원을 쓸 때 경제가 두 재화를 최대로 만들 수 있는 양을 보여 줍니다. 마을의 경우 한 주에 자전거 백 대, 빵 천 개 단위로 나타내면 다음과 같습니다.</p>
${ppcTable}
<p>C에서 D로 가면 자전거 1백 대를 얻고 빵 ${T[2].bread} − ${T[3].bread} = ${M.OC[2]}천 개를 잃습니다. 그 빵이 자전거의 기회비용입니다. D에서 C로 돌아가면 빵 1천 개의 비용은 자전거 1/${M.OC[2]}백 대, 즉 ${g(100 / M.OC[2])}대입니다. 두 기회비용은 서로 역수입니다.</p>
<p>그림은 각 단계를 그립니다. 파란색은 자전거 백 대를 더 만드는 것, 빨간색은 포기한 빵입니다. 두 점 사이의 기회비용은 곡선의 기울기에서 음의 부호를 뗀 값, 즉 가로축 한 단위당 세로축의 변화입니다.</p>
<p>기회비용이 꼭 돈일 필요는 없습니다. 한 재화를 더 고르면 다른 재화가 줄어드니, 공짜 선택에도 비용이 있습니다. 곡선 위의 점은 <b>희소성</b>을 보여 줍니다. 마을은 둘 다 더 가질 수 없습니다.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "자전거 백 대당 포기한 빵",
  },
  {
    kicker: '1.3', title: "효율적인 점과 비효율적인 점", sub: "곡선 위, 안쪽, 바깥쪽",
    body: `
      <p class="lede">점이 PPC에 대해 어디에 있는지는 경제가 자원을 얼마나 잘 쓰는지를 알려 줍니다.</p>
<ul>
<li>곡선 <b>위</b>: <b>생산적으로 효율적</b>입니다. 모든 자원이 쓰이고 있어, 한 재화를 더 얻으려면 다른 재화를 줄여야 합니다.</li>
<li>곡선 <b>안쪽</b>: <b>비효율적</b>입니다. 자원이 <b>충분히 활용되지 않고</b> 있습니다. 놀고 있거나 가장 못하는 곳에 쓰이고 있습니다. (${M.STOPS[0].bikes}, ${M.STOPS[0].bread})에서 마을은 자전거를 하나도 포기하지 않고 빵을 ${M.STOPS[1].bread - M.STOPS[0].bread}천 개 더 구울 수 있습니다. 곡선 안쪽에서는 한 재화를 더 얻는 데 기회비용이 없습니다.</li>
<li>곡선 <b>바깥쪽</b>: 마을의 자원과 기술로는 <b>달성할 수 없습니다</b>. 예를 들어 (${M.STOPS[2].bikes}, ${M.STOPS[2].bread})입니다. 자전거 ${M.STOPS[2].bikes}백 대를 만들면 빵은 ${M.bread(M.STOPS[2].bikes)}천 개만 만들 수 있습니다. 성장(1.3)이나 교역(1.4)으로 그곳에 갈 수 있습니다.</li>
</ul>
<p>곡선 위의 점은 모두 생산적으로 효율적이지만 똑같이 원하는 것은 아닙니다. 사회가 가장 가치 있게 여기는 조합을 만드는 점이 <b>배분적으로 효율적</b>입니다. PPC만으로는 어느 점인지 알 수 없습니다. 그것은 사람들이 원하는 것에 달려 있고, 시장이 그것을 드러냅니다(2단원).</p>
<p>실업이 늘면 경제는 PPC 안쪽으로 움직일 뿐 곡선이 이동하지는 않습니다. 자원은 그대로 있고 놀고 있을 뿐입니다.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "달성 가능과 불가능",
  },
  {
    kicker: '1.3', title: "곡선의 모양", sub: "불변, 증가, 감소하는 비용",
    body: `
      <p class="lede">PPC의 모양은 기회비용이 어떻게 변하는지(불변, 증가, 감소)를 보여 줍니다.</p>
<p>그림은 각각 빵 ${M.MAXY}천 개 또는 자전거 ${M.MAXX}백 대를 만들 수 있는 세 경제를 그리고, 모든 점을 한 걸음씩 따라갑니다.</p>
${shapeTable}
<ul>
<li><b>불변 기회비용</b>: 직선입니다. 자전거 백 대는 언제나 빵 ${M.SHAPES[0].oc[0]}천 개이며, 이것이 직선의 기울기입니다. 자원이 두 재화에 똑같이 적합합니다. 비교우위 문제(1.4)는 직선 PPC를 씁니다.</li>
<li><b>증가 기회비용</b>: 원점에 대해 바깥으로 볼록(<i>오목</i>)하며 가장 흔한 경우입니다. 자전거로 처음 옮겨 가는 자원은 자전거에 가장 능하고 빵에 가장 서투른 것이고, 마지막 자원은 자전거는 거의 못 만들고 많은 빵을 굽지 못한 채 남기는 제빵 명인입니다. 자원이 두 재화에 <b>똑같이 적합하지는 않습니다</b>.</li>
<li><b>감소 기회비용</b>: 안쪽으로 볼록(<i>볼록</i>)합니다. 한 재화를 더 만들수록 생산자가 그 일에 더 능숙해지는 경우처럼, 추가 한 단위의 비용이 앞보다 적습니다. 실제로는 드물지만 시험에는 나올 수 있습니다.</li>
</ul>
<p>모양을 읽으려면 표에서 각 단계의 기회비용을 계산하세요. 단계별 값이 같으면 PPC는 직선이고, 커지면 바깥으로 볼록하며, 작아지면 안쪽으로 볼록합니다.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "직선, 바깥으로 볼록, 안쪽으로 볼록",
  },
  {
    kicker: '1.3', title: "성장과 축소", sub: "곡선 이동시키기",
    body: `
      <p class="lede"><b>경제성장</b>은 PPC가 바깥으로 이동하는 것으로, 경제가 두 재화를 모두 더 만들 수 있다는 뜻입니다. 안쪽으로 이동하는 것은 <b>축소</b>입니다.</p>
<p>PPC는 주어진 생산요소와 기술에서 그려지므로 그것들이 바뀔 때만 이동합니다.</p>
<ul>
<li><b>바깥으로</b>: 자원 증가(더 큰 노동력, 더 많은 자본, 새 토지나 광물), 인적 자본 증가, 또는 두 재화 모두의 생산성과 기술 향상.</li>
<li><b>바깥으로 회전</b>: 한 재화의 기술 향상. 더 빠른 프레임 용접공은 자전거 쪽 끝을 바깥으로 옮깁니다. 빵만 만드는 마을은 빵을 더 만들지 못하므로 빵 쪽 끝은 그대로입니다. 그래도 마을은 이제 둘 다 더 가질 수 있습니다. 자전거에 드는 자원이 줄어 빵 굽기에 더 남기 때문입니다.</li>
<li><b>안쪽으로 회전</b>: 홍수가 농지를 망쳐 빵 쪽 끝만 안쪽으로 움직이는 것처럼 한 재화에 닥친 손실.</li>
<li><b>안쪽으로</b>: 전쟁, 재해, 이민으로 전반적인 자원을 잃는 경우.</li>
</ul>
<p>이동 요인이 아닌 것: 실업(곡선 안쪽의 점), 그리고 사람들이 원하는 것의 변화(곡선을 따라 움직임).</p>
<p>오늘의 선택이 내일의 곡선을 움직입니다. <b>자본재</b>(기계, 도구, 건물)를 더 만들고 <b>소비재</b>를 덜 만드는 경제는 지금 소비를 얼마간 포기하지만 나중에 PPC가 더 멀리 바깥으로 이동합니다.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "바깥으로, 회전, 안으로",
  },
  {
    kicker: '1.4', title: "절대우위와 비교우위", sub: "누가 무엇을 만들어야 하는가",
    body: `
      <p class="lede">생산자가 같은 자원으로 다른 생산자보다 어떤 재화를 더 많이 만들 수 있으면 그 재화에 <b>절대우위</b>가 있습니다. 그 재화를 더 낮은 기회비용으로 만들 수 있으면 <b>비교우위</b>가 있습니다.</p>
<p>자원의 양이 같은 가상의 두 나라가 모든 자원을 한 재화에 쏟습니다(<b>생산량</b> 표).</p>
${outTable}
<p>Alta는 두 재화 모두에 절대우위가 있습니다. 옥수수는 ${TR.Alta.corn}톤 대 Bora의 ${TR.Bora.corn}톤, 철강은 ${TR.Alta.steel} 대 ${TR.Bora.steel}입니다. 그렇다고 누가 무엇을 만들어야 하는지가 정해지지는 않습니다. 기회비용이 정합니다. Alta는 옥수수 ${TR.Alta.corn}톤을 위해 철강 ${TR.Alta.steel}을 포기하므로 옥수수 1톤의 비용은 철강 ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)}톤입니다. 생산량 수치로 계산할 때는 가격을 매기는 재화로 <i>다른</i> 재화를 나눕니다.</p>
${ocTable}
<p>옥수수는 Alta에서 더 쌉니다(철강 ${g(M.OCC.Alta)} 대 ${g(M.OCC.Bora)}). 옥수수의 비교우위는 Alta에 있습니다. 철강은 Bora에서 더 쌉니다(옥수수 ${g(M.OCS.Bora)} 대 ${g(M.OCS.Alta)}). Alta가 철강을 더 많이 만드는데도 철강의 비교우위는 Bora에 있습니다. 한 나라의 두 기회비용은 서로 역수이므로 비용이 같지 않은 한 각 나라는 한 재화에 비교우위가 있습니다.</p>
<p>표가 <b>투입량</b>(한 단위를 만드는 시간이나 노동자 수)을 줄 때는 시간이 적은 쪽이 절대우위이고, 한 재화의 기회비용은 자기 시간을 다른 재화의 시간으로 나눈 값입니다.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "절대우위와 비교우위",
  },
  {
    kicker: '1.4', title: "무역의 이득", sub: "특화하고, 교역하고, 곡선 밖에서 소비하기",
    body: `
      <p class="lede">각 생산자가 비교우위가 있는 재화에 특화하고 기회비용 사이의 교역 조건으로 거래하면 둘 다 자기 PPC 바깥을 소비할 수 있습니다.</p>
<p>교역이 없으면 각 나라는 자기가 만든 것을 소비하며, 이는 자기 PPC 위의 한 점입니다. Alta(${TR.aut.Alta.join(', ')})와 Bora(${TR.aut.Bora.join(', ')})이고 옥수수가 먼저입니다. 합치면 옥수수 ${TR.aut.Alta[0] + TR.aut.Bora[0]}톤과 철강 ${TR.aut.Alta[1] + TR.aut.Bora[1]}입니다.</p>
<p>이제 Alta는 옥수수만(${TR.Alta.corn}), Bora는 철강만(${TR.Bora.steel}) 만듭니다. 합계는 둘 다 더 많아집니다. Alta는 옥수수 ${TR.sent}톤을 보내고 철강 ${M.GOT}톤을 돌려받으며, 옥수수 1톤당 철강 ${TR.terms}입니다.</p>
${gainTable}
<p>둘 다 자기 PPC 바깥에 이릅니다. 철강 ${M.CONS.Alta[1]}톤이 있을 때 Alta가 혼자서는 옥수수 ${M.onPPC(TR.Alta, M.CONS.Alta[1])}톤만 가질 수 있었고 ${M.CONS.Alta[0]}톤은 불가능했습니다. 철강 ${M.CONS.Bora[1]}이 있을 때 Bora는 옥수수 ${M.onPPC(TR.Bora, M.CONS.Bora[1])}만 가질 수 있었고 ${M.CONS.Bora[0]}은 불가능했습니다.</p>
<p><b>교역 조건</b>은 두 기회비용 사이에 있어야 하며, 여기서는 옥수수 1톤당 철강 ${g(M.OCC.Alta)}과 ${g(M.OCC.Bora)}톤 사이입니다. ${TR.terms}에서 Alta는 그 철강을 만들기 위해 포기했을 ${g(M.OCC.Alta)}보다 옥수수로 철강을 더 많이 얻고, Bora는 그 옥수수를 키우기 위해 포기했을 ${g(M.OCC.Bora)}보다 적게 냅니다. 이 범위 밖에서는 한쪽이 그 재화를 직접 만드는 편이 낫고, 거래가 성사되지 않습니다.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "둘 다 자국의 곡선 너머를 소비한다",
  },
  {
    kicker: '1.5', title: "명시적 비용과 암묵적 비용", sub: "선택의 전체 기회비용",
    body: `
      <p class="lede">선택의 경제적 비용은 그 전체 기회비용입니다. 돈으로 지불하는 <b>명시적</b> 비용에, 돈이 오가지 않더라도 포기하는 것의 <b>암묵적</b> 비용을 더한 것입니다.</p>
<p>가상의 학생 Sam이 콘서트에 갈지 정하고 있습니다. 표는 $${G.ticket}이고 왕복 교통비는 $${G.travel}으로, 명시적 비용은 $${M.EXPLICIT}입니다. 가려면 시급 $${G.shift}을 받는 일터의 근무도 빠져야 합니다. 그 급여가 암묵적 비용입니다. 건네주지는 않지만 어쨌든 포기하는 것입니다.</p>
<p>콘서트는 그에게 $${G.worth}의 가치가 있습니다. 가기 위해 낼 용의가 있는 최대 금액입니다.</p>
<ul>
<li>돈만 세면 편익 $${G.worth} 대 $${M.EXPLICIT}이므로 갑니다.</li>
<li>전체 기회비용을 세면 $${G.worth} 대 $${M.EXPLICIT} + $${G.shift} = $${M.ECON}이므로 남아서 일합니다. 이것이 합리적인 선택입니다.</li>
</ul>
<p>합리적인 의사결정자는 두 종류의 비용을 모두 셉니다. 기업의 암묵적 비용에는 소유주가 기업을 운영하느라 포기한 급여와 소유주 자신의 돈이 다른 곳에서 벌 수 있었던 이자가 포함됩니다.</p>
<p>편익 쪽에서 소비자의 총편익은 소비에서 얻는 만족인 <b>효용</b>으로 측정합니다(1.6). 기업의 총편익은 <b>총수입</b>입니다.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "현금으로 아무도 내지 않는 비용",
  },
  {
    kicker: '1.5', title: "총편익과 총비용", sub: "최적의 선택은 순편익을 극대화한다",
    body: `
      <p class="lede">최선의 선택은 총편익에서 총비용을 뺀 <b>총순편익</b>을 가능한 한 크게 만듭니다.</p>
<p>다시 마을의 쓰레기 청소팀입니다. 단위는 한 달에 천 달러입니다.</p>
${crewTable}
<p>순편익은 ${M.QSTAR}팀에서 $${M.NB[M.QSTAR]}천까지 오르다가 떨어집니다. ${M.QSTAR + 1}팀에서는 편익이 더 크지만(${M.TB[M.QSTAR + 1]}) 비용이 더 많이 늘었습니다. ${M.QSTAR}팀이 최적의 선택입니다. 총편익이 가장 큰 선택(${M.NC}팀)도, 비용이 가장 낮은 선택(0팀)도 아닙니다.</p>
<p>그림에서 파란색은 총편익, 빨간색은 총비용이고, 검은 막대는 둘 사이의 차이입니다. 오른쪽 막대는 팀 수별 그 차이입니다.</p>
<p>고용은 팀 하나씩 할 수 있으므로 한 팀씩 비교해도 같은 답이 나옵니다(1.6). 어떤 결정은 나눌 수 없습니다. 다리는 짓거나 안 짓거나입니다. 그때는 총량을 비교합니다. 마을에 $${M.BRIDGE.tb}천의 가치가 있고 비용이 $${M.BRIDGE.tc}천인 다리는 지어야 합니다. 순편익은 $${M.BRIDGE.tb - M.BRIDGE.tc}천입니다.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "가장 넓은 차이",
  },
  {
    kicker: '1.6', title: "총효용과 한계효용", sub: "한계효용 체감",
    body: `
      <p class="lede"><b>효용</b>은 소비자가 소비에서 얻는 만족입니다. <b>총효용</b>(TU)은 모든 단위에서 얻는 만족이고, <b>한계효용</b>(MU)은 한 단위를 더 소비할 때 늘어나는 만족입니다. MU = ΔTU ÷ ΔQ.</p>
<p>가상의 소비자 Jo가 타코를 먹습니다. 효용은 가상의 단위인 유틸로 셉니다.</p>
${tacoTable}
<p>타코는 먹을수록 앞의 것보다 적게 더해 줍니다. 이것이 <b>한계효용 체감</b>입니다. 배고플 때 먹는 첫 번째는 ${M.MUX[0]}유틸을 더하고 네 번째는 ${M.MUX[3]}유틸을 더합니다. 사람들이 소비하는 거의 모든 것이 그렇고, 수요곡선이 우하향하는 이유 중 하나입니다. 구매자는 더 많이 살수록 더 적게 지불합니다.</p>
<p>MU가 양수인 동안 총효용은 계속 오르지만 매번 더 느리게 오릅니다. 그림의 계단이 그렇습니다. 총효용은 타코 ${M.SATED}개에서 최고점 ${M.TUMAX}에 이르고, ${M.SATED + 1}번째는 ${M.MUX[M.SATED]}을 더하며, ${M.SATED + 2}번째는 ${-M.MUX[M.SATED + 1]}을 깎습니다(빨간색). 총효용은 한계효용이 0으로 떨어지는 곳에서 가장 큽니다.</p>
<p>타코가 공짜라면 Jo는 ${M.SATED}개에서 멈출 것입니다. 하지만 공짜가 아닙니다. 하나하나가 다른 것을 살 수 있었던 돈입니다. 다음 두 쪽에서 가격을 붙여 봅니다.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "타코는 먹을수록 덜 더해 준다",
  },
  {
    kicker: '1.6', title: "예산 쓰기", sub: "달러당 한계효용",
    body: `
      <p class="lede">소득이 한정된 소비자는 1달러를 가장 많이 더해 주는 곳에 쓸 때, 즉 <b>달러당 한계효용</b> MU ÷ P가 가장 높은 재화에 쓸 때 효용이 가장 커집니다.</p>
<p>소비자 선택 이론은 소비자가 합리적이라고 가정합니다. 바꿀 수 없는 제약인 소득과 마주한 가격이 주어졌을 때 총효용을 가능한 한 크게 만들려 합니다. 그리고 한계효용은 체감합니다.</p>
<p>Jo에게 $${M.INCOME}가 있습니다. 타코는 $${M.PX}, 스무디는 $${M.PY}입니다.</p>
${muTable}
<p>한계효용만 비교하는 것은 잘못입니다. 첫 스무디는 ${M.MUY[0]}유틸을 주지만 타코의 두 배 값입니다. 달러당으로는 ${M.MUPY[0]}입니다.</p>
<p>그래서 Jo는 늘 달러당 MU가 높은 쪽에 한 단위씩 씁니다. ${buyList}. 그림이 각 단계를 그리며, 빨간 막대가 쓴 예산입니다. ${M.BUYS.length}번째 구매 뒤 $${M.INCOME}가 모두 사라지고 타코 ${B.x}개, 스무디 ${B.y}잔이 됩니다.</p>
<p>첫 타코가 두 번째로 오는 것은, 그 ${M.MUX[0]}유틸이 두 번째 스무디의 ${M.MUY[1]}유틸보다 적어도 달러당으로는 ${M.MUPX[0]}이 ${M.MUPY[1]}보다 크기 때문입니다.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "각 달러를 가장 많이 더해 주는 곳에",
  },
  {
    kicker: '1.6', title: "효용 극대화 원칙", sub: "재화마다 달러당 MU가 같다",
    body: `
      <p class="lede">소득을 모두 쓰고 마지막 단위의 달러당 한계효용이 모든 재화에서 같을 때 총효용이 가장 큽니다.</p>
<p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, 그리고 P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = 소득.</p>
<p>Jo는 타코 ${B.x}개와 스무디 ${B.y}잔에서 끝납니다. 마지막 타코: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. 마지막 스무디: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. 같습니다(그림의 검은 선). 지출: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}로 전부 씁니다. 총효용: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
<p>정확히 $${M.INCOME}를 쓰는 다른 방법은 모두 더 적습니다. 타코 ${M.ALT[0][0]}개와 스무디 ${M.ALT[0][1]}잔은 ${M.TU(...M.ALT[0])}, 타코 ${M.ALT[1][0]}개와 스무디 ${M.ALT[1][1]}잔은 ${M.TU(...M.ALT[1])}를 줍니다.</p>
<p>비율이 같지 않으면 달러당 MU가 더 높은 재화 쪽으로 지출을 옮깁니다. 타코 ${M.ALT[1][0]}개와 스무디 ${M.ALT[1][1]}잔에서 마지막 타코는 달러당 ${M.MUPX[M.ALT[1][0] - 1]}, 마지막 스무디는 ${M.MUPY[M.ALT[1][1] - 1]}를 줍니다. 그 스무디를 포기하면 ${M.MUY[M.ALT[1][1] - 1]}유틸을 잃고 $${M.PY}가 생기며, 이는 ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}의 가치가 있는 타코 두 개를 더 살 만큼입니다. 타코를 더 사면 타코의 MU가 낮아지고, 스무디를 덜 사면 스무디의 MU가 높아져 둘이 같아집니다.</p>
<p>MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>이면 x를 더 사고 y를 덜 삽니다. 이 원칙은 수요의 법칙도 설명합니다. 타코 가격이 내려가면 달러당 MU가 올라 Jo가 더 많이 삽니다.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "마지막 달러들이 같다",
  },
  {
    kicker: '1.6', title: "한계분석", sub: "한계편익과 한계비용",
    body: `
      <p class="lede"><b>한계분석</b>은 무언가를 조금 더 할 때의 추가 편익을 추가 비용과 비교합니다. <b>한계편익</b>(MB)이 <b>한계비용</b>(MC)보다 크면 더 하고, MB가 MC보다 작으면 덜 하며, 둘이 같은 곳에서 멈춥니다.</p>
${margTable}
<p>청소팀 1은 비용 $${M.MC[0]}천으로 편익 $${M.MB[0]}천을 더하니 고용합니다. 팀 2와 3도 비용을 넘깁니다. 팀 ${M.QSTAR + 1}은 비용 $${M.MC[M.QSTAR]}천으로 $${M.MB[M.QSTAR]}천을 더하니 순편익을 $${M.MC[M.QSTAR] - M.MB[M.QSTAR]}천 줄입니다. 그래서 ${M.QSTAR}에서 멈추며, 순편익이 가장 컸던 총량 계산(1.5)과 같은 답입니다.</p>
<p>곡선이 매끄러우면 최적은 정확히 MB = MC인 곳입니다. 표에서는 MB가 MC 이상인 단위를 모두 취하고, 처음으로 그렇지 않은 단위 직전에서 멈춥니다.</p>
<p>각 단계의 MB는 총편익의 변화이고 MC는 총비용의 변화입니다. ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. 한계에서 비용이 들지 않으면 MC = 0이므로, Jo의 공짜 타코처럼 총편익이 가장 큰 MB = 0까지 계속하라는 뜻입니다.</p>
<p>합리적인 사람, 기업, 정부는 이렇게 어떤 활동을 늘릴지, 줄일지, 그대로 둘지 결정합니다.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "MB가 MC를 넘는 동안 고용한다",
  },
  {
    kicker: '1.6', title: "매몰비용", sub: "이미 쓴 돈은 한계를 바꾸지 않는다",
    body: `
      <p class="lede">최적 수량은 <b>매몰비용</b>, 즉 이미 지불해서 지금의 어떤 선택으로도 바꿀 수 없는 고정비용이나 과거 선택으로 이미 정해진 고정 편익에 좌우되지 않습니다.</p>
<p>마을이 청소팀을 위해 트럭을 $${M.FIXED}천에 이미 샀고 돈을 돌려받을 수 없다고 합시다. 표의 모든 총비용은 $${M.FIXED}천 오르고 모든 순편익은 같은 만큼 내려갑니다.</p>
${tbl(['crews', ...M.NB.map((_, i) => i)], [["이전 순편익", ...M.NB.map(sg)], ["트럭 구입 후", ...NBF.map(sg)]])}
<p>최적 청소팀 수는 여전히 ${M.QSTAR}입니다. 트럭은 청소팀 하나를 더하는 비용에 아무것도 더하지 않으므로 한계비용도 한계편익도 바뀌지 않습니다. 그림에서 총비용선은 자기 자신과 평행하게 $${M.FIXED}천 올라가고, 막대는 모두 내려가지만 가장 높은 막대는 여전히 ${M.QSTAR}에 있습니다.</p>
<p><b>매몰비용의 오류</b>는 이미 쓴 돈이 결정을 좌우하게 두는 것입니다. 표를 샀다는 이유로 재미없는 영화를 끝까지 보거나, 이미 너무 많이 넣었다는 이유로 실패하는 사업에 더 쏟아붓는 기업이 그렇습니다. 표는 어느 쪽이든 사라졌고, 앞으로 일어날 일만 바꿀 수 있습니다.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "비용선 전체가 올라간다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "불변 기회비용: 자전거 백 대마다 같은 양의 빵이 듭니다. 직선입니다.", increasing: "증가 기회비용: 자전거 백 대마다 앞보다 더 많은 빵이 듭니다. 바깥으로 볼록합니다(원점에 대해 오목).", decreasing: "감소 기회비용: 자전거 백 대마다 앞보다 더 적은 빵이 듭니다. 안쪽으로 볼록합니다(원점에 대해 볼록)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `빵 ${h}천 개`]) }]);
export const PLATES = {
  mb: { text: "각 청소팀의 한계편익: 마을의 총편익에 더해 주는 양입니다. 가장 더러운 거리부터 치우므로 팀마다 앞보다 적게 더합니다.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v}천`]) },
  mc: { text: "각 청소팀의 한계비용: 총비용에 더해 주는 양입니다. 팀마다 앞보다 더 듭니다. 흐린 막대는 고용할 가치가 없는 팀입니다.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v}천`]) },
  stop: { text: "최적 청소팀 수: 한계편익이 한계비용을 넘는 팀을 모두 고용하고, 처음으로 그렇지 않은 팀 직전에서 멈춥니다.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["최적에서의 순편익", `$${M.NB[M.QSTAR]}천`]]; } },
  shops: { text: "마을 자원의 두 가지 용도. 각 단위는 둘 중 한 곳에서 일합니다. 자전거를 더 만들려면 제과점에서 자원을 가져옵니다.", facts: s => [["자전거 공장에서", `${Math.floor(rn(s))} of ${M.RES.n}`], ["제과점에서", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "생산요소: 토지(타일), 노동(원기둥), 자본(정육면체), 기업가정신(원뿔). 움직이는 것은 빨간색입니다.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "조리법이나 방법 같은 확립된 지식. 한 곳에서 쓴다고 다른 곳에서 닳지 않습니다. 비경합적이므로 희소할 필요가 없습니다.", facts: () => [["사용 주체", "두 가게가 동시에"], ["소진됨", 'never']] },
  outputs: { text: "자원이 만드는 것: 제과점의 자원은 빵을, 자전거 공장의 자원은 자전거를 만듭니다. 하나가 늘면 다른 하나가 줄어듭니다.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `빵 ${x ? (M.bread(x)).toFixed(1) : M.MAXY}천 개`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "주민이 원하는 것. 자원을 어떻게 나누어도 닿지 못합니다. 욕구가 자원을 앞지릅니다. 이것이 희소성입니다.", facts: () => [["원하는 빵", `${M.WANT.bread} (최대 ${M.MAXY})`], ["원하는 자전거", `${M.WANT.bikes} (최대 ${M.MAXX})`]] },
  plan: { text: "회색: 정부 계획이 답하는 각 질문의 몫.", facts: () => [["조정 주체", "중앙 계획"], ["자원 소유 주체", "주로 정부"]] },
  prices: { text: "파란색: 시장이 가격으로 답하는 각 질문의 몫.", facts: () => [["조정 주체", 'prices'], ["바탕", "사유재산, 자발적 교환"]] },
  spectrum: { text: "계획경제(모든 것을 계획)에서 시장경제(모든 것을 가격에 맡김)까지의 경제체제. 실제 경제는 모두 혼합경제입니다.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "보이는 경제: 계획경제, 혼합경제, 시장경제. 혼합경제에서는 각 질문이 일부는 계획으로, 일부는 가격으로 답해집니다.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "생산가능곡선: 모든 자원을 쓰고 기술이 고정되어 있을 때, 자전거 대수마다 마을이 구울 수 있는 최대 빵.", facts: () => M.TABLE.map(p => [p.name, `자전거 ${p.bikes}백 대, 빵 ${p.bread}천 개`]) },
  steps: { text: "각 점 쌍 사이: 자전거 백 대 추가(파란색)와 그 때문에 포기한 빵(빨간색), 곧 기회비용.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `빵 ${b}천 개`]) },
  walker: { text: "마을이 선택하는 조합이 곡선을 따라 움직입니다. 곡선 위의 모든 점은 생산적으로 효율적입니다.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `빵 ${M.bread(px(s)).toFixed(1)}천 개`]] },
  effcurve: { text: "PPC와 그 위나 안쪽의 달성 가능한 조합(음영). 바깥은 오늘의 자원과 기술로는 달성할 수 없습니다.", facts: () => [["빵만", `빵 ${M.MAXY}천 개`], ["자전거만", `${M.MAXX} hundred`]] },
  mover: { text: "생산의 한 점. 안쪽: 자원이 놀거나 잘못 쓰임. 위: 생산적으로 효율적. 바깥: 당분간 달성 불가.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "곡선 안쪽의 한 점에서, 놀고 있는 자원이 자전거를 하나도 포기하지 않고 더할 수 있는 빵.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["더할 수 있음", `빵 ${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread}천 개`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "현재의 자원과 기술에서의 PPC입니다.", facts: () => [["빵만", `${M.MAXY}`], ["자전거만", `${M.MAXX}`]] },
  ppc1: { text: "자원이나 기술이 바뀐 뒤의 PPC. 바깥으로: 성장. 회전: 한 재화의 변화. 안쪽으로: 축소.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["자전거만", (M.MAXX * c.kx).toFixed(1)], ["빵만", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `Alta의 직선 PPC: 옥수수 ${TR.Alta.corn}톤 또는 철강 ${TR.Alta.steel}. 두 재화 모두 절대우위이고 옥수수에 비교우위가 있습니다.`, facts: () => [["옥수수 1의 비용", `${g(M.OCC.Alta)} steel`], ["철강 1의 비용", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `Bora의 직선 PPC: 옥수수 ${TR.Bora.corn}톤 또는 철강 ${TR.Bora.steel}. 비교우위는 철강입니다.`, facts: () => [["옥수수 1의 비용", `${g(M.OCC.Bora)} steel`], ["철강 1의 비용", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "각 나라의 소비. 회색: 교역 없이 자기 PPC 위. 검은색: 특화하고 교역한 뒤 PPC 바깥.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `옥수수 ${t.Alta[0].toFixed(0)}, 철강 ${t.Alta[1].toFixed(0)}`], ["Bora", `옥수수 ${t.Bora[0].toFixed(0)}, 철강 ${t.Bora[1].toFixed(0)}`]]; } },
  crates: { text: `교역: Alta는 옥수수 ${TR.sent}톤을 보내고, Bora는 철강 ${M.GOT}톤을 돌려보냅니다.`, facts: () => [['terms', `옥수수당 철강 ${TR.terms}`], ["Alta가 보냄", `${TR.sent} corn`], ["Bora가 보냄", `${M.GOT} steel`]] },
  terms: { text: "두 나라가 모두 받아들이는 교역 조건: 옥수수의 두 기회비용 사이. 점은 합의한 가격입니다.", facts: () => [["Alta의 옥수수 비용", `${g(M.OCC.Alta)} steel`], ["Bora의 옥수수 비용", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "명시적 비용: Sam이 가려고 실제로 내는 돈.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["명시적 비용 합계", `$${M.EXPLICIT}`]] },
  implicit: { text: "암묵적 비용: Sam이 포기하는 근무의 급여. 돈이 오가지는 않지만 기회비용의 일부입니다.", facts: () => [["포기한 근무", `$${G.shift}`], ["경제적 비용", `$${M.ECON}`]] },
  benefit: { text: "콘서트가 Sam에게 갖는 가치: 가기 위해 낼 용의가 있는 최대 금액.", facts: () => [['benefit', `$${G.worth}`], ["명시적 비용과 비교", `+$${G.worth - M.EXPLICIT}`], ["경제적 비용과 비교", `−$${M.ECON - G.worth}`]] },
  tb: { text: "청소팀이 마을에 주는 총편익: 오르지만 갈수록 더 느리게 오릅니다.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v}천`]) },
  tc: { text: "청소팀의 총비용: 갈수록 더 빠르게 오릅니다. 매몰비용은 선 전체를 같은 양만큼 올립니다.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v}천`]) },
  tc0: { text: "매몰된 트럭 이전의 총비용. 모든 점이 같은 양만큼 낮아서, 모든 단계와 한계비용은 같습니다.", facts: () => [["매몰비용", `$${M.FIXED}천`]] },
  nb: { text: "청소팀 수별 순편익(총편익 − 총비용). 가장 높은 막대가 최적의 선택입니다.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)}천`]) },
  cursor: { text: "청소팀 수와 그때의 총편익과 총비용의 차이.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["총편익", lin(M.TB, q).toFixed(0)], ["총비용", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Jo의 총효용을 타코마다: 새 블록 하나하나가 그 타코의 한계효용이며, 앞의 모든 것 위에 쌓입니다.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["총효용", `${M.TUX[k]}`]]; } },
  mu: { text: "각 타코의 한계효용: 내려갑니다. 한계효용 체감입니다. 0 아래에서는 타코 하나를 더 먹으면 Jo가 더 나빠집니다.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["한계효용", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `$${M.PX}짜리 타코: 각각의 달러당 한계효용. 사면 파란색이 됩니다.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `$${M.PY}짜리 스무디: 각각의 달러당 한계효용. 사면 파란색이 됩니다.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `Jo의 $${M.INCOME}는 쓸수록 빨갛게 채워집니다.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `타코 ${b.x}개, 스무디 ${b.y}잔` : "아직 없음"]]; } },
  level: { text: "두 재화에 걸쳐 그린 가장 최근 구매의 달러당 한계효용. 끝에서는 마지막 타코와 마지막 스무디가 같은 높이에서 만납니다.", facts: () => [["마지막 타코", `$당 ${M.MUPX[B.x - 1]}`], ["마지막 스무디", `$당 ${M.MUPY[B.y - 1]}`], ["총효용", `${M.TU(B.x, B.y)}`]] },
};
