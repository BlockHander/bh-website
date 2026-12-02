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
  { k: 'planning', what: "设定目标并选择实现方式", eg: "两年内开第九家咖啡馆的目标" },
  { k: 'organizing', what: "安排人员、资金和设备来执行计划", eg: "为新店指派经理、预算和烘焙班次" },
  { k: 'leading', what: "指导并激励员工朝目标努力", eg: "向员工说明计划并指导新团队" },
  { k: 'evaluating', what: "对照目标衡量结果并纠正方向", eg: "把咖啡馆的月销售额与目标比较" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "首席执行官",
  depts: [
    { k: "运营部", head: "运营经理", sup: ["烘焙厂主管", "咖啡馆班次主管"] },
    { k: "市场营销", head: "营销经理", sup: ["社交媒体负责人", "销售代表"] },
    { k: "财务部", head: "财务经理", sup: ["会计主管"] },
    { k: "人力资源部", head: "人力资源经理", sup: ['recruiter'] },
  ],
  mission: "好咖啡，就近烘焙",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "公众"];
export const LEAD_SKILLS = ["阐明愿景和使命", "建立高效的团队", "协商解决冲突", "激励他人"];
export const TALK_SKILLS = ["清楚地表达想法", "有说服力地沟通", "有同理心地倾听", "解读并回应反馈"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "烘焙咖啡", who: 'roasters', comp: "烘焙技艺与质量控制", out: false },
  { k: "服务顾客", who: 'baristas', comp: "制作饮品与客户服务", out: false },
  { k: 'marketing', who: "营销团队", comp: "宣传与社交媒体", out: false },
  { k: "向写字楼销售", who: "销售代表", comp: "谈判与客户管理", out: false },
  { k: "管理财务", who: "财务团队", comp: "记账与预算", out: false },
  { k: 'payroll', who: "外部薪资公司", comp: "不是核心竞争力：外包", out: true },
  { k: "送货驾驶", who: "快递公司", comp: "不是核心竞争力：外包", out: true },
];
export const TRAINING = ["中学后教育", 'apprenticeships', "在职培训", "在线培训", "继续教育"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["全职", "兼职", 'temporary', 'contract'];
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
  { k: "健康保险", v: 7000 },
  { k: "退休金配套", v: 2000 },
  { k: "健康储蓄账户", v: 1000 },
  { k: "伤残保险", v: 500 },
  { k: "学费报销", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "生产率损失", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "加薪（5%）", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "灵活的工作时间或地点", "表彰与奖励", "灵活排班", "积极的职场文化"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "满意度评分", v: 4.4, target: 4.5, max: 5, fmt: v => `5 个中的 ${v.toFixed(1)} 个` },
  { k: 'market', kpi: "市场份额", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "准时配送", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "毛利率", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "去年", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "今年", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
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
  { k: "毛利率", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "准时配送", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "客户留存率", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "客户获取成本", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "扩大写字楼的整袋咖啡豆销售，其利润率比咖啡馆饮品更高";
export const TACTICS = ["雇用第二位销售代表", "向办公室提供每月订阅", "在办公室开放日提供咖啡试喝", "沿固定路线每周配送两次"];
export const DATA = ["财务业绩", 'customers', 'competitors', "市场趋势"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "问题", what: "咖啡馆早上的队伍太长，顾客没买就走了。" },
  { k: "备选方案", what: "A：在附近开第九家咖啡馆。B：推出应用提前下单并配送。" },
  { k: "标准", what: "投资回报率、品牌与使命、运营风险、对员工的影响" },
  { k: "评估", what: "按每条标准给每个备选方案打分，并附上依据。" },
  { k: "决策", what: "选出一个，并说明理由；然后用 KPI 跟踪它。" },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "第九家咖啡馆", cost: 400000, profit: 80000 },
  { k: 'B', name: "应用下单与配送", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "投资回报率、成本、利润、总销售额"],
  ['market', "竞争力：它能从对手那里抢到顾客吗？"],
  ['operational', "供应链风险、产能、配送"],
  ['organizational', "对员工的影响"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["投资回报率", "品牌与使命", "运营风险低", "对员工的影响"];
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
  { k: "行业内竞争", short: 'rivalry', v: 5, why: "几十家咖啡馆卖的饮品大同小异；定价能力弱",
    strong: "直接竞争对手多、产品相同、定价能力弱", weak: "竞争对手少、产品有差异、有定价能力" },
  { k: "新进入者的威胁", short: "新进入者", v: 4, why: "开咖啡馆只需要一份租约和一台意式咖啡机：进入壁垒低",
    strong: "进入壁垒低：新进入者轻易进入并抢占份额", weak: "壁垒高：创业成本大、需要许可证、品牌忠诚度高" },
  { k: "替代品的威胁", short: 'substitutes', v: 4, why: "家庭冲泡、能量饮料和加油站咖啡满足同样的需求",
    strong: "替代品多、更便宜、更容易获得或更好", weak: "很少有替代品能同样好地满足需求" },
  { k: "顾客议价能力", short: 'customers', v: 2, why: "成千上万的小买家，没有一个占销售额很大的份额，不过更换很容易",
    strong: "顾客少，每位占销售额的很大份额；获客成本高；转换成本低", weak: "小顾客多；获客成本低；转换成本高" },
  { k: "供应商议价能力", short: 'suppliers', v: 3, why: "有很多生咖啡豆进口商，但精品批次和烘焙机零件来自很少几家",
    strong: "资源提供者少；更换成本高", weak: "提供者多；更换成本低" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "自己的烘焙厂：新鲜的咖啡豆，一项核心竞争力" },
  { q: 1, k: "只有一台烘焙机：一旦故障就会断供" },
  { q: 2, k: "写字楼恢复办公，购买咖啡服务" },
  { q: 3, k: "歉收后生咖啡豆价格上涨" },
  { q: 0, k: "忠实、知名的本地品牌" },
  { q: 1, k: "买了第二台烘焙机后资金有限" },
  { q: 2, k: "一家竞争对手咖啡连锁店关闭了两家门店" },
  { q: 3, k: "一家全国连锁店计划进入本镇" },
];
export const QUAD = [
  { k: "优势", side: 'internal', help: true, act: "发挥" },
  { k: "劣势", side: 'internal', help: false, act: 'address' },
  { k: "机会", side: 'external', help: true, act: "抓住" },
  { k: "威胁", side: 'external', help: false, act: "应对" },
];
export const ACTIONS = [
  "向写字楼推广烘焙厂的新鲜度",
  "签合同保养一台备用烘焙机",
  "向关闭门店附近的写字楼推销订阅服务",
  "用一年期供货合同锁定咖啡豆价格",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
