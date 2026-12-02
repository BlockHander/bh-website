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
export const CANVAS = ["組織", "營運部", "顧客", "產物", "市場", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "經過驗證的顧客問題", topic: '1.1, 1.4' },
  { on: 3, k: "產品構想", topic: '1.4' },
  { on: 0, k: "願景宣言", topic: '1.5' },
  { on: 0, k: "使命宣言", topic: '1.5' },
  { on: 1, k: "供應鏈計畫", topic: '1.8' },
  { on: 4, k: "競爭優勢計畫", topic: '1.2' },
  { on: 4, k: "PESTEL 分析", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "把水瓶放在背包裡的學生", short: 'students', need: "水瓶會漏到書上", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "水瓶太重,不好帶", n: 5, served: false },
  { k: "上班族", short: "上班族", need: "飲料到中午就變溫了", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "一位家長", consumer: "家長的孩子" };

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
  { k: "大宗商品", eg: "小麥農場", rivals: 9, how: "相同的產品:靠最低成本生產取勝", entry: "容易進入" },
  { k: "有差異的對手", eg: "咖啡店", rivals: 6, how: "靠證明產品更好取勝:品質、特色、服務、價格、行銷", entry: "以不同的產品進入" },
  { k: "進入障礙", eg: "專利藥品", rivals: 3, how: "專利、法規、稀少的供應商、高額創業成本、規模", entry: "被障礙擋在外面" },
  { k: "壟斷", eg: "一個城鎮的自來水公用事業", rivals: 1, how: "獨特產品的唯一賣方,守護著自己的障礙", entry: "無法進入" },
];
export const BARRIERS = ["智慧財產權(專利)", "限制對手的法規", "取得供應商的管道有限", "高額創業成本", "大規模帶來的低價"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "政治", ex: "市政府禁止在學校使用一次性塑膠瓶", s: 1 },
  { f: "經濟", ex: "通貨膨脹提高了不鏽鋼的價格", s: -1 },
  { f: "社會", ex: "學生整天帶著水瓶,是一種生活型態趨勢", s: 1 },
  { f: "科技", ex: "網路商店能觸及各地的學生", s: 1 },
  { f: "環境", ex: "顧客想要可重複使用、可回收的產品", s: 1 },
  { f: "法律", ex: "食品接觸安全規定要求每一個新瓶蓋都要經過測試", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "政治", a: 1, b: 0, why: ["州政府補助向在地農場採購", "兩邊都沒有相關計畫"] },
  { f: "經濟", a: -1, b: 2, why: ["家庭所得較低", "所得高、失業率低"] },
  { f: "社會", a: 2, b: -1, why: ["重視在地種植食物的顧客", "速食文化"] },
  { f: "科技", a: 0, b: 1, why: ["一般的網路和外送 App", "快速的網路、各種外送 App 都有"] },
  { f: "環境", a: 2, b: -1, why: ["十英里內就有農場,生長季很長", "農地在兩小時車程外"] },
  { f: "法律", a: -1, b: 0, why: ["餐廳許可證辦得慢", "一般的許可證"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "模具與工具", v: 6000 },
  { k: 'human', what: "設計工作與聘雇", v: 3000 },
  { k: 'financial', what: "創業貸款的利息與費用", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "一個好的第一年", units: 900 }, { k: "一個差的第一年", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["未來的利潤", "解決問題的滿足感", "追求熱情所在的機會"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["觀察、訪談、調查", "界定問題", "腦力激盪、畫草圖、做原型", "展示 MVP", "蒐集回饋"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "一張草圖和一個 3D 列印的瓶蓋模型" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "客戶服務", 'communication', "道德行為", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "一款能裝在其他品牌水瓶上的防漏瓶蓋", uses: 0 },
  { k: "開咖啡館", uses: -1 },
  { k: "為學校大量訂購團隊水瓶", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "一個每位學生都能毫不遲疑地隨身帶水到任何地方的世界。";
export const MISSION = "Kestrel 為學生設計防漏保溫水瓶,在線上和校園商店販售,並把每一個水瓶都做得能用好幾年。";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "它的所有人" },
  { k: "社會企業", who: "一家訓練並僱用離開寄養體系的年輕人的咖啡館", rev: 300000, cost: 270000, to: "它的所有人,其社會目標透過僱用員工來達成" },
  { k: 'nonprofit', who: "一間食物銀行", rev: 250000, cost: 235000, to: "依法再投入食物銀行" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["服務費", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "政府機關", in: false }, { k: "社區成員", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "召回並更換瓶蓋,並說明原因", v: [-2, -1, 0, 3, 1, 1] },
  { k: "把這批賣出,有客訴再處理", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "獨資", short: "獨資", owners: 1, shield: false, control: "所有人", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "合夥人", funding: 1.5 },
  { k: "有限責任公司(LLC)", short: 'LLC', owners: 3, shield: true, control: "所有人(成員)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "股東,透過選出的董事會", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "產品開發人員", "財務經理", "營運經理"];
export const DEPTS = [
  { k: "銷售與行銷", does: "市場研究、銷售策略、品牌、顧客關係" },
  { k: "研究與開發", does: "新的、更好的商品、服務和流程" },
  { k: 'operations', does: "製造商品或提供服務" },
  { k: 'accounting', does: "追蹤支出與收入;財務報表" },
  { k: 'finance', does: "籌措並管理資金;根據財務資料提出策略" },
  { k: "人力資源", does: "招募、訓練和評估員工" },
];
export const OUTSOURCE = "運送和倉儲,外包給一家物流代營公司";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "手工拋光、手工刻字", per: 15, cost: 26, workers: 1 },
  { k: "大量生產", how: "一條自動化生產線", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["原物料", 'components', 'factory', 'warehouse', "配銷中心", "零售商店", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "一場颱風讓鋼材供應商的港口關閉" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "供應商 A(海外)", cost: 3.1, defect: 0.5, lead: 21, risk: "風暴和港口延誤" },
  { k: "供應商 B(州內)", cost: 3.8, defect: 0.2, lead: 5, risk: "只有一間工廠,備用產能很少" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
