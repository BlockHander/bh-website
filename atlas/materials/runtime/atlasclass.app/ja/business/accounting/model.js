// Business finance and accounting (AP Business with Personal Finance, Unit 3 Part 2): every number the pages, plates,
// readouts and figure use, and each scene's clock. One hypothetical company runs through the chapter: Fernhill Ceramics,
// a two-person studio making handmade mugs. Its books are built here from named constants and checked at load (the
// balance sheets balance, the cash flow statement reconciles to the change in cash, the income statement adds up); a
// failed check throws, so a wrong number can never reach a page. Every household and investment here is hypothetical too.

const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s, so every loop closes on it; a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each build drawn in full, part-way through its turn
export const STILL = 10.6;
export const clk = s => (s.reduced ? STILL : s.c);
// a staged build over a run: rises over the first 70% in n steps, holds, and falls away at the end
export const build = (c, n) => { const u = runU(c); return n * smooth(0.04, 0.7, u) * (1 - smooth(0.9, 0.99, u)); };

const sum = a => a.reduce((s, x) => s + x, 0);
const must = (ok, what) => { if (!ok) throw new Error(`会計モデル：${what}`); };
export const NAME = "Fernhill Ceramics";

// ---------- 3.4 startup costs: what it takes to open the studio (day 0) ----------
// kind: 'one' one-time expenditures; 'init' initial expenses, which become ongoing once the studio runs.
// asset: bought things that stay on the balance sheet (equipment, the trademark, the clay on the shelf); the rest are
// expenses that land on Year 1's income statement.
export const STARTUP = [
  { k: 'legal', what: "法務費用", v: 800, kind: 'one' },
  { k: 'incorp', what: "法人設立と許認可の費用", v: 600, kind: 'one' },
  { k: 'tm', what: "商標登録", v: 600, kind: 'one', asset: true },
  { k: 'equip', what: "設備：窯1基とろくろ2台", v: 9000, kind: 'one', asset: true },
  { k: 'occ', what: "場所：最初の2か月分の家賃", v: 3000, kind: 'init' },
  { k: 'rd', what: "研究開発：釉薬のテスト", v: 1000, kind: 'init' },
  { k: 'mkt', what: "開業時のマーケティング", v: 2000, kind: 'init' },
  { k: 'ins', what: "保険：最初の1年分の保険料", v: 1200, kind: 'init' },
  { k: 'inv', what: "粘土と釉薬の最初の在庫", v: 3800, kind: 'init', asset: true },
];
export const ST_ = Object.fromEntries(STARTUP.map(s => [s.k, s.v]));
export const ONE_TIME = sum(STARTUP.filter(s => s.kind === 'one').map(s => s.v));        // 11,000
export const INITIAL = sum(STARTUP.filter(s => s.kind === 'init').map(s => s.v));        // 11,000
export const STARTUP_TOTAL = ONE_TIME + INITIAL;                                          // 22,000
export const FEES = ST_.legal + ST_.incorp;                                               // 1,400, nonrecurring

// ---------- 3.4 recurring costs, a month ----------
export const PRICE = 30;                                      // dollars a mug
export const VAR = [["粘土と釉薬", 4], ["窯の電気代", 1], ["陶工の出来高賃金", 7]];   // direct, variable, per mug
export const VC = sum(VAR.map(v => v[1]));                    // $12 a mug
export const RENT = 1500;                                     // the workshop: direct (part of COGS) but fixed
export const OPEX_M = [["事務と営業の給与", 2200], ['marketing', 400], ['insurance', 100], ['utilities', 200], ['supplies', 100]];   // indirect, fixed
export const OPEX = sum(OPEX_M.map(v => v[1]));               // $3,000 a month
export const FIXED = RENT + OPEX;                             // $4,500 a month
export const CM = PRICE - VC;                                 // $18 a mug toward fixed costs
export const BE = FIXED / CM;                                 // 250 mugs a month
must(Number.isInteger(BE), "損益分岐点のマグカップ数");
export const tc = q => FIXED + VC * q, tr = q => PRICE * q;
export const QMAX = 500;                                      // the cost and break-even graphs run to 500 mugs a month

