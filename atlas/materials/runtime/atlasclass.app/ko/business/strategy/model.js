// Management and strategy (AP Business with Personal Finance, Unit 4): every number the pages, plates, readouts and
// figure use, and each scene's clock. One business runs through the chapter: Juniper Coffee, a hypothetical regional
// coffee roaster with eight cafés and an office-delivery line, made up to teach with. Its pay, benefits, KPIs, decision
// and analyses are all hypothetical and computed here from named constants. Real facts (the federal minimum wage,
// Porter's 1979 article) are sourced beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);

export const usd = v => `$${Math.round(v).toLocaleString('en-US')}`;
export const usd2 = v => `$${v.toFixed(2)}`;
export const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
export const BIZ = "Juniper Coffee", CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: "목표를 세우고 이를 이룰 방법을 고르기", eg: "2년 안에 아홉 번째 카페를 연다는 목표" },
  { k: 'organizing', what: "계획을 실행하려고 사람, 돈, 장비를 배치하기", eg: "새 매장에 관리자, 예산, 로스터 근무조를 배정하기" },
  { k: 'leading', what: "사람들이 목표를 향하도록 이끌고 동기를 부여하기", eg: "직원에게 계획을 설명하고 새 팀을 코칭하기" },
  { k: 'evaluating', what: "결과를 목표와 비교해 측정하고 방향을 바로잡기", eg: "카페의 월 매출을 목표와 비교하기" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "최고경영자",
  depts: [
    { k: "운영", head: "운영 관리자", sup: ["로스터리 감독", "카페 교대 근무 감독"] },
    { k: "마케팅", head: "마케팅 관리자", sup: ["소셜 미디어 책임자", "영업 사원"] },
    { k: "재무", head: "재무 관리자", sup: ["회계 감독"] },
    { k: "인사", head: "인사 관리자", sup: ['recruiter'] },
  ],
  mission: "가까운 곳에서 볶은 훌륭한 커피",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "대중"];
