// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>합계</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "이익 또는 잉여금"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "조용히 판매" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>합계</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "결정하는 사람", "소유주가 개인적으로 책임을 지는가?", "자금 조달 가능성"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "뚜껑당 가격", "불량률", "리드 타임", "주요 위험"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "하루 병 수", "한 달", "병당 비용"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "1장", title: "기업, 경쟁, 새로운 아이디어", sub: "문제에서 사업으로",
    body: `
      <p class="lede">이웃 가게부터 글로벌 기업까지 모든 사업은 아이디어로 시작해, 고객의 문제를 풀고, 필요를 채우고, 원하는 것을 만족시키는 제품을 팔아야만 살아남습니다.</p>
      <p>이 장은 그 길을 따라갑니다. 기업이란 무엇이고 어떻게 가치를 만드는지, 시장은 어떻게 돌아가고 기업은 그 안에서 어떻게 경쟁하는지, 시장을 매력적이거나 위험하게 만드는 외부 힘, 새로운 아이디어가 어디서 오고 어떻게 검증되는지, 결정을 이끄는 비전, 목표, 윤리, 기업이 어떻게 조직되는지, 그리고 제품을 어떻게 만들어 전달하는지를 다룹니다.</p>
      <p>이 과정의 1~4단원에 걸쳐 진행되는 <b>Business Canvas Project</b>는 여섯 가지 구성 요소(${M.CANVAS.slice(0, -1).join(', ').toLowerCase()}, ${M.CANVAS.at(-1).toLowerCase()})에 걸쳐 여러분 자신의 제품 아이디어를 발전시키라고 요구합니다. 그림은 1단원의 일곱 가지 산출물을 캔버스에 하나씩 떨어뜨립니다. 시험 당일 첫 번째 서술형 문제는 그 제품을 발표하고 자신의 근거로 뒷받침하라고 요구합니다.</p>
      <p>이 장 내내 하나의 예가 이어집니다. <b>${K}</b>는 학생을 위해 새지 않는 단열 물병을 만드는 가상의 신생 기업입니다.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "Business Canvas, 1단원",
  },
  {
    kicker: '1.1', title: "기업이란 무엇인가?", sub: "고객, 소비자, 문제-해결 적합성",
    body: `
      <p class="lede"><b>기업</b>은 <b>제품</b>, 곧 재화나 서비스, 또는 둘 다를 생산하고 유통하는 조직입니다. 지리적 범위, 직원 수, 매출로 잴 때 어떤 규모든 될 수 있고, 고객을 직접 만나거나 가상으로 만나 서비스할 수 있습니다.</p>
      <p><b>고객</b>은 재화나 서비스를 사는 개인이나 기업입니다. <b>소비자</b>는 직접 샀는지와 관계없이 그것을 사용하는 개인입니다. 그림에서 ${M.BUYER.customer}이(가) ${K} 병을 사고 ${M.BUYER.consumer}이(가) 학교에 들고 갑니다. 부모는 고객이고 아이는 소비자입니다.</p>
      <p>기업은 <b>시장 기회</b>라고 부르는 고객의 문제, 필요, 욕구를 찾아 이를 해결할 재화와 서비스를 개발합니다. 기회에 답하는 제품은 <b>문제-해결 적합성</b>을 이룹니다.</p>
      <p>어떤 기업도 모든 잠재 고객을 만족시킬 수는 없습니다. 어떤 문제, 필요, 욕구에 집중할지, 어떤 고객을 상대할지 골라야 합니다. ${K}는 세 집단을 저울질합니다.</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (선택한 집단)" : ''};</li>`).join('')}</ul>
      <p>물이 새지 않는 뚜껑으로 문제를 풀 수 있는 첫 번째 집단을 고르고, 나머지는 경쟁자에게 맡깁니다.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "누구를 상대할지 고르기",
  },
  {
    kicker: '1.1', title: "가치 창출과 가치 확보", sub: "가치, 가격, 비용",
    body: `
      <p class="lede"><b>가치</b>는 제품이 고객에게 갖는 값어치나 이익입니다. 가치를 만드는 것과 확보하는 것은 서로 다른 일입니다.</p>
      <p><b>가치 창출</b>은 기업이 고객의 문제, 필요, 욕구에 응답하는 제품을 제공할 때 일어납니다. 책이 마른 채로 있는 학생은 돈을 낼 만한 것을 얻습니다.</p>
      <p><b>가치 확보</b>는 기업이 제품을 생산하는 데 든 비용보다 높은 가격을 고객에게 받을 수 있을 때 일어납니다. 그림은 ${K} 병 하나(가상의 수치)를 쌓아 올립니다.</p>
      <ul>
        <li>생산비는 ${$(M.VAL.cost)}(회색)입니다.</li>
        <li>${$(M.VAL.price)}에 팔리므로 기업은 병 하나당 ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b>를 확보합니다(빨간색).</li>
        <li>보통 고객은 ${$(M.VAL.worth)}의 가치가 있다고 판단하므로, 고객은 가격 위의 가치 ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)}를 갖습니다(파란색).</li>
      </ul>
      <p>기업은 가치를 창출하고도 확보하지 못할 수 있습니다. 고객이 아끼지만 만드는 데 드는 비용이 고객이 낼 값보다 큰 제품은 가치를 창출하지만 하나도 확보하지 못합니다. 가격을 올리면 더 많이 확보하지만, 고객이 제품의 값어치가 자기가 치르는 값보다 크다고 판단하는 동안에만 그렇습니다.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "병 하나의 가치",
  },
  {
    kicker: '1.2', title: "시장과 시장 가격", sub: "자발적 교환 속의 구매자와 판매자",
    body: `
      <p class="lede">기업은 지역, 광역, 전 세계가 될 수 있는 <b>시장</b> 안에서 활동합니다. 시장은 기업(판매자)이 고객(구매자)과 만나는 물리적이거나 가상의 모든 공간입니다.</p>
      <p>시장의 교환은 <b>자발적</b>입니다. 누구도 사거나 팔아야 하는 것이 아닙니다. 거래마다 판매자에게는 <b>매출</b>이 생기고, 구매자에게는 필요하거나 원하는 제품을 얻는 가치가 생깁니다.</p>
      <p>판매자는 이익을 내려고 더 높은 가격을 바라고, 구매자는 아끼려고 더 낮은 가격을 바랍니다. <b>경쟁 시장</b>에서는 이 두 압력이 만나, <b>지배적인 시장 가격</b>을 이루는 경향이 있습니다.</p>
      <p>그림은 딸기 한 팩을 파는 가상의 농산물 시장입니다. 판매자는 ${M.ASKS.map(a => $(a)).join(', ')}를 부르며 시작하고, 구매자는 ${M.OFFERS.map(a => $(a)).join(', ')}를 제안하며 시작합니다. 다른 판매자보다 훨씬 높게 부르면 하나도 팔지 못하고, 다른 구매자보다 훨씬 낮게 제안하면 하나도 사지 못하므로, 거래가 이루어질 때까지 요구가는 내려가고 제안가는 올라가 <b>${$(M.PRICE)}</b> 안팎에서 거래가 이루어집니다.</p>
      <p>경제학은 이 만남을 수요와 공급 곡선으로 그립니다. 그 그래프를 그리는 것은 이 시험의 범위를 벗어나며, 시험은 이 상호작용을 말로 설명하라고 요구합니다.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "가격이 나타나다",
  },
  {
    kicker: '1.2', title: "경쟁 우위", sub: "시장이 얼마나 경쟁적인가, 그리고 기업은 어떻게 이기는가",
    body: `
      <p class="lede"><b>경쟁 우위</b>는 같은 시장의 다른 기업인 <b>경쟁자</b>보다 더 나은 성과를 내는 능력입니다. 더 큰 <b>시장 점유율</b>로, 잠재적으로는 더 큰 이익으로 이어집니다.</p>
      <p>시장은 경쟁 기업과 제품의 수, 기업이 <b>차별화된 제품</b>(구별되는 특징이 있는 제품)을 얼마나 만드는가, 경쟁자가 같거나 비슷한 제품을 더 낮은 가격에 얼마나 쉽게 내놓을 수 있는가에 따라 경쟁의 정도가 다릅니다. 그 경쟁 정도가 기업이 쓰는 전략을 정합니다. 그림은 새 기업을 네 시장으로 보냅니다.</p>
      <ul>
        <li><b>상품 시장.</b> 많은 농산물과 기타 상품 시장은 경쟁이 매우 치열한 경향이 있습니다. 밀은 어디서나 밀입니다. 이곳의 기업은 가능한 한 효율적으로 생산해 가능한 한 가장 낮은 가격을 매기는 방식으로 우위를 찾습니다.</li>
        <li><b>차별화된 경쟁자.</b> 제품이 다르면 기업은 자사 제품이 더 우수함을 고객에게 보여 줍니다. 더 높은 품질, 독특한 기능, 더 나은 고객 서비스, 더 낮은 가격, 더 효과적인 마케팅입니다.</li>
        <li><b>진입 장벽.</b> 기업은 새 기업이 경쟁하기 어렵게 만드는 장애물을 만들거나 강화할 수 있습니다. ${M.BARRIERS.slice(0, -1).join(', ')}, ${M.BARRIERS.at(-1)}. 예를 들어 미국 실용 특허는 대체로 출원일부터 ${M.PATENT_YEARS}년 동안 유지됩니다.</li>
        <li><b>독점.</b> 독특한 재화나 서비스를 생산하는 기업이 하나뿐인 시장에는 경쟁이 없습니다. 독점 기업은 고객을 두고 경쟁할 필요가 없고, 진입 장벽을 유지해 그 지위를 지킬 수도 있습니다.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "시장 네 곳, 진입자 하나",
  },
  {
    kicker: '1.3', title: "PESTEL 요인", sub: "모든 기업에 작용하는 여섯 가지 외부 힘",
    body: `
      <p class="lede"><b>PESTEL 요인</b>은 정치, 경제, 사회, 기술, 환경, 법적 힘으로, 기업 환경을 형성하고 시장에서 어떤 종류의 기업이 존속할 수 있는지 결정합니다. 그림은 ${K}를 요인마다 차례로 밀어붙이며, 파란색은 기회이고 빨간색은 위협입니다.</p>
      <ul>
        <li><b>정치(Political)</b>: 무역 정책, 세금과 보조금, 의무 규정, 금지, 정치적 안정 같은 정책과 정치적 역학입니다. 어떤 활동은 장려하고 어떤 활동은 억제합니다. 보조금과 의무 규정은 활동을 뒷받침하고, 금지는 제한하며, 세금은 정부 재원이 되면서 과세 대상을 제한하기도 합니다. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>경제(Economic)</b>: 경제 안정, 가계 소득, 인플레이션, 실업, 이자율입니다. 경제의 안정과 성과가 소비자, 기업, 정부가 얼마를 어디에 쓸지 정합니다. 대부분의 기업은 강하고 안정된 경제에서 가장 잘되지만, 할인점과 수리점처럼 약한 경제에서 필요를 채우며 번창하는 기업도 있습니다. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>사회(Social)</b>: 인구 구성, 문화 규범, 생활 방식 트렌드, 인구 증가 같은 사회와 문화의 흐름입니다. 소비자 대상 기업은 이런 흐름이 만드는 필요와 욕구를 채워서 살아남습니다. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>기술(Technological)</b>: 인터넷 접속, 자동화된 생산, 혁신의 속도입니다. 생산, 유통, 고객과 소통하는 체계는 이용할 수 있는 기술에 달려 있습니다. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>환경(Environmental)</b>: 지리, 재생 가능 자원과 재생 불가능 자원에 대한 접근, 폐기물 관리 정책, 소비자의 환경관입니다. 기후, 자원, 자연재해가 생산과 유통을 제약할 수 있고, 고객의 견해가 구매를 좌우합니다. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>법적(Legal)</b>: 고용, 소비자 보호, 보건과 안전, 환경, 지식재산, 독점 금지 법입니다. 이런 법은 운영 비용을 바꾸고 일부 운영이 아예 합법인지를 결정합니다. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "한 기업에 작용하는 여섯 가지 힘",
  },
  {
    kicker: '1.3', title: "PESTEL로 시장 평가하기", sub: "매력도, 위험, 진로",
    body: `
      <p class="lede">기업은 <b>PESTEL 프레임워크</b>로 시장 기회를 평가합니다. 제품이나 아이디어에 중요한 요인을 파악하고, 각 요인이 시장을 더 매력적으로 또는 더 위험하게 만드는 정도를 가늠합니다.</p>
      <p>기업은 PESTEL 요인이 자신의 사업 모델, 곧 자원과 생산 과정과 잠재 고객에 맞는 시장에 들어갈 가능성이 큽니다. 기술 기업은 저렴한 초고속 인터넷과 전기를 찾고, 농장에서 식탁으로 레스토랑은 지역에서 키운 식품을 중시하는 고객을 찾습니다. 그림은 이런 레스토랑을 위해 두 가상의 도시에 −2(위험)부터 +2(매력적)까지 점수를 매깁니다.</p>
      ${scoreTable}
      <p>${M.TOWNS[0]}의 점수는 ${sgn(M.TOTAL[0])}, ${M.TOWNS[1]}의 점수는 ${sgn(M.TOTAL[1])}입니다. 이 레스토랑에는 ${M.TOWNS[1]}의 더 부유한 고객보다 가까운 농장과 지역 식품을 원하는 손님이 더 중요합니다. 다른 사업이라면 같은 도시를 다르게 저울질할 것입니다.</p>
      <p>요인은 <b>진로</b>에도 영향을 줍니다. 한 지역에서 구할 수 있는 일자리는 그곳에서 어떤 기업이 존속할 수 있는지에 달려 있습니다. PESTEL 요인이 바뀌면 환경과 일자리도 함께 바뀝니다. 경기 침체에는 일부 직원이 해고됩니다. 변화는 고객이 필요로 하거나 원하거나 살 여력이 있는 것, 기업이 의존하는 생산과 유통 체계, 자원에 대한 접근을 바꿈으로써 이미 시장에 있는 기업을 무너뜨릴 수도 있습니다.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "PESTEL 평가표",
  },
  {
    kicker: '1.4', title: "사업 아이디어는 어디서 오는가", sub: "기업가, 위험과 보상",
    body: `
      <p class="lede"><b>기업가</b>는 새 사업을 개발하고 그 위험과 잠재적 보상을 떠안는 사람입니다.</p>
      <p>기업가와 기존 기업은 여러 방법으로 새 제품 아이디어를 냅니다. 잠재 고객을 관찰하고, 인터뷰하고, 설문해 필요를 찾기, 시장과 기술 연구에 투자해 시장의 빈틈을 찾기, 실험으로 새로운 역량을 개발하기입니다.</p>
      <p>새 제품을 시장에 내놓는 일은 <b>위험</b>합니다. 재무, 물적, 인적 자원이 필요하고 모두 돈이 들며, 제품이 이익은커녕 그 비용을 메울 만큼의 매출이라도 낼 것이라는 보장은 없습니다. ${K}의 출시(가상)에 필요한 것은 다음과 같습니다.</p>
      <ul>${M.LAUNCH.map(r => `<li><b>${r.k}</b> 자원: ${r.what}, ${$(r.v)}</li>`).join('')}</ul>
      <p>첫 판매 전에 ${$(M.FIXED)}입니다. ${$(M.VAL.price)}에 병 하나를 팔면 생산비 ${$(M.VAL.cost)}를 빼고 ${$(M.MARGIN)}가 남으므로, 출시 비용만 메우려 해도 병 ${M.COVER}개를 팔아야 합니다. 그림은 첫해를 둘로 돌려 봅니다. ${M.CASES[0].units}개를 팔면 이익이 ${$(M.result(M.CASES[0].units))}이고, ${M.CASES[1].units}개를 팔면 ${$(-M.result(M.CASES[1].units))}이 모자랍니다.</p>
      <p>왜 위험을 감수할까요? ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]}, 또는 ${M.INCENTIVES[2]} 때문입니다.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "출시 비용과 판매 비교",
  },
  {
    kicker: '1.4', title: "디자인 사고", sub: "문제를 검증한 다음 제품을 검증한다",
    body: `
      <p class="lede"><b>기업가적 디자인 사고 과정</b>은 제품이 아니라 고객에서 시작합니다. 그림의 토큰이 순환을 한 바퀴 돕니다.</p>
      <ol>
        <li><b>문제를 파악하고 검증합니다.</b> 잠재 고객을 관찰하고, 인터뷰하고, 설문합니다. 여기서 검증이란 그 문제, 필요, 욕구가 존재하고, 분명하게 정의할 수 있고, 여러 잠재 고객이 겪고 있다는 근거를 모으는 것입니다. ${K}의 창업자는 가방에 물병을 넣고 다니는 학생 ${M.INTERVIEW.n}명을 인터뷰했고, ${M.INTERVIEW.yes}명(${pc(M.share(M.INTERVIEW))})이 지난달 한 번 물이 샌 적이 있었으며, 이는 가설이 요구한 ${pc(M.INTERVIEW.bar)}보다 많았습니다.</li>
        <li><b>해결책을 개발합니다.</b> 제품 아이디어를 브레인스토밍하고, 스케치하고, 시제품으로 만듭니다.</li>
        <li><b>아이디어를 검증합니다.</b> <b>최소 기능 제품</b>(MVP), 곧 핵심 기능만 담은 아이디어의 가장 단순한 버전에 대한 초기 피드백을 모읍니다. 스케치, 설명, 모형일 수 있습니다. Kestrel은 ${M.MVP.what}을 학생 ${M.MVP.n}명에게 보여 주었고, ${M.MVP.yes}명(${pc(M.share(M.MVP))})이 ${$(M.VAL.price)}에 사겠다고 했으며, 이는 기대했던 ${pc(M.MVP.bar)}보다 높았습니다.</li>
      </ol>
      <p>각 단계는 <b>가설 검정</b>입니다. 주장, 모은 근거, 그리고 결정이 있습니다. 물이 샌 적이 있다는 응답이 ${pc(M.INTERVIEW.bar)}보다 적었다면 문제는 검증되지 않았을 것이고, 창업자는 순환의 처음으로 돌아갔을 것입니다. Business Canvas Project도 같은 근거를 요구하며, 시험은 그것을 설명하라고 요구합니다.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "디자인 사고 순환",
  },
  {
    kicker: '1.5', title: "가치, 역량, 비전, 사명", sub: "기업의 선택을 이끄는 것",
    body: `
      <p class="lede"><b>핵심 가치</b>는 개인이나 기업의 행동을 이끄는 근본적인 신념과 원칙입니다. 예를 들어 ${M.VALUES.join(', ')}이 있습니다. 기업은 직원이 공통의 목적에 맞추고 의사결정자가 그 신념에 맞는 행동 방침으로 향하도록 핵심 가치를 알립니다.</p>
      <p><b>핵심 역량</b>은 개인이나 기업이 경쟁자보다 앞서 경쟁 우위를 이루게 하는 능력, 기술, 전문성입니다. 예를 들어 ${M.COMPETENCIES.join(', ')}이 있습니다. 기업은 어떤 기회를 좇을지, 고객의 필요를 채우려고 자원을 어떻게 배분할지 정할 때 이를 고려합니다. 그림에서 ${M.COMPETENCIES[M.OWN[0]]}과 ${M.COMPETENCIES[M.OWN[1]]}이 강한 ${K}는 이를 활용하는 문은 열고 ${M.OPPS[1].k}은 넘깁니다.</p>
      <p>사람도 마찬가지입니다. 자신의 가치와 역량이 어떤 교육, 진로, 일을 좇을지 좌우합니다.</p>
      <p><b>비전 선언문</b>은 기업의 핵심 가치와 포부를 간결하게 적은 설명입니다. <b>사명 선언문</b>은 기업이 무엇을 하며 장기 목표에 어떻게 이를지를 설명합니다. Kestrel의 선언문(가상)은 다음과 같습니다.</p>
      <ul><li>비전: “${M.VISION}”</li><li>사명: “${M.MISSION}”</li></ul>
      <p>두 선언문 모두 직원과 관리자에게 결정을 이끌어야 할 장기 목표와 가치를 알려 주어 공통의 목적의식을 갖게 합니다. 또한 잠재 고객과 투자자에게 기업이 무엇을 지향하는지 알려 줍니다.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "가치, 역량, 기회",
  },
  {
    kicker: '1.5', title: "목표: 이익과 목적", sub: "기업, 사회적 기업, 비영리 단체",
    body: `
      <p class="lede">기업은 이익을 내고 늘리고, 내세운 사명과 목표를 이루고, 장기적으로 경쟁력과 사업성을 유지하려 합니다. 이익은 매출에서 비용을 뺀 것이므로, 기업은 매출을 늘리거나 비용을 줄이거나 둘 다 해서 이익을 개선합니다.</p>
      <p>그림은 세 조직을 1년 동안 비교합니다(가상의 수치).</p>
      ${orgTable}
      <ul>
        <li><b>기업</b>은 이익을 소유주를 위해 가져갑니다. ${K}이(가) 비용을 ${$(M.LIFT)} 줄이면 이익이 ${$(M.PROFIT[0])}에서 ${$(M.PROFIT[0] + M.LIFT)}로 늘고, 같은 금액만큼 매출을 늘려도 마찬가지입니다.</li>
        <li><b>사회적 기업</b>은 이익을 내면서 사회적 목표도 추구합니다. 사회 문제에 미치는 영향은 제품, 운영, 재무 모델을 통해 나올 수 있습니다. 여기서는 ${M.ORGS[1].who}입니다.</li>
        <li><b>비영리 단체</b>는 소유주를 위해 이익을 내는 것이 아니라 공익을 위해 일합니다. 법적으로 모든 잉여금(비용을 넘는 수입)은 단체에 다시 투자되어야 합니다. 비영리 단체는 보조금과 기부금에 의존하는 경우가 많습니다. 이 푸드 뱅크의 ${$(M.ORGS[2].rev)}는 ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')}로 이루어집니다.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "세 가지 목표",
  },
  {
    kicker: '1.6', title: "기업 윤리", sub: "윤리적 행동을 북돋우기, 딜레마에 맞서기",
    body: `
      <p class="lede">정보를 위조하거나 숨기기, 회사 재산을 오용하기, 직원이나 고객에게 해를 끼치기 같은 비윤리적 행동은 기업의 모든 층위에서 일어날 수 있습니다. <b>인센티브 구조</b>는 사람들이 자신의 이익을 비윤리적으로 챙기도록 유혹할 수 있습니다. 판매에만 주는 보너스는 제품의 결함을 숨기는 일에 보상을 줄 수 있습니다.</p>
      <p>기업은 <b>행동 강령</b>, 윤리 지침 교육, 윤리 위반에 대한 내부 제재, 윤리적 행동의 본보기가 되는 리더로 윤리적 행동을 북돋웁니다. 윤리적 관행은 고객과 직원을 끌어들이고 브랜드 충성도를 쌓으며, 기업이 비윤리적 행동이나 딜레마에 어떻게 대응하는지는 고객과 직원과의 관계, 대중적 이미지, 이익에 영향을 줍니다.</p>
      <p><b>윤리적 딜레마</b>는 투명성, 공정성, 공감 같은 핵심 가치가 다른 가치나 기업 목표와 충돌할 때 생깁니다. ${K}는(가상) ${M.LIDS.n.toLocaleString('en-US')}개 한 배치의 뚜껑 ${1 / M.LIDS.bad}개 중 1개꼴로 불량임을 발견합니다. 병 약 ${M.BAD}개가 샐 것입니다. 뚜껑을 모두 교체하면 ${$(M.RECALL)}가 듭니다.</p>
      <p>리더는 각 대응이 <b>내부 이해관계자</b>(기업의 운영, 결정, 결과에 직접 관련된 사람: 소유주, 관리자, 직원)와 <b>외부 이해관계자</b>(기업 밖에서 그 결정에 이해가 걸린 사람: 고객, 정부 기관, 지역 주민), 그리고 평판과 문화에 미치는 영향을 저울질합니다. 한 가지 방법은 집단마다 이익과 비용을 따져 총이익이 가장 크거나 총피해가 가장 작은 대응을 고르는 것입니다.</p>
      ${ethicsTable}
      <p>또 다른 방법은 기업의 비전과 목표에 가장 잘 맞는 대응을 고르는 것입니다. 여기서는 둘 다 리콜을 가리킵니다.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "딜레마 저울질하기",
  },
  {
    kicker: '1.7', title: "기업 조직 형태", sub: "통제, 책임, 자금 조달",
    body: `
      <p class="lede">주요 기업 조직 형태는 <b>개인 사업체(sole proprietorship)</b>, <b>합명 회사(partnership)</b>, <b>유한 책임 회사</b>(LLC), <b>주식회사(corporation)</b>입니다.</p>
      ${formTable}
      <ul>
        <li>개인 사업체, 합명 회사, LLC로 조직하면 소유주가 결정과 이익을 통제합니다. 하지만 이런 기업은 자금 조달 가능성이 낮아 성장 규모가 제한될 수 있습니다.</li>
        <li>개인 사업체 소유주와 동업자는 기업의 모든 부채와 의무에 <b>개인적으로 책임</b>을 집니다. 채권자가 자기 저축과 재산을 청구할 수 있습니다. LLC로 조직하면 그 개인 책임을 피할 수 있습니다. 그림에서 부채(빨간색)는 유한 책임의 방패(파란색)가 막지 않으면 소유주에게 닿습니다.</li>
        <li>기업이 주식회사가 되면 소유주는 결정에 대한 통제권을 <b>주주</b>와 선출된 <b>이사회</b>에 넘깁니다. 주식회사는 보통 자금 조달 가능성이 가장 크고 성장할 여지가 가장 많으며, 이익을 통제하고 부채에 책임을 지는 것은 개별 소유주가 아니라 회사 자체입니다.</li>
      </ul>
      <p>개인 사업체, 합명 회사, LLC의 소유주는 기업의 이익에서 소득을 얻고, 그만큼 위험도 떠안습니다.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "누가 책임을 지는가",
  },
  {
    kicker: '1.7', title: "역할과 부서", sub: "모든 역할을 맡는 데서 조직도로",
    body: `
      <p class="lede"><b>개인 사업체 소유주</b>는 사업의 모든 부분에 일차적 책임을 지고 여러 역할을 맡을 수 있습니다. ${M.HATS.join(', ')}. <b>동업자</b>는 그 책임을 나누며 역시 여러 역할을 맡는데, 보통 각자의 강점과 관심사에 따라 나눕니다.</p>
      <p>기업이 커지면 특정 기술을 가진 직원이 더 필요해지고, 많은 기업이 역할을 <b>전문 부서</b>(또는 팀)로 조직합니다. CEO 같은 <b>경영진</b>은 전체 비전, 운영, 전략, 성과를 책임지고, <b>관리자</b>는 부서를 이끌며 경영진에게 보고하며, 주식회사에서는 경영진이 이사회와 주주에게 보고합니다. 부서는 각자의 기능 영역에서 전문성을 키워 기업이 고객의 필요를 효율적이고 효과적으로 채우도록 돕습니다.</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>좀 더 정확히 말하면, 영업과 마케팅은 고객을 끌어들이고 붙잡고, 연구개발은 고객의 필요를 더 잘 채우려 혁신하며, 운영은 재화를 만들거나 서비스를 개발하고 고객에게 전달하는 기술적 과정을 맡고, 회계는 재무 건전성을 점검하며, 재무는 성과를 높일 전략을 권고하고, 인사는 인력이 제품을 만들고, 마케팅하고, 판매하고, 돈을 관리할 지식, 기술, 능력을 갖추도록 합니다.</p>
      <p>기업은 효율을 높이거나 비용을 줄일 가능성이 클 때, 예를 들어 알맞은 기술을 가진 직원이 없거나 자체 인건비가 높을 때 어떤 기능을 다른 기업에 <b>외주</b>를 줄 수 있습니다. ${K}는 ${M.OUTSOURCE}을 외주로 맡깁니다.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "조직이 자라다",
  },
  {
    kicker: '1.8', title: "생산 공정", sub: "수공 생산 또는 대량 생산",
    body: `
      <p class="lede">기업은 재화와 서비스를 생산하고 유통하는 공정을 마련합니다. 재화를 만드는 기업은 크게 두 종류 가운데 고릅니다.</p>
      <ul>
        <li><b>수공(장인) 공정</b>은 숙련된 노동과 세심한 주의가 필요합니다.</li>
        <li><b>대량 생산 공정</b>은 보통 기술, 조립 라인, 기계를 써서 더 많은 양의 재화를 만듭니다.</li>
      </ul>
      <p>그림은 ${K}를 위해 둘을 나란히 놓습니다(가상의 수치, 한 달 근무일 ${M.DAYS}일 기준).</p>
      ${makeTable}
      <p>공정을 고를 때 기업은 고객의 우선순위(품질, 가격, 맞춤 제작), 자신의 핵심 역량, 경쟁 환경을 저울질합니다. 이름을 새긴 하나뿐인 선물을 원하는 고객은 수공 병에 ${$(M.MAKE[0].cost)} 이상을 낼 수 있고, 온라인에서 가격을 비교하는 학생은 대량 생산이 가능하게 하는 ${$(M.VAL.price)} 병, 곧 병당 ${$(M.MAKE[1].cost)}에 만드는 병을 원합니다.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "수공 생산과 대량 생산",
  },
  {
    kicker: '1.8', title: "공급망", sub: "원자재에서 고객까지",
    body: `
      <p class="lede"><b>공급망</b>은 원자재를 확보하는 일부터 최종 고객에게 전달하는 일까지, 제품을 생산하고 유통하는 데 관여하는 모든 사람을 잇습니다. 지역, 광역, 전 세계가 될 수 있습니다.</p>
      <p><b>재화</b>의 경우 원자재와 부품(컴퓨터 칩, 또는 Kestrel의 강철과 뚜껑 같은 것)을 확보해 제조 시설로 옮기고, 그곳에서 노동자와 장비가 완제품으로 만듭니다. 완제품은 창고로, 그다음 유통 센터나 소매점으로, 그다음 고객에게 갑니다. 그림의 주문은 ${M.TRANSIT}일이 걸립니다(가상). <b>서비스</b>의 경우 기업은 직접 또는 가상으로 서비스를 제공하는 데 필요한 직원, 자원, 전달 체계를 확보합니다.</p>
      <p>공급업자를 고를 때 기업은 비용, 품질, 효율, 편의, 위험을 저울질합니다. 자연재해, 정치적 불안정, 자원 부족, 생산 오류, 공급업자의 평판은 납품을 늦추거나 비용을 올려 경쟁 우위와 이익을 위협할 수 있습니다. 그림에서는 ${M.DELAY.what}, ${M.DELAY.days}일이 늘어납니다.</p>
      ${supplierTable}
      <p>기업의 경쟁 우위 전략이 공급망을 만듭니다.</p>
      <ul>
        <li><b>낮은 가격</b>: 대량 생산과 비용을 줄이도록 짠 공급망으로, 더 싼 자원과 더 효율적인 공정을 씁니다. 일부 기업은 <b>규모를 키워</b>, 매출이 비용보다 더 많이 늘도록 더 큰 용량이나 더 효율적인 새 공급망을 만듭니다. Kestrel의 새 라인은 비용이 ${$(SA.cost - SB.cost)} 늘 때 매출을 ${$(SB.rev)}에서 ${$(SA.rev)}로(${$(SA.rev - SB.rev)} 증가) 키웁니다.</li>
        <li><b>높은 품질</b>: 수공 생산이든 대량 생산이든 공급업자 B의 더 낮은 불량률처럼 품질 높은 자원과 생산 방법.</li>
        <li><b>진입 장벽</b>: 공급업자가 경쟁자에게 부품을 팔 수 없거나, 소매업자가 경쟁 제품을 들여놓을 수 없는 것 같은 독점 계약이나 제한 계약.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "재화의 공급망",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Business Canvas Project의 여섯 가지 구성 요소. 이 과정의 1~4단원이 단원마다 이를 채웁니다.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "1단원의 산출물, 각각 해당 구성 요소에 놓임.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "기업이 상대하지 않기로 한 잠재 고객, 각자 자기 문제가 있음.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "기업이 고른 고객: 이들의 문제가 제품이 푸는 문제입니다.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `${M.CO}의 제품: 새지 않는 단열 물병(가상).`, facts: () => [['price', $(M.VAL.price)], ["생산비", $(M.VAL.cost)]] },
  buyer: { text: "고객은 사고, 소비자는 씁니다. 여기서는 서로 다른 사람입니다.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "병 하나를 생산하는 데 기업이 쓰는 비용.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "확보한 가치: 생산비를 넘는 가격 부분.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "고객이 낸 값 위에서 얻는 가치.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "병당 달러, 비용, 가격, 가치에 눈금 표시.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "딸기 한 팩의 가격, 한 칸에 1달러(가상).", facts: () => [] },
  sellers: { text: "판매자는 이익을 얻으려고 더 높은 가격을 바랍니다.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "구매자는 아끼려고 더 낮은 가격을 바랍니다.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "구매자와 판매자의 압력이 만나는 지배적인 시장 가격.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "경쟁이 가장 치열한 시장부터 가장 덜한 시장까지 네 곳.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "진입 장벽: 새 기업이 경쟁하기 어렵게 만드는 장애물.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "진입하려는 새 기업.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["진입자", m.entry], ["기업이 이기는 방법", m.how]]; } },
  firm: { text: `${M.CO}, 사업 환경 속에서(가상).`, facts: () => [] },
  factors: { text: "여섯 가지 PESTEL 요인, 각각 사업 바깥에서 오는 힘.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "기회" : "위협"]]; } },
  push: { text: "요인이 미는 힘: 파란색은 기회, 빨간색은 위협.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "농장에서 식탁으로 레스토랑의 두 도시에 대한 PESTEL 평가, −2에서 +2까지(가상).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "각 도시의 여섯 가지 평가를 더한 값.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "첫 판매 전에 출시에 필요한 것: 재무, 물적, 인적 자원.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `병 하나를 팔 때마다 출시 비용을 메우는 데 ${$(M.MARGIN)}이 남습니다.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["벌어들임", $(c.units * M.MARGIN)]]; } },
  gap: { text: "차이: 매출이 비용을 메우면 이익, 메우지 못하면 부족액.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "디자인 사고 과정: 문제를 검증하고, 해결책을 개발하고, MVP로 검증하고, 근거가 그렇게 말하면 다시 한 바퀴 돕니다.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "과정을 거쳐 가는 아이디어.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "각 검증의 결과를 가설이 요구한 비율과 비교(가상).", facts: () => [['problem', `${M.INTERVIEW.n}명 중 ${M.INTERVIEW.yes}명(${pc(M.share(M.INTERVIEW))}), 기준 ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.n}명 중 ${M.MVP.yes}명(${pc(M.share(M.MVP))}), 기준 ${pc(M.MVP.bar)}`]] },
  values: { text: "핵심 가치: 행동을 이끄는 신념과 원칙.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "핵심 역량: 기업이 경쟁자보다 앞서게 하는 능력. 파란색: Kestrel 자신의 역량.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "기업이 저울질하는 기회.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["활용하는 역량", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "어떤 역량도 해당 없음"]]; } },
  pointer: { text: "선택: 기업이 가장 잘하는 일을 활용하는 기회를 좇는다.", facts: () => [] },
  revenue: { text: "한 해 동안의 매출(가상).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "한 해 동안의 비용(가상).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "비용을 넘는 수입: 소유주의 이익, 또는 법에 따라 다시 투자되는 비영리 단체의 잉여금.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, ${o.to}로`]) },
  firm2: { text: `${M.CO}, 불량 배치에 직면(가상).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["리콜 비용", $(M.RECALL)]] },
  internal: { text: "내부 이해관계자: 기업의 운영, 결정, 결과에 직접 관련됨.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "외부 이해관계자: 기업 밖에서 그 결정에 이해가 걸림.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "각 대응이 이해관계자 집단별로 주는 이익이나 해: 판단, −3에서 +3까지.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "이해관계자 전체의 합계: 이 방식에서는 총이익이 가장 크거나 총피해가 가장 작은 쪽이 이깁니다.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "기업 조직의 네 가지 주요 형태.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "소유주: 개인 사업체 소유주 한 명, 동업자들, LLC 구성원, 또는 많은 주주.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "유한 책임: 부채는 소유주가 아니라 기업이 책임짐(LLC와 주식회사).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "유한 책임" : "개인적으로 책임짐"]) },
  funding: { text: "자금 조달 가능성: 주식회사가 가장 큼(예시 높이).", facts: () => [] },
  debt: { text: "기업이 지고 있는 부채와 채권자의 청구가 미치는 범위.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["소유주에게 미침", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "개인 사업체 소유주는 모든 역할을 맡습니다.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "경영진: CEO가 이사회와 주주에게 책임을 짐.", facts: () => [] },
  depts: { text: "전문 부서, 각각 경영진에게 보고하는 관리자가 이끎.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "효율이나 비용 절감을 위해 다른 기업에 넘긴 기능.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "수공 공정: 숙련된 노동과 세심한 주의(가상의 수치).", facts: () => [["하루", `${M.MAKE[0].per}`], ["병당 비용", $(M.MAKE[0].cost)]] },
  line: { text: "대량 생산: 기술, 조립 라인, 기계(가상의 수치).", facts: () => [["하루", M.MAKE[1].per.toLocaleString('en-US')], ["병당 비용", $(M.MAKE[1].cost)]] },
  stations: { text: "재화의 공급망, 원자재에서 고객까지(가상의 일수).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "공급망을 따라 이동하는 주문.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `차질 발생: ${M.TRANSIT + M.DELAY.days}일` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "공급망 위험: 지연과 비용.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