// ---------- 3.5 financial capital: who pays for the start ----------
export const OWNER = 10000;                                   // the founder's savings (bootstrapping), for shares
export const INVESTOR = 12000, STAKE = 0.2;                   // an angel investor: $12,000 for 20% of the shares
export const LOAN = 8000, RATE = 0.05, REPAY = 2000;          // a loan from the founder's aunt: 5% a year, $2,000 of principal repaid each year-end
export const RESERVE = 8000;                                  // cash kept to run the studio until sales pass break-even
export const NEED = STARTUP_TOTAL + RESERVE;                  // 30,000
export const RAISED = OWNER + INVESTOR + LOAN;
must(RAISED === NEED, "調達した資本 = 必要額");
export const STOCK = OWNER + INVESTOR;                        // 22,000 of shares on the balance sheet
export const POST = INVESTOR / STAKE;                         // $60,000: the valuation the investor's price implies
export const PRE = POST - INVESTOR;                           // 48,000 before the money
// months of fixed costs the owner's savings alone would cover after paying the startup costs (none: they fall short)
export const SHORT = STARTUP_TOTAL - OWNER;                   // 12,000 short before a single month of operating

// ---------- 3.5 returns: a share and a bond, held a year (hypothetical) ----------
export const SHARE = { buy: 50, div: 1.5, sell: 56 };
SHARE.gain = SHARE.sell - SHARE.buy; SHARE.ret = (SHARE.div + SHARE.gain) / SHARE.buy;   // 15%
export const SHARE_LOSS = { buy: 50, div: 0, sell: 41 };
SHARE_LOSS.ret = (SHARE_LOSS.div + SHARE_LOSS.sell - SHARE_LOSS.buy) / SHARE_LOSS.buy;     // −18%
export const BOND = { face: 1000, coupon: 0.04, buy: 960, sell: 990 };
BOND.int = BOND.face * BOND.coupon; BOND.gain = BOND.sell - BOND.buy; BOND.ret = (BOND.int + BOND.gain) / BOND.buy;   // 70/960
// the share's price over the year it is held, month by month (hypothetical), from $50 to $56
export const PATH = [50, 51.5, 49, 52, 54, 51, 53.5, 55, 52.5, 54, 57, 55.5, 56];
must(PATH[0] === SHARE.buy && PATH.at(-1) === SHARE.sell, "株式の道筋の終わり");
export const priceAt = m => { const i = Math.min(Math.floor(m), 11), t = m - i; return PATH[i] + (PATH[i + 1] - PATH[i]) * t; };
// the kinds of capital, from safest to riskiest for the provider (illustrative ranks, not market data)
export const LADDER = [
  { k: "確立した企業への銀行融資", risk: 1, ret: 1, how: "利息。企業が破綻したときの優先請求権" },
  { k: "社債", risk: 2, ret: 2, how: "利息。株主より先に返済される" },
  { k: "大手の上場企業の株式", risk: 3, ret: 3, how: "配当とキャピタルゲイン。価格は大きく動く" },
  { k: "新興企業の株式", risk: 4, ret: 4, how: "成功すれば利益の分け前。失敗すれば失うことが多い" },
];