export const LEAD_SKILLS = ["비전과 사명을 분명히 밝히기", "생산적인 팀 만들기", "갈등 조정하기", "사람들에게 동기 부여하기"];
export const TALK_SKILLS = ["생각을 분명하게 표현하기", "설득력 있게 소통하기", "공감하며 경청하기", "피드백을 해석하고 대응하기"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "커피 로스팅", who: 'roasters', comp: "로스팅 기술과 품질 관리", out: false },
  { k: "고객 응대", who: 'baristas', comp: "음료 제조와 고객 서비스", out: false },
  { k: 'marketing', who: "마케팅 팀", comp: "홍보와 소셜 미디어", out: false },
  { k: "사무실에 판매하기", who: "영업 사원", comp: "협상과 거래처 관리", out: false },
  { k: "재무 관리", who: "재무 팀", comp: "장부 기록과 예산 편성", out: false },
  { k: 'payroll', who: "외부 급여 대행 업체", comp: "핵심 역량이 아니므로 외주", out: true },
  { k: "배달 운전", who: "택배 업체", comp: "핵심 역량이 아니므로 외주", out: true },
];
export const TRAINING = ["고등교육 이후 과정", 'apprenticeships', "현장 교육", "온라인 교육", "평생 교육"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["정규직", "시간제", 'temporary', 'contract'];
// $20 an hour for 40 hours; a salary of $46,800 a year ($900 a week); $10 a unit (piece rate); $320 base + $6 a unit
// (commission); with these, hourly, piece rate and commission all pay $800 at 80 units a week
export const PAY = { wage: 20, hours: 40, salary: 46800, weeks: 52, piece: 10, base: 320, comm: 6, qmax: 120 };
export const payHourly = () => PAY.wage * PAY.hours;                                   // 800
export const paySalary = () => PAY.salary / PAY.weeks;                                 // 900
export const payPiece = q => PAY.piece * q;
export const payComm = q => PAY.base + PAY.comm * q;
export const CROSS = payHourly() / PAY.piece;                                          // 80 units: piece rate = hourly
export const COMM_CROSS = (payHourly() - PAY.base) / PAY.comm;                         // 80 units: commission = hourly
// profit sharing: a pool of 5% of operating profit split over the staff (FIN below), shown on the page
export const SHARE = { pct: 0.05, staff: 60 };
// the federal minimum wage, $7.25 an hour since 24 July 2009 (Fair Labor Standards Act; U.S. Department of Labor)
export const MIN_WAGE = 7.25;
// the output the figure sweeps through, out and back once a run
export const payQ = c => sweep(c, 20, 110, RUN);

// ---------- 4.1 benefits and retention: one store manager's total compensation, and the cost of replacing one ----------
export const COMP = [
  { k: 'salary', v: 50000 },
  { k: "건강보험", v: 7000 },
  { k: "은퇴 저축 매칭", v: 2000 },
  { k: "건강 저축 계좌", v: 1000 },
  { k: "장애 보험", v: 500 },
  { k: "학비 보전", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "생산성 손실", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "임금 인상(5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "유연한 근무 시간이나 장소", "인정과 보상", "유연한 근무 일정", "긍정적인 직장 문화"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "만족도 평점", v: 4.4, target: 4.5, max: 5, fmt: v => `5개 중 ${v.toFixed(1)}개` },
  { k: 'market', kpi: "시장 점유율", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "정시 배달", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "매출총이익률", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "작년", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "올해", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
].map(y => ({ ...y, gp: y.rev - y.cogs, op: y.rev - y.cogs - y.opex, gpm: (y.rev - y.cogs) / y.rev, opm: (y.rev - y.cogs - y.opex) / y.rev }));
export const ROASTER = 380000;                                                         // the roaster, paid in cash
export const finNow = c => turn(c, FIN.length);

// ---------- 4.2 customer, market and operations KPIs, this year ----------
export const CUST = { spend: 48000, newCust: 4000, order: 6, visits: 30, years: 3, start: 1000, kept: 720, sat: 4.4 };
export const CAC = CUST.spend / CUST.newCust;                                           // $12
export const CLV = CUST.order * CUST.visits * CUST.years;                               // $540
export const RETAIN = CUST.kept / CUST.start;                                           // 72%
export const MKT = { size: 20000000 };                                                  // local coffee-shop sales, a year
export const SHARE_MKT = FIN[1].rev / MKT.size;                                         // 12%
export const OPS = { cups: 400000, orders: 5000, right: 4850, deliveries: 2000, onTime: 1880, delivCost: 7000 };
export const UNIT_COST = FIN[1].cogs / OPS.cups;                                        // $2.10 a cup
export const ACCURACY = OPS.right / OPS.orders;                                         // 97%
export const ON_TIME = OPS.onTime / OPS.deliveries;                                     // 94%
export const DELIV_EACH = OPS.delivCost / OPS.deliveries;                               // $3.50 a delivery
// the figure's grid of 50 deliveries, as many late as the rate says
export const GRID = 50, LATE = Math.round(GRID * (1 - ON_TIME));                        // 3

// ---------- 4.2 benchmarks: this year against last year (internal) and the industry (external) ----------
// up: true if higher is better
export const BENCH = [
  { k: "매출총이익률", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "정시 배달", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "고객 유지율", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "고객 확보 비용", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "카페 음료보다 마진이 높은 원두 판매를 사무실에서 늘린다";
export const TACTICS = ["두 번째 영업 사원 채용", "사무실에 월 구독 제안", "사무실 공개의 날에 커피 시음", "고정 경로로 주 2회 배달"];
export const DATA = ["재무 성과", 'customers', 'competitors', "시장 동향"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "문제", what: "카페의 아침 줄이 너무 길어서 손님이 사지 않고 떠납니다." },
  { k: "대안", what: "A: 가까운 곳에 아홉 번째 카페를 연다. B: 미리 주문하고 배달까지 되는 앱을 출시한다." },
  { k: "기준", what: "투자수익률, 브랜드와 사명, 운영 위험, 직원에게 미치는 영향" },
  { k: "평가", what: "각 대안을 기준마다 근거와 함께 점수로 매깁니다." },
  { k: "결정", what: "하나를 고르고 이유를 말한 뒤, KPI로 추적합니다." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "아홉 번째 카페", cost: 400000, profit: 80000 },
  { k: 'B', name: "앱 주문과 배달", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "투자수익률, 비용, 이익, 총매출"],
  ['market', "경쟁력, 곧 경쟁사에서 고객을 빼앗아 오는가?"],
  ['operational', "공급망 위험, 생산 능력, 배송"],
  ['organizational', "직원에게 미치는 영향"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["투자수익률", "브랜드와 사명", "낮은 운영 위험", "직원에게 미치는 영향"];
export const SCORE = { A: [3, 5, 2, 4], B: [4, 3, 4, 3] };
export const W0 = [0.4, 0.2, 0.2, 0.2], W1 = [0.2, 0.4, 0.2, 0.2];
export const wAt = t => W0.map((w, i) => w + (W1[i] - w) * t);
export const total = (k, w) => SCORE[k].reduce((s, v, i) => s + v * w[i], 0);
export const TOT0 = { A: total('A', W0), B: total('B', W0) };                           // 3.4, 3.6
export const TOT1 = { A: total('A', W1), B: total('B', W1) };                           // 3.8, 3.4
export const FLIP = (TOT0.B - TOT0.A) / ((TOT0.B - TOT0.A) - (TOT1.B - TOT1.A));        // 1/3 of the way across
export const weighT = c => smooth(0.08, 0.42, runU(c)) * (1 - smooth(0.58, 0.92, runU(c)));

// ---------- 4.4 Porter's five forces on Juniper's local coffee market, each rated 1 (weak) to 5 (strong) ----------
// Michael E. Porter, “How Competitive Forces Shape Strategy,” Harvard Business Review, March–April 1979
export const FORCES = [
  { k: "경쟁 강도", short: 'rivalry', v: 5, why: "거의 같은 음료를 파는 카페가 수십 곳이라 가격 결정력이 거의 없음",
    strong: "직접 경쟁자가 많고, 제품이 동등하며, 가격 결정력이 거의 없음", weak: "경쟁자가 적고, 제품이 차별화되어 있으며, 가격 결정력이 있음" },
  { k: "신규 진입자의 위협", short: "신규 진입자", v: 4, why: "카페는 임대 계약과 에스프레소 머신만 있으면 되므로 진입 장벽이 낮음",
    strong: "낮은 진입 장벽: 신규 진입자가 쉽게 들어와 점유율을 빼앗음", weak: "높은 장벽: 큰 창업 비용, 면허, 충성도 높은 브랜드" },
  { k: "대체재의 위협", short: 'substitutes', v: 4, why: "집에서 내려 마시는 커피, 에너지 음료, 주유소 커피가 같은 욕구를 채움",
    strong: "대안이 많고, 더 싸고, 구하기 쉽거나 더 나음", weak: "그만큼 욕구를 잘 채우는 대안이 거의 없음" },
  { k: "고객 교섭력", short: 'customers', v: 2, why: "작은 구매자가 수천 명이라 누구도 매출의 큰 몫이 아니지만 전환은 쉬움",
    strong: "고객이 적어 한 곳이 매출의 큰 몫을 차지함, 고객 확보 비용이 높음, 전환 비용이 낮음", weak: "작은 고객이 많음, 고객 확보 비용이 낮음, 전환 비용이 높음" },
  { k: "공급자 교섭력", short: 'suppliers', v: 3, why: "생두 수입업자는 많지만 스페셜티 로트와 로스터 부품은 소수가 공급함",
    strong: "자원 공급자가 적음, 바꾸는 데 비용이 듦", weak: "공급자가 많음, 바꾸기 쉬움" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "자체 로스터리: 신선한 원두, 핵심 역량" },
  { q: 1, k: "로스터가 한 대뿐: 고장 나면 공급이 멈춤" },
  { q: 2, k: "사무실이 다시 문을 열고 커피 서비스를 구매함" },
  { q: 3, k: "흉작 뒤 생두 가격 상승" },
  { q: 0, k: "충성도 높고 잘 알려진 지역 브랜드" },
  { q: 1, k: "두 번째 로스터를 산 뒤 빠듯해진 자금" },
  { q: 2, k: "경쟁 카페 체인이 두 곳을 닫음" },
  { q: 3, k: "전국 체인이 이 도시 진출을 계획함" },
];
export const QUAD = [
  { k: "강점", side: 'internal', help: true, act: "살린다" },
  { k: "약점", side: 'internal', help: false, act: 'address' },
  { k: "기회", side: 'external', help: true, act: "활용한다" },
  { k: "위협", side: 'external', help: false, act: "대응한다" },
];
export const ACTIONS = [
  "로스터리의 신선함을 사무실에 홍보한다",
  "계약으로 예비 로스터를 정비해 둔다",
  "문을 닫은 가게 근처 사무실에 구독 서비스를 제안한다",
  "1년 공급 계약으로 원두 가격을 고정한다",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
