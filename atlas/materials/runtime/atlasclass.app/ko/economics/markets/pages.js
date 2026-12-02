// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["공급량", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `소득이 ${M.INC.dI}% 오를 때의 수요량`, "소득탄력성", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "정상재, 사치재" : "정상재, 필수재"]));
const crossTable = tbl(['good', `${M.CROSS.of}이(가) ${M.CROSS.dP}% 오를 때의 수요량`, "교차탄력성", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "소비자잉여", "생산자잉여", 'government', "사중손실"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "2장", title: "수요와 공급", sub: "가격, 탄력성, 그리고 잉여",
    body: `
      <p class="lede">시장 가격은 누구도 정하지 않지만 누가 재화를 얻고 누가 만드는지에 답합니다.</p>
<p>그림은 대학 도시의 가상의 피자 조각 시장입니다. 가격은 한 조각의 달러, 수량은 주당 천 조각 단위입니다. 구매자의 수요는 우하향하고 판매자의 공급은 우상향하며, 둘은 ${usd(E0.P)}와 ${E0.Q}천 조각에서 만납니다.</p>
<p>첫 조각에서 ${E0.Q}천 번째 조각까지 따라가 봅니다. 각 조각은 어떤 구매자에게 지불한 ${usd(E0.P)}보다 가치가 컸고(빨간색: <b>소비자잉여</b>), 어떤 판매자에게는 받은 ${usd(E0.P)}보다 만드는 비용이 적었습니다(파란색: <b>생산자잉여</b>). 두 넓이가 시장이 그 참여자에게 갖는 가치입니다.</p>
<p>이 장은 그 그림을 만든 뒤 사용합니다. 구매자와 판매자가 가격에 얼마나 반응하는지(<b>탄력성</b>), 무엇이 균형을 움직이는지, 세금, 가격통제, 보조금, 할당량, 관세가 두 넓이에 무엇을 하는지입니다. 대부분의 답은 한 가지 모양, 곧 <b>사중손실</b>의 삼각형으로 귀결됩니다.</p>
<p>이것은 AP 미시경제학의 2단원으로, 선택형 문항의 20–25%를 차지하며 대부분의 서술형 문제가 그려지는 그래프입니다.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "시장의 가치",
  },
  {
    kicker: '2.1', title: "요구", sub: "수요의 법칙과 시장 수요",
    body: `
      <p class="lede"><b>수요</b>는 다른 조건이 같을 때 가격마다 구매자가 사려는 의사와 능력이 있는 수량입니다. <b>수요의 법칙</b>: 재화 자신의 가격이 바뀌면 수요량은 반대 방향으로 바뀝니다.</p>
<p>구매자는 가격 같은 <b>유인</b>에 반응하되, 소득, 시간, 법과 규제라는 <b>제약</b> 안에서 움직입니다. 그리고 시장에는 <b>재산권</b>이 필요합니다. 판매자에게 팔 권리가 없는 조각, 구매자에게 가질 권리가 없는 조각에는 아무도 돈을 내지 않습니다.</p>
<p>수요곡선이 우하향하는 이유:</p>
<ul>
<li><b>대체효과</b>: 조각이 비싸지면 햄버거와 샌드위치가 상대적으로 싸져 구매자가 갈아탑니다.</li>
<li><b>소득효과</b>: 조각이 비싸지면 같은 소득으로 살 수 있는 양이 줄어듭니다.</li>
<li><b>한계효용 체감</b>: 조각이 하나 늘 때마다 앞보다 만족이 적게 늘므로 구매자는 더 많이 살수록 더 적게 지불합니다. 그래서 수요곡선은 <b>한계편익</b> 곡선이기도 합니다.</li>
</ul>
<p>가격이 바뀌면 구매자는 곡선 <b>위를 따라</b> 움직입니다. 수요량의 변화이며 이동이 아닙니다.</p>
<p><b>시장 수요</b>는 모든 구매자의 수요의 합입니다. 가격마다 수량을 가로로 더합니다. 그림은 가격마다 두 집단(빨간색과 파란색)을 더합니다.</p>
${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "가로로 더한 시장 수요",
  },
  {
    kicker: '2.1', title: "수요의 이동", sub: "수요의 결정 요인",
    body: `
      <p class="lede">재화 자신의 가격이 아닌 어떤 것이 바뀌어도 수요곡선 전체가 이동합니다. <b>수요 증가</b>(오른쪽) 또는 <b>수요 감소</b>(왼쪽)입니다.</p>
<p><b>수요의 결정 요인</b>:</p>
<ul>
<li><b>취향</b>과 선호.</li>
<li><b>소득</b>: 소득이 늘면 <b>정상재</b>의 수요는 늘고 <b>열등재</b>(자체 브랜드 상품, 버스 이용)의 수요는 줄어듭니다.</li>
<li><b>관련 재화의 가격</b>: <b>대체재</b>가 비싸지면 수요가 늘고 <b>보완재</b>가 비싸지면 줄어듭니다.</li>
<li>미래 가격이나 소득에 대한 <b>기대</b>.</li>
<li><b>구매자 수</b>.</li>
</ul>
<p>그림에서 가격은 ${usd(E0.P)}로 유지되고 곡선이 어느 쪽으로든 ${M.DSH.by}천 조각 이동합니다. ${usd(E0.P)}에서의 수요량은 ${E0.Q}에서 ${M.qd(E0.P, M.DSH.by)} 또는 ${M.qd(E0.P, -M.DSH.by)}가 됩니다. 그림은 매번 원인을 알려 줍니다.</p>
<p>‘수요’는 곡선 전체이고 ‘수요량’은 그 위의 한 점입니다. 모든 답에서 둘을 구분하세요. 결정 요인은 수요를 바꾸고, 가격은 수요량을 바꿉니다.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "곡선 자체가 움직인다",
  },
  {
    kicker: '2.2', title: "공급", sub: "공급의 법칙과 공급을 이동시키는 요인",
    body: `
      <p class="lede"><b>공급</b>은 가격마다 판매자가 팔려는 의사와 능력이 있는 수량입니다. <b>공급의 법칙</b>: 자신의 가격이 바뀌면 공급량은 같은 방향으로 바뀌며, 공급곡선을 따라 움직이는 것입니다.</p>
${supTable}
<p>가격이 높으면 조각이 하나 늘 때마다 만드는 비용이 더 커지더라도 더 많은 생산이 가치 있어집니다. <b>시장 공급</b>은 가격마다 모든 판매자의 공급의 합이며 수요처럼 가로로 더하고, 우상향합니다.</p>
<p>판매자는 유인과 기술에 반응합니다. <b>공급의 결정 요인</b>이 곡선을 이동시킵니다.</p>
<ul>
<li><b>투입물 가격</b>: 치즈가 비싸지거나 임금이 오르면 공급이 왼쪽으로 이동합니다.</li>
<li><b>기술</b>과 생산성: 더 빠른 오븐은 오른쪽으로 이동시킵니다.</li>
<li><b>판매자 수</b>.</li>
<li>단위마다의 <b>세금과 보조금</b>, 그리고 규제(2.8).</li>
<li>같은 자원으로 만들 수 있는 <b>다른 재화의 가격</b>.</li>
<li>미래 가격에 대한 <b>기대</b>.</li>
</ul>
<p>그림에서는 가격이 먼저 움직이고(S를 따라), 그다음 곡선이 ${usd(E0.P)}에서 양쪽으로 ${M.SUP.shift}천 조각 이동합니다. 공급 증가는 오른쪽 이동이며, 그래프에서는 아래쪽 이동으로도 보입니다. 각 수량이 더 낮은 가격에 제공됩니다.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "따라 움직이고, 이동한다",
  },
  {
    kicker: '2.3', title: "수요의 가격탄력성", sub: "중간점 공식",
    body: `
      <p class="lede"><b>수요의 가격탄력성</b>은 수요량이 가격에 얼마나 강하게 반응하는지를 나타냅니다. 수요량의 변화율을 가격의 변화율로 나눈 값입니다.</p>
<p>가격이 어느 쪽으로 움직여도 같은 답을 얻도록 AP는 <b>중간점 공식</b>을 씁니다. 각 변화를 두 값의 평균에 대한 비율로 구합니다.</p>
<div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
<p>$${b1}에서 $${b2}로 오르면 수요량은 ${M.qd(b1)}에서 ${M.qd(b2)}으로 줄어듭니다. −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}이고 가격 상승은 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}입니다. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. $${a1}에서 $${a2}로 같은 $1 상승이면 ${g(M.PED_E[0])}입니다.</p>
<p>수요의 탄력성은 음수이며 크기로 읽습니다. 1보다 크면 <b>탄력적</b>, 1보다 작으면 <b>비탄력적</b>, 정확히 1이면 가격과 수량이 비례해서 변하는 <b>단위탄력적</b>입니다. 0은 <b>완전 비탄력적</b>(수직 곡선), 무한대는 <b>완전 탄력적</b>(수평)입니다.</p>
<p><b>기울기는 탄력성이 아닙니다.</b> 직선은 전 구간에서 ${MK.b}천 조각마다 $1씩 내려가지만 위쪽 절반은 탄력적이고 아래쪽 절반은 비탄력적입니다. 직선 위쪽에서는 $1의 변화가 가격의 작은 비율이고 ${MK.b}천의 변화는 작은 수량의 큰 비율입니다. 중간점 ${usd(M.PUNIT)}에서는 단위탄력적입니다.</p>
<p>수요는 <b>가까운 대체재</b>가 많을수록, 재화가 예산에서 차지하는 몫이 클수록, 필수재가 아니라 사치재일수록, 적응할 시간이 길수록 더 탄력적입니다.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "위는 탄력적, 아래는 비탄력적",
  },
  {
    kicker: '2.3', title: "총수입 검사", sub: "가격 변화가 지출에 하는 일",
    body: `
      <p class="lede"><b>총수입</b>은 가격 × 수량으로, 판매자가 거두는 돈이자 구매자가 쓰는 돈(<b>총지출</b>)입니다. 가격이 바뀔 때 어느 쪽으로 움직이는지는 수요의 탄력성에 달려 있습니다.</p>
${trTable}
<ul>
<li><b>비탄력적</b> 수요: 가격과 총수입이 <b>같은</b> 방향으로 움직입니다. $${a1}에서 $${a2}로 오를 때 수량은 가격이 오르는 비율보다 작은 비율로 줄고 TR은 $${M.TRT[0][0]}에서 $${M.TRT[0][1]}천이 됩니다.</li>
<li><b>탄력적</b> 수요: <b>반대</b> 방향으로 움직입니다. $${b1}에서 $${b2}로 바뀔 때 TR은 $${M.TRT[2][0]}에서 $${M.TRT[2][1]}천이 됩니다.</li>
<li><b>단위탄력적</b>: 작은 가격 변화가 TR을 바꾸지 않으며 TR은 최대입니다. ${usd(M.PUNIT)}에서 $${M.TRMAX}천.</li>
</ul>
<p>그림의 빨간 직사각형이 TR입니다. 높이가 가격이고 너비가 수량입니다. 가격을 올리면 높이는 더해지고 너비는 줄어듭니다. 어느 쪽이 이기는지가 탄력성입니다. 오른쪽에서 TR은 판매 조각이 탄력적 구간을 지나 늘어나는 동안 오르고, 수요가 단위탄력적인 곳에서 정점에 이르며, 비탄력적 구간에서 내려갑니다.</p>
<p>그래서 비탄력적 수요에 직면한 판매자는 가격을 올려야 더 벌고, 탄력적 수요에 직면한 판매자는 내려야 더 법니다. 풍작이 오히려 농부를 더 어렵게 만들 수 있는 이유이기도 합니다. 식량 수요는 비탄력적이기 때문입니다.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "가격 × 수량",
  },
  {
    kicker: '2.4', title: "공급의 가격탄력성", sub: "판매자가 얼마나 반응하는가",
    body: `
      <p class="lede"><b>공급의 가격탄력성</b>은 공급량의 변화율을 가격의 변화율로 나눈 값입니다. 공급이 우상향하므로 양수입니다.</p>
<p>같은 기준 1을 씁니다. 그보다 크면 공급이 <b>탄력적</b>, 작으면 <b>비탄력적</b>, 같으면 <b>단위탄력적</b>입니다. 피자 시장에서 ${usd(M.PES_STEP[0])}에서 ${usd(M.PES_STEP[1])}로 오르면 공급량이 ${M.qs(M.PES_STEP[0])}에서 ${M.qs(M.PES_STEP[1])}으로 늘어납니다. 중간점 공식으로 ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}이며 탄력적입니다.</p>
<p>그림은 (${E0.Q}, ${usd(E0.P)})을 지나는 공급선을 돌립니다. 수직이면 수량이 전혀 바뀔 수 없습니다. <b>완전 비탄력적</b>(오늘 밤 경기장의 좌석)입니다. 수평이면 판매자는 그 가격에서 어떤 양이든 공급하고 그 아래에서는 공급하지 않습니다. <b>완전 탄력적</b>입니다. 그 사이에서 직선 공급선은 원점을 지나면 단위탄력적이고, 가격축과 만나면 탄력적이며, 수량축과 만나면 비탄력적입니다.</p>
<p>판매자가 투입물과 산출량을 쉽게 바꿀 수 있을 때 공급이 더 탄력적입니다.</p>
<ul>
<li>필요한 <b>투입물</b>을 구할 수 있고, 가격을 올리지 않고 다른 용도에서 끌어올 수 있을 때.</li>
<li><b>더 긴 시간</b>: 일주일에는 피자 가게가 근무조를 늘릴 수 있고, 한 해에는 오븐과 새 피자 가게까지 늘릴 수 있습니다.</li>
<li>여유 설비가 있거나 재화를 저장할 수 있을 때.</li>
</ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "수직에서 수평으로",
  },
  {
    kicker: '2.5', title: "다른 탄력성", sub: "소득과 교차가격",
    body: `
      <p class="lede">탄력성은 수요나 공급의 어떤 결정 요인에 대해서도 잴 수 있으며 재화 자신의 가격에만 국한되지 않습니다. 가장 중요한 것은 둘입니다.</p>
<p><b>수요의 소득탄력성</b> = 수요량의 변화율 ÷ 소득의 변화율. 부호가 정상재와 열등재를 가릅니다. 양수면 <b>정상재</b>, 음수면 <b>열등재</b>입니다. 1보다 크면 수요가 소득보다 빨리 늘어나는 사치재입니다. 가상의 조사에서 소득이 ${M.INC.dI}% 오른 뒤:</p>
${incTable}
<p><b>수요의 교차가격탄력성</b> = 한 재화의 수요량 변화율 ÷ 다른 재화의 가격 변화율. 양수면 <b>대체재</b>(비싸진 재화가 구매자를 이쪽으로 보냄), 음수면 <b>보완재</b>(함께 쓰므로 하나가 비싸지면 둘 다 수요가 줄어듦), 0이면 <b>무관</b>합니다. ${M.CROSS.of}이(가) ${M.CROSS.dP}% 오를 때:</p>
${crossTable}
<p>이들도 가격탄력성처럼 <i>수량</i>의 변화율을 <i>원인</i>의 변화율로 나눕니다. 여기서는 부호만 남기며, 그것이 답입니다.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "부호가 재화를 가른다",
  },
  {
    kicker: '2.6', title: "소비자잉여와 생산자잉여", sub: "균형과 거래의 가치",
    body: `
      <p class="lede"><b>균형</b> 가격에서는 수요량이 공급량과 같습니다. 구매자가 사려는 양이 판매자가 팔려는 양과 정확히 같고 시장이 청산됩니다.</p>
<p>여기서 <i>P</i>* = ${usd(E0.P)}, <i>Q</i>* = ${E0.Q}천입니다. ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). 가격은 정보를 전달합니다. 가격이 오르면 판매자에게는 더 만들라고, 구매자에게는 아끼라고 알려 자원을 가장 높이 평가되는 곳으로 보냅니다.</p>
<p><b>소비자잉여</b>는 구매자가 낼 용의가 있었던 금액에서 실제 낸 금액을 뺀 값으로, 수요 아래 가격 위의 넓이입니다. 그림은 조각을 따라 걷습니다. 빨간 선 하나하나가 구매자 한 명의 잉여, 곧 수요의 높이(그가 낼 최대 금액)가 ${usd(E0.P)}보다 위인 부분입니다.</p>
<div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0}천</div>
<p><b>생산자잉여</b>는 판매자가 받은 금액에서 받아들였을 최소 금액을 뺀 값으로, 공급 위 가격 아래의 넓이입니다.</p>
<div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0}천</div>
<p>수량은 주당 천 조각이므로 넓이는 주당 천 달러입니다. 각 삼각형의 높이는 가격축에서 읽습니다. 가격에서 곡선이 그 축과 만나는 곳까지입니다.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "조각별 잉여",
  },
  {
    kicker: '2.6', title: "균형은 효율적이다", sub: "총잉여와 사중손실",
    body: `
      <p class="lede">소비자잉여와 생산자잉여를 합한 <b>총잉여</b>는 경쟁균형에서 가장 큽니다. 시장실패가 없다면 완전경쟁시장은 <b>효율적</b>입니다.</p>
<p>수요를 조각마다의 <b>한계편익</b>, 공급을 <b>한계비용</b>으로 읽습니다. <i>Q</i>*까지의 모든 조각은 구매자에게 만드는 비용보다 가치가 크며, 곡선 사이의 간격만큼 총잉여를 더합니다. <i>Q</i>*를 넘으면 조각마다 가치보다 비용이 큽니다.</p>
<ul>
<li><i>Q</i>* = ${E0.Q}에서: 총잉여 $${M.TS0}천으로 가능한 최대입니다.</li>
<li>너무 적은 ${M.EFF_LO}에서: $${g(M.tsAt(M.EFF_LO))}천. ${M.EFF_LO}에서 ${E0.Q}까지, 만들 가치가 있었던 조각이 만들어지지 않습니다.</li>
<li>너무 많은 ${M.EFF_HI}에서: 역시 $${g(M.tsAt(M.EFF_HI))}천. 추가된 조각이 가치를 파괴합니다.</li>
</ul>
<p>어느 쪽이든 잃는 잉여, 여기서는 $${g(M.TS0 - M.tsAt(M.EFF_LO))}천이 <b>사중손실</b>이며 곡선 사이의 빨간 삼각형입니다. 아무에게도 가지 않습니다. 이 장의 나머지는 이 삼각형 하나로 정책의 비용을 잽니다.</p>
<p>여기서 효율성은 <b>배분적 효율성</b>, 곧 한계편익이 한계비용과 같은 수량을 뜻합니다. 구매자와 판매자 사이의 분배가 공정한지는 말해 주지 않습니다.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "너무 적거나 너무 많거나",
  },
  {
    kicker: '2.7', title: "불균형과 균형의 변화", sub: "부족, 초과 공급, 탄력성",
    body: `
      <p class="lede">균형에서 벗어나면 시장은 <b>불균형</b> 상태이고 시장의 힘이 가격을 되돌립니다. 결정 요인이 바뀌면 균형 자체가 움직입니다.</p>
<ul>
<li><b>초과 수요</b>(부족): 균형보다 낮은 가격에서는 수요량이 공급량을 넘습니다. 구매자가 가격을 올립니다.</li>
<li><b>초과 공급</b>: 균형보다 높은 가격에서는 공급량이 수요량을 넘습니다. 판매자가 가격을 내립니다.</li>
</ul>
<p>그림에서는 두 시장에서 모든 가격에서 수요가 ${M.CHG.by}천 조각 늘어납니다. 이전의 ${usd(E0.P)}에서는 각각 ${M.CHG.by}의 부족이 생기고, 그것이 사라질 때까지 가격이 오릅니다. 얼마나 오르는지는 공급에 달려 있습니다.</p>
<ul>
<li><b>탄력적</b> 공급(왼쪽): 판매자가 쉽게 산출을 늘립니다. 가격은 ${usd(M.CHG_EQ[0].P)}까지만 오르고 수량은 ${g(M.CHG_EQ[0].Q)}로 늘어납니다.</li>
<li><b>비탄력적</b> 공급(오른쪽): 가격은 ${usd(M.CHG_EQ[1].P)}로 오르고 수량은 ${g(M.CHG_EQ[1].Q)}까지만 늘어납니다.</li>
</ul>
<p>이동은 소비자잉여와 생산자잉여도 바꿉니다. 피자 수요 자체가 ${M.CHG.by} 늘면 균형은 ${usd(UP.P)}와 ${UP.Q}천으로 옮겨 가고, 소비자잉여는 $${M.CS0}에서 $${g(M.CS_UP)}천(새 수요곡선 아래에서 측정)으로, 생산자잉여는 $${M.PS0}에서 $${g(M.PS_UP)}천으로 바뀝니다.</p>
<p>모든 그래프에서: 곡선을 이동시키고, 이전과 새 가격과 수량을 표시하고, 변화를 축에서 읽습니다. 변화의 크기는 수요와 공급의 탄력성에 달려 있습니다.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "같은 이동, 두 가지 공급",
  },
  {
    kicker: '2.8', title: "가격 상한과 가격 하한", sub: "법정 가격과 그 비용",
    body: `
      <p class="lede"><b>가격 상한</b>은 법정 최고 가격이고 <b>가격 하한</b>은 법정 최저 가격입니다. 둘 다 <b>구속력이 있을</b> 때만 의미가 있습니다. 상한은 균형가격 아래, 하한은 그 위에 있어야 합니다.</p>
<p>${usd(M.CTL.ceil)}의 상한(임대료 통제가 한 예): 수요량 ${CE.Qd}, 공급량 ${CE.Qs}, ${CE.Qd - CE.Qs}의 <b>부족</b>입니다. 판매자에게 더 팔게 할 수는 없으므로 ${CE.Q}천 조각만 팔립니다.</p>
<p>${usd(M.CTL.floor)}의 하한(노동시장의 최저임금이 한 예): 공급량 ${FL.Qs}, 수요량 ${FL.Qd}, ${FL.Qs - FL.Qd}의 <b>초과 공급</b>입니다. ${FL.Q}천만 구매됩니다.</p>
${surpTable([["통제 없음", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
<p>상한은 조각을 얻는 구매자에게는 도움이 되지만(소비자잉여가 $${M.CS0}에서 $${g(CE.cs)}천으로 늘어남) 판매자의 희생을 치르며, ${CE.Q}에서 ${E0.Q}천 사이의 조각은 사라져 $${g(CE.dwl)}천의 사중손실이 생깁니다. 하한은 잉여를 반대로 옮기고 $${g(FL.dwl)}천을 잃습니다. (표는 조각이 가장 높게 평가하는 구매자에게 간다고 가정하며, 줄서기와 운에 맡기면 상한의 비용이 더 큽니다.)</p>
<p>이미 효율적인 수량을 생산하는 시장에 가격통제, 수량통제, 세금, 보조금을 도입하면 배분적 효율성을 <b>줄일</b> 수밖에 없습니다. 사중손실이 그 손실이며 구매자와 판매자가 함께 부담합니다.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "상한, 그다음 하한",
  },
  {
    kicker: '2.8', title: "세금", sub: "단위당 세금과 그 사중손실",
    body: `
      <p class="lede"><b>단위당</b>(개별소비) <b>세금</b>은 구매자가 내는 가격과 판매자가 가지는 가격 사이에 쐐기를 박습니다. 세금은 유인을 바꿉니다. 여기서는 공급을 이동시킵니다.</p>
<p>판매자에게 조각당 ${usd(M.TAX.t)}의 세금을 매깁니다. 어떤 수량을 공급하려 해도 이제 ${usd(M.TAX.t)}가 더 필요하므로 공급은 세금만큼 <b>위로</b> 이동합니다. 새 균형은 이동한 곡선이 수요와 만나는 곳입니다.</p>
<ul>
<li>수량이 ${E0.Q}에서 ${g(TX.Q)}천으로 줄어듭니다.</li>
<li>구매자는 수요에서 읽은 <i>P</i><sub>b</sub> = ${usd(TX.Pb)}를 냅니다.</li>
<li>판매자는 원래 공급에서 읽은 <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}를 가집니다.</li>
</ul>
<p><b>세수</b> = 세금 × 수량 = ${usd(M.TAX.t)} × ${g(TX.Q)}천 = $${g(TX.gov)}천이며, 두 가격 사이의 직사각형입니다. 빨간 삼각형이 사중손실입니다. ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)}천.</p>
${surpTable([["세금 없음", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
<p>확인해 보세요. ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, 이전의 총잉여입니다. 구매자와 판매자는 정부가 거두는 것보다 더 많이 잃습니다.</p>
<p>대신 구매자에게 세금을 매기면 수요가 ${usd(M.TAX.t)}만큼 아래로 이동하고, 같은 수량, 같은 두 가격, 같은 넓이가 나옵니다. 누가 수표를 쓰는지가 누가 내는지를 결정하지 않습니다.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "쐐기",
  },
  {
    kicker: '2.8', title: "세금 귀착", sub: "덜 탄력적인 쪽이 더 낸다",
    body: `
      <p class="lede">세금의 <b>귀착</b>, 곧 누가 부담하는지는 수요와 공급의 탄력성에 달려 있습니다. 가격에 덜 반응하는 쪽, 덜 탄력적인 쪽이 세금을 더 부담합니다.</p>
<p>피자 시장에서 ${usd(M.TAX.t)}의 세금 중 구매자는 ${usd(TX.Pb - E0.P)}를 더 내고(${usd(E0.P)} → ${usd(TX.Pb)}) 판매자는 ${usd(E0.P - TX.Ps)}를 덜 가집니다(${usd(E0.P)} → ${usd(TX.Ps)}). 여기서는 공급이 더 완만한 탄력적 곡선이므로 구매자가 더 큰 몫을 부담합니다.</p>
<p>그림은 같은 지점에서 시작하는 두 시장에 같은 ${usd(M.INCID.t)}의 세금을 매깁니다.</p>
<ul>
<li><b>비탄력적 수요</b>(왼쪽): 구매자에게 대체재가 거의 없어 계속 삽니다. 구매자가 ${usd(M.INC_EQ[0].Pb - E0.P)}를, 판매자가 ${usd(E0.P - M.INC_EQ[0].Ps)}를 냅니다.</li>
<li><b>탄력적 수요</b>(오른쪽): 구매자는 쉽게 떠나고, 그러지 못하는 판매자가 ${usd(E0.P - M.INC_EQ[1].Ps)}를 흡수합니다. 구매자는 ${usd(M.INC_EQ[1].Pb - E0.P)}를 냅니다.</li>
</ul>
<p>양극단에서 완전 비탄력적 수요는 세금 전부를 구매자에게, 완전 비탄력적 공급은 세금 전부를 판매자에게 지웁니다. 둘 다 수량이 줄지 않고 <b>사중손실이 없습니다</b>. 그래서 정부는 휘발유와 담배 같은 재화에 과세합니다. 비탄력적 수요는 거래 손실이 적으면서 세수를 올립니다.</p>
<p>보조금도 같은 식으로 나뉩니다. 덜 탄력적인 쪽이 혜택을 더 많이 받습니다.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "같은 세금, 두 가지로 나뉨",
  },
  {
    kicker: '2.8', title: "보조금과 할당량", sub: "너무 많거나 너무 적거나",
    body: `
      <p class="lede"><b>단위당 보조금</b>은 판매자에게 단위마다 지급하여 공급을 보조금만큼 아래(오른쪽)로 이동시킵니다. <b>할당량</b>은 팔 수 있는 수량의 상한을 정합니다.</p>
<p>조각당 ${usd(M.SUBQ.s)}의 보조금: 수량은 ${g(SB.Q)}천으로 늘고, 구매자는 ${usd(SB.Pb)}를 내고 판매자는 ${usd(SB.Ps)}를 받습니다. 정부에는 ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)}천이 들며, 세수가 이득이었던 것과 달리 정책의 비용입니다.</p>
<p>소비자잉여는 $${g(SB.cs)}로, 생산자잉여는 $${g(SB.ps)}천으로 늘어 합쳐서 $${g(SB.cs + SB.ps - M.TS0)}천이 늘지만, 쓴 $${g(-SB.gov)}천보다 적습니다. 그 차이 $${g(SB.dwl)}천이 사중손실입니다. ${E0.Q}를 넘는 조각은 구매자가 평가하는 가치보다 만드는 비용이 큽니다.</p>
<p>${M.SUBQ.quota}천 조각의 할당량: 구매자는 가격을 ${usd(QT.Pb)}까지 올리는데, 그 가격에서는 ${QT.Q}만 원합니다. 판매자는 그만큼을 ${usd(QT.Ps)}에 공급할 것입니다. 그 차이에 수량을 곱한 $${g(QT.rent)}천은 팔 권리를 가진 사람에게 <b>할당 지대</b>로 갑니다. 사중손실은 같은 조각을 줄이므로 ${usd(M.TAX.t)} 세금의 경우와 같은 $${g(QT.dwl)}천입니다.</p>
${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
<p>AP는 할당량이 수량, 가격, 잉여에 무엇을 하는지는 묻지만 그래프로 그리라고 하지는 않습니다.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "보조금, 그다음 할당량",
  },
  {
    kicker: '2.9', title: "국제무역", sub: "세계 가격, 수입, 수출",
    body: `
      <p class="lede">무역에 개방하면 소국은 <b>세계 가격</b>을 주어진 것으로 받아들입니다. 그 가격에 얼마든지 사거나 팔 수 있습니다. 국내 수요량과 공급량의 차이는 무역으로 채워집니다.</p>
<p>무역을 막으면 피자 시장은 ${usd(E0.P)}에서 자리 잡습니다. 이제 그보다 낮은 세계 가격 ${usd(M.TRD.pw)}에서는 국내 가격이 ${usd(M.TRD.pw)}로 떨어집니다. 구매자는 ${FR.Qd}천을 원하고 국내 판매자는 ${FR.Qs}만 만들며 <b>수입</b>은 ${FR.imp}천입니다.</p>
<p>${usd(E0.P)}보다 높은 세계 가격 ${usd(M.TRD.hi)}에서는 가격이 거기까지 오릅니다. 국내 판매자는 ${EX.Qs}를 만들고 구매자는 ${EX.Qd}를 가져가며 나라는 ${-EX.imp}를 <b>수출</b>합니다.</p>
${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`${usd(M.TRD.pw)}에서 수입`, FR.cs, FR.ps, '–', '–'], [`${usd(M.TRD.hi)}에서 수출`, EX.cs, EX.ps, '–', '–']])}
<p>수입하면 구매자는 국내 판매자가 잃는 것보다 더 많이 얻습니다. 총잉여가 $${M.TS0}에서 $${g(FR.ts)}천으로 늘어납니다. 수출하면 판매자가 구매자가 잃는 것보다 더 많이 얻습니다. $${g(EX.ts)}천. 어느 쪽이든 나라 전체는 이득을 보지만 시장의 한쪽은 잃습니다. 그래서 무역 정책을 두고 다툽니다.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "수입, 관세, 수출",
  },
  {
    kicker: '2.9', title: "관세와 할당량", sub: "국내 판매자를 보호하되 비용을 치름",
    body: `
      <p class="lede"><b>관세</b>는 수입품에 대한 세금이고 수입 <b>할당량</b>은 수입 수량의 한도입니다. 둘 다 국내 가격을 올리고, 국내 판매자를 돕고, 구매자에게 돕는 것보다 더 큰 비용을 지웁니다.</p>
<p>세계 가격 ${usd(M.TRD.pw)}에 ${usd(M.TRD.tariff)}의 관세를 매기면 국내 가격이 ${usd(tariffP)}로 오릅니다. 국내 생산은 ${FR.Qs}에서 ${TF.Qs}로 늘고, 소비는 ${FR.Qd}에서 ${TF.Qd}으로 줄며, 수입은 ${FR.imp}에서 ${TF.imp}로 줄어듭니다.</p>
${surpTable([["자유무역", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
<ul>
<li>소비자잉여가 $${g(FR.cs - TF.cs)}천 줄어듭니다.</li>
<li>생산자잉여가 $${g(TF.ps - FR.ps)}천 늘어납니다.</li>
<li>정부는 ${usd(M.TRD.tariff)} × 수입 ${TF.imp} = $${g(TF.gov)}천을 거둡니다.</li>
<li>빨간 삼각형 둘은 사라집니다. 세계 가격보다 비용이 큰 조각을 국내에서 만드는 데서 $${g(dwlMake)}천, 구매자가 더는 사지 않는 조각에서 $${g(dwlBuy)}천입니다. 사중손실 $${g(M.TARIFF_DWL)}천.</li>
</ul>
<p>${TF.imp}천의 수입 할당량도 가격을 같은 ${usd(tariffP)}로 올리고 수량과 소비자잉여, 총잉여를 같게 바꿉니다. 차이는 $${g(TF.gov)}천 직사각형이 정부가 아니라 수입 면허를 가진 사람에게 간다는 점입니다.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "관세의 비용",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["P*에서의 공급탄력성", g(M.CHG_PES[i])], ["현재 가격", usd(e.P)], ["끝나는 곳", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)}천`]]; };
export const PLATES = {
  groups: { text: `각자 수요를 가진 두 구매자 집단: ${G[0].name}(Qd = ${G[0].a} − ${G[0].b}P)과 ${G[1].name}(Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `시장 수요: 가격마다 집단들의 수량의 합. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["수요량", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "수평 합: 가격을 고정하고 수량을 가로로 더합니다. 빨간색은 학생의 수량, 파란색은 직장인의 수량입니다.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "피자 조각의 원래 수요.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "결정 요인이 바뀐 뒤의 수요: 취향, 소득, 관련 재화의 가격, 기대, 구매자 수.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["이동폭", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `${usd(E0.P)}에서의 수요량: 가격은 바뀌지 않았고 수요가 바뀌었습니다.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `원래 공급: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "결정 요인이 바뀐 뒤의 공급: 투입물 가격, 기술, 판매자 수, 세금과 보조금, 다른 재화의 가격, 기대.", facts: s => [["이동폭", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "가격과 공급량: 공급곡선 위의 한 점입니다.", facts: s => [['price', usd(sup(s).P)], ["공급량", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `직선 수요의 위쪽 절반: ${usd(M.PUNIT)} 위에서는 수요가 탄력적입니다.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `아래쪽 절반: 기울기는 같아도 ${usd(M.PUNIT)} 아래에서는 수요가 비탄력적입니다.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "직선 수요의 중간점: 수요가 단위탄력적이고 총수입이 최대입니다.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["총수입", `$${M.TRMAX}천`]] },
  step: { text: "중간점 공식으로 잰 $1의 가격 상승: 평균 수량에 대한 수량 변화를 평균 가격에 대한 가격 변화로 나눕니다.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `피자 조각의 수요: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "총수입, 가격 아래에서 판매 수량까지의 직사각형: 가격 × 수량.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)}천`]] },
  trcurve: { text: "수량마다의 총수입: 탄력적 구간에서 오르고, 수요가 단위탄력적인 곳에서 정점에 이르며, 비탄력적 구간에서 내려갑니다.", facts: s => [["현재 TR", `$${M.TR(trp(s)).toFixed(0)}천`], ['maximum', `${usd(M.PUNIT)}에서 $${M.TRMAX}천`]] },
  unitray: { text: "원점을 지나는 직선: 따라가면 공급량이 가격에 비례해서 변합니다. 어디서나 단위탄력적.", facts: () => [['elasticity', '1']] },
  pivot: { text: "한 점을 지나며 돌아가는 공급선. 가팔라질수록 그 점에서 덜 탄력적이고, 수직은 완전 비탄력적, 수평은 완전 탄력적입니다.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["그 점에서의 Es", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "각 공급선의 탄력성을 재는 점.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["여기서의 피자 시장 자체 공급", g(M.PES_MKT)]] },
  income: { text: `소득이 ${M.INC.dI}% 오른 뒤 가상의 조사에서 나온 소득탄력성. 양수: 정상재. 음수: 열등재. 1보다 큼: 사치재.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `${M.CROSS.of}의 가격이 ${M.CROSS.dP}% 오른 뒤의 교차가격탄력성. 양수: 대체재. 음수: 보완재. 0: 무관.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `피자 조각의 수요(Qd = ${MK.a} − ${MK.b}P)와 공급(Qs = ${MK.d}P − ${-MK.c}).`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "소비자잉여: 조각마다 구매자가 낼 최대 금액(수요의 높이)에서 가격을 뺀 값. 빨간 선은 한 조각의 것입니다.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["구매자에게의 가치", usd(M.pd(sq(s)))], ["지금까지의 CS", `$${M.csAt(sq(s), E0.P).toFixed(0)}천`], ["전체", `$${M.CS0}천`]] },
  ps: { text: "생산자잉여: 조각마다 가격에서 판매자가 받아들일 최소 금액(공급의 높이)을 뺀 값. 파란 선은 한 조각의 것입니다.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["판매자에게의 비용", usd(M.ps(sq(s)))], ["지금까지의 PS", `$${M.psAt(sq(s), E0.P).toFixed(0)}천`], ["전체", `$${M.PS0}천`]] },
  eqpt: { text: "균형: 수요량이 공급량과 같고 시장이 청산됩니다.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "수요는 한계편익으로, 공급은 한계비용으로 읽습니다.", facts: () => [["MB = MC인 곳", `${E0.Q} thousand`]] },
  ts: { text: "총잉여: 소비자잉여와 생산자잉여의 합이며, 거래된 모든 조각에 걸친 곡선 사이의 간격.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["총잉여", `$${M.tsAt(eq(s)).toFixed(0)}천`], ["가능한 최대", `$${M.TS0}천`]] },
  dwl: { text: "사중손실: 아무도 얻지 못하는 잉여. Q*보다 적은 조각(왼쪽) 또는 많은 조각(오른쪽)을 거래해서 생깁니다.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["사중손실", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)}천`]] },
  qline: { text: "균형에서 벗어났다가 돌아오는 거래 수량.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `수요가 ${M.CHG.by}천 늘어난 뒤, 이전 가격에서의 부족이 사라집니다. 구매자가 가격을 올립니다.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "비탄력적 공급" : "탄력적 공급", `${usd(e.P)}에서 부족 ${Math.max(0, e.Qd - e.Qs).toFixed(0)}`]; }) },
  chg0: { text: "탄력적 공급의 시장: 판매자가 쉽게 산출을 늘리므로 수요가 늘면 수량이 크게, 가격이 조금 오릅니다.", facts: chgFacts(0) },
  chg1: { text: "비탄력적 공급의 시장: 산출을 늘리기 어려우므로 수요가 늘면 가격이 크게, 수량이 조금 오릅니다.", facts: chgFacts(1) },
  ctlmkt: { text: "피자 조각의 수요와 공급.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "법정 가격에서 여전히 거래되는 조각의 소비자잉여(파란색)와 생산자잉여(회색).", facts: s => [['CS', `$${g(ctl(s).cs)}천`], ['PS', `$${g(ctl(s).ps)}천`]] },
  ctldwl: { text: "사중손실: 구매자가 비용보다 높게 평가하지만 법정 가격 때문에 거래되지 않는 조각.", facts: s => [['DWL', `$${g(ctl(s).dwl)}천`]] },
  ctl: { text: "법정 가격: P* 아래의 상한(구속력 있음), 그다음 그 위의 하한(구속력 있음).", facts: s => [['price', usd(ctl(s).P)], ["수요량", g(ctl(s).Qd)], ["공급량", g(ctl(s).Qs)]] },
  ctlgap: { text: "법정 가격이 열어 두는 간격: 상한에서는 부족, 하한에서는 초과 공급. 가격이 움직여 이를 닫을 수 없습니다.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "세금 이전의 수요와 공급.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `공급에 세금을 더한 것: 각 수량을 공급하는 데 판매자가 필요한 가격에 ${usd(M.TAX.t)}를 더한 값.`, facts: s => { const w = tw(s); return [["현재 세금", usd(w.t)], ["구매자 지불", usd(w.Pb)], ["판매자 수취", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "세금 뒤에 구매자(파란색)와 판매자(회색)가 가지는 것.", facts: s => [['CS', `$${g(tw(s).cs)}천`], ['PS', `$${g(tw(s).ps)}천`]] },
  taxrev: { text: "세수: 세금에 여전히 팔리는 수량을 곱한 값이며, 구매자가 내는 가격과 판매자가 가지는 가격 사이.", facts: s => [['revenue', `$${g(tw(s).gov)}천`]] },
  taxdwl: { text: "사중손실: 세금이 막는 거래로, 구매자에게는 판매자의 비용보다 가치가 큼.", facts: s => [['DWL', `$${g(tw(s).dwl)}천`]] },
  shares: { text: "세금은 구매자가 내는 금액의 상승(빨간색)과 판매자가 가지는 금액의 하락(파란색)으로 나뉩니다. 덜 탄력적인 쪽이 더 부담합니다.", facts: () => M.INCID.cases.map((c, i) => [c.name, `구매자 ${usd(M.INC_EQ[i].Pb - E0.P)}, 판매자 ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "가파른 수요: 가격이 올라도 구매자가 거의 줄이지 않습니다.", facts: () => [["구매자 지불", usd(M.INC_EQ[0].Pb)], ["판매자 수취", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "완만한 수요: 구매자가 크게 줄이므로 그들이 내는 가격은 거의 오르지 않습니다.", facts: () => [["구매자 지불", usd(M.INC_EQ[1].Pb)], ["판매자 수취", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "피자 조각의 수요와 공급.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `조각당 ${usd(M.SUBQ.s)}의 보조금: 공급이 그만큼 아래로 이동합니다. 진한 직사각형이 정부가 지급하는 금액입니다.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["구매자 지불", usd(SB.Pb)], ["판매자가 받음", usd(SB.Ps)], ['cost', `$${g(-SB.gov)}천`]] },
  quota: { text: `${M.SUBQ.quota}천 조각의 할당량. 진한 직사각형은 팔 수 있는 사람에게 가는 할당 지대입니다.`, facts: () => [["구매자 지불", usd(QT.Pb)], ["판매자가 받아들일 금액", usd(QT.Ps)], ["할당 지대", `$${g(QT.rent)}천`]] },
  sqdwl: { text: "사중손실: 보조금에서는 구매자가 평가하는 가치보다 비용이 큰 조각, 할당량에서는 만들 가치가 있지만 만들어지지 않는 조각.", facts: () => [['subsidy', `$${g(SB.dwl)}천`], ['quota', `$${g(QT.dwl)}천`]] },
  trdmkt: { text: "무역 이전의 국내 수요와 공급.", facts: () => [["폐쇄 시 P*", usd(E0.P)], ["폐쇄 시 Q*", `${E0.Q} thousand`]] },
  world: { text: "세계 가격: 소국은 이를 주어진 것으로 받아들입니다. 관세가 있으면 국내 가격은 세계 가격에 관세를 더한 값입니다.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["세계 가격", usd(t.pw)], ["국내 가격", usd(t.P)]]; } },
  tsurp: { text: "현재 가격에서의 국내 소비자잉여(파란색)와 생산자잉여(회색).", facts: s => [['CS', `$${g(trd(s).cs)}천`], ['PS', `$${g(trd(s).ps)}천`]] },
  imports: { text: "세계 가격에서 국내 수요량과 공급량의 차이: 폐쇄 시장 가격 아래에서는 수입, 위에서는 수출.", facts: s => { const o = trd(s); return [["수요량", g(o.Qd)], ["공급량", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "관세의 수입 직사각형과 두 사중손실 삼각형.", facts: () => [['revenue', `$${g(TF.gov)}천`], ["DWL, 생산", `$${g(dwlMake)}천`], ["DWL, 소비", `$${g(dwlBuy)}천`]] },
};
