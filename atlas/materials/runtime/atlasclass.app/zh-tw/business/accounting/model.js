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
const must = (ok, what) => { if (!ok) throw new Error(`會計模型:${what}`); };
export const NAME = "Fernhill Ceramics";

// ---------- 3.4 startup costs: what it takes to open the studio (day 0) ----------
// kind: 'one' one-time expenditures; 'init' initial expenses, which become ongoing once the studio runs.
// asset: bought things that stay on the balance sheet (equipment, the trademark, the clay on the shelf); the rest are
// expenses that land on Year 1's income statement.
export const STARTUP = [
  { k: 'legal', what: "法律費用", v: 800, kind: 'one' },
  { k: 'incorp', what: "設立登記與執照費用", v: 600, kind: 'one' },
  { k: 'tm', what: "商標註冊", v: 600, kind: 'one', asset: true },
  { k: 'equip', what: "設備:一座窯爐與兩台拉坯機", v: 9000, kind: 'one', asset: true },
  { k: 'occ', what: "場地:前兩個月的租金", v: 3000, kind: 'init' },
  { k: 'rd', what: "研究與開發:釉料試驗", v: 1000, kind: 'init' },
  { k: 'mkt', what: "開業行銷", v: 2000, kind: 'init' },
  { k: 'ins', what: "保險:第一年的保費", v: 1200, kind: 'init' },
  { k: 'inv', what: "黏土與釉料的初始存貨", v: 3800, kind: 'init', asset: true },
];
export const ST_ = Object.fromEntries(STARTUP.map(s => [s.k, s.v]));
export const ONE_TIME = sum(STARTUP.filter(s => s.kind === 'one').map(s => s.v));        // 11,000
export const INITIAL = sum(STARTUP.filter(s => s.kind === 'init').map(s => s.v));        // 11,000
export const STARTUP_TOTAL = ONE_TIME + INITIAL;                                          // 22,000
export const FEES = ST_.legal + ST_.incorp;                                               // 1,400, nonrecurring

// ---------- 3.4 recurring costs, a month ----------
export const PRICE = 30;                                      // dollars a mug
export const VAR = [["黏土與釉料", 4], ["窯爐電費", 1], ["陶藝師計件工資", 7]];   // direct, variable, per mug
export const VC = sum(VAR.map(v => v[1]));                    // $12 a mug
export const RENT = 1500;                                     // the workshop: direct (part of COGS) but fixed
export const OPEX_M = [["辦公與業務薪資", 2200], ['marketing', 400], ['insurance', 100], ['utilities', 200], ['supplies', 100]];   // indirect, fixed
export const OPEX = sum(OPEX_M.map(v => v[1]));               // $3,000 a month
export const FIXED = RENT + OPEX;                             // $4,500 a month
export const CM = PRICE - VC;                                 // $18 a mug toward fixed costs
export const BE = FIXED / CM;                                 // 250 mugs a month
must(Number.isInteger(BE), "損益兩平杯數");
export const tc = q => FIXED + VC * q, tr = q => PRICE * q;
export const QMAX = 500;                                      // the cost and break-even graphs run to 500 mugs a month

// ---------- 3.5 financial capital: who pays for the start ----------
export const OWNER = 10000;                                   // the founder's savings (bootstrapping), for shares
export const INVESTOR = 12000, STAKE = 0.2;                   // an angel investor: $12,000 for 20% of the shares
export const LOAN = 8000, RATE = 0.05, REPAY = 2000;          // a loan from the founder's aunt: 5% a year, $2,000 of principal repaid each year-end
export const RESERVE = 8000;                                  // cash kept to run the studio until sales pass break-even
export const NEED = STARTUP_TOTAL + RESERVE;                  // 30,000
export const RAISED = OWNER + INVESTOR + LOAN;
must(RAISED === NEED, "籌得資本 = 需求");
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
must(PATH[0] === SHARE.buy && PATH.at(-1) === SHARE.sell, "股份路徑結束");
export const priceAt = m => { const i = Math.min(Math.floor(m), 11), t = m - i; return PATH[i] + (PATH[i + 1] - PATH[i]) * t; };
// the kinds of capital, from safest to riskiest for the provider (illustrative ranks, not market data)
export const LADDER = [
  { k: "借給成熟企業的銀行貸款", risk: 1, ret: 1, how: "利息;企業倒閉時優先求償" },
  { k: "公司債", risk: 2, ret: 2, how: "利息;先於股東受償" },
  { k: "大型上市公司的股票", risk: 3, ret: 3, how: "股利與資本利得;價格波動" },
  { k: "新創公司的股權", risk: 4, ret: 4, how: "成功時分得一份利潤;失敗時往往血本無歸" },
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
  opex: [["辦公與業務薪資", 12 * 2200], ['marketing', 12 * 400 + ST_.mkt], ['insurance', ST_.ins], ['utilities', 12 * 200], ['supplies', 12 * 100], ["研究與開發", ST_.rd]] });
