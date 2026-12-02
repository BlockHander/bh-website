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
const must = (ok, what) => { if (!ok) throw new Error(`mô hình kế toán: ${what}`); };
export const NAME = "Fernhill Ceramics";

// ---------- 3.4 startup costs: what it takes to open the studio (day 0) ----------
// kind: 'one' one-time expenditures; 'init' initial expenses, which become ongoing once the studio runs.
// asset: bought things that stay on the balance sheet (equipment, the trademark, the clay on the shelf); the rest are
// expenses that land on Year 1's income statement.
export const STARTUP = [
  { k: 'legal', what: "phí pháp lý", v: 800, kind: 'one' },
  { k: 'incorp', what: "phí thành lập công ty và cấp phép", v: 600, kind: 'one' },
  { k: 'tm', what: "đăng ký nhãn hiệu", v: 600, kind: 'one', asset: true },
  { k: 'equip', what: "thiết bị: một lò nung và hai bàn xoay", v: 9000, kind: 'one', asset: true },
  { k: 'occ', what: "mặt bằng: tiền thuê hai tháng đầu", v: 3000, kind: 'init' },
  { k: 'rd', what: "nghiên cứu và phát triển: thử men", v: 1000, kind: 'init' },
  { k: 'mkt', what: "marketing ra mắt", v: 2000, kind: 'init' },
  { k: 'ins', what: "bảo hiểm: phí bảo hiểm năm đầu", v: 1200, kind: 'init' },
  { k: 'inv', what: "hàng tồn kho ban đầu gồm đất sét và men", v: 3800, kind: 'init', asset: true },
];
export const ST_ = Object.fromEntries(STARTUP.map(s => [s.k, s.v]));
export const ONE_TIME = sum(STARTUP.filter(s => s.kind === 'one').map(s => s.v));        // 11,000
export const INITIAL = sum(STARTUP.filter(s => s.kind === 'init').map(s => s.v));        // 11,000
export const STARTUP_TOTAL = ONE_TIME + INITIAL;                                          // 22,000
export const FEES = ST_.legal + ST_.incorp;                                               // 1,400, nonrecurring

// ---------- 3.4 recurring costs, a month ----------
export const PRICE = 30;                                      // dollars a mug
export const VAR = [["đất sét và men", 4], ["điện lò nung", 1], ["tiền công thợ gốm theo sản phẩm", 7]];   // direct, variable, per mug
export const VC = sum(VAR.map(v => v[1]));                    // $12 a mug
export const RENT = 1500;                                     // the workshop: direct (part of COGS) but fixed
export const OPEX_M = [["lương văn phòng và bán hàng", 2200], ['marketing', 400], ['insurance', 100], ['utilities', 200], ['supplies', 100]];   // indirect, fixed
export const OPEX = sum(OPEX_M.map(v => v[1]));               // $3,000 a month
export const FIXED = RENT + OPEX;                             // $4,500 a month
export const CM = PRICE - VC;                                 // $18 a mug toward fixed costs
export const BE = FIXED / CM;                                 // 250 mugs a month
must(Number.isInteger(BE), "số cốc hòa vốn");
export const tc = q => FIXED + VC * q, tr = q => PRICE * q;
export const QMAX = 500;                                      // the cost and break-even graphs run to 500 mugs a month

// ---------- 3.5 financial capital: who pays for the start ----------
export const OWNER = 10000;                                   // the founder's savings (bootstrapping), for shares
export const INVESTOR = 12000, STAKE = 0.2;                   // an angel investor: $12,000 for 20% of the shares
export const LOAN = 8000, RATE = 0.05, REPAY = 2000;          // a loan from the founder's aunt: 5% a year, $2,000 of principal repaid each year-end
export const RESERVE = 8000;                                  // cash kept to run the studio until sales pass break-even
export const NEED = STARTUP_TOTAL + RESERVE;                  // 30,000
export const RAISED = OWNER + INVESTOR + LOAN;
must(RAISED === NEED, "vốn huy động = nhu cầu");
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
must(PATH[0] === SHARE.buy && PATH.at(-1) === SHARE.sell, "đường cổ phiếu kết thúc");
export const priceAt = m => { const i = Math.min(Math.floor(m), 11), t = m - i; return PATH[i] + (PATH[i + 1] - PATH[i]) * t; };
// the kinds of capital, from safest to riskiest for the provider (illustrative ranks, not market data)
export const LADDER = [
  { k: "khoản vay ngân hàng cho một công ty đã ổn định", risk: 1, ret: 1, how: "lãi; được ưu tiên đòi nợ nếu công ty thất bại" },
  { k: "trái phiếu doanh nghiệp", risk: 2, ret: 2, how: "lãi; được hoàn trả trước cổ đông" },
  { k: "cổ phiếu của một công ty đại chúng lớn", risk: 3, ret: 3, how: "cổ tức và lãi vốn; giá dao động mạnh" },
  { k: "vốn cổ phần trong một công ty khởi nghiệp", risk: 4, ret: 4, how: "một phần lợi nhuận nếu thành công; thường mất trắng nếu thất bại" },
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
  opex: [["lương văn phòng và bán hàng", 12 * 2200], ['marketing', 12 * 400 + ST_.mkt], ['insurance', ST_.ins], ['utilities', 12 * 200], ['supplies', 12 * 100], ["nghiên cứu và phát triển", ST_.rd]] });
