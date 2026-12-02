// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APR 6%일 때의 APY", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["72의 법칙", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["개설 최소 금액", ...M.VEH.map(v => money(v.min))],
  ["월 수수료", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "언제든 인출 가능", "언제든 인출 가능, 수표 일부 가능", `${M.VEH[2].lock}개월 동안 묶임, 중도 인출 시 위약금`],
  [`${money(M.VEH_BIG)}의 1년 이자`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`${money(M.VEH_SMALL)}의 1년 이자`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `${money(M.KIND_PRINC)}의 첫해 이자`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["FICO 점수", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["제시되는 APR", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "월 상환액", "총 이자"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "첫 상환액", "다 갚는 데 걸리는 개월 수", "총 이자"], [
  [`최소 상환액(${pc(C.minPct, 0)}, 최소 ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months}(${Math.floor(M.CARD_MIN.months / 12)}년 ${M.CARD_MIN.months % 12}개월)`, m2(M.CARD_MIN.interest)],
  [`매달 ${money(C.fixed)}`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "계약금", 'borrowed', 'APR', "월 상환액", "총 이자"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "3장", title: "개인의 저축과 대출", sub: "받는 이자, 내는 이자",
    body: `
      <p class="lede">이자는 시간에 따른 돈의 값입니다. 저축하는 사람은 이자를 받고, 돈을 빌린 사람은 이자를 냅니다. 같은 계산이 양쪽으로 작동합니다.</p>
      <p>그림은 월 ${money(M.OPEN.d)}를 연 ${pc(M.OPEN.apr, 0)} 이자를 주는 계좌에 매달 복리로 ${M.OPEN.years}년 동안 넣습니다. 예금은 모두 ${money(M.OPEN_IN)}입니다(파랑). 잔액은 ${money(M.OPEN_END)}에 이르고, 나머지 ${money(M.OPEN_INT)}는 이자(빨강)이며 대부분은 앞서 받은 이자에 붙은 이자입니다.</p>
      <p>뒤집어 보면 연 ${pc(C.apr, 0)}인 신용카드 잔액도 같은 방식으로 돈을 빌린 사람에게 불리하게 불어납니다. ${money(C.B)}에 최소 금액만 내면 ${Math.floor(M.CARD_MIN.months / 12)}년이 걸리고 이자로 ${money(M.CARD_MIN.interest)}를 냅니다.</p>
      <p>이 장은 소비자를 따라 금융 체계를 둘러봅니다. 먼저 얼마를 저축하고 어디에 둘지 고르는 <b>저축자</b>로, 그다음 대출을 고르고 신용을 쌓고 빚을 관리하는 <b>차입자</b>로 따라갑니다.</p>
      <p>AP Business with Personal Finance의 3단원 1부입니다. 3단원 1부와 2부를 합치면 객관식 영역의 25–35%이고, 개인 재무 서술형 문제는 한 가계의 숫자를 읽고 그 가계가 목표에 이르는 방법을 제안하라고 요구합니다.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "예금과 그에 붙는 이자",
  },
  {
    kicker: '3.1', title: "사람들은 왜 저축할까", sub: "소득, 지출, 목표",
    body: `
      <p class="lede">대부분의 소비자는 기업, 비영리 단체, 정부 같은 조직에서 일해 <b>소득을 얻습니다</b>. 자영업, 임대 부동산, 정부 지원 프로그램, 투자, 퇴직 계좌에서 소득을 얻는 사람도 있습니다.</p>
      <p>소득은 문제, 필요, 욕구를 채워 주는 제품을 사는 데 쓰이고, 쓰지 않은 것은 <b>저축</b>할 수 있습니다. 그림은 가상의 한 달 실수령액 ${money(P.net)}를 나눕니다. ${money(P.spend)}를 쓰고 ${money(M.SAVE)}를 저축하며, 이는 ${pc(M.SAVE_RATE, 0)}입니다.</p>
      <p>사람들이 저축하는 이유는 다음과 같습니다.</p>
      <ul>
        <li><b>앞으로의 큰 구매</b>: 자동차, 집, 대학 등록금</li>
        <li><b>비상 상황</b>: 실직, 병, 자동차 수리</li>
        <li><b>은퇴</b>: 일을 그만둔 뒤의 소득원</li>
      </ul>
      <p>${money(M.SAVE)}는 매달 세 곳에 나뉩니다. ${P.goals.map(([n, a]) => `${money(a)}에서 ${n}(으)로`).join(', ')}. ${P.months}개월 뒤에는 ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}가 됩니다.</p>
      <p>목표를 정해 저축하는 것이 남는 돈을 저축하는 것보다 쉽습니다. 목표는 금액, 날짜, 계속할 이유를 정해 줍니다.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "한 달 월급과 세 가지 목표",
  },
  {
    kicker: '3.1', title: "단리와 복리", sub: "저축은 이자를 낳는 자산이 된다",
    body: `
      <p class="lede">저축한 돈은 개인의 <b>자산</b>이며 <b>이자</b>를 낳을 수 있습니다. 이자는 돈을 쓰는 대가로 은행이나 신용협동조합이 주는 돈으로, 현재 또는 미래의 소득원입니다.</p>
      <p>저축하는 사람이 받는 이자는 <b>이자율</b>, <b>저축한 금액</b>, <b>저축 상품의 종류</b>(이 장의 뒷부분), 이자율을 오르내리게 하는 <b>경제 상황</b>에 따라 달라집니다.</p>
      <p><b>단리</b>는 원금에만 붙는 이자입니다. ${money(S.P)}에 ${pc(S.r, 0)}이면 해마다 ${money(S.P * S.r)}이고, ${S.years}년 뒤에는 ${money(M.SI_SIMPLE)}입니다.</p>
      <p><b>복리</b>는 이미 받은 이자까지 포함한 전체 잔액에 붙는 이자입니다. 첫해에 ${money(S.P)}는 ${money(S.P * S.r)}를 벌어 ${m2(M.SI_Y1)}가 되고, 둘째 해에는 ${m2(M.SI_Y1 * S.r)}를 벌어 ${m2(M.SI_Y2)}가 됩니다. ${S.years}년 뒤에는 다음과 같습니다.</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>일반적으로 <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>이며, <i>P</i>는 원금, <i>r</i>은 연 이율, <i>n</i>은 1년에 이자가 복리로 계산되는 횟수, <i>t</i>는 햇수입니다. 빨간 띠는 이자에 붙은 이자로, ${S.years}년째에는 ${m2(M.SI_COMP - M.SI_SIMPLE)}입니다. 시간이 대부분의 일을 하기 때문에 일찍 시작하는 것이 중요합니다.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "단리와 복리의 비교",
  },
  {
    kicker: '3.1', title: "APR, APY, 그리고 시간", sub: "이자가 얼마나 자주 복리가 되는지, 돈이 두 배가 되는 데 걸리는 시간",
    body: `
      <p class="lede">계좌의 이율은 두 가지로 말할 수 있습니다. <b>APR</b>(연 이율)은 복리를 계산하기 전의 연간 이율입니다. <b>APY</b>(연 수익률)는 복리를 포함해 잔액이 1년 동안 실제로 버는 비율입니다.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>같은 APR이라도 이자가 더 자주 복리로 계산될수록 APY가 높아집니다. 저축 계좌와 CD(정기예금증서)는 APY를 내걸어 상품을 곧바로 비교할 수 있게 하고, 대출과 신용카드는 APR로 말합니다.</p>
      <p><b>72의 법칙</b>은 돈이 두 배가 되는 데 걸리는 시간을 어림합니다. 72를 연 이율(퍼센트)로 나눕니다. 그림은 ${money(S.P)}를 세 가지 이율로 불립니다.</p>
      ${dblTable}
      <p>이율을 두 배로 하면 두 배가 되는 시간은 대략 절반이 됩니다. 평생 일하는 동안에는 그 차이가 큽니다. ${pc(M.DBL[1], 0)}에서는 ${4 * M.DBL72[1]}년 동안 돈이 약 4번 두 배가 되어 처음의 16배가 되고, ${pc(M.DBL[0], 0)}에서는 2번뿐입니다.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "3, 6, 9퍼센트에서 두 배가 되기",
  },
  {
    kicker: '3.1', title: "저축을 북돋우는 제도", sub: "자동 저축 계획, 퇴직연금, 건강저축계좌",
    body: `
      <p class="lede">제도를 이용하면 저축이 더 쉬워지거나 더 저렴해집니다.</p>
      <ul>
        <li><b>자동 저축 계획</b>은 소득을 쓰기 전에 급여를 받을 때마다 정해진 금액을 저축으로 옮깁니다.</li>
        <li>고용주의 401(k)나 IRA 같은 <b>퇴직 저축 계획</b>은 은퇴를 위해 저축할 때 세금을 아낄 수 있게 해 줍니다. 많은 고용주가 <b>매칭 납입금</b>을 더해 줍니다.</li>
        <li><b>건강저축계좌</b>(HSA)는 건강 관련 비용을 위해 따로 모아 둔 돈에 대해 세금을 아낄 수 있게 해 줍니다.</li>
      </ul>
      <p>가상의 예로, 한 직장인이 급여를 받을 때마다 ${money(I.contrib)}를 세전 퇴직 저축 계획에 넣습니다. 그 ${money(I.contrib)}에는 ${pc(I.tax, 0)}의 소득세가 붙지 않으므로 실수령액은 ${money(M.INC_TAKE)}만 줄어듭니다. ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}입니다.</p>
      <p>고용주는 납입금의 ${pc(I.match, 0)}인 ${money(M.INC_MATCH)}를 매칭해 줍니다. 그래서 실수령액 ${money(M.INC_TAKE)}를 포기하고 ${money(M.INC_TOTAL)}가 저축됩니다. 포기한 1달러당 거의 ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)}달러가 저축되는 셈입니다.</p>
      <p>받지 않은 매칭은 테이블 위에 두고 온 돈이며, 그래서 예산에 여유가 조금이라도 있는 가계는 보통 매칭을 전부 받을 만큼은 납입합니다.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "$200 납입",
  },
  {
    kicker: '3.1', title: "저축을 가로막는 것", sub: "소득, 지출, 그리고 마음",
    body: `
      <p class="lede">저축을 가로막는 것 중 일부는 돈과 관련이 있습니다. <b>불규칙한 소득</b>(계절 일, 긱 워크, 수수료 수입)이나 소득을 넘는 <b>반복되는 지출</b>은 저축할 돈을 남기지 않습니다.</p>
      <p>심리적인 것도 있습니다.</p>
      <ul>
        <li><b>즉각적인 만족</b>: 지금의 보상이 나중의 더 큰 보상보다 크게 느껴집니다.</li>
        <li><b>충동구매</b>: 계획에 없던 구매가 계획을 밀어냅니다.</li>
        <li><b>생활수준 인플레이션</b>: 소득이 오르면 지출도 올라서 임금 인상이 저축이 되지 못합니다.</li>
      </ul>
      <p>그림은 연 ${money(L.inc0)}를 벌고 해마다 ${pc(L.g, 0)}씩 임금이 오르는 가상의 직장인을 따라갑니다. 지출은 ${money(L.spend0)}에서 시작합니다. 지출이 소득과 같은 속도로 늘면(빨강) 첫해에 ${money(L.inc0 - L.spend0)}를 저축하고 ${L.years}년 동안 ${money(M.LIFE_SAVED_A)}를 저축합니다. 지출을 물가 상승 속도쯤인 ${pc(L.held, 0)} 증가로 묶어 두면(파랑) 임금 인상분의 대부분을 저축해 같은 ${L.years}년 동안 ${money(M.LIFE_SAVED_B)}가 됩니다.</p>
      <p>저축을 자동화하고, 목표를 세우고, 계획에 없던 구매 전에 기다리는 것은 모두 이런 힘에 맞서는 방법입니다.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "생활수준 인플레이션",
  },
  {
    kicker: '3.1', title: "PESTEL 요인과 저축", sub: "경제, 인플레이션, 세금, 법",
    body: `
      <p class="lede">가계 밖의 요인은 저축의 가치와 저축하기 어려운 정도를 모두 바꿉니다.</p>
      <p><b>경제.</b> 경제의 안정성과 성과는 소득과 생활비에 영향을 줍니다. 경기가 약하면 소득을 잃을 수 있고, 강하면 생활비가 오를 수 있습니다. 어느 쪽이든 필수 지출을 하고 나면 저축할 돈이 줄어듭니다.</p>
      <p>재화와 서비스의 가격이 오르는 <b>인플레이션</b>은 저축의 <b>구매력</b>을 갉아먹습니다. 같은 달러로 나중에는 덜 살 수 있습니다. 그림은 물가가 해마다 ${pc(F.infl, 0)} 오르는 동안 이율 ${pc(F.rate, 0)}의 계좌에 ${money(F.P)}를 둡니다. ${F.years}년 뒤 잔액은 ${money(M.INF_NOM)}이지만(파랑) 오늘의 ${money(M.INF_REAL)}로 살 수 있는 만큼만 살 수 있습니다(빨강). 예상되는 손실은 저축 의욕을 꺾거나 저축하는 사람을 이율이 더 높은 상품으로 이끌 수 있습니다.</p>
      <p><b>정치.</b> 정부의 세금 정책은 저축을 북돋울 수 있습니다. 개인은 은퇴, 의료, 보육 등을 위해 지정된 계좌에 넣은 돈을 과세 소득에서 뺄 수 있습니다.</p>
      <p><b>법.</b> 정부 기관은 소비자를 보호하고 금융 기관을 안정적으로 유지하기 위해 상업은행과 신용협동조합 같은 금융 기관을 규제합니다. FDIC는 은행의 예금을, NCUA는 신용협동조합의 예금을 보장하고, 소비자금융보호국(Consumer Financial Protection Bureau)은 소비자 금융법을 집행합니다.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "달러와 그것으로 살 수 있는 것",
  },
  {
    kicker: '3.1', title: "저축 계획", sub: "얼마를, 무엇을 위해, 언제까지",
    body: `
      <p class="lede">소비자가 얼마나 저축하는지는 개인적, 재정적 <b>목표</b>와 현재의 <b>소득과 지출</b>에 달려 있습니다. 목표가 분명하고 걸림돌이 적은 사람은 더 많이 저축하는 경향이 있습니다.</p>
      <p>계획은 목표를 월 금액으로 바꿉니다. 한 가상의 저축자가 ${G.months}개월 뒤 자동차 계약금 ${money(G.amt)}를 원하고, 월 복리로 APR ${pc(G.apr, 0)}를 주는 계좌를 씁니다. 한 달 이자가 ${pc(G.apr, 0)} ÷ 12이므로 매달 예금액은</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>예금 합계는 ${m2(M.GOAL_IN)}(파랑)이고, 이자가 ${m2(M.GOAL_INT)}(빨강)을 더합니다. 이자가 없다면 한 달에 ${m2(G.amt / G.months)}가 필요합니다. 기간이 짧으면 이자가 할 일이 거의 없어서, 단기 목표의 대부분은 저축하는 사람 자신의 예금입니다.</p>
      <p>보통 <b>비상금</b>이 먼저입니다. 흔한 경험칙은 필수 지출 ${M.EMERG.lo}개월에서 ${M.EMERG.hi}개월 치입니다. 필수 지출이 한 달에 ${money(M.EMERG.essentials)}이면 ${money(M.EMERG.lo * M.EMERG.essentials)}에서 ${money(M.EMERG.hi * M.EMERG.essentials)}이며, 빠르고 안전하게 꺼낼 수 있는 곳에 둡니다.</p>
      <p>그다음 계획은 예산을 확인합니다. 지출을 빼고 남은 소득에서 매달 ${m2(M.GOAL_DEP)}를 낼 수 있을까요? 그럴 수 없다면 목표 금액, 날짜, 또는 지출을 바꿔야 합니다.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "목표를 향한 예금",
  },
  {
    kicker: '3.1', title: "저축 상품", sub: "저축 계좌, 머니마켓 계좌, CD",
    body: `
      <p class="lede">소비자는 저축하는 금액, 목표, 기간, PESTEL 요인, 은행과 신용협동조합이 제공하는 <b>저축 상품</b>의 장단점에 따라 저축을 어떻게, 어디에 둘지 고릅니다.</p>
      <ul>
        <li><b>저축 계좌</b>는 보통 이자를 주는 예금 계좌입니다. 월 수수료가 있을 수 있습니다.</li>
        <li><b>머니마켓 계좌</b>는 비슷하지만 최소 예치금이 더 크고, 월 수수료가 더 높고, 이율이 더 높으며, 현금을 꺼내기 더 쉬울 수 있습니다.</li>
        <li><b>정기예금증서</b>(CD)는 보통 셋 중 이율이 가장 높고 월 수수료가 없지만, 돈이 정해진 기간(대개 1개월에서 5년) 동안 묶이고 최소 예치금이 큰 것이 보통입니다.</li>
      </ul>
      <p>한 은행의 가상의 조건입니다.</p>
      ${vehTable}
      <p>맞바꿈: 이자가 높을수록 최소 금액이 높거나 인출이 불편합니다. ${money(M.VEH_BIG)}이면 CD가 가장 많이 법니다. ${money(M.VEH_SMALL)}는 머니마켓의 최소 금액에 못 미쳐 수수료가 이자를 넘으므로, 돈을 묶어 둘 수 없다면 저축 계좌가 이깁니다.</p>
      <p>소비자는 위험, 위치, 편의, 평판도 따집니다. 셋 모두 <b>연방 보험</b>이 적용됩니다. 은행이 망해도 예금자는 예금자 1인당, 은행당, 소유 범주당 ${money(M.FDIC.limit)}까지 예금을 잃지 않습니다. 한 은행에 한 명의 이름으로 ${money(M.FDIC.bal)}를 둔 사람은 ${money(M.FDIC_OVER)}가 보장되지 않습니다.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "1년 이자에서 수수료를 뺀 값",
  },
  {
    kicker: '3.1', title: "입출금 계좌, 결제 앱, 암호화폐", sub: "나머지 돈이 있는 곳",
    body: `
      <p class="lede">저축하지 않은 돈은 <b>현금</b>으로 들고 있거나, 역시 연방 보험이 적용되는 예금 계좌인 <b>입출금 계좌</b>에 둘 수 있습니다.</p>
      <p>입출금 계좌는 잦은 거래, 곧 입금, 출금, 체크카드 구매, 결제를 위해 만들어집니다. 이자가 거의 없거나 아예 없고, 월 관리 수수료나 잔액보다 많이 쓸 때 붙는 <b>초과 인출 수수료</b> 같은 수수료가 있을 수 있습니다. 소비자는 수수료, 접근성(ATM, 온라인 뱅킹), 일상 지출의 편리함을 보고 고릅니다.</p>
      <p>저축을 다음에 두는 사람도 있습니다.</p>
      <ul>
        <li><b>모바일 결제 계정</b>: 돈을 쓰기 쉽게 해 줍니다.</li>
        <li><b>암호화폐 계정</b>: 사용자는 자산으로서 가치가 오르기를 바라지만 가격이 크게 떨어질 수도 있습니다.</li>
      </ul>
      <p>보험에 가입된 금융 기관이 제공하는 경우가 아니면 이것들은 <b>연방 보험이 적용되지 않고</b> 보통 이자도 주지 않습니다.</p>
      <p>그림은 돈이 있을 수 있는 곳을 얼마나 쉽게 꺼낼 수 있는지와 이자를 얼마나 주는지로 그립니다. 파랑은 보험 적용, 빨강은 미적용입니다. 두 면에서 모두 최고인 상품은 없습니다. 접근하기 쉬울수록 이자는 낮습니다. 가계는 보통 돈을 나눠 둡니다. 쓰는 돈은 입출금 계좌에, 비상금은 저축 계좌에, 당분간 필요 없는 돈은 CD나 머니마켓 계좌에 둡니다.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "접근성과 이자의 대비",
  },
  {
    kicker: '3.2', title: "사람들이 돈을 빌리는 이유와 빌려주는 곳", sub: "은행, 신용협동조합, 그 밖의 대출 기관",
    body: `
      <p class="lede">소비자는 보통 지금의 소득과 저축보다 비싼 재화나 서비스, 곧 자동차, 집, 대학 등록금을 사려고 돈을 빌립니다. 비상 상황에 대처하거나, 물건을 살 때 저축을 그대로 지키려고, 또는 편리해서 빌리기도 합니다.</p>
      <p><b>상업은행</b>과 <b>신용협동조합</b>은 저축하는 사람들에게서 받은 예금으로 소비자, 기업, 비영리 단체, 정부에 돈을 빌려줍니다. 그림에서 예금은 저축하는 사람에게서 들어오고(파랑) 차입자에게 대출로 나갑니다(빨강). 차입자는 이자를 붙여 갚고, 은행은 저축하는 사람에게 더 낮은 이율을 주고 차액을 갖습니다.</p>
      <p>예금 ${money(M.BANK.amt)}를 대출해 주는 가상의 은행이 ${pc(M.BANK.dep, 0)}를 주고 ${pc(M.BANK.loan, 0)}를 받으면 저축하는 사람에게 해마다 ${money(M.BANK_PAYS)}를 주고 ${money(M.BANK_EARNS)}를 거둡니다. 차이 ${money(M.BANK_SPREAD)}는 비용, 갚지 못한 대출의 손실, 이익을 메웁니다.</p>
      <p>그 밖의 대출 기관은 다음과 같습니다.</p>
      <ul>
        <li><b>신용카드 회사</b></li>
        <li><b>소매점</b>: 매장 카드와 계산대에서의 할부</li>
        <li><b>주택담보대출 기관</b>: 집을 위한 대출</li>
        <li><b>대체 금융 서비스</b>: 페이데이 론, 수표 현금화 서비스, 즉시 세금 환급금은 높은 비용으로 돈을 앞당겨 줍니다.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "예금이 대출이 되다",
  },
  {
    kicker: '3.2', title: "담보 부채와 무담보 부채", sub: "채무, 이자, 담보",
    body: `
      <p class="lede">돈을 빌리면 개인의 <b>채무</b>, 곧 빚이 생깁니다. 대출은 이자를 붙여 갚아야 합니다.</p>
      <p>이자율과 상환 조건은 다음에 따라 다릅니다.</p>
      <ul>
        <li><b>대출 기관</b></li>
        <li><b>대출의 종류</b></li>
        <li><b>빌린 금액</b></li>
        <li>차입자의 <b>신용 이력</b></li>
      </ul>
      <p>자동차나 집처럼 <b>담보</b>가 될 수 있는 것을 위한 대출은 <b>담보 대출</b>입니다. 차입자가 갚지 않으면 대출 기관이 자동차나 집을 가져갈 수 있습니다. 대출 기관의 위험이 낮아서 담보 대출은 보통 <b>무담보</b>인 일반 소비자 대출보다 이율이 낮습니다.</p>
      <p>신용이 좋은 한 차입자의 가상의 APR입니다.</p>
      ${kindTable}
      <p>같은 ${money(M.KIND_PRINC)}가 주택담보대출이면 1년에 ${money(M.kindInt(M.KINDS[0][1]))}가 들고 신용카드 잔액이면 ${money(M.kindInt(M.KINDS[3][1]))}가 듭니다. 이 차이 때문에 큰 구매를 카드로 결제하고 잔액을 끌고 가는 것은 돈을 빌리는 가장 비싼 방법 중 하나입니다.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "대출 종류별 APR",
  },
  {
    kicker: '3.2', title: "소비자 보호", sub: "명확한 조건, 공정한 추심, 평등한 접근",
    body: `
      <p class="lede">소비자 보호법은 대출 기관이 신용의 조건을 명확하고 분명하게 밝히도록 요구하고, 빚을 어떻게 걷는지를 규율하며, 차별적인 대출을 금지합니다.</p>
      <ul>
        <li><b>진실 대출법(Truth in Lending Act)</b>(1968)은 대출 기관이 차입자가 서명하기 전에 신용의 비용을 표준 상자에 공개하도록 요구합니다. ${money(LN.P)}를 연 ${pc(LN.apr, 0)}로 ${LN.n}개월 빌리는 가상의 자동차 대출에서 그림이 이를 보여 줍니다. <b>APR</b> ${pc(LN.apr, 2)}, <b>금융 비용</b> ${m2(M.LOAN_INT)}, <b>대출 원금</b> ${m2(LN.P)}, <b>총 상환액</b> ${m2(M.LOAN_TOTAL)}입니다.</li>
        <li><b>공정 채권 추심법(Fair Debt Collection Practices Act)</b>(1977)은 채권 추심원이 할 수 있는 일을 제한합니다. 괴롭힘, 협박, 거짓 진술은 안 되고, 부적절한 시간에 전화해서도 안 됩니다.</li>
        <li><b>평등 신용 기회법(Equal Credit Opportunity Act)</b>(1974, 1976년에 확대)은 대출 기관이 인종, 피부색, 종교, 출신 국가, 성별, 결혼 여부, 나이, 또는 소득이 공적 부조에서 나온다는 이유로 차별하는 것을 금지합니다.</li>
      </ul>
      <p>이런 공개 덕분에 대출 조건을 비교할 수 있습니다. 금액이 같은 두 대출은 수수료와 조건이 어떻든 APR과 금융 비용으로 나란히 비교할 수 있습니다.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "대출 진실 공개 상자",
  },
  {
    kicker: '3.2', title: "신용도", sub: "대출 기관이 채무 불이행 위험을 판단하는 방법",
    body: `
      <p class="lede">대출 기관은 차입자가 <b>채무 불이행</b>, 곧 대출을 갚지 않을 위험을 안습니다. 그래서 대출 기관은 위험이 낮은 사람, 곧 기존 빚이 적고, 소득과 저축이 많고, 제때 대출을 갚아 온 사람에게 빌려주기를 선호합니다.</p>
      <p>차입자의 <b>신용도</b>를 판단하려고 대출 기관은 소득, 저축, 기존 빚에 관한 정보를 모으고, 과거의 신용 이용 기록인 차입자의 <b>신용 보고서</b>를 읽습니다.</p>
      <p>한 가지 지표는 <b>부채 대비 소득 비율</b>입니다. 월 부채 상환액을 세전 월 소득으로 나눈 것입니다. 한 달 소득이 ${money(M.DTI.gross)}이고 빚 상환으로 한 달에 ${money(M.DTI.debt)}를 내는 차입자의 비율은 ${pc(M.DTI_R, 0)}입니다. 비율이 낮을수록 새 상환 부담을 질 여유가 많습니다.</p>
      <p>위험이 더 높은 차입자에게도 기꺼이 빌려주는 대출 기관은 더 높은 이율을 매깁니다. 그림은 FICO 점수 구간별 가상의 자동차 대출 이율을 보여 줍니다.</p>
      ${tierTable}
      <p>대체 금융 서비스는 가장 위험한 차입자에게 가장 높은 비용으로 빌려줍니다. ${M.PAYDAY.days}일 동안 ${money(M.PAYDAY.per)}를 빌릴 때마다 수수료 ${money(M.PAYDAY.fee)}인 페이데이 론의 APR은 ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}입니다.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "더 좋은 점수, 더 낮은 이율",
  },
  {
    kicker: '3.2', title: "신용 보고서와 점수", sub: "신용평가 기관이 기록하는 것과 그것을 보는 사람",
    body: `
      <p class="lede"><b>신용평가 기관</b>(신용 조회 기관)은 신용 보고서를 만듭니다. 전국 규모의 세 기관은 Equifax, Experian, TransUnion입니다.</p>
      <p>이들은 소비자가 금융 기관과 거래할 때마다 정보를 모읍니다. 계좌를 열고, 은행 대출을 받고, 신용카드를 신청하고, 납부하는(또는 연체하는) 때입니다. 보고서에는 소비자의 계좌, 잔액, 한도, 납부 이력, 최근의 신용 신청이 실립니다.</p>
      <p>보고서는 소비자의 과거 신용 이용을 요약한 <b>신용점수</b>를 포함하거나 그 바탕이 됩니다. 가장 널리 쓰이는 FICO 점수는 300에서 850까지입니다. 다섯 요인에 대한 FICO의 일반적인 가중치는 다음과 같습니다.</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“부채 규모”에는 한도 대비 잔액인 <b>신용 이용률</b>이 포함됩니다. 한도 ${money(M.UTIL.limit)}에 잔액 ${money(M.UTIL.bal)}는 이용률 ${pc(M.UTIL_R, 0)}이며, 잔액을 갚아 내리면 비율이 낮아지고 점수가 오르는 경향이 있습니다.</p>
      <p>보고서는 잠재적인 <b>대출 기관</b>, <b>고용주</b>, <b>집주인</b>, <b>보험 회사</b>, <b>정부 기관</b>과 공유될 수 있습니다. 소비자는 AnnualCreditReport.com에서 각 신용평가 기관의 자신의 보고서를 최대 매주 한 번 무료로 받고 그 안의 오류를 이의 제기할 수 있습니다.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "FICO 점수를 이루는 것",
  },
  {
    kicker: '3.2', title: "대출 상환액", sub: "원리금 균등 상환과 빚의 무게",
    body: `
      <p class="lede"><b>원리금 균등 상환</b> 대출은 같은 금액의 월 상환액으로 갚습니다. 상환액마다 먼저 아직 갚지 못한 잔액에 대한 그달의 이자를 내고, 나머지가 원금을 갚습니다.</p>
      <div class="eq">상환액 = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p><i>P</i>는 빌린 금액, <i>i</i>는 APR ÷ 12, <i>n</i>은 개월 수입니다. ${money(LN.P)}를 연 ${pc(LN.apr, 0)}로 ${LN.n}개월 빌리면 상환액은 ${m2(M.LOAN_PAY)}입니다. 첫 달 이자는 ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}라서 ${m2(M.LOAN_FIRST.prin)}만 잔액을 줄이고, 마지막 상환에서는 이자가 ${m2(M.LOAN_LAST.int)}입니다. 차입자는 모두 ${m2(M.LOAN_TOTAL)}를 내며 그중 ${m2(M.LOAN_INT)}가 이자입니다.</p>
      <p><b>빚이 크고 이율이 높을수록 월 상환액이 높아집니다.</b> 대출이 두 배면 한 달에 ${m2(M.LOAN_X2)}이고, 같은 대출이 ${pc(M.LOAN_HI.apr, 0)}이면 ${m2(M.LOAN_HI.pay)}입니다. 기간이 길어지면 상환액은 낮아지지만 총이자는 높아집니다.</p>
      ${termTable}
      <p>많은 빚은 가계 재정을 해칩니다. 상환액이 저축하거나 다른 비용에 쓸 수 있었던 소득을 가져갑니다. 소득을 잃거나 상환액이 감당할 수 있는 수준을 넘으면 차입자는 갚기 어려울 수 있습니다.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "상환액과 잔액",
  },
  {
    kicker: '3.2', title: "신용카드", sub: "최소 상환액과 이율이 높은 빚 먼저 갚기",
    body: `
      <p class="lede">신용카드는 회전식 대출입니다. 카드 소지자는 한도까지 빌리고, 갚고, 다시 빌릴 수 있습니다. 납부 기한을 넘겨 안고 가는 잔액에는 보통 높은 무담보 이율로 이자가 붙습니다.</p>
      <p>카드는 <b>최소 상환액</b>만 요구합니다. 가상의 잔액 ${money(C.B)}, APR ${pc(C.apr, 0)}(월 ${pc(M.CARD_I, 0)}), 최소 상환액은 잔액의 ${pc(C.minPct, 0)} 또는 ${money(C.floor)} 중 큰 금액, 새 구매는 없다고 합시다.</p>
      ${cardTable}
      <p>첫 달 이자는 ${money(M.CARD_INT1)}이라서 최소 상환액 ${m2(M.CARD_M1)}의 대부분이 이자로 가고, 잔액이 줄면 최소 상환액도 줄어듭니다. 한 달에 ${money(C.fixed)}를 내면 ${M.CARD_FIX.months}개월 만에 다 갚고 이자 ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)}를 아낍니다.</p>
      <p>차입자는 높은 신용점수를 유지하고, 더 좋은 조건을 찾고, 신용카드 잔액 같은 <b>이자가 높은 빚을</b> <b>되도록 빨리 갚아서</b> 빚의 영향을 관리합니다. 빚이 여러 개이면 추가로 낼 돈을 이율이 가장 높은 것부터 얹는 방법(<b>눈사태</b> 방식)이 이자가 가장 적게 듭니다.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "최소 상환액과 한 달 $150의 비교",
  },
  {
    kicker: '3.2', title: "더 좋은 조건과 탈출구", sub: "신용점수, 계약금, 채무 구제",
    body: `
      <p class="lede">소비자는 <b>청구서를 제때 내고</b>, <b>기존 빚을 갚고</b>, <b>신용카드를 아껴 써서</b> 신용점수를 높일 수 있습니다.</p>
      <p>더 좋은 조건(더 낮은 이율과 수수료)은 더 좋은 점수, 여러 대출 기관의 <b>제안 비교</b>, 그리고 자동차나 집 같은 큰 구매의 <b>계약금</b>에서 나옵니다. 계약금은 가격의 일부로 내는 소득이나 저축이라, 빌리는 돈이 줄고 대출 기관의 위험도 줄어듭니다. ${M.CAR.n}개월 동안 ${money(M.CAR.price)}짜리 가상의 자동차입니다.</p>
      ${carTable}
      <p>더 좋은 점수는 이자 ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)}를 아끼고, 거기에 계약금 ${pc(M.CAR.down, 0)}를 더하면 ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)}를 더 아끼며 월 상환액도 ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} 줄어듭니다.</p>
      <p>감당할 수 없는 빚에는 결과가 따릅니다. 연체료, 추심, 떨어지는 점수, 자동차를 회수당하는 것 같은 재산 압류입니다. 차입자는 <b>채무 관리 지원</b>을 구할 수 있습니다. 예를 들어 비영리 신용 상담사가 월 상환액 하나로 묶어 주고, 때로는 이율도 낮춰 줍니다.</p>
      <p>마지막 수단으로 <b>파산</b>은 일부 빚을 없애고 나머지 빚에는 상환 계획을 세우는 법적 절차입니다. 제7장은 일부 자산을 팔고 남은 빚 대부분을 면제하며, 제13장은 3년에서 5년의 상환 계획을 세웁니다. 대부분의 학자금 대출과 양육비 같은 일부 빚은 보통 파산 후에도 남고, 파산 기록은 신용 보고서에 최대 10년까지 남을 수 있습니다.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "자동차의 비용",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `매달 ${money(M.OPEN.d)} 예금: 1년에 ${money(M.OPEN.d * 12)}. 막대 하나는 ${M.OPEN.step}년 구간이 끝날 때의 잔액이고, 파랑은 그 안의 예금입니다.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["지금까지 예금한 금액", money(M.openIn(y))]]; } },
  interest: { text: "이자: 예금과 이미 받은 이자에 붙습니다. 약 25년이 지나면 예금을 넘어섭니다.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["지금까지의 이자", money(M.openBal(y) - M.openIn(y))], [`${M.OPEN.years}년 후`, money(M.OPEN_INT)]]; } },
  balance: { text: `잔액: 예금에 이자를 더한 것, 월 복리 APR ${pc(M.OPEN.apr, 0)}.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`${M.OPEN.years}년 후`, money(M.OPEN_END)]]; } },
  pay: { text: "실수령액: 소득에서 세금과 그 밖의 공제를 뺀 나머지.", facts: () => [["한 달", money(P.net)]] },
  spend: { text: "필요와 욕구에 쓰는 지출. 쓰지 않은 것은 모두 저축할 수 있습니다.", facts: () => [["한 달", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "매달 월급에서 따로 떼어 세 가지 목표에 나눈 부분.", facts: () => [["한 달", money(M.SAVE)], ["실수령액 중 비율", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `${n} 목표를 향해 달마다 늘어나는 저축. 유리병은 1년 치 저축입니다.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["한 달", money(a)], ["지금까지 저축한 금액", money(a * m)], [`${P.months}개월 뒤`, money(a * P.months)]]; } }])),
  simple: { text: `단리: 해마다 처음 ${money(S.P)}의 ${pc(S.r, 0)}만 붙고, 이자에는 절대 붙지 않습니다.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `복리: 해마다 이자를 포함한 전체 잔액의 ${pc(S.r, 0)}.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "이자에 붙은 이자: 복리와 단리의 차이.", facts: s => { const y = yrOf(s, S.years); return [["현재 간격", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`${S.years}년째`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)}, 연 ${pc(r, 0)}, 연 복리로 불어남.`, facts: () => [["72의 법칙", `${M.DBL72[i]} years`], ["정확한 두 배 시간", `${M.dblExact(r).toFixed(2)} years`], ["24년 뒤", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "직장인 자신의 돈: 납입금에서 그로 인해 줄어든 소득세를 뺀 것. 실수령액이 줄어드는 만큼입니다.", facts: () => [['contribution', money(I.contrib)], ["줄어드는 실수령액", money(M.INC_TAKE)]] },
  taxsave: { text: `내지 않은 소득세: 납입금이 과세 소득에서 빠지며, 세율은 ${pc(I.tax, 0)}.`, facts: () => [["절세액", money(M.INC_TAXSAVE)]] },
  match: { text: `고용주의 매칭 납입금: 직장인이 넣은 금액의 ${pc(I.match, 0)}.`, facts: () => [['match', money(M.INC_MATCH)], ["총 저축액", money(M.INC_TOTAL)], ["포기한 $1당 저축액", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `소득: 연 ${money(L.inc0)}, 해마다 ${pc(L.g, 0)}씩 오름.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "임금이 오를 때마다 오르는 지출: 생활수준 인플레이션. 빨간 띠는 저축한 부분입니다.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["올해 저축", money(M.lifeInc(y) - M.lifeA(y))], [`${L.years}년 동안 저축한 금액`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `지출을 ${pc(L.held, 0)} 증가로 묶음. 파란 띠는 임금 인상이 저축에 더하는 부분입니다.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["올해 저축", money(M.lifeInc(y) - M.lifeB(y))], [`${L.years}년 동안 저축한 금액`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `달러 잔액: ${money(F.P)}, 연 ${pc(F.rate, 0)}.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `오늘의 달러로 본 잔액의 구매력, 물가는 해마다 ${pc(F.infl, 0)} 오름.`, facts: s => { const y = yrOf(s, F.years); return [["구매력", money(M.infReal(y))], [`${F.years}년 후`, money(M.INF_REAL)]]; } },
  lost: { text: "잃어버린 구매력: 물가가 받는 이자보다 빨리 오름.", facts: s => { const y = yrOf(s, F.years); return [["지금까지 잃은 금액", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "저축하는 사람 자신의 예금, 한 달에 하나.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["지금까지 예금한 금액", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `잔액에 붙는 월 복리 APR ${pc(G.apr, 0)}의 이자.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["지금까지의 이자", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`${G.months}개월 뒤`, m2(M.GOAL_INT)]]; } },
  goal: { text: "목표: 자동차 계약금.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["필요한 예금", `매달 ${m2(M.GOAL_DEP)}`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `${v.name}: ${money(M.VEH_BIG)}와 ${money(M.VEH_SMALL)}에 대한 1년 이자에서 수수료를 뺀 값.`, facts: () => [['APY', pc(v.apy, 2)], ["개설 최소 금액", money(v.min)], ["월 수수료", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `연방 보험이 적용되는 예금: 보험에 가입된 은행이나 신용협동조합의 입출금 계좌, 저축 계좌, 머니마켓 계좌, CD로, 예금자 1인당, 기관당, 소유 범주당 ${money(M.FDIC.limit)}까지.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "연방 보험이 적용되지 않고 보통 이자도 없음: 현금, 모바일 결제 계정과 암호화폐의 잔액. 보험에 가입된 기관에 있는 경우는 제외.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "보험 미적용"]) },
  savers: { text: "저축하는 사람이 돈을 맡기고 이자를 받습니다.", facts: () => [["지급 이율", pc(M.BANK.dep, 0)], [`${money(M.BANK.amt)}의 1년 이자`, money(M.BANK_PAYS)]] },
  borrowers: { text: "차입자가 대출을 받고 이자를 붙여 갚습니다.", facts: () => [["부과 이율", pc(M.BANK.loan, 0)], [`${money(M.BANK.amt)}의 1년 이자`, money(M.BANK_EARNS)]] },
  bank: { text: "은행이나 신용협동조합은 받은 예금을 대출해 줍니다. 이율의 차이가 비용, 손실, 이익을 메웁니다.", facts: () => [['spread', money(M.BANK_SPREAD)], ["예금액", money(M.BANK.amt)]] },
  others: { text: "그 밖의 대출 기관: 신용카드 회사, 소매점, 주택담보대출 기관, 대체 금융 서비스(페이데이 론, 수표 현금화, 즉시 세금 환급금)는 회색으로 표시됩니다.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "담보 대출, 담보가 뒷받침함: 대출을 갚지 못하면 대출 기관이 집이나 자동차를 가져갈 수 있습니다.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "무담보 대출, 차입자의 약속만이 뒷받침하므로 이율이 더 높습니다.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "연이율(APR): 수수료를 포함한 신용의 비용을 1년 단위 비율로 나타낸 것. 제안을 비교할 때 보는 수치입니다.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "금융 비용: 신용이 들게 하는 달러 금액, 모든 이자와 수수료.", facts: () => [["금융 비용", m2(M.LOAN_INT)]] },
  financed: { text: "대출 원금: 실제로 제공되는 신용.", facts: () => [["대출 원금", m2(LN.P)]] },
  totalpay: { text: "총 상환액: 예정된 모든 상환을 마친 뒤 차입자가 낸 총액.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "연방 소비자 신용법: 진실 대출법(Truth in Lending Act)(1968), 평등 신용 기회법(Equal Credit Opportunity Act)(1974), 공정 채권 추심법(Fair Debt Collection Practices Act)(1977).", facts: () => [["조건 공개", "진실 대출법"], ["공정한 추심", "공정 채권 추심법"], ["차별 금지", "평등 신용 기회법"]] },
  tiers: { text: "FICO의 다섯 점수 구간별 가상의 자동차 대출 APR: 차입자가 위험할수록 이율이 높습니다.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "점수 구간을 올라가는 차입자.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["제시되는 APR", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["과거 청구서를 제때 냈는지, 연체, 추심, 파산은 불리하게 작용합니다", "얼마를 빚졌는지, 쓸 수 있는 신용 중 얼마를 쓰는지", "계좌를 연 지 얼마나 되었는지", "최근에 계좌를 연 수와 신청한 수", "신용의 다양성: 카드, 할부 대출, 주택담보대출"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "상환액 중 잔액을 줄이는 부분. 처음에는 작지만 이자가 줄면서 커집니다.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `이자: 아직 갚지 못한 잔액에 붙는 APR ÷ 12, 한 달 ${pc(M.LOAN_I, 3)}.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["전체", m2(M.LOAN_INT)]]; } },
  lbal: { text: "남은 잔액은 처음에는 천천히, 상환액 중 원금으로 가는 부분이 커질수록 빠르게 줄어듭니다.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["몇 번째 달 뒤", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `최소 금액만 내기: 잔액의 ${pc(C.minPct, 0)}, 최소 ${money(C.floor)}. 잔액이 줄면 상환액도 줄어듭니다.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["총 이자", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `매달 ${money(C.fixed)}를 냄.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["총 이자", m2(M.CARD_FIX.interest)]] },
  down: { text: "저축에서 낸 계약금: 빌릴 돈이 줄고 이자도 줄어듭니다.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "빌린 금액: 가격에서 계약금을 뺀 값.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `${M.CAR.n}개월 동안 낸 이자.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
