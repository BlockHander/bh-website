// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["매출원가(COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>매출총이익</b>", usd(F0.gp), usd(F1.gp)],
  ["매출총이익률", pc(F0.gpm), pc(F1.gpm)],
  ["영업비용", usd(F0.opex), usd(F1.opex)],
  ["<b>영업이익</b>", usd(F0.op), usd(F1.op)],
  ["영업이익률", pc(F0.opm), pc(F1.opm)],
  ["현금흐름(현금 변동)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "올해", "작년", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "보수 산정 방법", `${M.CROSS}개일 때의 급여`], [
  ["시급", `시급 $${M.PAY.wage} × ${M.PAY.hours}시간`, usd(M.payHourly())],
  ["연봉", `연봉 ${usd(M.PAY.salary)} ÷ ${M.PAY.weeks}주`, usd(M.paySalary())],
  ["성과급(건당)", `만든 1개당 $${M.PAY.piece}`, usd(M.payPiece(M.CROSS))],
  ['commission', `기본급 $${M.PAY.base} + 판매 1개당 $${M.PAY.comm}`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "연간"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>총보상</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "투자 비용", "연간 추가 이익", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: 카페", "B: 앱"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>가중 합계</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "강한 경우", "약한 경우"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>내부</b>", `<b>강점</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>약점</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>외부</b>", `<b>기회</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>위협</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "5장", title: "경영과 전략", sub: "이끌기, 측정하기, 결정하기",
    body: `
      <p class="lede">사업을 시작하는 것은 출발일 뿐입니다. 사업이 돌아가기 시작하면 리더는 그것을 경영해야 합니다. 일하는 사람들을 조직하고, 성과를 측정하고, 다음에 어디로 갈지 결정해야 합니다.</p>
      <p>이 장은 사업 하나를 이 모든 과정에 걸쳐 따라갑니다. ${M.BIZ}는 카페 ${M.CAFES}곳과 사무실로 배달하는 커피 상품 라인을 가진 가상의 지역 로스팅 업체입니다. 그림은 모든 관리자가 돌리는 순환, 곧 계획에서 평가로, 다시 계획으로 돌아가는 과정을 보여 줍니다.</p>
      <p>이 장은 AP 과정의 순서대로 네 부분으로 이루어져 있습니다. 관리자가 직원을 이끌고, 채용하고, 보상하고, 붙잡는 방법(4.1), 핵심성과지표와 벤치마크가 사업이 제 궤도에 있는지 보여 주는 방법(4.2), 전략을 고르고 PACED 모델로 결정을 내리는 방법(4.3), 그리고 시장과 그 안에서 기업의 위치를 판단하는 두 가지 프레임워크인 포터의 5가지 힘과 SWOT 분석(4.4)입니다.</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "경영의 순환",
  },
  {
    kicker: '4.1', title: "경영의 기능", sub: "계획, 조직, 지휘, 평가",
    body: `
      <p class="lede"><b>경영</b>은 기업이 목표를 이루기 위해 <b>인적, 재무적, 물적 자원</b>을 어떻게 쓸지 계획하고, 조직하고, 이끌고, 평가하는 과정입니다.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. ${M.BIZ}의 경우: ${f.eg}.</li>`).join('')}</ul>
      <p>경영은 한 사람의 일이 아닙니다. 경영에는 <b>모든 층위</b> 관리자의 결정, 행동, 리더십이 포함됩니다. 기업 전체의 방향을 정하는 경영진, 부서를 운영하는 관리자, 매일의 업무를 지휘하는 감독자입니다.</p>
      <p><b>전문 부서</b>(운영, 마케팅, 재무, 인사)를 이끄는 관리자는 직원의 업무가 기업의 <b>비전과 사명</b>에서 벗어나지 않도록 조율합니다. 그림에서는 지시가 한 부서를 따라 빨간색으로 내려가고, 보고가 파란색으로 올라오며, 그 위에 모든 부서가 따르는 사명이 놓여 있습니다.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "조직도",
  },
  {
    kicker: '4.1', title: "리더십과 의사소통", sub: "팀, 갈등, 동기 부여, 피드백",
    body: `
      <p class="lede">리더와 관리자는 시간의 많은 부분을 다른 사람과 이야기하는 데 씁니다. ${M.STAKE.slice(0, -1).join(', ')}, 그리고 ${M.STAKE.at(-1)}입니다. 그래서 기업은 리더십과 의사소통 능력을 중요하게 봅니다.</p>
      <p>핵심 <b>리더십 능력</b>은 다음과 같습니다.</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>동기 부여가 중요한 까닭은 <b>동기가 부여된 직원</b>이 더 생산적이고, 더 오래 남고, 고객, 동료, 팀과 더 탄탄한 관계를 맺을 가능성이 크기 때문입니다. 이 모든 것이 기업의 성과로 나타납니다.</p>
      <p>리더, 관리자, 직원 모두에게 중요한 핵심 <b>의사소통 능력</b>에는 ${M.TALK_SKILLS.slice(0, -1).join(', ')}, 그리고 ${M.TALK_SKILLS.at(-1)}가 있습니다. 그림에서 관리자는 이해관계자 한 명 한 명에게 차례로 메시지를 보내고(빨간색) 그들의 피드백을 받아 옵니다(파란색). 의사소통은 양방향으로 흐릅니다.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "관리자와 이해관계자",
  },
  {
    kicker: '4.1', title: "핵심 역량을 위한 채용", sub: "누가 일하고, 어떻게 배우는가",
    body: `
      <p class="lede">리더와 관리자는 기업의 <b>매일의 업무</b>, 곧 제품을 생산하고 제공하기, 고객에게 마케팅하기, 판매하기, 재무 관리하기를 맡을 직원을 채용합니다.</p>
      <p>업무가 서로 다르기 때문에 기업에는 <b>다양한 핵심 역량</b>, 경험, 배경을 가진 직원이 필요합니다. ${M.BIZ}에는 품질을 관리할 수 있는 로스터, 손님을 응대할 수 있는 바리스타, 사무실과 협상할 수 있는 영업 사원이 필요합니다. 일부 업무는 다른 회사에 <b>외주</b>를 줄 수 있으며, 특히 기업의 핵심 역량이나 운영 활동 밖에 있는 업무가 그렇습니다. 그림에서는 급여 처리와 배달 운전이 벽 바깥에 있습니다.</p>
      <p>숙련된 직원을 채용하거나 키우는 것은 <b>사업성</b>에 필수입니다. 기술이나 훈련이 부족한 직원은 결함 있는 제품을 만들거나 서비스를 제대로 하지 못해, 기업이 고객, 브랜드 평판, 매출을 잃을 수 있습니다. 어떤 기술은 드물거나 훈련에 오래 걸려서 채용하기 어렵습니다.</p>
      <p>훈련은 ${M.TRAINING.slice(0, -1).join(', ')} 또는 ${M.TRAINING.at(-1)}에서 받을 수 있습니다.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "안과 밖의 업무",
  },
  {
    kicker: '4.1', title: "직원에게 보상하기", sub: "근무 형태와 보상 방식",
    body: `
      <p class="lede">기업은 일부 직원은 <b>정규직</b>으로, 일부는 <b>시간제</b>, <b>임시직</b>, <b>계약직</b>으로 고용하고, 서로 다른 방식으로 보수를 지급합니다.</p>
      ${payTable}
      <p>그림은 가상의 한 주를 그린 것입니다. 시급과 월급은 생산량에 따라 변하지 않습니다. <b>성과급</b>(만든 1개당 정해진 금액)과 <b>수수료</b>(직원이 판 금액의 일정 몫)는 생산량과 함께 늘어서 노력에 보상을 주지만, 한가한 주에는 적게 줍니다. 이 숫자들로는 시급, 성과급, 수수료가 모두 ${M.CROSS}개일 때 ${usd(M.payHourly())}을 줍니다. <b>이익 공유</b>는 직원에게 기업 이익의 일부를 줍니다. ${M.BIZ}의 영업이익 ${usd(F1.op)} 중 ${pc(M.SHARE.pct)}를 직원 ${M.SHARE.staff}명이 나누면 1인당 ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)}입니다.</p>
      <p>기업이 어떤 방식을 쓰는지는 업종, 직무, 법적 규정(연방 최저임금은 2009년부터 시간당 $${M.MIN_WAGE.toFixed(2)}이며, 더 높게 정한 주도 많습니다), 그리고 좋은 직원을 두고 <b>경쟁사보다 얼마나 높게 제시해야 하는가</b>에 달려 있습니다. 고용주는 보통 <b>학력, 기술, 생산성</b>을 따져 보수를 정합니다.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "생산량에 따른 주급",
  },
  {
    kicker: '4.1', title: "복리후생과 인력 유지", sub: "총 보상, 그리고 사람을 붙잡는 것이 이득인 까닭",
    body: `
      <p class="lede">보수는 임금이나 월급이 전부가 아닙니다. 보상에는 <b>복리후생</b>이 포함될 수 있습니다. 건강보험, 퇴직 저축 제도, 건강 저축 제도에 대한 납입금, 장애 보험, 교육비 환급, 유급 휴가입니다.</p>
      ${compTable}
      <p>이 가상의 매장 관리자의 경우 복리후생이 ${usd(M.COMP[0].v)} 연봉에 ${usd(M.BENEFITS)}을 더하고, 유급 휴가 ${M.PTO_DAYS}일이 붙습니다.</p>
      <p>기업은 직원에게 동기를 부여하고 붙잡기 위해 임금 인상, 승진, 보너스 같은 <b>인센티브</b>를 씁니다. 좋은 직원을 붙잡는 편이 새 직원을 뽑아 교육하는 것보다 대개 비용이 적게 들기 때문입니다. 그림에서 관리자를 교체하는 데는 ${usd(M.REPLACE_TOTAL)}(${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')})가 들고, ${M.KEEP[0].k.match(/\d+%/)[0]} 임금 인상과 보너스에는 ${usd(M.KEEP_TOTAL)}가 듭니다.</p>
      <p>모든 보상이 돈은 아닙니다. 기업은 ${M.INTANGIBLE.slice(0, -1).join(', ')}, 그리고 ${M.INTANGIBLE.at(-1)}로도 직원에게 동기를 부여하고 붙잡습니다.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "총 보상, 교체와 유지 비교",
  },
  {
    kicker: '4.2', title: "핵심성과지표", sub: "목표를 향한 진척을 재는 자료",
    body: `
      <p class="lede"><b>핵심성과지표</b>(KPI)는 기업의 성과, 곧 단기·장기 목표를 향한 진척과 전략이 얼마나 잘 작동하는지를 재는 데 쓰는 자료 값입니다.</p>
      <p>관리자는 <b>사명과 목표</b>, <b>수익성</b>, 그리고 장기적으로 <b>경쟁력과 사업성</b>을 유지하는 일에 연결되는 KPI를 고릅니다. 그래서 KPI는 기업마다, 업종마다 다릅니다. 커피 로스팅 업체는 커피 잔 수와 배달을 추적하고, 소프트웨어 회사는 구독자 수와 서비스 중단 시간을 추적합니다.</p>
      <p>그림은 ${M.BIZ}의 대시보드입니다. 목표 종류마다 KPI가 하나씩 있고, 각각 목표와 비교합니다. 파란색 게이지는 목표를 달성한 것이고, 빨간색은 못 미친 것입니다.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPI는 매번 같은 방식으로 측정하고 누군가 그에 따라 행동할 때만 쓸모가 있습니다. 목표 미달은 단순한 숫자가 아니라 경영진이 답해야 할 질문입니다.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "KPI 대시보드",
  },
  {
    kicker: '4.2', title: "재무 KPI", sub: "매출, 마진, 현금흐름",
    body: `
      <p class="lede">기업은 매출, 매출원가(COGS), 매출총이익과 매출총이익률, 영업비용, 영업이익과 영업이익률, 현금흐름 같은 KPI로 <b>재무 건전성</b>을 점검합니다.</p>
      ${finTable}
      <p><b>매출총이익</b> = 매출 − COGS이고, <b>매출총이익률</b>은 이를 매출로 나눈 값입니다. ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. <b>영업이익</b>은 여기서 영업비용(임금, 임대료, 마케팅)까지 뺍니다. ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}이므로 <b>영업이익률</b>은 ${pc(F1.opm)}입니다.</p>
      <p>올해 두 마진이 모두 올랐으므로 매출 1달러당 남는 이익이 늘었습니다. 하지만 ${M.BIZ}가 두 번째 로스터에 현금 ${usd(M.ROASTER)}를 냈기 때문에 <b>현금흐름</b>은 마이너스가 되었습니다. 이익이 나는 기업도 현금이 모자랄 수 있고, 그래서 관리자는 둘 다 추적합니다.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "2년 치 매출과 그 구성",
  },
  {
    kicker: '4.2', title: "고객 KPI와 운영 KPI", sub: "확보 비용, 생애 가치, 정시 배송",
    body: `
      <p class="lede">기업은 고객 확보 비용, 고객 생애 가치, 만족도 평가, 유지율, 총매출, 시장 점유율 같은 KPI로 <b>마케팅과 판매</b> 목표를 향한 진척을 측정합니다.</p>
      <ul>
        <li><b>고객 확보 비용</b>(CAC): 마케팅 지출 ÷ 신규 고객 = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>고객 생애 가치</b>(CLV): 고객이 관계를 맺는 동안 쓸 것으로 기대되는 금액으로, 주문당 $${M.CUST.order} × 연 ${M.CUST.visits}회 주문 × ${M.CUST.years}년 = ${usd(M.CLV)}. CLV가 CAC보다 훨씬 크면 신규 고객 한 명 한 명이 얻을 가치가 있습니다.</li>
        <li><b>유지율</b>: 로열티 회원 ${M.CUST.start.toLocaleString('en-US')}명 중 ${M.CUST.kept}명이 1년 뒤에도 구매 중이므로 ${pc(M.RETAIN)}. <b>만족도</b>는 5점 만점에 ${M.CUST.sat.toFixed(1)}점.</li>
        <li><b>시장 점유율</b>: ${usd(M.MKT.size)} 규모의 지역 시장에서 ${usd(F1.rev)}, 곧 ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p><b>운영</b> 목표에는 고유한 KPI가 있습니다. <b>단위당 비용</b>(COGS ÷ 잔 수 = 한 잔에 ${M.usd2(M.UNIT_COST)}), <b>배송 비용</b>(배송 한 건에 ${M.usd2(M.DELIV_EACH)}), <b>주문 정확도</b>(${M.OPS.orders.toLocaleString('en-US')}건 중 ${M.OPS.right.toLocaleString('en-US')}건이 정확, ${pc(M.ACCURACY)}), 그리고 <b>정시 배송 비율</b>(${pc(M.ON_TIME)}. 그림에서는 ${M.GRID}건마다 ${M.LATE}건이 늦습니다)입니다.</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "고객 한 명의 비용과 가치, 배송 오십 건",
  },
  {
    kicker: '4.2', title: "벤치마크", sub: "과거와 비교하고, 업계와 비교하기",
    body: `
      <p class="lede"><b>벤치마크</b>는 자료를 표준과 비교하는 데 쓰는 기준점입니다. 기업 자체의 이력에서 가져온 <b>내부</b> 벤치마크일 수도, 업계 기준에서 가져온 <b>외부</b> 벤치마크일 수도 있습니다.</p>
      ${benchTable}
      <p>기업은 KPI를 벤치마크와 비교해 알려진 표준에 견준 성과를 판단하는데, 두 종류가 서로 다른 결론을 낼 수도 있습니다. ${M.BIZ}의 매출총이익률은 작년(${pc(F0.gpm)})보다 높지만 업계의 ${pc(M.BENCH[0].ind)}에는 못 미칩니다. 정시 배송률은 작년보다 떨어졌지만 여전히 업계보다 높습니다. 그림에서 검은 눈금은 작년, 파란 눈금은 업계이고, 빨간 막대는 업계 벤치마크보다 낮다는 뜻입니다.</p>
      <p>방향이 중요합니다. 대부분의 KPI는 높을수록 좋지만, 고객 확보 비용 같은 비용은 낮을수록 좋습니다. 그래서 ${usd(M.BENCH[3].last)}에서 올랐더라도 업계 ${usd(M.BENCH[3].ind)}보다 낮은 ${usd(M.CAC)}는 좋은 결과입니다.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "KPI 네 개와 벤치마크 두 개",
  },
  {
    kicker: '4.3', title: "전략과 전술", sub: "목표에 이르는 계획",
    body: `
      <p class="lede"><b>전략</b>은 목표를 이루기 위한 계획이나 접근입니다. 기업 전략은 <b>경쟁 우위</b> 확보, 사명 이행, 매출 증대, 비용 절감, 이익 증대 같은 목표에 기업이 어떻게 이를지를 설명합니다.</p>
      <p>기업은 역량, 경쟁 환경, 업종이 서로 다르기 때문에 서로 다른 전략을 추구합니다. ${M.BIZ}의 목표는 ${M.GOAL.years}년 안에 영업이익률을 ${pc(M.GOAL.from)}에서 ${pc(M.GOAL.to)}로 높이는 것이고, 전략은 ${M.STRAT}입니다.</p>
      <p>분명한 전략이 있으면 기업은 하나의 목표나 과제에 <b>자원을 동원하고 정렬</b>할 수 있어 성공 가능성이 높아집니다. 이어서 전략은 결정과, 전략을 앞으로 나아가게 하는 행동인 <b>전술</b>의 선택을 이끕니다.</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>전략을 정하고, 전략이 효과가 있는지 판단하고, 바꾸기 위해 기업은 ${M.DATA.slice(0, -1).join(', ')}과 ${M.DATA.at(-1)}에 관한 <b>자료</b>를 파악하고, 모으고, 추적합니다. 그림에서는 결과가 각 전술에서 자료를 거쳐 전략으로 되돌아 흐릅니다.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "목표, 전략, 전술, 자료",
  },
  {
    kicker: '4.3', title: "PACED 모델", sub: "숙고하여 결정하는 방법",
    body: `
      <p class="lede">관리자와 개인은 중요한 결정에 <b>숙고 과정</b>을 자주 씁니다. 문제를 정의하고, 대안을 개발하고, 기준을 세우고, 대안을 평가해 가장 좋은 것을 정합니다. <b>PACED 모델</b>은 그 다섯 단계에 이름을 붙인 것입니다.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>순서가 중요합니다. 평가하기 <b>전에 기준</b>을 정하면 관리자가 먼저 고르고 나중에 이유를 찾는 일을 막을 수 있고, 진짜 <b>대안</b>을 적어도 두 가지 나열하면 첫 아이디어에 대한 예 아니면 아니요 식의 결정이 되지 않습니다.</p>
      <p>AP 시험의 Business Decision 문제도 같은 단계를 따릅니다. 기업 하나, 문제나 기회 하나, 대안 두 가지가 주어지고, 기준, 근거를 든 비교, 그리고 권고를 요구합니다.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "문제, 대안, 기준, 평가, 결정",
  },
  {
    kicker: '4.3', title: "의사결정 기준과 ROI", sub: "정량적 비용·편익과 무형의 비용·편익",
    body: `
      <p class="lede"><b>의사결정 기준</b>은 결정에서 저울질하는 핵심 비용과 편익입니다. 생산비, 총매출, 이익에 미치는 영향처럼 <b>정량화할 수 있는</b> 것도 있고, 평판, 사명, 핵심 가치에 미치는 영향처럼 <b>무형</b>인 것도 있습니다.</p>
      <p>기준에는 대개 재무적 기준이 들어갑니다. 어느 선택지가 <b>투자수익률</b>(ROI), 곧 투자로 늘어난 이익을 그 비용으로 나눈 값이 가장 큰가 하는 것입니다.</p>
      ${roiTable}
      <p>A의 ROI는 ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}, B는 ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}입니다. A는 금액으로는 이익을 더 많이 늘리지만, 투자한 1달러당 더 많이 버는 쪽은 B입니다.</p>
      <p>다른 기준은 다음과 같습니다.</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "비용, 추가 이익, ROI",
  },
  {
    kicker: '4.3', title: "대안 비교하기", sub: "프레임워크, 상충 관계, 불완전한 자료",
    body: `
      <p class="lede">관리자는 <b>전략 프레임워크</b>로 대안을 평가합니다. 이를 통해 기업은 각 선택지의 내부 변수와 외부 변수를 장기 목표 및 전략과 견주어 체계적으로 따져 볼 수 있습니다. 가중 의사결정 매트릭스는 가장 간단한 것 중 하나입니다.</p>
      ${matTable}
      <p>각 점수에 기준의 가중치를 곱하고 그 곱을 더합니다. A는 ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, B는 ${M.TOT0.B.toFixed(1)}입니다. B가 근소하게 이깁니다.</p>
      <p>하지만 기준들은 <b>서로 충돌</b>하고, 각 기준을 얼마나 중요하게 볼지는 누군가 정해야 합니다. 그림에서 브랜드와 사명의 가중치는 ${M.W1[1].toFixed(1)}로 오르고 ROI의 가중치는 ${M.W1[0].toFixed(1)}로 내려갑니다. A의 합계는 ${M.TOT1.A.toFixed(1)}로 오르고 B는 ${M.TOT1.B.toFixed(1)}로 내려갑니다. 답은 3분의 1쯤 가면 뒤집힙니다.</p>
      <p>관리자는 흔히 충돌하는 기준의 우선순위를 <b>제한적이거나 불완전한 자료</b>로 정해야 합니다. 여기서는 예상 이익과 짐작한 점수가 그렇습니다. 그래서 신중한 결정도 틀릴 수 있습니다. 좋은 과정은 추론을 눈에 보이게 해서 자료가 들어오는 대로 점검하고 고칠 수 있게 합니다.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "가중 의사결정 매트릭스",
  },
  {
    kicker: '4.4', title: "포터의 5가지 힘", sub: "시장에서 이익 내기가 얼마나 어려운가",
    body: `
      <p class="lede"><b>포터의 5가지 힘(Porter’s Five Forces)</b>은 하버드 경영대학원의 마이클 포터가 1979년 <i>Harvard Business Review</i>에서 제시한 것으로, 시장의 경쟁 강도, 매력도, 잠재 수익성을 판단하는 프레임워크입니다. 기업은 이를 이용해 어떤 새 시장에 들어갈지, 또는 어떤 가격 전략을 쓸지 정할 수 있습니다.</p>
      <p>각 힘은 한 집단의 힘이 기업의 경쟁 능력을 어떻게 위협할 수 있는지를 설명합니다.</p>
      <ul>
        <li><b>경쟁 강도</b>: 기존 기업들이 얼마나 치열하게 경쟁하는가로, 경쟁자의 수, 제품이 얼마나 차별화되어 있는가, 가격 결정력이 얼마나 되는가로 정해집니다. 대개 가장 강한 힘입니다.</li>
        <li><b>신규 진입자의 위협</b>: 새 기업이 얼마나 쉽게 들어올 수 있는가로, <b>진입 장벽</b>으로 정해집니다.</li>
        <li><b>대체재의 위협</b>: 같은 고객 욕구를 채우지만 직접 경쟁자는 아닌 제품으로, 카페에 집에서 내려 마시는 커피가 그렇습니다.</li>
        <li><b>고객 교섭력</b>: 구매자가 가격을 끌어내리는 힘으로, 고객의 수, 고객 확보 비용, 그리고 제품이나 브랜드를 바꾸는 데 드는 금전적·심리적 비용인 <b>전환 비용</b>에 따라 달라집니다.</li>
        <li><b>공급자 교섭력</b>: 자원 공급자가 투입 비용, 곧 원자재와 부품의 가격을 올릴 수 있는 능력입니다. 자원 시장의 경쟁이 얼마나 치열한가에 따라 공급자의 힘이 정해집니다.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "시장을 둘러싼 5가지 힘",
  },
  {
    kicker: '4.4', title: "5가지 힘 읽기", sub: "힘이 강하면 덜 매력적인 시장",
    body: `
      <p class="lede">경쟁의 힘이 강하면 잠재 이익이 줄어들기 때문에 시장은 <b>덜 매력적</b>이고, 힘이 약하면 <b>더 매력적</b>입니다.</p>
      ${forceTable}
      <p>각 힘을 판단하려면 기업은 이렇게 묻습니다. 직접 경쟁자는 몇이고, 그 제품은 얼마나 비슷한가? 진입 장벽은 얼마나 높은가? 고객은 다른 방법으로 욕구를 얼마나 쉽게 채울 수 있는가? 고객은 몇이고, 각각 매출의 몇 퍼센트를 차지하며, 바꾸는 데 얼마나 드는가? 쓸 수 있는 공급자는 몇이고, 바꾸는 데 얼마나 드는가?</p>
      <p>${M.BIZ}의 지역 커피 시장은 ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}(각각 5점 만점)로 25점 중 ${M.FORCE_SUM}점입니다. 경쟁 강도, 진입, 대체재는 강하고, 고객은 많고 작아서 약하며, 공급자는 그 중간입니다. 그림에서는 각 힘이 차례로 약함에서 강함으로 움직이고, 가운데 블록, 곧 남아서 만들어질 몫은 힘이 더해질수록 줄어듭니다.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "각 힘, 약함에서 강함까지",
  },
  {
    kicker: '4.4', title: "SWOT 분석", sub: "강점, 약점, 기회, 위협",
    body: `
      <p class="lede"><b>SWOT 분석</b>은 기업이 목표를 이루고 경쟁력을 유지하는 능력에 영향을 주는 내부 요인과 외부 요인을 평가하는 프레임워크입니다.</p>
      <ul>
        <li><b>강점</b>은 내부의 이점입니다. 핵심 역량, 브랜드 인지도, 지식재산, 제품 품질, 넉넉한 자금, 숙련된 직원, 효율적인 공급망 등이 있습니다.</li>
        <li><b>약점</b>은 내부의 불리한 점입니다. 핵심 역량 부족, 낮은 브랜드 인지도, 제품 결함, 한정된 자금, 숙련된 직원 채용의 어려움, 부실한 고객 서비스, 낡은 기술, 공급망 위험 등이 있습니다.</li>
        <li><b>기회</b>는 기업이 통제할 수 없는 외부 요인 가운데 도움이 될 수 있는 것입니다. 시장 성장, 경쟁 감소, 새로운 기술, 정부 규제의 유리한 변화 등이 있습니다.</li>
        <li><b>위협</b>은 기업이 통제할 수 없는 외부 요인 가운데 해가 될 수 있는 것입니다. 투입 비용 상승, 자연재해, 불리한 규제, 그리고 고객이 욕구를 채우는 방식을 바꾸는 <b>파괴적 혁신</b>이 있습니다.</li>
      </ul>
      <p>요인을 분류하는 기준은 두 가지 질문입니다. 기업의 안에 있는가 밖에 있는가, 그리고 도움이 되는가 해가 되는가? 그림은 ${M.BIZ}의 요인을 격자에 하나씩 분류합니다.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "SWOT 격자",
  },
  {
    kicker: '4.4', title: "SWOT 적용하기", sub: "격자에서 전략으로",
    body: `
      <p class="lede">SWOT 분석은 기업의 <b>내부 역량</b>(재무, 물적, 인적 자원, 그리고 브랜드 인지도, 평판, 지식재산 같은 무형 자산)을 살펴보고, 경쟁사, 업계 기준, 과거 실적, 외부 환경과 비교해 각각이 강점인지 약점인지 판단합니다.</p>
      <p><b>외부 요인</b>(시장의 잠재 규모, 고객 선호, <b>PESTEL</b> 요인, 곧 ${M.PESTEL.slice(0, -1).join(', ')}와 ${M.PESTEL.at(-1)}, 그리고 포터의 5가지 힘)을 평가해 환경이 유리한지 판단합니다.</p>
      ${swotTable}
      <p>결과는 전략적 결정을 이끕니다. 강점은 <b>살리고</b>, 약점은 <b>보완하고</b>, 기회는 <b>활용하고</b>, 위협에는 <b>대응합니다</b>. ${M.BIZ}의 경우는 다음과 같습니다.</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "SWOT에서 행동으로",
  },
];

export const PLATES = {
  functions: { text: "경영의 네 가지 기능이 하나의 고리 위 단계로 놓여 있고, 평가는 다시 계획으로 이어집니다.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "경영이 지휘하는 대상: 인적 자원(직원), 재무 자원(돈), 물적 자원(장비와 건물).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "돈, 신용" : "로스터, 카페, 밴"]) },
  work: { text: "경영이 순환을 따라 도는 모습.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "최고경영자가 기업 전체를 이끌고 소유주에게 책임을 집니다.", facts: () => [['level', 'executive']] },
  mission: { text: "모든 부서의 업무가 맞춰지는 비전과 사명.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "부서 관리자는 전문 부서를 이끌고 직원의 업무를 조율합니다.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "감독자는 자신에게 보고하는 직원의 매일 업무를 지휘합니다.", facts: () => [['level', "일선"]] },
  links: { text: "보고 체계: 각 사람은 위의 관리자 한 명에게 보고합니다.", facts: () => [] },
  flow: { text: "지시가 부서를 따라 내려가고(빨간색), 보고가 다시 올라옵니다(파란색).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "리더는 모든 이해관계자와 소통합니다. 분명하고 설득력 있게 말하고, 듣고, 피드백에 따라 행동합니다.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "기업의 리더가 상대하는 사람들.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "나가는 메시지(빨간색)와 돌아오는 피드백(파란색).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: 스스로 하는 일에 핵심 역량이 있습니다.`, facts: () => [["안에서 하는 업무", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "매일의 업무와 각 업무에 필요한 역량.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["담당", t.who], ['competency', t.comp]]; } },
  staff: { text: "각 업무에 필요한 역량으로 채용했거나 훈련받은 직원.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "핵심 역량 밖의 업무로, 다른 회사에서 사 옵니다.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "가상의 한 주 동안의 시급(검은색), 월급(회색), 수수료(파란색) 보수.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `성과급: 만든 1개당 $${M.PAY.piece}. 바쁜 주에 가장 많이, 한가한 주에 가장 적게 줍니다.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "한가한 주부터 바쁜 주까지의 주간 생산량.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "총 보상: 월급에 복리후생을 더한 금액. 가상의 수치입니다.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "관리자가 떠났을 때 교체하는 데 드는 비용. 가상의 수치입니다.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "관리자를 붙잡는 데 드는 비용: 임금 인상과 보너스. 가상의 수치입니다.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `${M.BIZ}의 KPI, 목표 종류마다 하나씩.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)}(목표 ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `${d.k} 목표이며 ${d.kpi}로 측정합니다. ${M.met(d) ? "목표 달성." : "목표 미달."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "해마다의 매출을 COGS, 영업비용, 영업이익으로 나눈 것.", facts: () => M.FIN.map(y => [y.yr, `매출 ${usd(y.rev)}, COGS ${usd(y.cogs)}, 영업비용 ${usd(y.opex)}`]) },
  opprofit: { text: "영업이익: 매출 − COGS − 영업비용.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, 마진 ${pc(y.opm)}`]) },
  cash: { text: "현금흐름: 한 해 동안의 현금 변동. 이익과 현금은 같은 것이 아닙니다.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "고객 확보 비용: 마케팅 지출 ÷ 신규 고객.", facts: () => [['spending', usd(M.CUST.spend)], ["신규 고객", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "고객 생애 가치: 평균 주문 × 연간 주문 횟수 × 햇수로, 여기서는 해마다 쌓아 올립니다.", facts: () => [['order', `$${M.CUST.order}`], ["연간", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `정시 배송, ${M.GRID}건씩: 늦은 건은 빨간색.`, facts: () => [["정시", pc(M.ON_TIME)], ["주문 정확도", pc(M.ACCURACY)], ["배송 한 건당 비용", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "올해의 KPI, 각각 자기 눈금 위에서.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["올해", b.fmt(b.v)], ["작년 대비", M.beats(b, b.last) ? 'better' : 'worse'], ["업계 대비", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "내부 벤치마크: 기업 자신의 과거.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "외부 벤치마크: 업계 표준.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "전략이 뒷받침하는 목표.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "전략: 기업이 목표에 이르는 방법.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "전술: 전략을 실행하는 행동.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "전략을 정의하고, 평가하고, 수정하는 자료.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "PACED 모델: 숙고하여 결정하는 다섯 단계.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "테이블 위에 놓인 두 가지 대안.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "단계를 거쳐 가는 결정.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "각 대안에 처음 드는 비용.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "각 대안이 해마다 더할 것으로 예상되는 추가 이익.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "투자수익률: 추가 이익 ÷ 투자 비용.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "각 대안을 기준마다 1~5점으로 매긴 점수. 5점이 가장 좋음(위험은 5점이 가장 위험이 낮음).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "각 기준이 얼마나 중요한가. 가중치를 ROI에서 브랜드로 옮기면 결정이 뒤집힙니다.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "가중 합계: 더 높은 쪽(빨간색)이 이깁니다.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `${M.BIZ}의 지역 커피 시장: Juniper(파란색)와 경쟁자들.`, facts: () => [] },
  potential: { text: "힘이 남겨 두는 이익: 힘이 강해질수록 줄어듭니다.", facts: () => [['forces', `25점 중 ${M.FORCE_SUM}점`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `5개 중 ${f.v}개`], ["강한 경우", f.strong], ["약한 경우", f.weak]] }])),
  swotboard: { text: "SWOT: 기업의 안과 밖은 행, 도움이 됨과 해가 됨은 열.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `${M.BIZ}의 요인을 각각 해당 사분면으로 분류한 것.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "각 사분면으로 무엇을 할 것인가.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
