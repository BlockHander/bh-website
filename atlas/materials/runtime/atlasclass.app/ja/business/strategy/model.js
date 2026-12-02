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
export const BIZ = "ジュニパー・コーヒー", CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: "目標を立て、それを達成する方法を選ぶこと", eg: "2年以内に9店舗目のカフェを開く目標" },
  { k: 'organizing', what: "計画を実行するために、人、お金、設備を整えること", eg: "新しい店舗に、マネージャー、予算、焙煎の担当シフトを割り当てること" },
  { k: 'leading', what: "目標に向けて人を導き、やる気を引き出すこと", eg: "従業員に計画を説明し、新しいチームを指導すること" },
  { k: 'evaluating', what: "結果を目標と照らして測り、軌道を修正すること", eg: "カフェの月ごとの売上を目標と比べること" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "最高経営責任者（CEO）",
  depts: [
    { k: "運営", head: "運営マネージャー", sup: ["焙煎所の監督者", "カフェのシフト監督者"] },
    { k: "マーケティング", head: "マーケティングマネージャー", sup: ["SNS担当リーダー", "営業担当者"] },
    { k: "財務", head: "財務マネージャー", sup: ["経理の監督者"] },
    { k: "人事", head: "人事マネージャー", sup: ['recruiter'] },
  ],
  mission: "おいしいコーヒーを、地元の近くで焙煎",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "国民"];