// Year 2: clay costs $1 more a mug, a part-time sales assistant is hired, a second kiln is bought, a dividend is paid
export const Y2 = year({ mugs: 4800, vc: VC + 1, debt: LOAN - REPAY, ar: 7000, inv: 5000, ap: 3100, buyEquip: 6000, div: 3000,
  opex: [["辦公與業務薪資", 12 * 3200], ['marketing', 12 * 500], ['insurance', 1200], ['utilities', 12 * 200], ['supplies', 1500], ["研究與開發", 1800]] });
// the projected Year 3 (3.6.D): a price rise to $32, sales from market research, costs from planned processes
export const PRICE3 = 32;
export const Y3 = (() => {
  const mugs = 5400, vc = Y2.vc, rev = mugs * PRICE3, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opex = [["辦公與業務薪資", 40800], ['marketing', 7200], ['insurance', 1300], ['utilities', 2600], ['supplies', 1600], ["研究與開發", 2500]];
  const opexT = sum(opex.map(o => o[1])), op = gp - opexT, interest = (LOAN - 2 * REPAY) * RATE, pretax = op - interest, tax = pretax * TAX, net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, opexT, op, interest, pretax, tax, net, gpm: gp / rev, opm: op / rev, npm: net / rev };
})();
for (const [n, y] of [['Y1', Y1], ['Y2', Y2], ['Y3', Y3]]) must(y.rev - y.cogs - y.opexT - y.interest - y.tax === y.net, `${n} 損益表加總相符`);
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
  const ca = [['cash', cash], ["應收帳款", y.ar], ['inventory', y.inv]];
  const la = [["設備,按成本計", equip]], ia = [['trademark', ST_.tm]];
  const cl = [["應付帳款", y.ap], ["貸款的本期應還款", Math.min(REPAY, debtLeft)]];
  const ll = [["長期貸款", debtLeft - Math.min(REPAY, debtLeft)]];
  const eq = [["股本(業主的股份)", STOCK], ["保留盈餘", re]];
  const t = a => sum(a.map(r => r[1]));
  const s = { ca, la, ia, cl, ll, eq, CA: t(ca), LA: t(la), IA: t(ia), CL: t(cl), LL: t(ll), EQ: t(eq) };
  s.A = s.CA + s.LA + s.IA; s.L = s.CL + s.LL; s.WC = s.CA - s.CL; s.DE = s.L / s.EQ;
  return s;
}
export const RE1 = Y1.net - Y1.div, RE2 = RE1 + Y2.net - Y2.div;
export const BS1 = sheet(Y1, CASH1, ST_.equip, RE1);
export const BS2 = sheet(Y2, CASH2, ST_.equip + Y2.buyEquip, RE2);
for (const [n, b] of [['BS1', BS1], ['BS2', BS2]]) must(b.A === b.L + b.EQ, `${n}:資產 = 負債 + 業主權益`);
must(BS2.ca[0][1] - BS1.ca[0][1] === CF2.net, "現金流量表與現金變動相符");
// the same change in cash by the indirect route: net profit, adjusted for working capital, then investing and financing
export const BRIDGE = [
  ["淨利", Y2.net],
  ["顧客積欠更多(應收帳款增加)", -(Y2.ar - Y1.ar)],
  ["架上有更多黏土(存貨增加)", -(Y2.inv - Y1.inv)],
  ["欠供應商更多(應付帳款增加)", Y2.ap - Y1.ap],
  ["購買第二座窯爐", -Y2.buyEquip],
  ["已償還的貸款本金", -REPAY],
  ["已付股利", -Y2.div],
];
must(sum(BRIDGE.slice(0, 4).map(b => b[1])) === CF2.operating, "間接法的營業現金流量");
must(sum(BRIDGE.map(b => b[1])) === CF2.net, "間接法的淨現金流量");
// the cash flow statement for Year 2, line by line (inflows +, outflows −)
export const CFS = [
  ["顧客付款", CF2.customers, 'operating'],
  ["支付給供應商與員工", -CF2.supEmp, 'operating'],
  ["貸款已付利息", -CF2.interest, 'operating'],
  ["已付稅金", -CF2.tax, 'operating'],
  ["購買第二座窯爐", CF2.investing, 'investing'],
  ["已償還的貸款本金", -REPAY, 'financing'],
  ["支付給股東的股利", -Y2.div, 'financing'],
];
must(sum(CFS.map(r => r[1])) === CF2.net, "現金流量表各項加總等於淨現金流量");

