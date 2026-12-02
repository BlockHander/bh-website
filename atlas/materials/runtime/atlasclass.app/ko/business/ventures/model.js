// Businesses, competition, and new ideas (AP Business with Personal Finance, Unit 1): every number the pages, plates,
// readouts and figure use, and each scene's clock. The running example, Kestrel Bottles (a leak-proof insulated water
// bottle for students), and every other business, market, survey and score here are hypothetical, made up to teach with;
// the pages say so. The course facts (the six canvas components, the Unit 1 deliverables, the department list) are the
// CED's (AP Business with Personal Finance Course and Exam Description, effective Fall 2026).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
const sum = a => a.reduce((s, x) => s + x, 0);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const CO = "Kestrel Bottles";   // the running example (hypothetical)

// ---------- the opener: the Business Canvas, its six components, and the seven Unit 1 deliverables ----------
export const CANVAS = ["조직", "운영", "고객", "생성물", "시장", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "검증된 고객 문제", topic: '1.1, 1.4' },
  { on: 3, k: "제품 아이디어", topic: '1.4' },
  { on: 0, k: "비전 선언문", topic: '1.5' },
  { on: 0, k: "사명 선언문", topic: '1.5' },
  { on: 1, k: "공급망 계획", topic: '1.8' },
  { on: 4, k: "경쟁 우위 계획", topic: '1.2' },
  { on: 4, k: "PESTEL 분석", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "가방에 물병을 넣고 다니는 학생", short: 'students', need: "병이 새서 책이 젖음", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "병이 너무 무거워 들고 다니기 힘듦", n: 5, served: false },
  { k: "직장인", short: "직장인", need: "정오가 되면 음료가 미지근해짐", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "부모", consumer: "부모의 아이" };

// ---------- 1.1 value: what a bottle is worth to a customer, its price, and what it costs to make ----------
export const VAL = { worth: 30, price: 24, cost: 9 };
export const CAPTURE = VAL.price - VAL.cost;     // $15 a bottle kept by the business
export const KEEP = VAL.worth - VAL.price;       // $6 of worth the customer gets above the price
// the column builds over a run: cost, then the captured margin, then the customer's share; then empties
export const valG = c => { const u = runU(c); return { cost: smooth(0.04, 0.2, u), cap: smooth(0.24, 0.42, u), keep: smooth(0.46, 0.64, u), out: smooth(0.9, 0.99, u) }; };

// ---------- 1.2 a market: sellers ask high, buyers offer low, and a prevailing price emerges ----------
// a pint of strawberries at a farmers' market (hypothetical): each seller's opening ask and each buyer's opening offer
export const ASKS = [6.0, 5.5, 5.0, 4.75], OFFERS = [2.0, 2.5, 3.0, 3.5];
export const PRICE = 4.0;   // where they meet
export const PRICE_AXIS = [1, 7];
// over a run every ask and offer moves to the market price, trades happen, then they return to the opening quotes
export const mktG = c => { const u = runU(c); return smooth(0.06, 0.5, u) * (1 - smooth(0.82, 0.97, u)); };
export const quote = (open, c) => open + (PRICE - open) * mktG(c);

