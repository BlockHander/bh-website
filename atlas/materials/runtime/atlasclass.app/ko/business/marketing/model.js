// Marketing (AP Business with Personal Finance, Unit 2): every number, list and name the pages, plates, readouts and figure
// use, and each scene's clock. The businesses and their data are hypothetical, made up to teach with, and the pages say so;
// the one real case (New Coke, 1985) is stated only as far as it is well documented. The lists (sources of customer data,
// influences, Cialdini's principles, research methods, the six stages, the promotional mix) follow the CED's own wording.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}`;
export const pct = (v, n = 1) => `${(100 * v).toFixed(n)}%`;

// ---------- the opener: the marketing mix around one target customer ----------
export const MIX = [
  { k: 'product', topic: '2.4', what: "판매하는 것: 제품의 특징, 품질, 브랜드" },
  { k: 'price', topic: '2.5', what: "고객이 내는 값과 그 뒤의 전략" },
  { k: 'place', topic: '2.6', what: "고객이 제품을 어디서 어떻게 얻을 수 있는지" },
  { k: 'promotion', topic: '2.7', what: "기업이 고객에게 제품을 알리는 방법" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "구독자 목록", kind: 'digital' }, { k: "온라인 계정", kind: 'digital' }, { k: "클릭 추적 소프트웨어", kind: 'digital' },
  { k: "추적 앱", kind: 'digital' }, { k: "소셜 미디어 모니터링", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "다른 기업에서 구입한 데이터", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["온라인 검색", 'purchases', "신용카드 번호", "소셜 미디어 게시물", "위치 정보"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["30세 미만", "30세 이상"], SEG_RIDE = ["출퇴근용으로 탐", "스포츠용으로 탐"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "마야", age: 24, lines: ["시내에서 방을 세 들어 삶, 차 없음", "일 년 내내 4마일을 자전거로 출근", "도난과 펑크를 걱정함", "휴대폰으로 가격을 비교함"] };
export const segNow = c => { const u = runU(c); return { u, sort: smooth(0.08, 0.38, u) * (1 - smooth(0.9, 0.99, u)), pick: smooth(0.45, 0.6, u) * (1 - smooth(0.86, 0.95, u)) }; };

// ---------- 2.1 relationships: a hypothetical coffee roaster's customer acquisition cost and lifetime value ----------
export const ACQ = { ads: 6000, marketing: 2500, sales: 1500, customers: 400, referred: 100 };
export const ACQ_COST = ACQ.ads + ACQ.marketing + ACQ.sales;               // $10,000
export const CAC = ACQ_COST / ACQ.customers;                               // $25
export const CAC_REF = ACQ_COST / (ACQ.customers + ACQ.referred);          // $20: referred customers cost nothing extra
// a bag a month at $8: $96 a year; a loyal customer stays 4 years, a one-time customer 1
export const LTV = { bag: 8, perYear: 12, loyal: 4, once: 1 };
export const YEAR_SPEND = LTV.bag * LTV.perYear;                           // $96
export const LTV_LOYAL = YEAR_SPEND * LTV.loyal, LTV_ONCE = YEAR_SPEND * LTV.once;   // $384, $96
export const spendAt = (t, years) => YEAR_SPEND * Math.min(Math.max(t, 0), years);   // cumulative, spent evenly through the year
export const ltvT = c => 5 * smooth(0.04, 0.78, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));   // years 0 → 5 and back

// ---------- 2.2 buying decisions: the rational process, the habit, and four kinds of influence ----------
export const RATIONAL = ["필요를 인식한다", "정보 수집", "대안을 평가한다", "결정하고 구매한다"];
export const RIVAL_BY = ['price', "차별화된 특징", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "나이, 성별, 교육, 소득, 예산, 직업, 생활방식", how: "구매자가 필요로 하고, 원하고, 살 여유가 되는 것" },
  { k: 'psychological', eg: "가치관과 신념, 지각, 학습, 동기", how: "제품에 대한 태도와 구매 의향" },
  { k: "사회적·문화적", eg: "또래, 가족, 사회적 지위, 문화 규범, 미디어", how: "무엇을 사는 것이 받아들일 만하고, 바람직하고, 적절한지" },
  { k: 'situational', eg: "매장 설계(소음, 조명, 배치), 시기, 구하기 쉬움", how: "구매를 부추기거나 막는 일시적 조건" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["제품, 매장에서", "제품, 온라인으로", "대체재"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "배달 앱이 온라인 주문을 쉽게 만든다", 'technology', "배달 앱"], [8.5, "새 법이 제품을 팔 수 있는 곳을 제한한다", 'legal', "새 법"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "드물어 보일수록 더 갖고 싶어 한다", tactic: "“한정 기간 특가” 또는 “이 가격에 마지막 한 개”" },
  { k: 'authority', rule: "사람들은 권위 있는 인물을 따르는 경향이 있다", tactic: "의사가 제품을 추천하고 제공자의 자격을 보여 준다" },
  { k: 'consensus', rule: "사람들은 사회 집단의 규범을 따르는 경향이 있다", tactic: "별점과 후기가 대부분의 구매자가 좋아한다는 것을 보여 준다" },
  { k: 'liking', rule: "사람들은 좋아하거나 공감하는 사람에게 설득된다", tactic: "광고에 표적 고객처럼 보이고 행동하는 사람이 나온다" },
  { k: 'reciprocity', rule: "사람들은 호의를 갚아야 한다고 느낀다", tactic: "무료 샘플, 무료 체험, 선물" },
  { k: 'consistency', rule: "사람들은 자기 이미지에 맞는 행동을 되풀이한다", tactic: "“건강을 챙기는 쇼핑객이 사는 것”" },
  { k: 'unity', rule: "사람들은 자신이 속한 집단에 설득된다", tactic: "독점적인 온라인 커뮤니티, 고객이 함께 만드는 제품" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "고객에게 가치를 만든다: 문제와 해결책의 적합성" },
  { k: 'feasible', test: "기업이 가진 자원, 기술, 전문성, 시간으로 만들어 제공할 수 있다" },
  { k: 'viable', test: "시장에서 수익을 낼 수 있다" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "가방 안에서 미끄러지고 샌다." };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "많은 사람의 정량적 의견" },
  { k: "포커스 그룹", x: 0, z: 0, data: "소수의 정성적, 심층 의견과 후속 질문" },
  { k: 'interviews', x: 0.35, z: 0, data: "정성적, 일대일, 후속 질문 포함" },
  { k: 'experiments', x: 1, z: 0.5, data: "통제된 환경에서의 행동" },
  { k: 'observations', x: 0.7, z: 0, data: "자연스러운 환경에서의 행동" },
  { k: "A/B 테스트", x: 1, z: 1, data: "두 실행 가능한 대안에 대한 실제 반응" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "“10% 할인”을 앞세움", b: "“무료 배송”을 앞세움" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "직장인", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "새 맛이 정말 맛있다고 생각하지 않으세요?", good: "새 맛의 맛을 1점에서 5점으로 평가하면 어떻습니까?" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed(우리)", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "막대 그래프", shows: "개별 데이터 점 사이의 비교", what: "네 주스 기업의 작년 매출" },
  { k: "누적 막대 그래프", shows: "데이터와 그 하위 범주 사이의 비교", what: "제품 라인별로 나눈 우리의 연도별 판매" },
  { k: "선 그래프", shows: "시간에 따른 추세", what: "우리의 연도별 고객 수" },
  { k: "원 그래프", shows: "부분과 전체의 관계", what: "매출 기준 각 기업의 시장 점유율" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "아이디어 생성: 시장조사, R&amp;D, 브레인스토밍" },
  { k: 'validation', focus: "고객과 아이디어 시험: MVP, 제품-시장 적합성을 위해" },
  { k: 'design', focus: "재료 조달, 프로토타입, 비용 추정, 특징에 대한 피드백" },
  { k: 'messaging', focus: "가치 제안과 제품 포지셔닝" },
  { k: 'production', focus: "제품 제작, 공정과 공급망 설정, 수요에 맞추기" },
  { k: 'launch', focus: "주문 접수, 유통, 표적 세분 시장에 마케팅" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "브랜드 인지도를 높여 첫 수요를 만든다" },
  { k: 'growth', from: 2, to: 4.4, sales: "빠르게 성장", focus: "새 경쟁자와 차별화하고, 품질을 개선하고, 홍보하고 광고한다" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "시장 점유율 유지: 브랜드 충성도, 차별화, 가격 인하, 혁신" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "비용을 줄이거나 재설계하고, 필요하면 단종한다" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `단위당 원가에 원하는 이익을 더함(여기서는 ${MARKUP * 100}%)` },
  { k: 'competitive', price: RIVAL, why: "경쟁자의 가격에 맞춤" },
  { k: 'value-based', price: VALUE, why: "고객이 느끼는 가치" },
  { k: 'penetration', price: PEN.now, why: `빨리 점유율을 얻으려고 낮게 책정, 나중에 ${usd(PEN.later)}으로 인상` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "경쟁자와 가격에 합의", when: "미국을 포함한 많은 나라에서 불법" },
  { k: "바가지 가격", what: "위기 때문에 수요가 높은 제품의 가격을 인상", when: "미국의 많은 주와 나라에서 불법" },
  { k: "가격 차별", what: "같은 제품에 세분 시장마다 다른 가격을 매김", when: "인종, 국적, 성별 또는 그 밖의 보호되는 지위를 이유로 하면 불법" },
];

// ---------- 2.6 channels: a hypothetical maker of a $30 backpack, direct or through a wholesaler and retailers ----------
export const MAKE = 8;                                                          // cost to make one
export const CHAIN = [['maker', 14], ['wholesaler', 18], ['retailer', 30]];     // the price each sells at
export const DIRECT = { price: 30, cost: 9, units: 2000 };                      // own website: shipping, payments, service
export const INDIRECT = { units: 9000 };
export const DIRECT_KEEP = DIRECT.price - DIRECT.cost;                          // $21 a unit
export const DIRECT_PROFIT = (DIRECT_KEEP - MAKE) * DIRECT.units;               // $26,000
export const INDIRECT_PROFIT = (CHAIN[0][1] - MAKE) * INDIRECT.units;           // $54,000
export const placeNow = c => runU(c);

// ---------- 2.7 the promotional mix, and digital marketing ----------
export const TOOLS = [
  { k: "미디어 광고", eg: "TV, 라디오, 신문, 옥외 광고판", when: "한 번에 많은 사람에게 하나의 메시지" },
  { k: "인적 판매", eg: "판매 설득, 시연", when: "고객 한 명에게 자세한 설명과 시연" },
  { k: "판매 촉진", eg: "할인과 쿠폰", when: "더 빠른 결정, 팔리지 않은 재고 처분" },
  { k: "다이렉트 마케팅", eg: "전단과 브로슈어", when: "많은 잠재 고객에게 표적화된 메시지" },
  { k: "홍보(PR)", eg: "보도 자료, 언론 인터뷰", when: "특정 판매가 아니라 호의적인 대중 이미지" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "소셜 미디어", "모바일 앱"];
