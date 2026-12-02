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
  { k: 'product', topic: '2.4', what: "賣的是什麼:它的特色、品質與品牌" },
  { k: 'price', topic: '2.5', what: "顧客付多少錢,以及背後的策略" },
  { k: 'place', topic: '2.6', what: "顧客在哪裡、如何取得它" },
  { k: 'promotion', topic: '2.7', what: "企業如何告訴顧客它的存在" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "訂閱名單", kind: 'digital' }, { k: "線上帳戶", kind: 'digital' }, { k: "點擊追蹤軟體", kind: 'digital' },
  { k: "追蹤 app", kind: 'digital' }, { k: "社群媒體監測", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "向其他企業購買的資料", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["線上搜尋", 'purchases', "信用卡號", "社群媒體貼文", "地理位置"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["30 歲以下", "30 歲以上"], SEG_RIDE = ["騎車通勤", "騎車運動"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "馬雅", age: 24, lines: ["租住市中心的公寓;沒有車", "每天騎 4 英里去上班,全年無休", "擔心失竊與爆胎", "在手機上比價"] };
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
export const RATIONAL = ["認清需要", "蒐集資訊", "評估替代方案", "決定並購買"];
export const RIVAL_BY = ['price', "差異化的特色", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "年齡、性別、教育、收入、預算、職業、生活方式", how: "買家需要什麼、想要什麼、負擔得起什麼" },
  { k: 'psychological', eg: "價值觀與信念、知覺、學習、動機", how: "對產品的態度與購買意願" },
  { k: "社會與文化", eg: "同儕、家人、社會地位、文化規範、媒體", how: "什麼樣的購買是可接受、令人嚮往或適當的" },
  { k: 'situational', eg: "店面設計(噪音、燈光、陳列)、時機、取得的便利性", how: "鼓勵或阻礙購買的暫時條件" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["產品,在店裡", "產品,在線上", "替代品"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "外送 app 讓線上訂購變得容易", 'technology', "外送 app"], [8.5, "一項新法律限制這項產品的販售地點", 'legal', "新法律"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "物品看起來越稀少,人們越想要", tactic: "「限時優惠」或「這個價格只剩最後一件」" },
  { k: 'authority', rule: "人們傾向於服從權威人物", tactic: "醫師為產品背書;展示提供者的資歷" },
  { k: 'consensus', rule: "人們傾向於遵循社會群體的規範", tactic: "星等評價與評論顯示大多數買家都喜歡" },
  { k: 'liking', rule: "人們會被自己喜歡或有共鳴的人所影響", tactic: "廣告找看起來、行為起來都像目標顧客的人" },
  { k: 'reciprocity', rule: "人們覺得有義務回報人情", tactic: "免費試用品、免費試用期或一份禮物" },
  { k: 'consistency', rule: "人們會重複符合自我形象的行為", tactic: "「注重健康的購物者會買的」" },
  { k: 'unity', rule: "人們會被自己所屬的群體所影響", tactic: "專屬的線上社群;顧客共同創造產品" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "為顧客創造價值:問題與解決方案相符" },
  { k: 'feasible', test: "企業憑它擁有的資源、技術、專業與時間,能製造並提供它" },
  { k: 'viable', test: "它能在市場上獲利" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "它在我的包包裡滑來滑去,還會漏水。" };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "許多人的量化意見" },
  { k: "焦點團體", x: 0, z: 0, data: "質化、深入的少數人意見,並可追問" },
  { k: 'interviews', x: 0.35, z: 0, data: "質化、一對一,並可追問" },
  { k: 'experiments', x: 1, z: 0.5, data: "受控環境中的行為" },
  { k: 'observations', x: 0.7, z: 0, data: "自然環境中的行為" },
  { k: "A/B 測試", x: 1, z: 1, data: "對 2 個可行替代方案的真實反應" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "以「10% off」為主打", b: "以「free shipping」為主打" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "上班族", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "你不同意我們的新口味很好吃嗎?", good: "從 1 到 5,你會怎麼評價我們新口味的味道?" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed(我們)", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "長條圖", shows: "各個資料點之間的比較", what: "4 家果汁企業去年的營收" },
  { k: "堆疊長條圖", shows: "資料與其子類別之間的比較", what: "我們每年的銷售額,依產品線分開" },
  { k: "折線圖", shows: "隨時間的趨勢", what: "我們每年的顧客數" },
  { k: "圓餅圖", shows: "部分與整體的關係", what: "每家企業依營收計算的市場佔有率" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "產生構想:市場研究、研發、腦力激盪" },
  { k: 'validation', focus: "與顧客一起測試構想:用 MVP 驗證產品市場契合" },
  { k: 'design', focus: "取得材料、製作原型、估算成本;對特色的回饋" },
  { k: 'messaging', focus: "價值主張與產品定位" },
  { k: 'production', focus: "做出來;設定流程與供應鏈;配合需求" },
  { k: 'launch', focus: "接受訂單、配送、向目標區隔行銷" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "提高品牌知名度,創造最初的需求" },
  { k: 'growth', from: 2, to: 4.4, sales: "快速成長", focus: "與新的競爭者做出差異、改善品質、推廣與打廣告" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "維持市場佔有率:品牌忠誠度、差異化、降價、創新" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "削減成本或重新設計;也許停產" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `單位成本加上想要的利潤(這裡是 ${MARKUP * 100}%)` },
  { k: 'competitive', price: RIVAL, why: "比照競爭者的價格" },
  { k: 'value-based', price: VALUE, why: "顧客認為它值多少" },
  { k: 'penetration', price: PEN.now, why: `先低價以快速贏得佔有率;日後調高到 ${usd(PEN.later)}` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "與競爭者協議價格", when: "在包括美國在內的許多國家違法" },
  { k: "哄抬物價", what: "因為危機而提高需求量大的產品的價格", when: "在美國許多州與許多國家違法" },
  { k: "價格歧視", what: "對不同區隔就同一產品收取不同價格", when: "若基於種族、國籍、性別或其他受保護的身分,便是違法的" },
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
  { k: "媒體廣告", eg: "電視、廣播、報紙、廣告看板", when: "一次把一個訊息傳給許多人" },
  { k: "人員銷售", eg: "銷售簡報、示範", when: "對一位顧客提供細節與示範" },
  { k: "銷售促進", eg: "折扣與優惠券", when: "更快做決定;清掉賣不掉的存貨" },
  { k: "直效行銷", eg: "傳單與小冊子", when: "對許多潛在顧客傳達有針對性的訊息" },
  { k: "公共關係", eg: "新聞稿、媒體訪談", when: "良好的公眾形象,而不是某筆特定的銷售" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "社群媒體", "行動 app"];