// ---------- the books, Year 1 and Year 2 ----------
// Year 1 includes the launch: the day-0 startup expenses land in it. Taxes at an assumed 25% (federal and state
// together), paid within the year. Equipment and the trademark are carried at cost (the course leaves out depreciation).
export const TAX = 0.25;
function year({ mugs, vc, opex, fees = 0, debt, ar, inv, ap, buyEquip = 0, div = 0 }) {
  const rev = mugs * PRICE, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opexT = sum(opex.map(o => o[1])) + fees, op = gp - opexT, interest = debt * RATE, pretax = op - interest;
  const tax = Math.max(0, pretax * TAX), net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, fees, opexT, op, interest, pretax, tax, net, debt, ar, inv, ap, buyEquip, div,
    gpm: gp / rev, opm: op / rev, npm: net / rev };
}
export const Y1 = year({ mugs: 3600, vc: VC, debt: LOAN, ar: 4000, inv: ST_.inv, ap: 2500, fees: FEES,
  opex: [["事務と営業の給与", 12 * 2200], ['marketing', 12 * 400 + ST_.mkt], ['insurance', ST_.ins], ['utilities', 12 * 200], ['supplies', 12 * 100], ["研究開発", ST_.rd]] });
// Year 2: clay costs $1 more a mug, a part-time sales assistant is hired, a second kiln is bought, a dividend is paid
export const Y2 = year({ mugs: 4800, vc: VC + 1, debt: LOAN - REPAY, ar: 7000, inv: 5000, ap: 3100, buyEquip: 6000, div: 3000,
  opex: [["事務と営業の給与", 12 * 3200], ['marketing', 12 * 500], ['insurance', 1200], ['utilities', 12 * 200], ['supplies', 1500], ["研究開発", 1800]] });
// the projected Year 3 (3.6.D): a price rise to $32, sales from market research, costs from planned processes
export const PRICE3 = 32;
export const Y3 = (() => {
  const mugs = 5400, vc = Y2.vc, rev = mugs * PRICE3, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opex = [["事務と営業の給与", 40800], ['marketing', 7200], ['insurance', 1300], ['utilities', 2600], ['supplies', 1600], ["研究開発", 2500]];
  const opexT = sum(opex.map(o => o[1])), op = gp - opexT, interest = (LOAN - 2 * REPAY) * RATE, pretax = op - interest, tax = pretax * TAX, net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, opexT, op, interest, pretax, tax, net, gpm: gp / rev, opm: op / rev, npm: net / rev };
})();
for (const [n, y] of [['Y1', Y1], ['Y2', Y2], ['Y3', Y3]]) must(y.rev - y.cogs - y.opexT - y.interest - y.tax === y.net, `${n}の損益計算書がつじつまの合う額`);
// percent change, Year 1 to Year 2 (3.6.B.6)
export const pct = (a, b) => (b - a) / a * 100;
export const CHG = { rev: pct(Y1.rev, Y2.rev), net: pct(Y1.net, Y2.net), gpm: pct(Y1.gpm, Y2.gpm) };

// ---------- cash: day 0, Year 1, Year 2 (each flow is a cash payment or receipt; the checks tie them to the books) ----------
export const CASH0 = RAISED - STARTUP_TOTAL;                  // 8,000 left after opening
// day-0 expenses already paid that land on Year 1's income statement
const PREPAID = ST_.legal + ST_.incorp + ST_.occ + ST_.rd + ST_.mkt + ST_.ins;
function flows(y, prev) {
  const customers = y.rev - (y.ar - prev.ar);
  // everything on the income statement above interest, paid in cash: less what was prepaid on day 0, plus the clay
  // bought to grow inventory, less what is still owed to the supplier
  const supEmp = y.cogs + y.opexT - (prev.prepaid || 0) + (y.inv - prev.inv) - (y.ap - prev.ap);
  const operating = customers - supEmp - y.interest - y.tax, investing = -y.buyEquip, financing = -REPAY - y.div;
  return { customers, supEmp, interest: y.interest, tax: y.tax, operating, investing, financing, net: operating + investing + financing };
}
export const CF1 = flows(Y1, { ar: 0, inv: ST_.inv, ap: 0, prepaid: PREPAID });
export const CF2 = flows(Y2, Y1);
export const CASH1 = CASH0 + CF1.net, CASH2 = CASH1 + CF2.net;   // 17,600, 12,000

