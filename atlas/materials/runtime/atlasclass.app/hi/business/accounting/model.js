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
const must = (ok, what) => { if (!ok) throw new Error(`लेखांकन मॉडल: ${what}`); };
export const NAME = "Fernhill Ceramics";

// ---------- 3.4 startup costs: what it takes to open the studio (day 0) ----------
// kind: 'one' one-time expenditures; 'init' initial expenses, which become ongoing once the studio runs.
// asset: bought things that stay on the balance sheet (equipment, the trademark, the clay on the shelf); the rest are
// expenses that land on Year 1's income statement.
export const STARTUP = [
  { k: 'legal', what: "क़ानूनी शुल्क", v: 800, kind: 'one' },
  { k: 'incorp', what: "निगमन और लाइसेंस शुल्क", v: 600, kind: 'one' },
  { k: 'tm', what: "ट्रेडमार्क पंजीकरण", v: 600, kind: 'one', asset: true },
  { k: 'equip', what: "उपकरण: एक भट्ठी और दो चाक", v: 9000, kind: 'one', asset: true },
  { k: 'occ', what: "परिसर: पहले दो महीनों का किराया", v: 3000, kind: 'init' },
  { k: 'rd', what: "अनुसंधान और विकास: ग्लेज़ के परीक्षण", v: 1000, kind: 'init' },
  { k: 'mkt', what: "आरंभिक विपणन", v: 2000, kind: 'init' },
  { k: 'ins', what: "बीमा: पहले साल का प्रीमियम", v: 1200, kind: 'init' },
  { k: 'inv', what: "मिट्टी और ग्लेज़ का आरंभिक माल-भंडार", v: 3800, kind: 'init', asset: true },
];
export const ST_ = Object.fromEntries(STARTUP.map(s => [s.k, s.v]));
export const ONE_TIME = sum(STARTUP.filter(s => s.kind === 'one').map(s => s.v));        // 11,000
export const INITIAL = sum(STARTUP.filter(s => s.kind === 'init').map(s => s.v));        // 11,000
export const STARTUP_TOTAL = ONE_TIME + INITIAL;                                          // 22,000
export const FEES = ST_.legal + ST_.incorp;                                               // 1,400, nonrecurring

// ---------- 3.4 recurring costs, a month ----------
export const PRICE = 30;                                      // dollars a mug
export const VAR = [["मिट्टी और ग्लेज़", 4], ["भट्ठी की बिजली", 1], ["कुम्हारों की प्रति-नग मज़दूरी", 7]];   // direct, variable, per mug
export const VC = sum(VAR.map(v => v[1]));                    // $12 a mug
export const RENT = 1500;                                     // the workshop: direct (part of COGS) but fixed
export const OPEX_M = [["कार्यालय और बिक्री के वेतन", 2200], ['marketing', 400], ['insurance', 100], ['utilities', 200], ['supplies', 100]];   // indirect, fixed
export const OPEX = sum(OPEX_M.map(v => v[1]));               // $3,000 a month
export const FIXED = RENT + OPEX;                             // $4,500 a month
export const CM = PRICE - VC;                                 // $18 a mug toward fixed costs
export const BE = FIXED / CM;                                 // 250 mugs a month
must(Number.isInteger(BE), "समता बिंदु के मग");
export const tc = q => FIXED + VC * q, tr = q => PRICE * q;
export const QMAX = 500;                                      // the cost and break-even graphs run to 500 mugs a month