// Year 2: clay costs $1 more a mug, a part-time sales assistant is hired, a second kiln is bought, a dividend is paid
export const Y2 = year({ mugs: 4800, vc: VC + 1, debt: LOAN - REPAY, ar: 7000, inv: 5000, ap: 3100, buyEquip: 6000, div: 3000,
  opex: [["lương văn phòng và bán hàng", 12 * 3200], ['marketing', 12 * 500], ['insurance', 1200], ['utilities', 12 * 200], ['supplies', 1500], ["nghiên cứu và phát triển", 1800]] });
// the projected Year 3 (3.6.D): a price rise to $32, sales from market research, costs from planned processes
export const PRICE3 = 32;
export const Y3 = (() => {
  const mugs = 5400, vc = Y2.vc, rev = mugs * PRICE3, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opex = [["lương văn phòng và bán hàng", 40800], ['marketing', 7200], ['insurance', 1300], ['utilities', 2600], ['supplies', 1600], ["nghiên cứu và phát triển", 2500]];
  const opexT = sum(opex.map(o => o[1])), op = gp - opexT, interest = (LOAN - 2 * REPAY) * RATE, pretax = op - interest, tax = pretax * TAX, net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, opexT, op, interest, pretax, tax, net, gpm: gp / rev, opm: op / rev, npm: net / rev };
})();
for (const [n, y] of [['Y1', Y1], ['Y2', Y2], ['Y3', Y3]]) must(y.rev - y.cogs - y.opexT - y.interest - y.tax === y.net, `báo cáo kết quả hoạt động kinh doanh ${n} cộng khớp`);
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
  const ca = [['cash', cash], ["khoản phải thu", y.ar], ['inventory', y.inv]];
  const la = [["thiết bị, theo giá gốc", equip]], ia = [['trademark', ST_.tm]];
  const cl = [["khoản phải trả", y.ap], ["khoản trả hiện tại của khoản vay", Math.min(REPAY, debtLeft)]];
  const ll = [["khoản vay dài hạn", debtLeft - Math.min(REPAY, debtLeft)]];
  const eq = [["cổ phiếu (cổ phần của chủ sở hữu)", STOCK], ["lợi nhuận giữ lại", re]];
  const t = a => sum(a.map(r => r[1]));
  const s = { ca, la, ia, cl, ll, eq, CA: t(ca), LA: t(la), IA: t(ia), CL: t(cl), LL: t(ll), EQ: t(eq) };
  s.A = s.CA + s.LA + s.IA; s.L = s.CL + s.LL; s.WC = s.CA - s.CL; s.DE = s.L / s.EQ;
  return s;
}
export const RE1 = Y1.net - Y1.div, RE2 = RE1 + Y2.net - Y2.div;
export const BS1 = sheet(Y1, CASH1, ST_.equip, RE1);
export const BS2 = sheet(Y2, CASH2, ST_.equip + Y2.buyEquip, RE2);
for (const [n, b] of [['BS1', BS1], ['BS2', BS2]]) must(b.A === b.L + b.EQ, `${n}: tài sản = nợ phải trả + vốn chủ sở hữu`);
must(BS2.ca[0][1] - BS1.ca[0][1] === CF2.net, "báo cáo lưu chuyển tiền tệ khớp với thay đổi tiền mặt");
// the same change in cash by the indirect route: net profit, adjusted for working capital, then investing and financing
export const BRIDGE = [
  ["lợi nhuận ròng", Y2.net],
  ["khách hàng còn nợ nhiều hơn (khoản phải thu tăng)", -(Y2.ar - Y1.ar)],
  ["nhiều đất sét hơn trên kệ (hàng tồn kho tăng)", -(Y2.inv - Y1.inv)],
  ["nợ nhà cung cấp nhiều hơn (khoản phải trả tăng)", Y2.ap - Y1.ap],
  ["mua lò nung thứ hai", -Y2.buyEquip],
  ["gốc khoản vay đã hoàn trả", -REPAY],
  ["cổ tức đã trả", -Y2.div],
];
must(sum(BRIDGE.slice(0, 4).map(b => b[1])) === CF2.operating, "dòng tiền hoạt động theo phương pháp gián tiếp");
must(sum(BRIDGE.map(b => b[1])) === CF2.net, "dòng tiền ròng theo phương pháp gián tiếp");
// the cash flow statement for Year 2, line by line (inflows +, outflows −)
export const CFS = [
  ["thanh toán từ khách hàng", CF2.customers, 'operating'],
  ["thanh toán cho nhà cung cấp và nhân viên", -CF2.supEmp, 'operating'],
  ["lãi đã trả cho khoản vay", -CF2.interest, 'operating'],
  ["thuế đã nộp", -CF2.tax, 'operating'],
  ["mua lò nung thứ hai", CF2.investing, 'investing'],
  ["gốc khoản vay đã hoàn trả", -REPAY, 'financing'],
  ["cổ tức đã trả cho cổ đông", -Y2.div, 'financing'],
];
must(sum(CFS.map(r => r[1])) === CF2.net, "các dòng của báo cáo lưu chuyển tiền tệ cộng lại bằng dòng tiền ròng");