// ---------- 3.7 the balance sheets, at the end of each year ----------
function sheet(y, cash, equip, re) {
  const debtLeft = y.debt - REPAY;                            // after this year's repayment
  const ca = [['cash', cash], ["売掛金", y.ar], ['inventory', y.inv]];
  const la = [["設備（取得原価）", equip]], ia = [['trademark', ST_.tm]];
  const cl = [["買掛金", y.ap], ["融資の今期返済分", Math.min(REPAY, debtLeft)]];
  const ll = [["長期借入金", debtLeft - Math.min(REPAY, debtLeft)]];
  const eq = [["株式（所有者の持ち株）", STOCK], ["利益剰余金", re]];
  const t = a => sum(a.map(r => r[1]));
  const s = { ca, la, ia, cl, ll, eq, CA: t(ca), LA: t(la), IA: t(ia), CL: t(cl), LL: t(ll), EQ: t(eq) };
  s.A = s.CA + s.LA + s.IA; s.L = s.CL + s.LL; s.WC = s.CA - s.CL; s.DE = s.L / s.EQ;
  return s;
}
export const RE1 = Y1.net - Y1.div, RE2 = RE1 + Y2.net - Y2.div;
export const BS1 = sheet(Y1, CASH1, ST_.equip, RE1);
export const BS2 = sheet(Y2, CASH2, ST_.equip + Y2.buyEquip, RE2);
for (const [n, b] of [['BS1', BS1], ['BS2', BS2]]) must(b.A === b.L + b.EQ, `${n}：資産 = 負債 + 株主資本（オーナーの持ち分）`);
must(BS2.ca[0][1] - BS1.ca[0][1] === CF2.net, "キャッシュフロー計算書は現金の変化と一致する");
// the same change in cash by the indirect route: net profit, adjusted for working capital, then investing and financing
export const BRIDGE = [
  ["純利益", Y2.net],
  ["顧客がまだ払っていない額が増えた（売掛金の増加）", -(Y2.ar - Y1.ar)],
  ["棚の粘土が増えた（在庫の増加）", -(Y2.inv - Y1.inv)],
  ["仕入先への未払いが増えた（買掛金の増加）", Y2.ap - Y1.ap],
  ["2基目の窯の購入", -Y2.buyEquip],
  ["返済した融資の元本", -REPAY],
  ["配当の支払い", -Y2.div],
];
must(sum(BRIDGE.slice(0, 4).map(b => b[1])) === CF2.operating, "間接法の営業キャッシュフロー");
must(sum(BRIDGE.map(b => b[1])) === CF2.net, "間接法の純キャッシュフロー");
// the cash flow statement for Year 2, line by line (inflows +, outflows −)
export const CFS = [
  ["顧客からの入金", CF2.customers, 'operating'],
  ["仕入先と従業員への支払い", -CF2.supEmp, 'operating'],
  ["融資に払った利息", -CF2.interest, 'operating'],
  ["納めた税金", -CF2.tax, 'operating'],
  ["2基目の窯の購入", CF2.investing, 'investing'],
  ["返済した融資の元本", -REPAY, 'financing'],
  ["株主に払った配当", -Y2.div, 'financing'],
];
must(sum(CFS.map(r => r[1])) === CF2.net, "キャッシュフロー計算書の各項目の合計は純キャッシュフローになる");

