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
  { k: 'product', topic: '2.4', what: "卖的是什么：它的特点、质量和品牌" },
  { k: 'price', topic: '2.5', what: "顾客付多少钱，以及背后的策略" },
  { k: 'place', topic: '2.6', what: "顾客可以在哪里、以什么方式获得它" },
  { k: 'promotion', topic: '2.7', what: "企业如何告诉顾客它的存在" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "订阅者名单", kind: 'digital' }, { k: "网络账户", kind: 'digital' }, { k: "点击追踪软件", kind: 'digital' },
  { k: "追踪应用", kind: 'digital' }, { k: "社交媒体监测", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "从其他企业购买的数据", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["网络搜索", 'purchases', "信用卡号", "社交媒体帖子", "地理位置"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["30 岁以下", "30 岁及以上"], SEG_RIDE = ["骑车通勤", "骑车运动"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "玛雅", age: 24, lines: ["在市中心租一套公寓；没有车", "一年四季骑 4 英里去上班", "担心被偷和爆胎", "在手机上比价"] };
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
export const RATIONAL = ["认识到需要", "收集信息", "评估备选方案", "决定并购买"];
export const RIVAL_BY = ['price', "差异化的特点", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "年龄、性别、教育、收入、预算、职业、生活方式", how: "买家需要什么、想要什么、买得起什么" },
  { k: 'psychological', eg: "价值观和信念、感知、学习、动机", how: "对产品的态度和购买意愿" },
  { k: "社会和文化", eg: "同龄人、家庭、社会地位、文化规范、媒体", how: "什么样的购买是可以接受的、令人向往的或恰当的" },
  { k: 'situational', eg: "店面设计（噪音、灯光、布局）、时机、可得性", how: "鼓励或阻碍购买的临时条件" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["产品，在店里", "产品，在网上", "一种替代品"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "配送应用让网上下单变得容易", 'technology', "一个配送应用"], [8.5, "一项新法律限制该产品的销售地点", 'legal', "一项新法律"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "一件东西看起来越稀少，人们就越想要", tactic: "“限时优惠”或“这个价格只剩一件”" },
  { k: 'authority', rule: "人们倾向于追随权威人物", tactic: "一位医生为产品背书；展示提供者的资质" },
  { k: 'consensus', rule: "人们倾向于遵从社会群体的规范", tactic: "星级评分和评价表明大多数买家都喜欢它" },
  { k: 'liking', rule: "人们会被自己喜欢或有共鸣的人左右", tactic: "广告里的人看起来、表现得都像目标顾客" },
  { k: 'reciprocity', rule: "人们觉得有义务回报别人的恩惠", tactic: "免费样品、免费试用或赠品" },
  { k: 'consistency', rule: "人们会重复符合自我形象的行为", tactic: "“注重健康的购物者都买什么”" },
  { k: 'unity', rule: "人们会被自己所属的群体左右", tactic: "一个专属的线上社群；顾客共同创造产品" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "为顾客创造价值：问题与解决方案匹配" },
  { k: 'feasible', test: "企业凭它拥有的资源、技术、专业能力和时间，能够制造并提供它" },
  { k: 'viable', test: "它在市场上可以盈利" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "它在我包里滑来滑去还漏水。" };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "来自许多人的定量意见" },
  { k: "焦点小组", x: 0, z: 0, data: "定性的，来自少数人的深入意见，可以追问" },
  { k: 'interviews', x: 0.35, z: 0, data: "定性的，一对一，可以追问" },
  { k: 'experiments', x: 1, z: 0.5, data: "在受控环境中的行为" },
  { k: 'observations', x: 0.7, z: 0, data: "在自然环境中的行为" },
  { k: "A/B 测试", x: 1, z: 1, data: "对两个可行方案的真实反应" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "以“10% off”为主打", b: "以“free shipping”为主打" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "在职成年人", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "你不同意我们的新口味很好吃吗？", good: "从 1 到 5，你如何评价我们新口味的味道？" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed（我们的）", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "条形图", shows: "各个数据点之间的比较", what: "四家果汁企业去年的收入" },
  { k: "堆叠条形图", shows: "数据与其子类别之间的比较", what: "我们每年的销售额，按产品线拆分" },
  { k: "折线图", shows: "随时间变化的趋势", what: "我们每年的顾客数" },
  { k: "饼图", shows: "部分与整体的关系", what: "每家企业按收入计算的市场份额" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "产生创意：市场调研、研发、头脑风暴" },
  { k: 'validation', focus: "与顾客一起检验创意：MVP，用于产品与市场契合" },
  { k: 'design', focus: "采购材料、做原型、估算成本；对特点的反馈" },
  { k: 'messaging', focus: "价值主张和产品的定位" },
  { k: 'production', focus: "把它造出来；确定流程和供应链；匹配需求" },
  { k: 'launch', focus: "接受订单、分销、向目标细分市场推广" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "提高品牌知名度，以创造最初的需求" },
  { k: 'growth', from: 2, to: 4.4, sales: "快速增长", focus: "与新的竞争对手区分开来，提高质量，做推广和广告" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "保持市场份额：品牌忠诚度、差异化、降价、创新" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "削减成本或重新设计；也许停产" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `单位成本加上想要的利润（这里是 ${MARKUP * 100}%）` },
  { k: 'competitive', price: RIVAL, why: "与竞争对手的价格持平" },
  { k: 'value-based', price: VALUE, why: "顾客认为它值多少钱" },
  { k: 'penetration', price: PEN.now, why: `先定低价以快速赢得份额；之后提到 ${usd(PEN.later)}` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "与竞争对手约定价格", when: "在包括美国在内的许多国家是违法的" },
  { k: "哄抬物价", what: "因危机而抬高需求旺盛的产品的价格", when: "在美国许多州和许多国家是违法的" },
  { k: "价格歧视", what: "对不同的细分市场就同一产品收取不同的价格", when: "如果基于种族、国籍、性别或其他受保护的身份，就是违法的" },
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
  { k: "媒体广告", eg: "电视、广播、报纸、广告牌", when: "同时向很多人传递同一条信息" },
  { k: "人员推销", eg: "销售推介、演示", when: "为一位顾客提供细节和演示" },
  { k: "销售促进", eg: "折扣和优惠券", when: "更快做出决定；清理未售出的库存" },
  { k: "直接营销", eg: "传单和宣传册", when: "向许多潜在顾客传递有针对性的信息" },
  { k: "公共关系", eg: "新闻稿、媒体采访", when: "良好的公众形象，而不是某一笔具体的销售" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "社交媒体", "移动应用"];
