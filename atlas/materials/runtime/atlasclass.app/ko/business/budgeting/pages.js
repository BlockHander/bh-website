// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "이번 급여", 'kind'], [["총급여", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "자발적, 세전" : 'mandatory']), ["<b>실수령액</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["과세 소득", "그 구간 금액에 적용되는 세율"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "월 $", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>실수령액</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "연간 보험료", 'deductible', "의료비 없음", `의료비 ${usd0(M.DED_CROSS)}`, `의료비 ${usd0(3000)}`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "14일간 $400의 비용", "연이율로 환산"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["조달 방법", "연 $"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>1년 비용</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "월 상환액", 'payments', "총 이자"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "기대수익률"], M.ASSETS.map(a => [a.name, a.insured ? "없음: 보호됨" : `±${a.risk}포인트`, `${a.ret}%`]));
const pathTable = tbl(["연말 기준", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["60/40 혼합", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "6단원", title: "개인 목표, 예산 짜기, 투자", sub: "급여에서 계획으로",
    body: `
      <p class="lede">가계의 장기 목표인 학위, 내 집, 노후, 선물은 월급으로 마련합니다. 세금을 내고, 지출하고, 남은 저축에 시간이 일을 해 준 뒤에야 가능합니다.</p>
      <p>이 장에서는 가상의 직장인 Maya가 급여명세서에서 재무 계획에 이르기까지 걸어가는 과정을 따라갑니다. 먼저 손에 쥐기 전에 급여에서 빠져나가는 것, 즉 소득세와 급여세, 그리고 Maya가 고르는 복리후생을 봅니다. 그다음 나머지 돈으로 하는 일, 즉 예산, 감당할 수 없는 손실에 대비한 보험, 수십 년 뒤의 목표를 위해 투자하는 저축을 살펴봅니다.</p>
      <p>그림은 순서가 왜 중요한지 보여 줍니다. ${ana.name}는 ${ana.from}부터 ${ana.to - 1}까지 매년 ${usd0(M.CMP.per)}을 저축하고 멈춥니다. ${ben.name}는 ${ben.from}부터 ${ben.to - 1}까지 같은 금액을 저축합니다. 연 ${pc(M.CMP.rate, 0)}라는 가상의 수익률로 계산하면 ${ana.name}는 ${usd0(M.PUT_IN[0])}을 넣어 ${M.CMP.end}에 ${usd0(M.AT65[0])}을 갖게 되고, ${ben.name}는 ${usd0(M.PUT_IN[1])}을 넣어 ${usd0(M.AT65[1])}을 갖게 됩니다. 일찍 시작한 짧은 기간이 늦게 한 긴 기간을 이깁니다.</p>
      <p>이 장은 AP 비즈니스와 개인 금융의 5단원입니다. AP 시험 범위는 아니며 시험 뒤에 가르칠 수도 있습니다. 여기에는 <b>Financial Advisor Project</b>가 들어 있습니다. 가상의 가계를 맡은 자문가가 되어 그 가계의 소득, 세금, 지출, 보험, 투자를 분석하고 교육, 주거, 은퇴, 기부 목표를 위한 계획을 제안합니다.</p>
      <p>이 장의 모든 인물, 계획, 금리, 수익률은 출처가 명시되지 않는 한 가상입니다. 여기 내용은 무엇을 사라는 조언이 아닙니다.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "일찍 시작한 쪽이 이긴다",
  },
  {
    kicker: '5.1', title: "개인이 내는 세금", sub: "소득세, 양도소득세, 급여세, 재산세, 판매세",
    body: `
      <p class="lede">개인은 연방, 주, 지방 정부에 세금을 냅니다. 세금의 종류와 액수는 주마다 다릅니다.</p>
      <ul>
        <li><b>소득세</b>: 소득의 일정 비율을 정부에 내는 세금. 직원의 경우 급여에서 일부가 <b>원천징수</b>되어 고용주가 대신 납부합니다. 가계는 일 년에 한 번 <b>소득세 신고서</b>를 제출하여, 아직 낼 세금이 있으면 내고 너무 많이 원천징수되었으면 <b>환급금</b>을 받습니다. 자영업자는 원천징수해 주는 고용주가 없으므로 보통 분기별 추정 납부로 직접 세금을 냅니다.</li>
        <li><b>양도소득세</b>: <b>양도소득</b>, 즉 주식이나 집 같은 자산을 산 값보다 비싸게 팔 때 생기는 이익에 붙는 세금. 같은 연간 신고서에 신고하며, 보통 소득보다 낮은 세율이 적용됩니다. 1년 넘게 보유한 자산에 대한 연방 세율은 소득에 따라 ${M.LTCG.join('%, ')}%입니다.</li>
        <li><b>급여세</b>: 특정 정부 보험 프로그램의 재원을 마련하기 위해 임금에서 원천징수하는 세금 (다음 페이지).</li>
        <li><b>재산세</b>: 집, 토지, 지역에 따라서는 자동차의 가치에 붙는 세금으로, 카운티나 시가 부과합니다. 가치 ${usd0(M.PROP.value)}의 집에 ${pc(M.PROP.rate)}가 붙으면 연 ${usd0(M.PROP_TAX)}을 내며, 연 1회, 연 2회 또는 매달 (흔히 주택담보대출 상환액에 포함해) 납부합니다.</li>
        <li><b>판매세</b>: 물건을 살 때 가격에 붙는 세금으로, 상점이 걷어 주 정부에 보냅니다. ${pc(M.SALES.rate, 0)}라면 ${usd0(M.SALES.price)}짜리 재킷은 ${usd(M.SALES.price + M.SALES_TAX)}입니다.</li>
      </ul>
      <p>주마다 다릅니다. 텍사스나 플로리다처럼 임금에 세금이 없는 주도 있고, 오리건이나 뉴햄프셔처럼 주 판매세가 없는 주도 있습니다. 가계가 어디에 사느냐에 따라 내는 세금이 달라집니다.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "다섯 가지 세금, 다섯 곳의 징수 기관",
  },
  {
    kicker: '5.1', title: "급여세", sub: "사회보장세와 메디케어",
    body: `
      <p class="lede">일부 <b>급여세</b>는 특정 정부 보험 프로그램의 재원이 됩니다. 급여를 받을 때마다 원천징수되며, 고용주가 같은 금액의 절반을 매칭해서 냅니다.</p>
      <p>미국에서 가장 큰 것은 FICA 세금입니다 (IRS, 2026):</p>
      <ul>
        <li><b>사회보장세(Social Security)</b>는 퇴직, 장애, 유족 급여를 지급합니다. 연간 상한액(2026년 ${usd0(M.FICA.base2026)})까지의 임금에 대해 직원이 ${pc(M.FICA.ss)}, 고용주가 ${pc(M.FICA.ss)}를 냅니다.</li>
        <li><b>메디케어(Medicare)</b>는 주로 65세 이상을 위한 건강보험입니다. 전체 임금에 대해 각각 ${pc(M.FICA.med, 2)}를 내며 (직원은 ${usd0(M.FICA.addAt)}를 넘는 임금에 대해 ${pc(M.FICA.addMed)}를 더 냅니다).</li>
      </ul>
      <p>따라서 직원은 임금의 ${pc(M.FICA_EMP, 2)}가 원천징수되는 것을 보고, 고용주는 그 위에 ${pc(M.FICA_EMP, 2)}를 더 냅니다. 일자리를 잃은 근로자에게 급여를 주는 <b>실업보험</b>은 고용주가 연방 정부와 주 정부에 내는 급여세로 마련됩니다.</p>
      <p><b>자영업자</b>와 독립 계약자는 직원이자 고용주이므로 두 몫을 모두 스스로 냅니다. ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}이며, 순수입 대부분에 적용됩니다. 직원과 같은 금액을 제시받은 계약자는 손에 쥐는 돈이 더 적습니다.</p>
      <p>Maya의 ${usd0(M.GROSS)} 급여에서 사회보장세와 메디케어는 각각 ${usd(M.SS)}와 ${usd(M.MED)}입니다 (${usd0(M.GROSS)}이 아니라 ${usd0(M.FICA_W)}의 ${pc(M.FICA_EMP, 2)}입니다. 급여명세서에서 보듯 건강보험료는 면제되기 때문입니다).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "절반은 본인이, 절반은 고용주가",
  },
  {
    kicker: '5.1', title: "누진 소득세", sub: "한계세율과 평균세율",
    body: `
      <p class="lede">미국 연방 소득세와 일부 주 소득세는 <b>누진적</b>입니다. 소득이 높은 가계일수록 더 높은 세율을 냅니다.</p>
      <p>소득은 <b>구간</b>별로 과세됩니다. 각 세율은 그 구간 안의 금액에만 적용됩니다. 그림은 단순화한 가상의 구간표를 씁니다 (실제 연방 구간표는 10%에서 37%까지 일곱 개 구간이며 해마다 조정됩니다):</p>
      ${bracketTable}
      <p>과세소득 ${usd0(x1)}이면 ${egTax(x1)} = ${usd0(M.taxOn(x1))}을 냅니다. ${usd0(x2)}이면 ${egTax(x2)} = ${usd0(M.taxOn(x2))}을 냅니다.</p>
      <ul>
        <li><b>한계세율</b>은 다음 1달러에 적용되는 세율로, ${usd0(x1)}에서는 ${pc(M.marginal(x1), 0)}, ${usd0(x2)}에서는 ${pc(M.marginal(x2), 0)}입니다. 붉은 계단입니다.</li>
        <li><b>평균세율</b>은 총세액을 과세소득으로 나눈 값으로 ${pc(M.avgRate(x1))}와 ${pc(M.avgRate(x2))}입니다. 늘 계단 아래에 있는 파란 곡선입니다.</li>
      </ul>
      <p>납부 세액은 그 소득까지 계단 아래의 붉은 면적입니다. 더 높은 구간에 걸치는 임금 인상은 그 선을 넘는 금액에 대해서만 세금을 늘리므로, 더 벌어서 소득세 후 손에 쥐는 돈이 줄어드는 가계는 없습니다.</p>
      <p>가계가 내는 세금은 소득과 <b>공제</b> 및 <b>세액공제</b>에 따라 달라집니다 (다음 페이지).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "각 세율은 자기 구간의 금액에만",
  },
  {
    kicker: '5.1', title: "공제와 세액공제", sub: "소득이 같아도 세금이 다른 이유",
    body: `
      <p class="lede"><b>소득공제</b>는 과세소득을 줄여 결국 납부 세액을 줄입니다. <b>세액공제</b>는 납부 세액에서 1달러당 1달러씩 직접 깎아 줍니다.</p>
      <p>가계가 받을 수 있는 공제에는 주택담보대출 이자, 은퇴 계좌 납입금, 자선 기부, 납부한 주세와 지방세, 일부 의료비가 있습니다. 대부분의 가계는 이런 항목을 일일이 적는(항목별 공제) 대신, 합계가 더 크지 않는 한 일률적인 <b>표준공제</b>를 택합니다.</p>
      <p>세액공제에는 자녀 세액공제, 자녀 및 부양가족 돌봄 세액공제, 대학 비용에 대한 교육 세액공제, 정부가 장려하려는 특정 구매에 대한 세액공제가 있습니다.</p>
      <p>단순화한 구간표에서 과세소득 ${usd0(M.CR.x)}을 생각해 봅시다. 세액은 ${usd0(M.taxOn(M.CR.x))}입니다.</p>
      <ul>
        <li>${usd0(M.CR.amt)} <b>소득공제</b>(파랑)는 과세소득을 ${usd0(M.CR.x - M.CR.amt)}으로 낮춥니다. 그 금액은 한계세율 ${pc(M.marginal(M.CR.x), 0)}로 과세되었을 것이므로 세금은 ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)} 줄어듭니다.</li>
        <li>${usd0(M.CR.amt)} <b>세액공제</b>(빨강)는 과세소득은 그대로 두고 세액에서 ${usd0(M.CR_CRED)}을 곧장 뺍니다. ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}입니다.</li>
      </ul>
      <p>같은 금액이라면 세액공제가 소득공제보다 가치가 크고, 소득공제는 더 높은 구간에 있는 가계에 더 큰 가치를 줍니다. 그래서 소득이 같은 두 가계도 세금이 크게 다를 수 있습니다.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "곡선을 따라, 또는 곧장 아래로",
  },
  {
    kicker: '5.1', title: "급여 명세서", sub: "총급여, 공제, 실수령액",
    body: `
      <p class="lede"><b>급여명세서</b>에는 <b>총급여</b>, 거기서 떼는 <b>공제</b>, 그리고 급여 지급액인 <b>실수령액</b>이 적힙니다.</p>
      <p><b>총급여</b>는 급여 기간에 번 모든 것입니다. 연봉을 급여 기간으로 나눈 금액, 일한 시간 곱하기 시급, 계약 금액, 또는 수수료 같은 다른 방식에서 나올 수 있습니다. Maya는 연봉 ${usd0(M.PAY.salary)}을 2주마다 받습니다. ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}입니다.</p>
      ${stubTable}
      <ul>
        <li><b>의무 공제</b>(빨강)는 법으로 정해져 고용주가 원천징수합니다. 연방, 주, 지방 소득세와 급여세입니다. Maya의 경우 ${usd(M.MANDATORY)}입니다.</li>
        <li><b>자발적 공제</b>(파랑)는 본인이 고른 복리후생 비용입니다. 건강보험, 건강 또는 부양가족 돌봄 저축 계획, 생명보험, 은퇴 저축, 노조비가 있습니다. Maya의 경우 ${usd(M.VOLUNTARY)}입니다.</li>
      </ul>
      <p>일부 공제는 <b>세전</b>입니다. 그 소득은 과세소득에서 빠집니다. Maya의 ${usd0(M.K401)} 401(k) 납입금은 지금 소득으로 과세되지 않아, 연방 약 ${pc(M.marginal(M.YEAR_TAXABLE), 0)}와 주 ${pc(M.PAY.state, 0)}에 해당하는 ${usd(M.K401_SAVE)}을 아낍니다. ${usd0(M.K401)}을 따로 떼어도 실수령액은 ${usd(M.K401 - M.K401_SAVE)}만 줄어듭니다. 이것이 저축의 유인입니다. (건강보험료도 사회보장세와 메디케어가 면제되지만 401(k)는 그렇지 않습니다.)</p>
      <p><b>실수령액</b> ${usd(M.NET)}는 총급여의 ${pc(M.NET / M.GROSS, 0)}입니다. 연말에 신고서로 정산합니다. ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)}이 원천징수되었고, 과세소득 ${usd0(M.YEAR_TAXABLE)}(표준공제 ${usd0(M.STD)} 적용 후)에 대한 납부 세액은 ${usd(M.YEAR_TAX)}이므로 ${usd(M.REFUND)}을 환급받습니다.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "총급여에서 실수령액으로",
  },
  {
    kicker: '5.1', title: "예산", sub: "한 달 실수령액 계획하기",
    body: `
      <p class="lede"><b>예산</b>은 총급여가 아니라 가계가 실제로 받는 돈인 <b>순</b>소득으로 지출과 저축을 계획하는 것입니다.</p>
      <p>Maya의 ${usd(M.NET)}짜리 급여 ${M.PAY.periods}회는 월 ${usd(M.MONTH_NET)}이 됩니다 (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Maya의 계획은 다음과 같습니다.</p>
      ${budgetTable}
      <ul>
        <li><b>필수 지출</b>(월세, 식비, 교통비, 보험료, 부채 상환)이 먼저이고, <b>선택 지출</b>은 줄일 수 있습니다. Maya의 필수 지출은 ${usd0(M.NEEDS)}으로 실수령액의 ${pc(M.NEEDS / M.MONTH_NET, 0)}이고, 선택 지출은 ${usd0(M.WANTS)}입니다.</li>
        <li><b>고정</b> 지출(월세, 보험료, 대출 상환금: ${usd0(M.FIXED)})은 매달 같고, <b>변동</b> 지출은 달라지며 보통 예산을 줄이는 곳입니다.</li>
        <li>남은 ${usd(M.SAVE)}은 <b>저축</b>으로, 이미 급여마다 401(k)에 들어가는 ${usd0(M.K401)}과는 별개입니다. 급여일에 자동이체로 먼저 저축하면 쓰지 않게 됩니다.</li>
      </ul>
      <p>흔한 경험칙인 <b>50/30/20</b>은 실수령액의 50%를 필수, 30%를 선택, 20%를 저축에 씁니다. Maya는 월세만 실수령액의 ${pc(M.RENT_SHARE, 0)}여서 필수 지출이 50%를 훌쩍 넘습니다. 물가가 높은 도시에서는 이 규칙이 법이 아니라 비교할 기준일 뿐입니다.</p>
      <p>저축은 층층이 쌓입니다. 먼저 <b>비상금</b>(보통 필수 지출의 3~6개월분, Maya는 ${usd0(M.EMERGENCY[0])}~${usd0(M.EMERGENCY[1])})을 마련하고, 그다음 5.3의 장기 목표를 준비합니다.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "실수령액을 나누다",
  },
  {
    kicker: '5.2', title: "보험이 가능한 위험", sub: "인적, 재산, 배상책임 위험",
    body: `
      <p class="lede">개인은 재정적, 신체적 위험을 맞닥뜨립니다. 비싼 수리비가 드는 자동차 사고, 일을 못 하게 만드는 질병이 그 예입니다. 보험은 대가를 받고 그 위험의 일부를 보험사로 넘깁니다.</p>
      <p><b>보험이 가능한 위험</b>은 사고나 폭풍처럼 우연으로 생기는 잠재적 손실이면서 <b>계량할 수 있고</b> <b>통계적으로 예측할 수 있는</b> 것입니다. 보험사가 손실이 얼마나 자주 생길지, 비용이 얼마나 들지 추정할 수 있어야 합니다. (내기나 투자에서 돈을 잃는 것은 보험이 되지 않습니다. 우연이 아니라 스스로 택한 일이기 때문입니다.)</p>
      <p>그림은 가상의 운전자 ${M.POOL.n}명 풀입니다. 각자 1년에 ${usd0(M.POOL.loss)}의 손실을 볼 확률이 ${pc(M.POOL.p, 0)}이므로 운전자 한 명의 기대 손실은 ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}입니다. 누가 사고를 낼지는 아무도 모르지만, ${M.POOL.n}명 중 약 ${M.POOL.n * M.POOL.p}명은 사고를 냅니다. 각자 보험료 ${usd0(M.POOL.premium)}을 냅니다. 들어온 돈 ${usd0(M.POOL_IN)}, 보험금으로 나간 돈 ${usd0(M.POOL_OUT)}, 보험사의 비용과 이윤으로 남는 돈 ${usd0(M.POOL_LEFT)}입니다. 운전자는 저마다 불확실한 ${usd0(M.POOL.loss)}을 확실한 ${usd0(M.POOL.premium)}과 맞바꾸는 셈입니다.</p>
      <p>보험이 가능한 위험은 세 가지입니다.</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>${k[0].toUpperCase() + k.slice(1)} 위험</b>: ${d}.</li>`).join('')}
      </ul>
      <p>배상책임 위험이 가장 클 수 있습니다. 난폭 운전으로 주차된 차를 망가뜨리거나 보행자를 다치게 하면 운전자는 다른 사람의 손실에 책임을 집니다.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "많은 사람이 소수를 위해 낸다",
  },
  {
    kicker: '5.2', title: "보험의 종류", sub: "보험료, 보험금 청구, 보장",
    body: `
      <p class="lede">보험은 보험이 가능한 위험에서 오는 재정적 손실을 막아 줍니다. 가입자는 원하는 <b>보장</b> 금액이 정해진 <b>보험 증권(policy)</b>의 <b>보험료</b>를 (연 1회, 연 2회 또는 매달) 내고, 손실이 생기면 <b>보험금 청구</b>를 하여 보상받습니다.</p>
      <ul>
        <li><b>건강보험</b>은 의학적으로 필요한 진료, 경우에 따라 예방 진료의 비용을 보상합니다. 흔히 직원 복리후생이어서 고용주가 보험료의 일부 또는 전부를 냅니다.</li>
        <li><b>자동차보험</b>은 보험 가입자의 차에 생긴 손상을 보장하고, 배상책임 보장으로 운전자가 남에게 입힌 손해와 부상을 보장합니다.</li>
        <li><b>주택 소유자 보험</b>과 <b>세입자 보험</b>은 집이나 그 안의 소지품, 그리고 방문객이 넘어지는 것처럼 타인이 다쳤을 때의 배상책임을 보장합니다.</li>
        <li><b>생명보험</b>은 피보험자가 사망하면 지정된 <b>수익자</b>에게 일정 금액을 지급하여 잃은 소득을 대신하거나, 장례 비용을 내거나, 부양가족의 앞날 필요를 채웁니다.</li>
        <li>자동차나 가전제품처럼 값비싼 물건에 드는 <b>연장 보증</b>과 서비스 계약은 그 물건 하나에 대한 일종의 보험입니다.</li>
      </ul>
      <p>그림에서 각 보험은 보장하는 위험을 파란색으로 보여 줍니다. 인적, 재산, 배상책임입니다. 세 가지를 모두 보장하는 것은 자동차보험뿐입니다.</p>
      <p>일부 보험은 <b>의무</b>이며 규칙은 주와 나라마다 다릅니다. 미국 대부분의 주는 자동차 배상책임보험을 의무화하고, 주택담보대출을 해 주는 대출 기관은 주택 소유자에게 그 재산에 보험을 들게 합니다.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "각 보험이 보장하는 것",
  },
  {
    kicker: '5.2', title: "보장 고르기", sub: "보험료, 자기부담금, 위험 감수 성향",
    body: `
      <p class="lede">가계에 필요한 보험의 양은 법적 요건, <b>위험 감수 성향</b>, <b>부양가족</b> 수에 달려 있습니다. 대체로 얼마만큼의 위험을 스스로 질지를 정하는 일입니다.</p>
      <p><b>자기부담금(deductible)</b>은 보험사가 지급하기 전에 가입자가 손실에 대해 먼저 내는 금액입니다. 자기부담금이 높을수록 보험료는 낮아집니다. 두 가상의 건강보험 플랜입니다 (단순화: 자기부담금을 넘으면 플랜이 전부 지급).</p>
      ${planTable}
      <p>의료비가 없으면 자기부담금이 높은 플랜이 ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))} 저렴합니다. 의료비가 크면 자기부담금이 낮은 플랜이 ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))} 저렴합니다. 의료비가 ${usd0(M.DED_CROSS)}일 때는 비용이 같습니다.</p>
      <ul>
        <li><b>위험 감수 성향이 낮은</b> 사람은 나중의 뜻밖의 비용을 피하려고 보험료가 더 높더라도 더 완전한 보장에 가입할 수 있습니다.</li>
        <li><b>위험 감수 성향이 높은</b> 사람(그리고 이를 감당할 저축이 있는 사람)은 응급 상황에서 본인 부담이 더 클 수 있음을 알면서 보장을 줄이거나 자기부담금을 높일 수 있습니다.</li>
        <li>부양가족이 있는 가계는 더 많이 필요합니다. 가족 건강보험, 보험에 들어야 할 더 많은 자동차, 가족을 부양할 더 큰 생명보험입니다.</li>
      </ul>
      <p>덜 위험한 행동을 하면 보험료가 내려갑니다. 깨끗한 운전 기록은 자동차보험료를, 비흡연은 생명보험료를 낮춥니다. 그리고 신청서에 거짓말을 하거나 청구를 꾸며 내는 것은 범죄인 <b>보험 사기</b>이며, 보험 판매자가 보험 증권이나 보장을 허위로 설명하는 것도 마찬가지입니다.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "지금 내느냐, 일이 생기면 내느냐",
  },
  {
    kicker: '5.2', title: "사기로부터 보호하기", sub: "약탈적 대출, 피싱, 신원 도용",
    body: `
      <p class="lede">가계는 <b>약탈적 대출</b>(속임수와 공격적인 판매 수법)과 <b>사기</b>(피싱, 신원 도용, 온라인 사기)로 인한 개인적, 재정적 위험에 맞닥뜨립니다.</p>
      <p>약탈적 대출은 비용을 숨깁니다. ${M.LOAN.days}일 동안 ${usd0(M.LOAN.amt)}을 빌리는 가상의 세 가지 방법입니다.</p>
      ${loanTable}
      <p>페이데이 론의 수수료 ${usd0(M.LOANS[2].fee)}은 작아 보이지만 두 주에 ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)}입니다. ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = 연 ${pc(M.PAYDAY_APR, 0)}입니다. 계속 연장하면 수수료가 대출금이 갚아지는 속도보다 빨리 쌓입니다.</p>
      <p>약탈적 대출을 막으려면 여러 곳의 <b>대출 조건을 비교</b>하되 연이율(APR)로 비교하고, 서둘러 동의하라는 <b>압박에 저항</b>하며, 서명하기 전에 <b>비영리 신용상담사</b>에게 조언을 구하세요.</p>
      <p>사기를 막으려면 다음을 지키세요.</p>
      <ul>
        <li>제안이 믿을 만한지 따져 보세요. 보장된 수익, 수수료를 내야 받는 상품, 급한 기한은 경고 신호입니다.</li>
        <li>예상하지 못한 전화, 문자, 이메일에 응해 개인 정보나 금융 정보를 알려 주지 마세요(<b>피싱</b>). 아는 번호로 직접 회사에 연락하세요.</li>
        <li>세 곳의 신용평가 기관에서 신용을 <b>동결</b>하면(법에 따라 무료) 아무도 내 이름으로 계좌를 열 수 없습니다. <b>신원 도용</b>을 막는 방법입니다.</li>
        <li>사기를 당했다면 신고하고 법률 지원을 받으세요.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "같은 $400, 세 가지 가격",
  },
  {
    kicker: '5.3', title: "목표: 교육과 내 집", sub: "대학 학비 마련, 임대와 매입",
    body: `
      <p class="lede">장기 목표에는 흔히 (본인이나 부양가족의) <b>고등교육</b> 비용 마련, <b>내 집 마련</b>, <b>은퇴</b> 대비 저축이 들어갑니다. 미리 계획해야 감당할 수 있습니다.</p>
      <p>어디서 무엇을 공부할지는 진로 목표와 쓸 수 있는 돈에 달려 있습니다. 대학 비용은 보통 저축, 학자금 대출, 장학금, 보조금, 근로 장학을 섞어 마련합니다. 가상의 1년입니다.</p>
      ${collegeTable}
      <p>보조금과 장학금은 갚지 않아도 되지만 대출은 이자와 함께 갚아야 합니다. <b>연방 학자금 대출</b>은 <b>민간</b> 대출보다 금리가 낮고 상환 조건이 유연한 경우가 많으며, 일부는 <b>보조 대출</b>이어서 학생이 재학 중일 때 정부가 이자를 대신 냅니다.</p>
      <p>어디에 살지, 임대할지 살지는 선호와 돈에 달려 있습니다. 집은 저축(<b>계약금</b>)과 구매자가 자격을 갖춰야 하는 <b>주택담보대출</b>로 삽니다. 월 상환액은 대출 규모, 상환 기간, 금리에 따라 달라지며, 금리는 대출 기간 내내 <b>고정</b>되거나 <b>변동</b>됩니다. 계약금 ${pc(M.HOME.down, 0)}를 낸 ${usd0(M.HOME.price)}짜리 집에서 연 ${pc(M.MORT.eg, 0)}로 ${usd0(M.LOAN_AMT)}을 빌리는 경우입니다.</p>
      ${mortTable}
      <p>15년 대출은 매달 ${usd0(M.PAY15 - M.PAY30)} 더 들지만 이자는 총 ${usd0(M.INT30 - M.INT15)} 적게 냅니다. 30년 대출에서는 금리가 1%포인트 바뀔 때마다 상환액이 월 약 ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)}씩 달라집니다.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "상환액과 금리",
  },
  {
    kicker: '5.3', title: "목표: 은퇴와 기부", sub: "은퇴 소득의 원천, 자동 저축, 자선",
    body: `
      <p class="lede">언제 은퇴할지, 은퇴 후 어디서 살지는 선호, 건강, 쓸 수 있는 돈에 달려 있습니다. 은퇴 소득은 보통 여러 원천에서 동시에 나옵니다.</p>
      <ul>
        <li><b>사회보장연금(Social Security)</b> (미국): 62세부터 받는 월 급여로, 늦출수록 많아지며 70세까지 늦출 수 있습니다.</li>
        <li>401(k) 같은 <b>고용주 후원 플랜</b>: 급여 공제로 적립하며, 고용주가 일정 금액을 맞춰 넣어 주는 경우가 많습니다.</li>
        <li>개인 은퇴 계좌(IRA) 같은 <b>개인 투자</b>.</li>
        <li>시간제 일로 계속 벌어들이는 <b>소득</b>.</li>
      </ul>
      <p>그림의 가상 부부는 ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}을 받아 월 ${usd0(M.RET_TOTAL)}이 되고, 지출은 ${usd0(M.RET_NEED)}입니다. 저축 층이 없다면 사회보장연금만으로는 ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}를 감당하게 됩니다.</p>
      <p>저축은 의지만으로는 하기 어렵습니다. <b>금융 기술</b>은 결정을 없애 줍니다. 은퇴 플랜으로 들어가는 <b>급여 공제</b>나, 급여일마다 ${usd0(M.AUTO.per)}씩 저축으로 보내는 <b>자동이체</b>(연 ${usd0(M.AUTO.per * M.AUTO.periods)}, 느끼지도 못합니다)가 그 예입니다.</p>
      <p>재정을 합치는 부부는 돈을 쓰기로 하기 전에 장기 목표를 이야기하고 합의하면 갈등을 피할 수 있습니다.</p>
      <p><b>자선 기부</b>도 하나의 목표입니다. 어떤 단체를 어떻게 지원할지(일회성 기부, 정기 기부, 유언장에 남기는 <b>유산</b> 기부)는 비영리단체의 사명과 성과가 기부자의 가치관과 얼마나 맞는지에 달려 있습니다. 자격을 갖춘 자선단체에 한 기부는 세금 공제가 될 수도 있습니다.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "네 가지 원천에서 나오는 소득",
  },
  {
    kicker: '5.3', title: "금융자산", sub: "위험과 기대 수익률",
    body: `
      <p class="lede">장기 목표를 위해 모은 돈은 여러 <b>금융자산</b>에 담을 수 있고, 자산마다 손실 위험과 기대수익률이 다릅니다. 기대수익률이 높으려면 위험도 커야 합니다.</p>
      <ul>
        <li><b>저축 계좌</b>와 <b>양도성 예금증서</b>(CD): 위험이 낮습니다. 예금은 예금자 1인당 금융기관별로 ${usd0(M.FDIC)}까지 연방 정부가 보호하며(은행은 FDIC, 신용협동조합은 NCUA), CD는 정해진 기간 동안 고정 금리를 줍니다. 수익률은 낮습니다.</li>
        <li><b>채권</b>: 정부나 기업에 빌려주고 이자를 받는 대출입니다. 국채는 가장 안전한 축에 듭니다.</li>
        <li><b>주식</b>: 회사 소유권의 지분입니다. 주식 가치는 사업의 성공에 좌우되므로 위험이 더 높고 기대수익률도 더 높습니다.</li>
        <li><b>뮤추얼 펀드</b>: 여러 투자자의 돈을 모아 많은 주식이나 채권(또는 둘 다)에 투자합니다.</li>
      </ul>
      ${assetTable}
      <p>숫자는 예시일 뿐 실제 데이터가 아닙니다. 중요한 것은 순서입니다. 보호되는 저축(파랑)은 위험이 0이고 수익률이 가장 낮으며, 한 회사의 주식은 가장 크게 출렁입니다. 여러 주식으로 이뤄진 펀드는 한 주식과 거의 같은 수익률을 기대하면서 변동은 절반도 안 되며, 이것이 분산투자의 첫 징후입니다(5.3, 마지막 페이지).</p>
      <p>주식이나 채권을 사려면 <b>중개인</b>이 필요합니다. <b>할인 증권사</b>는 <b>종합 증권사</b>보다 수수료가 낮고 조언은 적게 줍니다.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "위험 대 수익",
  },
  {
    kicker: '5.3', title: "복리", sub: "일찍 시작하면 이기는 이유",
    body: `
      <p class="lede">젊을 때 시작해 자산을 오래 보유하는 저축자는 <b>복리</b> 덕분에 더 많이 법니다. 해마다의 수익이 그 전 모든 해의 수익에 대해서도 붙기 때문입니다.</p>
      <p>가상의 연 ${pc(M.CMP.rate, 0)}에서 잔액은 해마다 1.07배로 늘어납니다. ${usd0(1000)}은 10년 뒤 ${usd0(1000 * 1.07 ** 10)}, 30년 뒤 ${usd0(1000 * 1.07 ** 30)}이 됩니다. 처음엔 느리게, 끝에서는 빠르게 불어납니다.</p>
      ${tbl(['', 'saves', "납입", `${M.CMP.end}세 때 보유`], M.SAVERS.map((s, i) => [s.name, `연 ${usd0(M.CMP.per)}, ${s.from}세~${s.to - 1}세`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name}는 ${ana.to}에 멈추고 ${usd0(M.balance(ana, ana.to))}을 가진 채 더 넣지 않습니다. 이 돈이 ${M.CMP.end - ana.to}년 동안 복리로 불어납니다. ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}입니다. ${ben.name}는 세 배를 넣고도 ${usd0(M.AT65[0] - M.AT65[1])} 뒤처집니다. 그의 돈은 불어날 시간이 더 짧기 때문입니다.</p>
      <p>간단한 확인법: 연 <i>r</i>%의 수익률에서 돈은 약 72 ÷ <i>r</i>년마다 두 배가 됩니다(<b>72의 법칙</b>). 7%라면 약 ${+(72 / 7).toFixed(1)}년마다입니다.</p>
      <p>복리는 차입자에게도 똑같이 불리하게 작용합니다. 갚지 않은 빚의 이자에도 이자가 붙습니다.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "시간이 일을 한다",
  },
  {
    kicker: '5.3', title: "수익을 깎는 것", sub: "수수료, 세금, 인플레이션, 편향",
    body: `
      <p class="lede"><b>명목</b> 수익률은 투자자가 손에 쥐는 수익이 아닙니다. 수수료, 세금, 인플레이션이 각각 일부를 가져가고, 투자자 자신의 편향은 더 많이 가져갈 수 있습니다.</p>
      <ul>
        <li><b>수수료</b>: 사고팔 때의 거래 수수료, 펀드의 운용 보수, 전문가 조언 수수료. 해마다 빠져나가므로 이것도 복리로 쌓입니다. ${usd0(M.DRAG.P)}을 연 ${pc(M.DRAG.ret, 0)}로 ${M.DRAG.years}년 굴리면 연 ${pc(M.DRAG.fee, 0)} 수수료 때문에 ${usd0(M.D30[0])}이 ${usd0(M.D30[1])}로 줄어듭니다.</li>
        <li>이자, 배당, 양도소득에 붙는 <b>세금</b>. 투자자는 자산의 수익에 세금이 붙는지, 붙는다면 세율이 얼마인지 비교합니다. 이자는 소득으로 과세되고, 장기 양도소득은 ${M.LTCG.join(', ')}%이며, 401(k)나 IRA 같은 일부 계좌는 세금을 미루거나 피하게 해 줍니다.</li>
        <li><b>인플레이션</b>은 돈의 구매력을 떨어뜨립니다. <b>실질</b>(인플레이션 조정) 수익률은 대략 명목 수익률에서 인플레이션을 뺀 값입니다. (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. 수수료와 ${pc(M.DRAG.infl, 0)} 인플레이션을 반영하면 ${usd0(M.D30[1])}로 살 수 있는 것은 오늘의 ${usd0(M.D30[2])}으로 살 수 있는 것과 같습니다(빨강).</li>
      </ul>
      <p>투자자는 자산을 고를 때 명목 수익률과 실질 수익률을 모두 봅니다.</p>
      <p>흔한 <b>행동 편향</b>도 수익을 해칩니다. <b>과신</b>은 한 주식에 크게 거는 것처럼 불필요한 위험을 지게 합니다. <b>손실 회피</b>는 같은 크기의 이익보다 손실을 더 크게 느끼는 성향으로, 하락장에서 팔아 손실을 확정하게 만듭니다.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "명목, 수수료 후, 실질",
  },
  {
    kicker: '5.3', title: "저축과 투자 계획", sub: "투자 기간, 위험 감수 성향, 분산투자",
    body: `
      <p class="lede">장기 목표를 이루려면 가계는 돈을 금융자산에 어떻게 나눌지 정합니다. 각 목표에 드는 비용, 급여 기간마다 저축할 수 있는 금액, <b>투자 기간</b>, <b>위험 감수 성향</b>, 각 자산의 기대수익률을 따져 봅니다.</p>
      <p>그림은 ${usd0(10000)}을 10년 동안 가상의 수익률로 따라가며, 3년 차에 폭락이 있습니다.</p>
      ${pathTable}
      <ul>
        <li><b>긴 투자 기간</b>에는 더 위험하고 수익이 높은 자산을 보유할 수 있습니다. 하락 뒤에 회복을 기다릴 시간이 있기 때문입니다. 10년 뒤에는 주식 펀드가 앞섭니다.</li>
        <li><b>짧은 투자 기간</b>에는 더 안전한 자산이 낫습니다. ${M.MIX.need}년 차에 필요한 돈은 주식이 ${pc(PCT_STOCK_FALL, 0)} 떨어진 직후에 팔아야 하기 때문입니다.</li>
        <li>위험 감수 성향이 낮으면 수익률은 낮지만 보호되는 저축과 CD가, 높으면 주식과 뮤추얼 펀드가 맞습니다.</li>
      </ul>
      <p><b>분산투자</b>는 위험과 기대수익률이 서로 다른 자산에 돈을 나눕니다. ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} 혼합은 폭락 때 ${pc(PCT_MIX_FALL, 0)}만 떨어졌고 결국 ${usd0(M.PATHS[2][10])}까지 늘었습니다. 지나친 위험 없이 더 높은 장기 수익을 얻은 것입니다.</p>
      <p>투자자는 자신의 성과를 주가지수(미국 대기업 500곳의 S&amp;P 500)나 채권지수 같은 <b>벤치마크</b>와 비교합니다. 도움을 원하는 사람은 면허, 자격증(공인 재무설계사 등), 학력, 경력, 비용을 보고 <b>재무 자문가</b>를 고릅니다.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "폭락을 지나며",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya가 1년간 원천징수된 금액", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["장기 연방 세율", `${M.LTCG.join(', ')}%`], ["단기 양도소득", "소득으로 과세"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["평가액", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["연간", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: ${t.on}에 대해, ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "차례가 된 세금이 받침대에서 들어 올려집니다.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `사회보장세: 임금의 ${pc(M.FICA.ss)}를 직원이, 같은 금액을 고용주가 내며 임금 상한까지 적용됩니다. 자영업자는 ${pc(2 * M.FICA.ss)}입니다.`, facts: () => [["Maya의 급여에서", usd(M.SS)], ["임금 상한, 2026년", usd0(M.FICA.base2026)]] },
  med: { text: `메디케어: 전체 임금에 대해 양쪽이 각각 ${pc(M.FICA.med, 2)}를 냅니다. 자영업자는 ${pc(2 * M.FICA.med)}입니다.`, facts: () => [["Maya의 급여에서", usd(M.MED)], ["추가분, 초과 시 " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "한계세율: 다음 과세소득 1달러에 적용되는 세율. 각 세율은 자기 구간 안에서만 적용됩니다.", facts: s => [['income', usd0(brx(s))], ["한계 세율", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "평균세율: 총세액을 과세소득으로 나눈 값. 소득과 함께 오르지만 적용되는 최고 한계세율 아래에 머뭅니다.", facts: s => [['income', usd0(brx(s))], ["평균변화율", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "납부 세액: 한계세율 계단 아래의 면적을 구간별로 더한 것.", facts: s => [["과세 소득", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "과세소득: 세전 공제와 표준공제 또는 항목별 공제를 뺀 소득.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "단순화한 구간표에서의 납부 세액. 기울기가 한계세율입니다.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `${usd0(M.CR.amt)} 소득공제: 과세소득이 ${usd0(M.CR.amt)} 줄어들어 세금은 한계세율을 곱한 만큼 줄어듭니다.`, facts: () => [["한계 세율", pc(M.marginal(M.CR.x), 0)], ["절세액", usd0(M.CR_DED)]] },
  cred: { text: `${usd0(M.CR.amt)} 세액공제: 세금 자체가 ${usd0(M.CR.amt)} 줄어듭니다.`, facts: () => [["공제 전 세금", usd0(M.taxOn(M.CR.x))], ["공제 후 세금", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "공제 전후의 과세소득과 세금.", facts: () => [["과세 소득", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "총급여: 공제 전에 급여 기간에 번 모든 것.", facts: () => [['salary', usd0(M.PAY.salary)], ["급여 기간", M.PAY.periods], ["총급여", usd(M.GROSS)]] },
  pre: { text: "스스로 고른 자발적 공제, 둘 다 세전: 과세 대상 소득에서 빠집니다.", facts: () => [['401(k)', usd(M.K401)], ["건강보험", usd(M.HEALTH)], ["절약되는 소득세", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "법으로 원천징수되는 의무 공제: 소득세와 급여세.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "실수령액: 모든 공제를 뺀 뒤 남는 금액, 급여 지급액.", facts: () => [["실수령액", usd(M.NET)], ["총급여 대비 비율", pc(M.NET / M.GROSS, 0)], ["한 달", usd(M.MONTH_NET)]] },
  plan: { text: "Maya의 한 달 실수령액 계획을 항목별로: 필수는 회색, 선택은 파랑.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "저축: 지출하고 남은 돈, 그리고 경험칙이 따로 떼어 둘 금액.", facts: () => [["Maya의 계획", usd(M.SAVE)], ["실수령액의 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "실수령액에 적용한 50/30/20 경험칙.", facts: () => [["필수, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["선택, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["저축, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `운전자 ${M.POOL.n}명, 모두 큰 손실을 입을 작은 확률이 같습니다.`, facts: () => [["손실 가능성", pc(M.POOL.p, 0)], ["손실의 크기", usd0(M.POOL.loss)], ["한 사람당 기대 손실", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "올해 손실을 본 운전자들. 풀이 그들의 보험금을 지급합니다.", facts: () => [['claims', M.HIT.length], ["지급액", usd0(M.POOL_OUT)]] },
  pool: { text: "보험사의 풀: 모두에게서 보험료를, 소수에게 보험금을. 남는 돈이 비용과 이윤을 충당합니다.", facts: () => [["들어온 보험료", usd0(M.POOL_IN)], ["나간 보험금", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `${p.name} 보험: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "차례가 된 보험.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `낮은 자기부담금: 보험료 월 ${usd0(A.prem)}, 의료비 처음 ${usd0(A.ded)}은 본인이 냅니다.`, facts: s => [['bills', usd0(dl(s))], ["1년 기준", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `높은 자기부담금: 월 ${usd0(Bp.prem)}, 의료비 처음 ${usd0(Bp.ded)}은 본인이 냅니다.`, facts: s => [['bills', usd0(dl(s))], ["1년 기준", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "두 플랜의 비용이 같아지는 지점. 이보다 아래에서는 높은 자기부담금이, 위에서는 낮은 자기부담금이 더 쌉니다.", facts: () => [['bills', usd0(M.DED_CROSS)], ["어느 플랜이든", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "올해의 의료비, 없음에서 큰 금액까지 이동.", facts: s => [['bills', usd0(dl(s))], ["더 저렴한 플랜", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `2주에 정액 ${usd0(M.LOANS[i].fee)} 수수료` : `연간 ${pc(M.LOANS[i].apr, 0)}`}.`, facts: () => [["$400의 비용, 14일", usd(M.loanCost(M.LOANS[i]))], ["연이율로 환산", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `${usd0(M.LOAN_AMT)}에 대한 ${M.MORT.terms[0]}년 고정금리 주택담보대출.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["총 이자", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `${usd0(M.LOAN_AMT)}에 대한 ${M.MORT.terms[1]}년 고정금리 주택담보대출.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["총 이자", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "대출의 금리: 높을수록 모든 상환액이 커집니다.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: 부부의 은퇴 소득 중 한 원천.`, facts: () => [["한 달", usd0(M.RETIRE[i][1])], ["소득 비중", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "부부가 은퇴 후 매달 쓸 것으로 예상하는 금액.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["남는 금액", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: ${usd0(M.FDIC)}까지 보호` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk}포인트`], ["기대수익률", `${a.ret}%`]] }])),
  asnow: { text: "차례가 된 자산.", facts: s => [['asset', asset(s).name], ["기대수익률", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name}는 ${ana.from}부터 ${ana.to - 1}까지 매년 ${usd0(M.CMP.per)}을 저축한 뒤 불어나게 둡니다.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["넣은 금액", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name}는 ${ben.from}부터 ${ben.to - 1}까지 매년 ${usd0(M.CMP.per)}을 저축합니다.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["넣은 금액", usd0(M.PUT_IN[1])]] },
  years: { text: "각자 납입하는 연도.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `명목 수익률: 연 ${pc(M.DRAG.ret, 0)}.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `연 ${pc(M.DRAG.fee, 0)} 수수료 후: 연 ${pc(M.DRAG.ret - M.DRAG.fee, 0)}.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `수수료와 ${pc(M.DRAG.infl, 0)} 인플레이션 후, 오늘의 달러 기준: 연 ${pc(M.REAL_RATE, 2)}.`, facts: s => [['year', dt(s).toFixed(0)], ["오늘 이것으로 살 수 있는 것과 같은 구매력", usd0(M.growReal(dt(s)))]] },
  stock: { text: "가상의 수익률로 본 주식 펀드, 3년 차에 30% 하락.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "가상의 수익률로 본 채권 펀드: 더 낮고 더 안정적.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `주식 ${pc(M.MIX_W, 0)}와 채권 ${pc(1 - M.MIX_W, 0)}, 매년 리밸런싱: 분산된 혼합.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `짧은 투자 기간: 하락 직후인 ${M.MIX.need}년 뒤에 돈이 필요합니다.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