// ---------- 3.3 transactions and the accounting equation: the studio's first steps, in order ----------
// each moves [assets, liabilities, equity]; the equation holds after every one
const usd = v => `$${v.toLocaleString('en-US')}`;
export const SOLD = 350, CREDIT = 1000, SALE = (SOLD - BE) * CM;
export const TXNS = [
  { what: "người sáng lập mua cổ phần bằng tiền tiết kiệm của mình", d: [OWNER, 0, OWNER] },
  { what: `một nhà đầu tư mua ${STAKE * 100}% cổ phần`, d: [INVESTOR, 0, INVESTOR] },
  { what: `một khoản vay ${usd(LOAN)} từ dì của người sáng lập`, d: [LOAN, LOAN, 0] },
  { what: "lò nung, bàn xoay và nhãn hiệu được mua bằng tiền mặt", d: [0, 0, 0] },
  { what: `${usd(CREDIT)} đất sét mua chịu từ nhà cung cấp`, d: [CREDIT, CREDIT, 0] },
  { what: `${SOLD} chiếc cốc của một tháng bán lấy tiền mặt: nhiều hơn chi phí của tháng đó ${usd(SALE)}`, d: [SALE, 0, SALE] },
];
export const LEDGER = TXNS.reduce((a, t) => { const p = a.at(-1) || [0, 0, 0]; a.push(p.map((v, i) => v + t.d[i])); return a; }, []);
for (const [A, L, E] of LEDGER) must(A === L + E, "mọi giao dịch đều giữ nguyên phương trình");

// ---------- 3.6 a household budget, a month (hypothetical) ----------
export const NETPAY = 4200;
export const BUDGET = [['saving', 500], ['rent', 1400], ['food', 600], ['transportation', 350], ["tiện ích và điện thoại", 200], ["khoản trả nợ sinh viên", 300],
  ['insurance', 150], ['donations', 100], ['entertainment', 400], ['other', 200]];
must(sum(BUDGET.map(b => b[1])) === NETPAY, "ngân sách chi đúng bằng lương thực nhận");

// ---------- 3.7 a household's net worth (hypothetical) ----------
export const HH_A = [["tài khoản vãng lai và tiết kiệm", 8500], ["tài khoản hưu trí", 24000], ['car', 12000], ["đồ dùng cá nhân", 6000]];
export const HH_L = [["khoản vay mua xe", 7500], ["khoản vay sinh viên", 18000], ["dư nợ thẻ tín dụng", 1200]];
export const HH = { A: sum(HH_A.map(r => r[1])), L: sum(HH_L.map(r => r[1])) };
HH.NW = HH.A - HH.L;                                          // 23,800

// ---------- 3.7 working capital in distress: a rival studio's balance sheet (hypothetical) ----------
export const DISTRESS = { name: "một xưởng đối thủ", CA: 8000, CL: 19100, A: 30000, L: 34000 };   // negative working capital and negative net worth
DISTRESS.WC = DISTRESS.CA - DISTRESS.CL; DISTRESS.NW = DISTRESS.A - DISTRESS.L;

// ---------- 3.9 ethics: reported against true (hypothetical): sales invented to flatter Year 2 ----------
export const FAKE = 20000;                                    // invoices to customers who do not exist
export const COOKED = { rev: Y2.rev + FAKE, op: Y2.op + FAKE };
COOKED.pretax = COOKED.op - Y2.interest; COOKED.tax = COOKED.pretax * TAX; COOKED.net = COOKED.pretax - COOKED.tax; COOKED.npm = COOKED.net / COOKED.rev;
export const CONTROLS = ["một bộ quy tắc ứng xử", "một cuộc kiểm toán độc lập", "hai người cùng đếm tiền", "người ghi nhận không phải là người chi trả"];

// ---------- scene clocks ----------
export const txNow = c => turn(c, TXNS.length);
export const coverNow = c => turn(c, 3);
export const yearNow = c => turn(c, 2);
export const BAL_WHO = ["cuối Năm 1", "cuối Năm 2"];
export const WC_CASES = [["Fernhill, cuối Năm 1", BS1.CA, BS1.CL], ["Fernhill, cuối Năm 2", BS2.CA, BS2.CL], ["một xưởng đối thủ gặp khó khăn", DISTRESS.CA, DISTRESS.CL]];
// the cost and break-even graphs: output sweeps 0 → 500 → 0 mugs a month over the run
export const qAt = c => sweep(c, 0, QMAX, RUN);
// the share's price graph: a year of months drawn across 70% of the run, then held, then cleared
export const monthAt = c => 12 * smooth(0.04, 0.7, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));
// ethics: the invented sales grow, are caught by the audit, and vanish
export const fakeAt = c => { const u = runU(c); return smooth(0.08, 0.35, u) * (1 - smooth(0.6, 0.8, u)); };
export const controlNow = c => turn(c, CONTROLS.length);