// ---------- 1.2 competitiveness: four markets from most to least competitive, and a would-be entrant ----------
export const MARKETS = [
  { k: "상품", eg: "밀 농장", rivals: 9, how: "동일한 제품: 가장 낮은 비용으로 생산해 승리", entry: "쉽게 진입함" },
  { k: "차별화된 경쟁자", eg: "커피숍", rivals: 6, how: "제품이 더 낫다는 것을 보여 주어 승리: 품질, 기능, 서비스, 가격, 마케팅", entry: "다른 제품으로 진입함" },
  { k: "진입 장벽", eg: "특허 의약품", rivals: 3, how: "특허, 규제, 부족한 공급업자, 높은 창업 비용, 규모", entry: "장벽에 막힘" },
  { k: "독점", eg: "한 도시의 상수도 공사", rivals: 1, how: "독특한 제품의 판매자가 하나뿐이며 자기 장벽을 지킴", entry: "들어갈 수 없음" },
];
export const BARRIERS = ["지식재산(특허)", "경쟁자를 제한하는 규제", "공급업자에 대한 제한된 접근", "높은 창업 비용", "대규모 생산에서 나오는 낮은 가격"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "정치", ex: "시가 학교에서 일회용 플라스틱 병을 금지함", s: 1 },
  { f: "경제", ex: "인플레이션이 스테인리스강의 가격을 올림", s: -1 },
  { f: "사회", ex: "학생들이 생활 방식 트렌드로 종일 물병을 들고 다님", s: 1 },
  { f: "기술", ex: "온라인 매장은 어디에 있는 학생에게든 닿음", s: 1 },
  { f: "환경", ex: "고객이 재사용하고 재활용할 수 있는 제품을 원함", s: 1 },
  { f: "법적", ex: "식품 접촉 안전 규정이 새 뚜껑마다 시험을 요구함", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "정치", a: 1, b: 0, why: ["지역 농장에서 사들이면 주 보조금", "어느 쪽으로도 제도 없음"] },
  { f: "경제", a: -1, b: 2, why: ["낮은 가계 소득", "높은 소득, 낮은 실업"] },
  { f: "사회", a: 2, b: -1, why: ["지역에서 키운 식품을 중시하는 손님", "패스트푸드 문화"] },
  { f: "기술", a: 0, b: 1, why: ["평균적인 인터넷과 배달 앱", "빠른 인터넷, 모든 배달 앱"] },
  { f: "환경", a: 2, b: -1, why: ["10마일 안에 농장, 긴 재배 기간", "두 시간 거리의 농지"] },
  { f: "법적", a: -1, b: 0, why: ["느린 영업 허가", "보통의 허가"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "금형과 공구", v: 6000 },
  { k: 'human', what: "디자인 작업과 채용", v: 3000 },
  { k: 'financial', what: "창업 대출의 이자와 수수료", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "좋은 첫해", units: 900 }, { k: "나쁜 첫해", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["앞으로의 이익", "문제를 푸는 보람", "열정을 좇을 기회"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["관찰, 인터뷰, 설문", "문제 정의", "브레인스토밍, 스케치, 시제품", "MVP 보여 주기", "피드백 모으기"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "뚜껑의 스케치와 3D 프린트 모형" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "고객 서비스", 'communication', "윤리적 행동", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "다른 브랜드의 병에도 맞는 새지 않는 뚜껑", uses: 0 },
  { k: "카페 개업", uses: -1 },
  { k: "학교를 위한 팀 병 대량 주문", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "모든 학생이 어디서나 아무 걱정 없이 물을 들고 다닐 수 있는 세상.";
export const MISSION = "Kestrel은 학생을 위해 새지 않는 단열 물병을 설계하고, 온라인과 캠퍼스 매장에서 팔며, 하나하나 오래 쓰도록 만듭니다.";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "소유주" },
  { k: "사회적 기업", who: "보호 시설을 떠나는 청년을 교육하고 고용하는 카페", rev: 300000, cost: 270000, to: "소유주, 사회적 목표는 고용을 통해 달성" },
  { k: 'nonprofit', who: "푸드 뱅크", rev: 250000, cost: 235000, to: "법에 따라 푸드 뱅크에 다시 투자됨" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["프로그램 수수료", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "정부 기관", in: false }, { k: "지역 주민", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "뚜껑을 리콜해 교체하고 이유를 설명", v: [-2, -1, 0, 3, 1, 1] },
  { k: "배치를 그대로 팔고 불만은 들어오는 대로 처리", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "개인 사업체", short: "개인 사업체", owners: 1, shield: false, control: "소유주", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "동업자들", funding: 1.5 },
  { k: "유한 책임 회사(LLC)", short: 'LLC', owners: 3, shield: true, control: "소유주(구성원)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "주주, 선출된 이사회를 통해", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "제품 개발자", "재무 관리자", "운영 관리자"];
export const DEPTS = [
  { k: "영업과 마케팅", does: "시장 조사, 영업 전략, 브랜드, 고객 관계" },
  { k: "연구개발", does: "새롭고 더 나은 재화, 서비스, 공정" },
  { k: 'operations', does: "재화를 만들거나 서비스를 제공하기" },
  { k: 'accounting', does: "지출과 수입 추적, 재무제표" },
  { k: 'finance', does: "자금 확보와 관리, 재무 자료에서 도출하는 전략" },
  { k: "인사", does: "직원 채용, 교육, 평가" },
];
export const OUTSOURCE = "물류 대행 회사에 맡긴 배송과 창고 보관";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "손으로 연마하고 손으로 새김", per: 15, cost: 26, workers: 1 },
  { k: "대량 생산", how: "자동화 라인", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["원자재", 'components', 'factory', 'warehouse', "유통 센터", "소매점", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "태풍이 강철 공급업자의 항구를 닫음" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "공급업자 A(해외)", cost: 3.1, defect: 0.5, lead: 21, risk: "폭풍과 항만 지연" },
  { k: "공급업자 B(주 내)", cost: 3.8, defect: 0.2, lead: 5, risk: "공장 한 곳, 여유 생산 능력 부족" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
