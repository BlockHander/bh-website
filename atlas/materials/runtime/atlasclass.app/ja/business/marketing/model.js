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
  { k: 'product', topic: '2.4', what: "販売するもの：その特徴、品質、ブランド" },
  { k: 'price', topic: '2.5', what: "顧客が払うものと、その背後にある戦略" },
  { k: 'place', topic: '2.6', what: "顧客がそれをどこで、どのように手に入れられるか" },
  { k: 'promotion', topic: '2.7', what: "企業が顧客にそれをどう伝えるか" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "購読者リスト", kind: 'digital' }, { k: "オンラインアカウント", kind: 'digital' }, { k: "クリック追跡ソフト", kind: 'digital' },
  { k: "追跡アプリ", kind: 'digital' }, { k: "ソーシャルメディアのモニタリング", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "他の企業から購入したデータ", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["オンラインでの検索", 'purchases', "クレジットカード番号", "ソーシャルメディアへの投稿", "位置情報"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["30歳未満", "30歳以上"], SEG_RIDE = ["通勤のために乗る", "スポーツのために乗る"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "マヤ", age: 24, lines: ["街の中心部のアパートを借りている。車はなし", "1年中、職場まで4マイルを自転車で通う", "盗難とパンクを心配している", "スマートフォンで価格を比べる"] };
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
export const RATIONAL = ["ニーズを認識する", "情報を集める", "選択肢を評価する", "決めて買う"];
export const RIVAL_BY = ['price', "差別化された特徴", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "年齢、性別、学歴、所得、予算、職業、ライフスタイル", how: "買い手が何を必要とし、何を求め、何を買えるか" },
  { k: 'psychological', eg: "価値観や信念、知覚、学習、動機", how: "製品に対する態度と、買う意欲" },
  { k: "社会的・文化的", eg: "仲間、家族、社会的地位、文化的規範、メディア", how: "何を買うことが受け入れられ、望ましく、ふさわしいか" },
  { k: 'situational', eg: "店の設計（騒音、照明、配置）、タイミング、入手しやすさ", how: "買う気を促したり妨げたりする一時的な条件" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["製品、店で", "製品、オンラインで", "代替品"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "配達アプリでオンライン注文が簡単になる", 'technology', "配達アプリ"], [8.5, "新しい法律で製品を売れる場所が制限される", 'legal', "新しい法律"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "珍しく見えるものほど、人は欲しがる", tactic: "「期間限定」や「この価格では残り1点」" },
  { k: 'authority', rule: "人は権威ある人に従いがちだ", tactic: "医師が製品を推奨する、提供者の資格を示す" },
  { k: 'consensus', rule: "人は社会集団の規範に従いがちだ", tactic: "星の評価やレビューで、ほとんどの買い手が気に入っていることを示す" },
  { k: 'liking', rule: "人は、好きな人や共感できる人に影響される", tactic: "広告に、ターゲット顧客に似た見た目と振る舞いの人物が登場する" },
  { k: 'reciprocity', rule: "人は、受けた好意を返さなければと感じる", tactic: "無料のサンプル、無料のお試し、プレゼント" },
  { k: 'consistency', rule: "人は、自己イメージに合う行動を繰り返す", tactic: "「健康志向の買い物客が選ぶもの」" },
  { k: 'unity', rule: "人は、自分が属する集団に影響される", tactic: "限定のオンラインコミュニティ、顧客が製品を共創する" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "顧客に価値を生む：課題と解決策が合っている" },
  { k: 'feasible', test: "企業が、持っている資源、技術、専門知識、時間で、作って提供できる" },
  { k: 'viable', test: "市場で利益を出せる" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "かばんの中で滑って、漏れる。" };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "多くの人からの定量的な意見" },
  { k: "フォーカスグループ", x: 0, z: 0, data: "少数の人からの定性的で深い意見、追加の質問つき" },
  { k: 'interviews', x: 0.35, z: 0, data: "定性的、1対1、追加の質問つき" },
  { k: 'experiments', x: 1, z: 0.5, data: "管理された環境での行動" },
  { k: 'observations', x: 0.7, z: 0, data: "自然な環境での行動" },
  { k: "A/Bテスト", x: 1, z: 1, data: "事業として成り立つ2つの案に対する、実際の反応" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "「10%オフ」を前面に出す", b: "「送料無料」を前面に出す" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "働く大人", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "新しいフレーバーはおいしいと思いませんか？", good: "新しいフレーバーの味を、1から5で評価するとどうなりますか？" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed（自社）", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "棒グラフ", shows: "個々のデータ点どうしの比較", what: "4つのジュース事業の昨年の売上" },
  { k: "積み上げ棒グラフ", shows: "データとその小分類との比較", what: "自社の毎年の売上を、製品ライン別に分けたもの" },
  { k: "折れ線グラフ", shows: "時間にともなう傾向", what: "自社の毎年の顧客数" },
  { k: "円グラフ", shows: "全体に対する部分の関係", what: "売上で見た各事業の市場シェア" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "アイデアを出す：市場調査、R&amp;D、ブレインストーミング" },
  { k: 'validation', focus: "顧客でアイデアを試す：プロダクト・マーケット・フィットのためのMVP" },
  { k: 'design', focus: "材料の調達、試作、コストの見積もり。特徴へのフィードバック" },
  { k: 'messaging', focus: "価値提案と、製品のポジショニング" },
  { k: 'production', focus: "作る。工程とサプライチェーンを定める。需要に合わせる" },
  { k: 'launch', focus: "注文を受け、流通させ、ターゲットのセグメントに売り込む" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "ブランドの認知を高め、最初の需要をつくる" },
  { k: 'growth', from: 2, to: 4.4, sales: "急速に成長", focus: "新しい競合と差別化し、品質を改善し、販売促進と広告を行う" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "市場シェアを守る：ブランドへの忠誠心、差別化、値下げ、イノベーション" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "コストを削るか設計し直す。場合によっては販売を終了する" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `単位あたりコスト + 求める利益（ここでは${MARKUP * 100}%）` },
  { k: 'competitive', price: RIVAL, why: "競合の価格に合わせる" },
  { k: 'value-based', price: VALUE, why: "顧客がどれだけの価値があると思うか" },
  { k: 'penetration', price: PEN.now, why: `素早くシェアを獲得するために低く設定し、後で${usd(PEN.later)}に引き上げる` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "競合と価格を取り決める", when: "米国を含む多くの国で違法" },
  { k: "価格のつり上げ", what: "危機のために需要が高まった製品の価格を上げる", when: "米国の多くの州や国で違法" },
  { k: "価格差別", what: "同じ製品に対してセグメントごとに違う価格を課す", when: "人種、国籍、性別、その他の保護されている地位に基づくものであれば違法" },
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
  { k: "メディア広告", eg: "テレビ、ラジオ、新聞、屋外広告", when: "多くの人に1つのメッセージを一度に伝える" },
  { k: "人的販売", eg: "セールストーク、実演", when: "1人の顧客に詳しい説明と実演をする" },
  { k: "販売促進策", eg: "割引とクーポン", when: "決定を早める。売れ残りの在庫を処分する" },
  { k: "ダイレクトマーケティング", eg: "チラシとパンフレット", when: "多くの見込み客に絞ったメッセージを届ける" },
  { k: "広報", eg: "プレスリリース、メディアのインタビュー", when: "特定の販売ではなく、好意的な社会的イメージ" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "ソーシャルメディア", "モバイルアプリ"];
