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

export const CO = "ケストレル・ボトルズ";   // the running example (hypothetical)

// ---------- the opener: the Business Canvas, its six components, and the seven Unit 1 deliverables ----------
export const CANVAS = ["組織", "運営", "顧客", "生成物", "市場", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "検証された顧客の問題", topic: '1.1, 1.4' },
  { on: 3, k: "製品のアイデア", topic: '1.4' },
  { on: 0, k: "ビジョン・ステートメント", topic: '1.5' },
  { on: 0, k: "ミッション・ステートメント", topic: '1.5' },
  { on: 1, k: "サプライチェーン計画", topic: '1.8' },
  { on: 4, k: "競争優位の計画", topic: '1.2' },
  { on: 4, k: "PESTEL分析", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "バックパックにボトルを入れて持ち歩く学生", short: 'students', need: "ボトルが漏れて本が濡れる", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "ボトルが重すぎて持ち運べない", n: 5, served: false },
  { k: "会社員", short: "会社員", need: "飲み物が昼までにぬるくなる", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "親", consumer: "親の子ども" };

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
  { k: "コモディティ", eg: "小麦農家", rivals: 9, how: "同一の製品：もっとも低いコストで生産して勝つ", entry: "簡単に参入する" },
  { k: "差別化されたライバル", eg: "コーヒーショップ", rivals: 6, how: "製品がよりよいことを示して勝つ：品質、特徴、サービス、価格、マーケティング", entry: "異なる製品で参入する" },
  { k: "参入障壁", eg: "特許薬", rivals: 3, how: "特許、規制、乏しい供給者、高い創業費用、規模", entry: "障壁に阻まれる" },
  { k: "独占", eg: "町の水道事業", rivals: 1, how: "独自の製品を売る1つの売り手が、障壁を守っている", entry: "入れない" },
];
export const BARRIERS = ["知的財産（特許）", "ライバルを制限する規制", "供給者へのアクセスの制限", "高い創業費用", "大規模生産による低価格"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "政治的", ex: "市が、学校での使い捨てプラスチックボトルを禁止する", s: 1 },
  { f: "経済的", ex: "インフレがステンレス鋼の価格を上げる", s: -1 },
  { f: "社会的", ex: "ライフスタイルの傾向として、学生は1日中ボトルを持ち歩く", s: 1 },
  { f: "技術的", ex: "オンラインストアは、どこにいる学生にも届く", s: 1 },
  { f: "環境的", ex: "顧客は、再利用でき、リサイクルできる製品を求める", s: 1 },
  { f: "法的", ex: "食品に触れるものの安全規則により、新しいふたはすべて試験が必要だ", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["ミルブルック", "イーストポート"];
export const SCORES = [
  { f: "政治的", a: 1, b: 0, why: ["地元の農場から買うための州の補助金", "どちらの方向のプログラムもなし"] },
  { f: "経済的", a: -1, b: 2, why: ["家計の所得が低め", "高い所得、低い失業率"] },
  { f: "社会的", a: 2, b: -1, why: ["地元産の食べ物を大切にする客", "ファストフード文化"] },
  { f: "技術的", a: 0, b: 1, why: ["平均的なインターネットと配達アプリ", "高速インターネット、すべての配達アプリ"] },
  { f: "環境的", a: 2, b: -1, why: ["10マイル以内に農場、長い栽培期間", "農地まで2時間"] },
  { f: "法的", a: -1, b: 0, why: ["レストランの許可が遅い", "ふつうの許可"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "金型と工具", v: 6000 },
  { k: 'human', what: "デザインの仕事と採用", v: 3000 },
  { k: 'financial', what: "創業ローンの利息と手数料", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "よい1年目", units: 900 }, { k: "悪い1年目", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["将来の利益", "問題を解決する満足感", "情熱を追う機会"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["観察、インタビュー、調査", "問題を定義する", "ブレインストーミング、スケッチ、試作", "MVPを見せる", "フィードバックを集める"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "ふたのスケッチと、3Dプリンターでつくった模型" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "顧客サービス", 'communication', "倫理的な行動", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "他社のボトルにも合う、漏れないふた", uses: 0 },
  { k: "カフェの開業", uses: -1 },
  { k: "学校向けのチームボトルの大量注文", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "すべての学生が、何も気にせず、どこにでも水を持ち歩ける世界。";
export const MISSION = "ケストレルは、学生向けに、漏れない断熱ボトルを設計し、オンラインとキャンパス内の店で売り、1本1本を何年も使えるようにつくる。";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "その所有者" },
  { k: "社会的企業", who: "里親のもとを離れる若者を訓練して雇うカフェ", rev: 300000, cost: 270000, to: "その所有者。社会的な目標は、雇用を通じて果たされる" },
  { k: 'nonprofit', who: "フードバンク", rev: 250000, cost: 235000, to: "法律により、フードバンクに再投資される" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["プログラム費", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "政府機関", in: false }, { k: "地域の人々", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "ふたを回収して交換し、その理由を説明する", v: [-2, -1, 0, 3, 1, 1] },
  { k: "ロットを売り、苦情が来たら対応する", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "個人事業主", short: "個人事業主", owners: 1, shield: false, control: "所有者", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "パートナー", funding: 1.5 },
  { k: "有限責任会社（LLC）", short: 'LLC', owners: 3, shield: true, control: "所有者（メンバー）", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "株主（選ばれた取締役会を通じて）", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "製品開発者", "財務マネージャー", "運営マネージャー"];
export const DEPTS = [
  { k: "営業とマーケティング", does: "市場調査、販売戦略、ブランド、顧客との関係" },
  { k: "研究開発", does: "新しい、よりよいモノ、サービス、プロセス" },
  { k: 'operations', does: "モノをつくる、またはサービスを提供する" },
  { k: 'accounting', does: "支出と収入を追う。財務諸表" },
  { k: 'finance', does: "資金の確保と管理。財務データにもとづく戦略" },
  { k: "人事", does: "従業員の採用、訓練、評価" },
];
export const OUTSOURCE = "発送と倉庫保管を、フルフィルメント会社へ";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "手で磨き、手で彫る", per: 15, cost: 26, workers: 1 },
  { k: "大量生産", how: "自動化されたライン", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["原材料", 'components', 'factory', 'warehouse', "流通センター", "小売店", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "台風が鋼の供給者の港を閉鎖する" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "供給者A（海外）", cost: 3.1, defect: 0.5, lead: 21, risk: "嵐と港の遅れ" },
  { k: "供給者B（州内）", cost: 3.8, defect: 0.2, lead: 5, risk: "工場が1つで、余力が少ない" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