// ---------- 3.3 transactions and the accounting equation: the studio's first steps, in order ----------
// each moves [assets, liabilities, equity]; the equation holds after every one
const usd = v => `$${v.toLocaleString('en-US')}`;
export const SOLD = 350, CREDIT = 1000, SALE = (SOLD - BE) * CM;
export const TXNS = [
  { what: "創業者が貯金で株式を買う", d: [OWNER, 0, OWNER] },
  { what: `投資家が株式の${STAKE * 100}%を買う`, d: [INVESTOR, 0, INVESTOR] },
  { what: `創業者の叔母からの${usd(LOAN)}の融資`, d: [LOAN, LOAN, 0] },
  { what: "窯、ろくろ、商標を現金で買う", d: [0, 0, 0] },
  { what: `仕入先から掛けで買った${usd(CREDIT)}分の粘土`, d: [CREDIT, CREDIT, 0] },
  { what: `ひと月に現金で売れたマグカップ${SOLD}個：その月の費用より${usd(SALE)}多い`, d: [SALE, 0, SALE] },
];
export const LEDGER = TXNS.reduce((a, t) => { const p = a.at(-1) || [0, 0, 0]; a.push(p.map((v, i) => v + t.d[i])); return a; }, []);
for (const [A, L, E] of LEDGER) must(A === L + E, "どの取引でも等式は保たれる");

// ---------- 3.6 a household budget, a month (hypothetical) ----------
export const NETPAY = 4200;
export const BUDGET = [['saving', 500], ['rent', 1400], ['food', 600], ['transportation', 350], ["光熱費と通信費", 200], ["奨学金の返済", 300],
  ['insurance', 150], ['donations', 100], ['entertainment', 400], ['other', 200]];
must(sum(BUDGET.map(b => b[1])) === NETPAY, "予算は手取り収入をちょうど使い切る");

// ---------- 3.7 a household's net worth (hypothetical) ----------
export const HH_A = [["普通預金と貯蓄", 8500], ["退職金口座", 24000], ['car', 12000], ["身の回りの所有物", 6000]];
export const HH_L = [["自動車ローン", 7500], ["奨学金", 18000], ["クレジットカードの残高", 1200]];
export const HH = { A: sum(HH_A.map(r => r[1])), L: sum(HH_L.map(r => r[1])) };
HH.NW = HH.A - HH.L;                                          // 23,800

// ---------- 3.7 working capital in distress: a rival studio's balance sheet (hypothetical) ----------
export const DISTRESS = { name: "ライバルの工房", CA: 8000, CL: 19100, A: 30000, L: 34000 };   // negative working capital and negative net worth
DISTRESS.WC = DISTRESS.CA - DISTRESS.CL; DISTRESS.NW = DISTRESS.A - DISTRESS.L;

// ---------- 3.9 ethics: reported against true (hypothetical): sales invented to flatter Year 2 ----------
export const FAKE = 20000;                                    // invoices to customers who do not exist
export const COOKED = { rev: Y2.rev + FAKE, op: Y2.op + FAKE };
COOKED.pretax = COOKED.op - Y2.interest; COOKED.tax = COOKED.pretax * TAX; COOKED.net = COOKED.pretax - COOKED.tax; COOKED.npm = COOKED.net / COOKED.rev;
export const CONTROLS = ["行動規範", "独立した監査", "2人で現金を数える", "記録する人は支払う人ではない"];

// ---------- scene clocks ----------
export const txNow = c => turn(c, TXNS.length);
export const coverNow = c => turn(c, 3);
export const yearNow = c => turn(c, 2);
export const BAL_WHO = ["1年目の期末", "2年目の期末"];
export const WC_CASES = [["Fernhill、1年目の期末", BS1.CA, BS1.CL], ["Fernhill、2年目の期末", BS2.CA, BS2.CL], ["苦境のライバル工房", DISTRESS.CA, DISTRESS.CL]];
// the cost and break-even graphs: output sweeps 0 → 500 → 0 mugs a month over the run
export const qAt = c => sweep(c, 0, QMAX, RUN);
// the share's price graph: a year of months drawn across 70% of the run, then held, then cleared
export const monthAt = c => 12 * smooth(0.04, 0.7, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));
// ethics: the invented sales grow, are caught by the audit, and vanish
export const fakeAt = c => { const u = runU(c); return smooth(0.08, 0.35, u) * (1 - smooth(0.6, 0.8, u)); };
export const controlNow = c => turn(c, CONTROLS.length);