// ---------- 3.5 financial capital: who pays for the start ----------
export const OWNER = 10000;                                   // the founder's savings (bootstrapping), for shares
export const INVESTOR = 12000, STAKE = 0.2;                   // an angel investor: $12,000 for 20% of the shares
export const LOAN = 8000, RATE = 0.05, REPAY = 2000;          // a loan from the founder's aunt: 5% a year, $2,000 of principal repaid each year-end
export const RESERVE = 8000;                                  // cash kept to run the studio until sales pass break-even
export const NEED = STARTUP_TOTAL + RESERVE;                  // 30,000
export const RAISED = OWNER + INVESTOR + LOAN;
must(RAISED === NEED, "जुटाई गई पूँजी = ज़रूरत");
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
must(PATH[0] === SHARE.buy && PATH.at(-1) === SHARE.sell, "शेयर की राह का अंत");
export const priceAt = m => { const i = Math.min(Math.floor(m), 11), t = m - i; return PATH[i] + (PATH[i + 1] - PATH[i]) * t; };
// the kinds of capital, from safest to riskiest for the provider (illustrative ranks, not market data)
export const LADDER = [
  { k: "किसी स्थापित फ़र्म को बैंक ऋण", risk: 1, ret: 1, how: "ब्याज; फ़र्म विफल हो तो पहला दावा" },
  { k: "कॉर्पोरेट बॉन्ड", risk: 2, ret: 2, how: "ब्याज; शेयरधारकों से पहले चुकाया जाता है" },
  { k: "किसी बड़ी सार्वजनिक कंपनी के शेयर", risk: 3, ret: 3, how: "लाभांश और पूँजीगत लाभ; कीमतें उतार-चढ़ाव करती हैं" },
  { k: "किसी स्टार्टअप में इक्विटी", risk: 4, ret: 4, how: "सफल होने पर लाभ का हिस्सा; विफल होने पर अक्सर डूब जाती है" },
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
  opex: [["कार्यालय और बिक्री के वेतन", 12 * 2200], ['marketing', 12 * 400 + ST_.mkt], ['insurance', ST_.ins], ['utilities', 12 * 200], ['supplies', 12 * 100], ["अनुसंधान और विकास", ST_.rd]] });
// Year 2: clay costs $1 more a mug, a part-time sales assistant is hired, a second kiln is bought, a dividend is paid
export const Y2 = year({ mugs: 4800, vc: VC + 1, debt: LOAN - REPAY, ar: 7000, inv: 5000, ap: 3100, buyEquip: 6000, div: 3000,
  opex: [["कार्यालय और बिक्री के वेतन", 12 * 3200], ['marketing', 12 * 500], ['insurance', 1200], ['utilities', 12 * 200], ['supplies', 1500], ["अनुसंधान और विकास", 1800]] });