export const LEAD_SKILLS = ["ビジョンとミッションを明確に語る", "生産的なチームをつくる", "対立を調整する", "人をやる気にさせる"];
export const TALK_SKILLS = ["考えをはっきり表現する", "説得力をもって伝える", "共感しながら聞く", "フィードバックを読み取り、応える"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "コーヒーの焙煎", who: 'roasters', comp: "焙煎の技術と品質管理", out: false },
  { k: "お客さまへの接客", who: 'baristas', comp: "ドリンクづくりと顧客サービス", out: false },
  { k: 'marketing', who: "マーケティングチーム", comp: "販促とSNS", out: false },
  { k: "オフィスへの販売", who: "営業担当者", comp: "交渉とアカウント管理", out: false },
  { k: "財務の管理", who: "財務チーム", comp: "簿記と予算管理", out: false },
  { k: 'payroll', who: "外部の給与計算会社", comp: "中核的な能力ではない：外部委託", out: true },
  { k: "配達の運転", who: "宅配会社", comp: "中核的な能力ではない：外部委託", out: true },
];
export const TRAINING = ["中等教育後の教育", 'apprenticeships', "職場での訓練（OJT）", "オンライン研修", "継続教育"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["フルタイム", "パートタイム", 'temporary', 'contract'];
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
  { k: "健康保険", v: 7000 },
  { k: "退職金の上乗せ拠出", v: 2000 },
  { k: "医療貯蓄口座", v: 1000 },
  { k: "障害保険", v: 500 },
  { k: "学費の補助", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "生産性の低下", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "昇給（5%）", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "柔軟な勤務時間または勤務地", "表彰と報酬", "柔軟なシフト", "前向きな職場文化"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "満足度評価", v: 4.4, target: 4.5, max: 5, fmt: v => `5区中${v.toFixed(1)}区` },
  { k: 'market', kpi: "市場シェア", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "期日どおりの配達", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "売上総利益率", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "昨年", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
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
  { k: "売上総利益率", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "期日どおりの配達", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "顧客の継続率", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "顧客獲得コスト", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "カフェのドリンクより利益率の高い、オフィス向けのコーヒー豆（ホール）の販売を伸ばす";
export const TACTICS = ["2人目の営業担当者を採用する", "オフィスに月額の定期購入を提案する", "オフィスの公開日にコーヒーを試飲してもらう", "決まったルートで週2回配達する"];
export const DATA = ["財務実績", 'customers', 'competitors', "市場の動向"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "問題", what: "朝のカフェの行列が長すぎて、お客さまが買わずに帰ってしまう。" },
  { k: "代替案", what: "A：近くに9店舗目のカフェを開く。B：配達つきのアプリでの事前注文を始める。" },
  { k: "基準", what: "投資利益率、ブランドと使命、運営リスク、従業員への影響" },
  { k: "評価", what: "それぞれの案を、それぞれの基準で、根拠とともに採点する。" },
  { k: "決定", what: "1つを選び、その理由を述べる。そのあとKPIで追跡する。" },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "9店舗目のカフェ", cost: 400000, profit: 80000 },
  { k: 'B', name: "アプリでの注文と配達", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "投資利益率、コスト、利益、総売上"],
  ['market', "競争力：ライバルから顧客を奪えるか。"],
  ['operational', "サプライチェーンのリスク、生産能力、配達"],
  ['organizational', "従業員への影響"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["投資利益率", "ブランドと使命", "運営リスクの低さ", "従業員への影響"];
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
  { k: "競合他社との競争", short: 'rivalry', v: 5, why: "ほぼ同じドリンクを売るカフェが何十軒もある。価格決定力が小さい",
    strong: "直接の競合が多く、製品が同等で、価格決定力が小さい", weak: "競合が少なく、製品が差別化され、価格決定力がある" },
  { k: "新規参入の脅威", short: "新規参入者", v: 4, why: "カフェに必要なのは賃貸契約とエスプレッソマシンだけ。参入障壁が低い",
    strong: "参入障壁が低い。新規参入者が簡単に入ってきてシェアを奪う", weak: "障壁が高い。多額の創業費用、免許、忠実なブランド" },
  { k: "代替品の脅威", short: 'substitutes', v: 4, why: "自宅での抽出、エナジードリンク、ガソリンスタンドのコーヒーが、同じニーズを満たす",
    strong: "代わりになるものが多く、より安く、より手に入れやすい、またはより優れている", weak: "同じようにニーズを満たす代替品が少ない" },
  { k: "買い手（顧客）の交渉力", short: 'customers', v: 2, why: "小口の買い手が何千人もいて、売上の大きな割合を占める人はいないが、切り替えは簡単",
    strong: "顧客が少なく、1人ひとりが売上の大きな割合を占める。獲得コストが高い。スイッチングコストが低い", weak: "小口の顧客が多い。獲得コストが低い。スイッチングコストが高い" },
  { k: "売り手（供給者）の交渉力", short: 'suppliers', v: 3, why: "生豆の輸入業者は多いが、スペシャルティの豆と焙煎機の部品の供給元は少ない",
    strong: "資源の提供者が少ない。切り替えるのにコストがかかる", weak: "提供者が多い。切り替えるのが安い" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "自前の焙煎所：新鮮な豆という中核的な能力" },
  { q: 1, k: "焙煎機が1台：故障すると供給が止まる" },
  { q: 2, k: "オフィスの再開と、コーヒーサービスの購入" },
  { q: 3, k: "不作のあとの生豆価格の上昇" },
  { q: 0, k: "忠実で、地元でよく知られたブランド" },
  { q: 1, k: "2台目の焙煎機を買ったあとで資金が限られる" },
  { q: 2, k: "ライバルのカフェチェーンが2店舗を閉鎖" },
  { q: 3, k: "全国チェーンが町への進出を計画" },
];
export const QUAD = [
  { k: "強み", side: 'internal', help: true, act: "伸ばす" },
  { k: "弱み", side: 'internal', help: false, act: 'address' },
  { k: "機会", side: 'external', help: true, act: "活かす" },
  { k: "脅威", side: 'external', help: false, act: "備える" },
];
export const ACTIONS = [
  "焙煎所の新鮮さをオフィスに売り込む",
  "予備の焙煎機を契約で整備する",
  "閉店した店の近くのオフィスにサブスクリプションを提案する",
  "1年間の供給契約で豆の価格を固定する",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
