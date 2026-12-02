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
export const BIZ = 'Juniper Coffee', CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: 'setting goals and choosing how to reach them', eg: 'a target to open a ninth café within two years' },
  { k: 'organizing', what: 'arranging people, money and equipment to carry out the plan', eg: 'assigning a manager, a budget and a roaster shift to the new site' },
  { k: 'leading', what: 'directing and motivating people toward the goal', eg: 'explaining the plan to staff and coaching the new team' },
  { k: 'evaluating', what: 'measuring results against the goal and correcting course', eg: 'comparing the café’s monthly sales with its target' },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: 'Chief executive',
  depts: [
    { k: 'Operations', head: 'operations manager', sup: ['roastery supervisor', 'café shift supervisor'] },
    { k: 'Marketing', head: 'marketing manager', sup: ['social media lead', 'sales representative'] },
    { k: 'Finance', head: 'finance manager', sup: ['accounts supervisor'] },
    { k: 'Human resources', head: 'HR manager', sup: ['recruiter'] },
  ],
  mission: 'great coffee, roasted close to home',
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', 'the public'];
export const LEAD_SKILLS = ['articulating the vision and mission', 'building productive teams', 'negotiating conflicts', 'motivating people'];
export const TALK_SKILLS = ['expressing ideas clearly', 'communicating persuasively', 'listening empathetically', 'interpreting and responding to feedback'];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: 'roasting coffee', who: 'roasters', comp: 'roasting craft and quality control', out: false },
  { k: 'serving customers', who: 'baristas', comp: 'drink making and customer service', out: false },
  { k: 'marketing', who: 'marketing team', comp: 'promotion and social media', out: false },
  { k: 'selling to offices', who: 'sales representative', comp: 'negotiation and account management', out: false },
  { k: 'managing finances', who: 'finance team', comp: 'bookkeeping and budgeting', out: false },
  { k: 'payroll', who: 'an outside payroll firm', comp: 'not a core competency: outsourced', out: true },
  { k: 'delivery driving', who: 'a courier company', comp: 'not a core competency: outsourced', out: true },
];
export const TRAINING = ['postsecondary education', 'apprenticeships', 'on-the-job training', 'online training', 'continuing education'];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ['full time', 'part time', 'temporary', 'contract'];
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
  { k: 'health insurance', v: 7000 },
  { k: 'retirement match', v: 2000 },
  { k: 'health savings account', v: 1000 },
  { k: 'disability insurance', v: 500 },
  { k: 'tuition reimbursement', v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: 'lost productivity', v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: 'raise (5%)', v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', 'flexible hours or location', 'recognition and rewards', 'flexible scheduling', 'a positive workplace culture'];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: 'satisfaction rating', v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} of 5` },
  { k: 'market', kpi: 'market share', v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: 'deliveries on time', v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: 'gross profit margin', v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: 'last year', rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: 'this year', rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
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
  { k: 'gross profit margin', v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: 'deliveries on time', v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: 'customer retention', v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: 'customer acquisition cost', v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = 'grow office sales of whole-bean coffee, which earn a higher margin than café drinks';
export const TACTICS = ['hire a second sales representative', 'offer offices a monthly subscription', 'sample coffee at office open days', 'deliver twice a week on a fixed route'];
export const DATA = ['financial performance', 'customers', 'competitors', 'market trends'];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: 'Problem', what: 'Morning lines at the cafés are so long that customers leave without buying.' },
  { k: 'Alternatives', what: 'A: open a ninth café nearby. B: launch app ordering ahead with delivery.' },
  { k: 'Criteria', what: 'return on investment, brand and mission, operational risk, effect on staff' },
  { k: 'Evaluation', what: 'Score each alternative on each criterion, with the evidence.' },
  { k: 'Decision', what: 'Choose one, and say why; then track it with KPIs.' },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: 'a ninth café', cost: 400000, profit: 80000 },
  { k: 'B', name: 'app ordering and delivery', cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', 'return on investment, cost, profit, total sales'],
  ['market', 'competitiveness: does it win customers from rivals?'],
  ['operational', 'supply chain risk, capacity, delivery'],
  ['organizational', 'the effect on employees'],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ['return on investment', 'brand and mission', 'low operational risk', 'effect on staff'];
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
  { k: 'competitive rivalry', short: 'rivalry', v: 5, why: 'dozens of cafés selling much the same drinks; little pricing power',
    strong: 'many direct competitors, equivalent products, little pricing power', weak: 'few competitors, differentiated products, pricing power' },
  { k: 'threat of new entrants', short: 'new entrants', v: 4, why: 'a café needs only a lease and an espresso machine: low barriers to entry',
    strong: 'low barriers to entry: newcomers enter easily and take share', weak: 'high barriers: big start-up costs, licenses, loyal brands' },
  { k: 'threat of substitutes', short: 'substitutes', v: 4, why: 'home brewing, energy drinks and gas-station coffee meet the same need',
    strong: 'many alternatives, cheaper, easier to get or better', weak: 'few alternatives meet the need as well' },
  { k: 'customer power', short: 'customers', v: 2, why: 'thousands of small buyers, none a large share of sales, though switching is cheap',
    strong: 'few customers, each a large share of sales; high acquisition cost; low switching costs', weak: 'many small customers; low acquisition cost; high switching costs' },
  { k: 'supplier power', short: 'suppliers', v: 3, why: 'many green-coffee importers, but specialty lots and roaster parts come from few',
    strong: 'few resource providers; costly to switch', weak: 'many providers; cheap to switch' },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: 'its own roastery: fresh beans, a core competency' },
  { q: 1, k: 'one roaster: a breakdown stops supply' },
  { q: 2, k: 'offices reopening and buying coffee service' },
  { q: 3, k: 'green-coffee prices rising after poor harvests' },
  { q: 0, k: 'a loyal, well-known local brand' },
  { q: 1, k: 'limited funds after buying the second roaster' },
  { q: 2, k: 'a rival café chain closing two shops' },
  { q: 3, k: 'a national chain planning to enter the town' },
];
export const QUAD = [
  { k: 'Strengths', side: 'internal', help: true, act: 'build on' },
  { k: 'Weaknesses', side: 'internal', help: false, act: 'address' },
  { k: 'Opportunities', side: 'external', help: true, act: 'capitalize on' },
  { k: 'Threats', side: 'external', help: false, act: 'respond to' },
];
export const ACTIONS = [
  'market the roastery’s freshness to offices',
  'service a backup roaster under contract',
  'pitch office subscriptions near the closed shops',
  'lock in bean prices with a one-year supply contract',
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