// the projected Year 3 (3.6.D): a price rise to $32, sales from market research, costs from planned processes
export const PRICE3 = 32;
export const Y3 = (() => {
  const mugs = 5400, vc = Y2.vc, rev = mugs * PRICE3, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opex = [["कार्यालय और बिक्री के वेतन", 40800], ['marketing', 7200], ['insurance', 1300], ['utilities', 2600], ['supplies', 1600], ["अनुसंधान और विकास", 2500]];
  const opexT = sum(opex.map(o => o[1])), op = gp - opexT, interest = (LOAN - 2 * REPAY) * RATE, pretax = op - interest, tax = pretax * TAX, net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, opexT, op, interest, pretax, tax, net, gpm: gp / rev, opm: op / rev, npm: net / rev };
})();
for (const [n, y] of [['Y1', Y1], ['Y2', Y2], ['Y3', Y3]]) must(y.rev - y.cogs - y.opexT - y.interest - y.tax === y.net, `${n} आय विवरण का जोड़ बैठता है`);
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
  const ca = [['cash', cash], ["प्राप्य खाते", y.ar], ['inventory', y.inv]];
  const la = [["उपकरण, लागत पर", equip]], ia = [['trademark', ST_.tm]];
  const cl = [["देय खाते", y.ap], ["ऋण की चालू किस्त", Math.min(REPAY, debtLeft)]];
  const ll = [["दीर्घकालिक ऋण", debtLeft - Math.min(REPAY, debtLeft)]];
  const eq = [["स्टॉक (मालिकों के शेयर)", STOCK], ["प्रतिधारित आय", re]];
  const t = a => sum(a.map(r => r[1]));
  const s = { ca, la, ia, cl, ll, eq, CA: t(ca), LA: t(la), IA: t(ia), CL: t(cl), LL: t(ll), EQ: t(eq) };
  s.A = s.CA + s.LA + s.IA; s.L = s.CL + s.LL; s.WC = s.CA - s.CL; s.DE = s.L / s.EQ;
  return s;
}
export const RE1 = Y1.net - Y1.div, RE2 = RE1 + Y2.net - Y2.div;
export const BS1 = sheet(Y1, CASH1, ST_.equip, RE1);
export const BS2 = sheet(Y2, CASH2, ST_.equip + Y2.buyEquip, RE2);
for (const [n, b] of [['BS1', BS1], ['BS2', BS2]]) must(b.A === b.L + b.EQ, `${n}: परिसंपत्तियाँ = देयताएँ + मालिकों की इक्विटी`);
must(BS2.ca[0][1] - BS1.ca[0][1] === CF2.net, "नकदी प्रवाह विवरण नकदी में बदलाव से मेल खाता है");
// the same change in cash by the indirect route: net profit, adjusted for working capital, then investing and financing
export const BRIDGE = [
  ["शुद्ध लाभ", Y2.net],
  ["ग्राहकों पर अब भी ज़्यादा बकाया (प्राप्य खाते बढ़े)", -(Y2.ar - Y1.ar)],
  ["अलमारी पर ज़्यादा मिट्टी (माल-भंडार बढ़ा)", -(Y2.inv - Y1.inv)],
  ["आपूर्तिकर्ता को ज़्यादा देय (देय खाते बढ़े)", Y2.ap - Y1.ap],
  ["दूसरी भट्ठी ख़रीदी गई", -Y2.buyEquip],
  ["ऋण का मूलधन चुकाया गया", -REPAY],
  ["लाभांश दिया गया", -Y2.div],
];
must(sum(BRIDGE.slice(0, 4).map(b => b[1])) === CF2.operating, "अप्रत्यक्ष परिचालन नकदी प्रवाह");
must(sum(BRIDGE.map(b => b[1])) === CF2.net, "अप्रत्यक्ष शुद्ध नकदी प्रवाह");
// the cash flow statement for Year 2, line by line (inflows +, outflows −)
export const CFS = [
  ["ग्राहकों से भुगतान", CF2.customers, 'operating'],
  ["आपूर्तिकर्ताओं और कर्मचारियों को भुगतान", -CF2.supEmp, 'operating'],
  ["ऋण पर चुकाया गया ब्याज", -CF2.interest, 'operating'],
  ["चुकाए गए कर", -CF2.tax, 'operating'],
  ["दूसरी भट्ठी ख़रीदी गई", CF2.investing, 'investing'],
  ["ऋण का मूलधन चुकाया गया", -REPAY, 'financing'],
  ["शेयरधारकों को लाभांश दिया गया", -Y2.div, 'financing'],
];
must(sum(CFS.map(r => r[1])) === CF2.net, "नकदी प्रवाह विवरण की पंक्तियों का जोड़ शुद्ध नकदी प्रवाह है");

// ---------- 3.3 transactions and the accounting equation: the studio's first steps, in order ----------
// each moves [assets, liabilities, equity]; the equation holds after every one
const usd = v => `$${v.toLocaleString('en-US')}`;
export const SOLD = 350, CREDIT = 1000, SALE = (SOLD - BE) * CM;
export const TXNS = [
  { what: "संस्थापक अपनी बचत से शेयर ख़रीदती है", d: [OWNER, 0, OWNER] },
  { what: `एक निवेशक ${STAKE * 100}% शेयर ख़रीदता है`, d: [INVESTOR, 0, INVESTOR] },
  { what: `संस्थापक की मौसी से ${usd(LOAN)} का ऋण`, d: [LOAN, LOAN, 0] },
  { what: "भट्ठी, चाक और ट्रेडमार्क नकद में ख़रीदे जाते हैं", d: [0, 0, 0] },
  { what: `आपूर्तिकर्ता से उधार पर ख़रीदी गई ${usd(CREDIT)} की मिट्टी`, d: [CREDIT, CREDIT, 0] },
  { what: `एक महीने के ${SOLD} मग नकद में बिके: महीने की लागतों से ${usd(SALE)} ज़्यादा`, d: [SALE, 0, SALE] },
];
export const LEDGER = TXNS.reduce((a, t) => { const p = a.at(-1) || [0, 0, 0]; a.push(p.map((v, i) => v + t.d[i])); return a; }, []);
for (const [A, L, E] of LEDGER) must(A === L + E, "हर लेन-देन समीकरण को बनाए रखता है");

