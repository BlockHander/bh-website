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
export const CANVAS = ["组织", "运营部", "顾客", "产物", "市场", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "经过验证的顾客问题", topic: '1.1, 1.4' },
  { on: 3, k: "产品创意", topic: '1.4' },
  { on: 0, k: "愿景声明", topic: '1.5' },
  { on: 0, k: "使命声明", topic: '1.5' },
  { on: 1, k: "供应链计划", topic: '1.8' },
  { on: 4, k: "竞争优势计划", topic: '1.2' },
  { on: 4, k: "PESTEL 分析", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "把水瓶放在书包里的学生", short: 'students', need: "水瓶漏水弄湿书本", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "水瓶太重，不便携带", n: 5, served: false },
  { k: "上班族", short: "上班族", need: "饮料到中午就变温了", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "一位家长", consumer: "这位家长的孩子" };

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
  { k: "大宗商品", eg: "小麦农场", rivals: 9, how: "产品相同：靠最低成本生产取胜", entry: "轻易进入" },
  { k: "差异化的对手", eg: "咖啡店", rivals: 6, how: "靠证明产品更好来取胜：质量、功能、服务、价格、营销", entry: "带着不同的产品进入" },
  { k: "进入壁垒", eg: "专利药", rivals: 3, how: "专利、法规、稀缺的供应商、高昂的创业成本、规模", entry: "被壁垒挡在外面" },
  { k: "垄断", eg: "一个小镇的自来水公司", rivals: 1, how: "一个独特产品的唯一卖方，守护着自己的壁垒", entry: "进不去" },
];
export const BARRIERS = ["知识产权（专利）", "限制对手的法规", "获得供应商的机会有限", "高昂的创业成本", "大规模生产带来的低价"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "政治", ex: "该市禁止在学校使用一次性塑料瓶", s: 1 },
  { f: "经济", ex: "通货膨胀抬高了不锈钢的价格", s: -1 },
  { f: "社会", ex: "学生整天带着水瓶，这是一种生活方式趋势", s: 1 },
  { f: "技术", ex: "网店可以触达任何地方的学生", s: 1 },
  { f: "环境", ex: "顾客想要可重复使用、可回收的产品", s: 1 },
  { f: "法律", ex: "食品接触安全规定要求对每个新瓶盖进行测试", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "政治", a: 1, b: 0, why: ["州政府给从本地农场采购的补助", "两边都没有相关项目"] },
  { f: "经济", a: -1, b: 2, why: ["家庭收入较低", "收入高，失业率低"] },
  { f: "社会", a: 2, b: -1, why: ["看重本地种植食物的食客", "快餐文化"] },
  { f: "技术", a: 0, b: 1, why: ["互联网和外卖应用一般", "高速互联网，所有外卖应用都有"] },
  { f: "环境", a: 2, b: -1, why: ["10 英里内有农场，生长季很长", "农田在 2 小时路程之外"] },
  { f: "法律", a: -1, b: 0, why: ["餐厅许可证办得慢", "许可证办理正常"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "模具和工装", v: 6000 },
  { k: 'human', what: "设计工作和招聘", v: 3000 },
  { k: 'financial', what: "创业贷款的利息和费用", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "一个顺利的第一年", units: 900 }, { k: "一个不顺的第一年", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["未来的利润", "解决问题的满足感", "追求热情所在的机会"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["观察、访谈、调查", "界定问题", "头脑风暴、画草图、制作原型", "展示 MVP", "收集反馈"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "瓶盖的草图和 3D 打印模型" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "客户服务", 'communication', "道德行为", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "一款能装在其他品牌水瓶上的防漏瓶盖", uses: 0 },
  { k: "开咖啡馆", uses: -1 },
  { k: "向学校批量订购团队水瓶", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "一个每位学生都能毫不犹豫地随处携带水的世界。";
export const MISSION = "Kestrel 为学生设计防漏保温水瓶，在线上和校园商店销售，并把每一个都做得经久耐用。";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "它的所有者" },
  { k: "社会企业", who: "一家培训并雇用离开寄养家庭的年轻人的咖啡馆", rev: 300000, cost: 270000, to: "它的所有者，其社会目标通过招聘实现" },
  { k: 'nonprofit', who: "一家食物银行", rev: 250000, cost: 235000, to: "依法再投资于食物银行" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["项目费用", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "政府机构", in: false }, { k: "社区成员", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "召回并更换瓶盖，并说明原因", v: [-2, -1, 0, 3, 1, 1] },
  { k: "把这批货卖掉，投诉来了再处理", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "独资企业", short: "独资企业", owners: 1, shield: false, control: "所有者", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "合伙人", funding: 1.5 },
  { k: "有限责任公司（LLC）", short: 'LLC', owners: 3, shield: true, control: "所有者（成员）", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "股东，通过选举产生的董事会", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "产品开发者", "财务经理", "运营经理"];
export const DEPTS = [
  { k: "销售与营销", does: "市场调研、销售策略、品牌、客户关系" },
  { k: "研发", does: "新的、更好的商品、服务和流程" },
  { k: 'operations', does: "生产商品或提供服务" },
  { k: 'accounting', does: "追踪支出和收入；财务报表" },
  { k: 'finance', does: "筹措和管理资金；根据财务数据制定战略" },
  { k: "人力资源", does: "招聘、培训和评估员工" },
];
export const OUTSOURCE = "把运输和仓储外包给一家履约公司";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "手工抛光、手工刻字", per: 15, cost: 26, workers: 1 },
  { k: "大规模生产", how: "一条自动化生产线", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["原材料", 'components', 'factory', 'warehouse', "配送中心", "零售商店", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "一场台风关闭了钢材供应商的港口" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "供应商 A（海外）", cost: 3.1, defect: 0.5, lead: 21, risk: "风暴和港口延误" },
  { k: "供应商 B（州内）", cost: 3.8, defect: 0.2, lead: 5, risk: "只有一家工厂，备用产能很少" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
