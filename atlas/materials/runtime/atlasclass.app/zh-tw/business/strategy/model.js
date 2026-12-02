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
  { k: 'planning', what: "設定目標並選擇達成的方法", eg: "在兩年內開設第九家咖啡館的目標" },
  { k: 'organizing', what: "安排人員、資金和設備來執行計畫", eg: "為新據點指派經理、預算和烘豆班次" },
  { k: 'leading', what: "帶領並激勵員工朝目標前進", eg: "向員工說明計畫並指導新團隊" },
  { k: 'evaluating', what: "對照目標衡量成果並修正方向", eg: "把咖啡館的每月銷售額與目標比較" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "執行長",
  depts: [
    { k: "營運部", head: "營運經理", sup: ["烘豆廠主管", "咖啡館班別主管"] },
    { k: "行銷", head: "行銷經理", sup: ["社群媒體負責人", "業務代表"] },
    { k: "財務部", head: "財務經理", sup: ["會計主管"] },
    { k: "人力資源部", head: "人資經理", sup: ['recruiter'] },
  ],
  mission: "好咖啡,就近烘焙",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "大眾"];
export const LEAD_SKILLS = ["闡明願景與使命", "建立有生產力的團隊", "協商衝突", "激勵他人"];
export const TALK_SKILLS = ["清楚表達想法", "有說服力地溝通", "以同理心傾聽", "解讀並回應回饋"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "烘焙咖啡", who: 'roasters', comp: "烘焙技藝與品質管制", out: false },
  { k: "服務顧客", who: 'baristas', comp: "調製飲品與客戶服務", out: false },
  { k: 'marketing', who: "行銷團隊", comp: "促銷與社群媒體", out: false },
  { k: "向辦公室銷售", who: "業務代表", comp: "協商與客戶管理", out: false },
  { k: "管理財務", who: "財務團隊", comp: "記帳與預算編列", out: false },
  { k: 'payroll', who: "外部薪資處理公司", comp: "不是核心能力:外包", out: true },
  { k: "外送駕駛", who: "快遞公司", comp: "不是核心能力:外包", out: true },
];
export const TRAINING = ["高中後教育", 'apprenticeships', "在職訓練", "線上訓練", "繼續教育"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["全職", "兼職", 'temporary', 'contract'];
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
  { k: "健康保險", v: 7000 },
  { k: "退休提撥配合款", v: 2000 },
  { k: "健康儲蓄帳戶", v: 1000 },
  { k: "身心障礙保險", v: 500 },
  { k: "學費補助", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "生產力損失", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "加薪(5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "彈性工時或工作地點", "表揚與獎勵", "彈性排班", "正向的職場文化"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "滿意度評分", v: 4.4, target: 4.5, max: 5, fmt: v => `5 個中有 ${v.toFixed(1)} 個` },
  { k: 'market', kpi: "市場佔有率", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "準時配送", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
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
  { k: "準時配送", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "顧客留存率", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "顧客獲取成本", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "擴大辦公室的整包咖啡豆銷售,其利潤率比咖啡館飲品更高";
export const TACTICS = ["僱用第二位業務代表", "提供辦公室每月訂閱", "在辦公室開放日提供咖啡試飲", "依固定路線每週配送 2 次"];
export const DATA = ["財務表現", 'customers', 'competitors', "市場趨勢"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "問題", what: "咖啡館早上的隊伍排得太長,顧客不買就離開了。" },
  { k: "方案", what: "A:在附近開第九家咖啡館。B:推出 App 預先點餐並提供外送。" },
  { k: "準則", what: "投資報酬率、品牌與使命、營運風險、對員工的影響" },
  { k: "評估", what: "依據證據,為每個方案在每項準則上評分。" },
  { k: "決策", what: "選出一個並說明理由;接著用 KPI 追蹤。" },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "第九家咖啡館", cost: 400000, profit: 80000 },
  { k: 'B', name: "App 點餐與外送", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "投資報酬率、成本、利潤、總銷售額"],
  ['market', "競爭力:能不能從對手手中搶下顧客?"],
  ['operational', "供應鏈風險、產能、配送"],
  ['organizational', "對員工的影響"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["投資報酬率", "品牌與使命", "營運風險低", "對員工的影響"];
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
  { k: "同業競爭", short: 'rivalry', v: 5, why: "數十家咖啡館賣的飲品大同小異;定價能力小",
    strong: "直接競爭者多、產品相同、定價能力小", weak: "競爭者少、產品有差異、有定價能力" },
  { k: "新進入者的威脅", short: "新進入者", v: 4, why: "開咖啡館只需要一份租約和一台義式咖啡機:進入障礙低",
    strong: "進入障礙低:新來者容易進入並搶走市占率", weak: "障礙高:創業成本大、需要執照、品牌忠誠度高" },
  { k: "替代品的威脅", short: 'substitutes', v: 4, why: "在家沖煮、能量飲料和加油站咖啡都能滿足同樣的需求",
    strong: "替代選擇多、更便宜、更容易取得或更好", weak: "很少有替代選擇能同樣滿足需求" },
  { k: "顧客議價能力", short: 'customers', v: 2, why: "數以千計的小型買家,沒有一個占銷售額很大比例,但轉換很容易",
    strong: "顧客少,每位占銷售額很大一部分;取得顧客的成本高;轉換成本低", weak: "許多小型顧客;取得顧客的成本低;轉換成本高" },
  { k: "供應商議價能力", short: 'suppliers', v: 3, why: "有許多生咖啡豆進口商,但精品批次和烘豆機零件只有少數幾家供應",
    strong: "資源提供者少;更換成本高", weak: "提供者多;更換成本低" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "自家的烘豆廠:新鮮的豆子,是核心能力" },
  { q: 1, k: "只有一台烘豆機:一旦故障供應就中斷" },
  { q: 2, k: "辦公室重新開放,需要咖啡服務" },
  { q: 3, k: "歉收後生咖啡豆價格上漲" },
  { q: 0, k: "忠實且知名的在地品牌" },
  { q: 1, k: "買了第二台烘豆機後資金有限" },
  { q: 2, k: "一家競爭的連鎖咖啡館關閉兩間分店" },
  { q: 3, k: "全國性連鎖品牌計畫進入這個小鎮" },
];
export const QUAD = [
  { k: "優勢", side: 'internal', help: true, act: "善用" },
  { k: "劣勢", side: 'internal', help: false, act: 'address' },
  { k: "機會", side: 'external', help: true, act: "把握" },
  { k: "威脅", side: 'external', help: false, act: "因應" },
];
export const ACTIONS = [
  "向辦公室行銷烘豆廠的新鮮度",
  "簽約租用備用烘豆機的維修服務",
  "在關閉的分店附近推銷辦公室訂閱方案",
  "以一年期的供貨合約鎖定咖啡豆價格",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