// ---------- 3.6 a household budget, a month (hypothetical) ----------
export const NETPAY = 4200;
export const BUDGET = [['saving', 500], ['rent', 1400], ['food', 600], ['transportation', 350], ["उपयोगिताएँ और फ़ोन", 200], ["छात्र ऋण की किस्त", 300],
  ['insurance', 150], ['donations', 100], ['entertainment', 400], ['other', 200]];
must(sum(BUDGET.map(b => b[1])) === NETPAY, "बजट ठीक शुद्ध वेतन जितना ख़र्च करता है");

// ---------- 3.7 a household's net worth (hypothetical) ----------
export const HH_A = [["चेकिंग और बचत खाते", 8500], ["सेवानिवृत्ति खाता", 24000], ['car', 12000], ["निजी सामान", 6000]];
export const HH_L = [["कार ऋण", 7500], ["छात्र ऋण", 18000], ["क्रेडिट कार्ड बकाया", 1200]];
export const HH = { A: sum(HH_A.map(r => r[1])), L: sum(HH_L.map(r => r[1])) };
HH.NW = HH.A - HH.L;                                          // 23,800

// ---------- 3.7 working capital in distress: a rival studio's balance sheet (hypothetical) ----------
export const DISTRESS = { name: "एक प्रतिद्वंद्वी स्टूडियो", CA: 8000, CL: 19100, A: 30000, L: 34000 };   // negative working capital and negative net worth
DISTRESS.WC = DISTRESS.CA - DISTRESS.CL; DISTRESS.NW = DISTRESS.A - DISTRESS.L;

// ---------- 3.9 ethics: reported against true (hypothetical): sales invented to flatter Year 2 ----------
export const FAKE = 20000;                                    // invoices to customers who do not exist
export const COOKED = { rev: Y2.rev + FAKE, op: Y2.op + FAKE };
COOKED.pretax = COOKED.op - Y2.interest; COOKED.tax = COOKED.pretax * TAX; COOKED.net = COOKED.pretax - COOKED.tax; COOKED.npm = COOKED.net / COOKED.rev;
export const CONTROLS = ["एक आचरण संहिता", "एक स्वतंत्र लेखा-परीक्षा", "दो लोग नकदी गिनते हैं", "दर्ज करने वाला व्यक्ति भुगतान करने वाला नहीं है"];

// ---------- scene clocks ----------
export const txNow = c => turn(c, TXNS.length);
export const coverNow = c => turn(c, 3);
export const yearNow = c => turn(c, 2);
export const BAL_WHO = ["वर्ष 1 के अंत में", "वर्ष 2 के अंत में"];
export const WC_CASES = [["Fernhill, वर्ष 1 के अंत में", BS1.CA, BS1.CL], ["Fernhill, वर्ष 2 के अंत में", BS2.CA, BS2.CL], ["संकट में एक प्रतिद्वंद्वी स्टूडियो", DISTRESS.CA, DISTRESS.CL]];
// the cost and break-even graphs: output sweeps 0 → 500 → 0 mugs a month over the run
export const qAt = c => sweep(c, 0, QMAX, RUN);
// the share's price graph: a year of months drawn across 70% of the run, then held, then cleared
export const monthAt = c => 12 * smooth(0.04, 0.7, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));
// ethics: the invented sales grow, are caught by the audit, and vanish
export const fakeAt = c => { const u = runU(c); return smooth(0.08, 0.35, u) * (1 - smooth(0.6, 0.8, u)); };
export const controlNow = c => turn(c, CONTROLS.length);