// ---------- 3.3 transactions and the accounting equation: the studio's first steps, in order ----------
// each moves [assets, liabilities, equity]; the equation holds after every one
const usd = v => `$${v.toLocaleString('en-US')}`;
export const SOLD = 350, CREDIT = 1000, SALE = (SOLD - BE) * CM;
export const TXNS = [
  { what: "創辦人用積蓄購買股份", d: [OWNER, 0, OWNER] },
  { what: `一位投資人購買 ${STAKE * 100}% 的股份`, d: [INVESTOR, 0, INVESTOR] },
  { what: `創辦人的阿姨提供 ${usd(LOAN)} 貸款`, d: [LOAN, LOAN, 0] },
  { what: "以現金購買窯爐、拉坯機與商標", d: [0, 0, 0] },
  { what: `向供應商賒購 ${usd(CREDIT)} 的黏土`, d: [CREDIT, CREDIT, 0] },
  { what: `一個月以現金賣出 ${SOLD} 個馬克杯:比當月成本多 ${usd(SALE)}`, d: [SALE, 0, SALE] },
];
export const LEDGER = TXNS.reduce((a, t) => { const p = a.at(-1) || [0, 0, 0]; a.push(p.map((v, i) => v + t.d[i])); return a; }, []);
for (const [A, L, E] of LEDGER) must(A === L + E, "每筆交易都維持等式成立");

// ---------- 3.6 a household budget, a month (hypothetical) ----------
export const NETPAY = 4200;
export const BUDGET = [['saving', 500], ['rent', 1400], ['food', 600], ['transportation', 350], ["水電與電話", 200], ["學生貸款還款", 300],
  ['insurance', 150], ['donations', 100], ['entertainment', 400], ['other', 200]];
must(sum(BUDGET.map(b => b[1])) === NETPAY, "預算剛好花完淨薪資");

// ---------- 3.7 a household's net worth (hypothetical) ----------
export const HH_A = [["支票與儲蓄帳戶", 8500], ["退休帳戶", 24000], ['car', 12000], ["個人財物", 6000]];
export const HH_L = [["汽車貸款", 7500], ["學生貸款", 18000], ["信用卡餘額", 1200]];
export const HH = { A: sum(HH_A.map(r => r[1])), L: sum(HH_L.map(r => r[1])) };
HH.NW = HH.A - HH.L;                                          // 23,800

// ---------- 3.7 working capital in distress: a rival studio's balance sheet (hypothetical) ----------
export const DISTRESS = { name: "一家競爭工作室", CA: 8000, CL: 19100, A: 30000, L: 34000 };   // negative working capital and negative net worth
DISTRESS.WC = DISTRESS.CA - DISTRESS.CL; DISTRESS.NW = DISTRESS.A - DISTRESS.L;

// ---------- 3.9 ethics: reported against true (hypothetical): sales invented to flatter Year 2 ----------
export const FAKE = 20000;                                    // invoices to customers who do not exist
export const COOKED = { rev: Y2.rev + FAKE, op: Y2.op + FAKE };
COOKED.pretax = COOKED.op - Y2.interest; COOKED.tax = COOKED.pretax * TAX; COOKED.net = COOKED.pretax - COOKED.tax; COOKED.npm = COOKED.net / COOKED.rev;
export const CONTROLS = ["行為準則", "獨立查核", "兩個人清點現金", "記錄的人不是付款的人"];

// ---------- scene clocks ----------
export const txNow = c => turn(c, TXNS.length);
export const coverNow = c => turn(c, 3);
export const yearNow = c => turn(c, 2);
export const BAL_WHO = ["第 1 年年底", "第 2 年年底"];
export const WC_CASES = [["Fernhill,第 1 年年底", BS1.CA, BS1.CL], ["Fernhill,第 2 年年底", BS2.CA, BS2.CL], ["一家陷入困境的競爭工作室", DISTRESS.CA, DISTRESS.CL]];
// the cost and break-even graphs: output sweeps 0 → 500 → 0 mugs a month over the run
export const qAt = c => sweep(c, 0, QMAX, RUN);
// the share's price graph: a year of months drawn across 70% of the run, then held, then cleared
export const monthAt = c => 12 * smooth(0.04, 0.7, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));
// ethics: the invented sales grow, are caught by the audit, and vanish
export const fakeAt = c => { const u = runU(c); return smooth(0.08, 0.35, u) * (1 - smooth(0.6, 0.8, u)); };
export const controlNow = c => turn(c, CONTROLS.length);
