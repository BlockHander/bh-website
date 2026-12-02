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
const must = (ok, what) => { if (!ok) throw new Error(`modelo contable: ${what}`); };
export const NAME = "Fernhill Ceramics";

// ---------- 3.4 startup costs: what it takes to open the studio (day 0) ----------
// kind: 'one' one-time expenditures; 'init' initial expenses, which become ongoing once the studio runs.
// asset: bought things that stay on the balance sheet (equipment, the trademark, the clay on the shelf); the rest are
// expenses that land on Year 1's income statement.
export const STARTUP = [
  { k: 'legal', what: "honorarios legales", v: 800, kind: 'one' },
  { k: 'incorp', what: "cuotas de constitución y licencias", v: 600, kind: 'one' },
  { k: 'tm', what: "registro de marca", v: 600, kind: 'one', asset: true },
  { k: 'equip', what: "equipo: un horno y dos tornos", v: 9000, kind: 'one', asset: true },
  { k: 'occ', what: "ocupación: el alquiler de los dos primeros meses", v: 3000, kind: 'init' },
  { k: 'rd', what: "investigación y desarrollo: pruebas de esmalte", v: 1000, kind: 'init' },
  { k: 'mkt', what: "marketing de lanzamiento", v: 2000, kind: 'init' },
  { k: 'ins', what: "seguro: la prima del primer año", v: 1200, kind: 'init' },
  { k: 'inv', what: "inventario inicial de arcilla y esmalte", v: 3800, kind: 'init', asset: true },
];
export const ST_ = Object.fromEntries(STARTUP.map(s => [s.k, s.v]));
export const ONE_TIME = sum(STARTUP.filter(s => s.kind === 'one').map(s => s.v));        // 11,000
export const INITIAL = sum(STARTUP.filter(s => s.kind === 'init').map(s => s.v));        // 11,000
export const STARTUP_TOTAL = ONE_TIME + INITIAL;                                          // 22,000
export const FEES = ST_.legal + ST_.incorp;                                               // 1,400, nonrecurring

// ---------- 3.4 recurring costs, a month ----------
export const PRICE = 30;                                      // dollars a mug
export const VAR = [["arcilla y esmalte", 4], ["electricidad del horno", 1], ["pago a los alfareros por pieza", 7]];   // direct, variable, per mug
export const VC = sum(VAR.map(v => v[1]));                    // $12 a mug
export const RENT = 1500;                                     // the workshop: direct (part of COGS) but fixed
export const OPEX_M = [["sueldos de oficina y ventas", 2200], ['marketing', 400], ['insurance', 100], ['utilities', 200], ['supplies', 100]];   // indirect, fixed
export const OPEX = sum(OPEX_M.map(v => v[1]));               // $3,000 a month
export const FIXED = RENT + OPEX;                             // $4,500 a month
export const CM = PRICE - VC;                                 // $18 a mug toward fixed costs
export const BE = FIXED / CM;                                 // 250 mugs a month
must(Number.isInteger(BE), "tazas de equilibrio");
export const tc = q => FIXED + VC * q, tr = q => PRICE * q;
export const QMAX = 500;                                      // the cost and break-even graphs run to 500 mugs a month

// ---------- 3.5 financial capital: who pays for the start ----------
export const OWNER = 10000;                                   // the founder's savings (bootstrapping), for shares
export const INVESTOR = 12000, STAKE = 0.2;                   // an angel investor: $12,000 for 20% of the shares
export const LOAN = 8000, RATE = 0.05, REPAY = 2000;          // a loan from the founder's aunt: 5% a year, $2,000 of principal repaid each year-end
export const RESERVE = 8000;                                  // cash kept to run the studio until sales pass break-even
export const NEED = STARTUP_TOTAL + RESERVE;                  // 30,000
export const RAISED = OWNER + INVESTOR + LOAN;
must(RAISED === NEED, "capital reunido = necesidad");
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
must(PATH[0] === SHARE.buy && PATH.at(-1) === SHARE.sell, "el recorrido de las acciones termina");
export const priceAt = m => { const i = Math.min(Math.floor(m), 11), t = m - i; return PATH[i] + (PATH[i + 1] - PATH[i]) * t; };
// the kinds of capital, from safest to riskiest for the provider (illustrative ranks, not market data)
export const LADDER = [
  { k: "préstamo bancario a una empresa consolidada", risk: 1, ret: 1, how: "intereses; primer derecho de cobro si la empresa quiebra" },
  { k: "bono corporativo", risk: 2, ret: 2, how: "intereses; se paga antes que a los accionistas" },
  { k: "acciones de una gran empresa que cotiza en bolsa", risk: 3, ret: 3, how: "dividendos y ganancias de capital; los precios fluctúan" },
  { k: "capital en una empresa nueva", risk: 4, ret: 4, how: "una parte de las utilidades si tiene éxito; a menudo se pierde si fracasa" },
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
  opex: [["sueldos de oficina y ventas", 12 * 2200], ['marketing', 12 * 400 + ST_.mkt], ['insurance', ST_.ins], ['utilities', 12 * 200], ['supplies', 12 * 100], ["investigación y desarrollo", ST_.rd]] });
// Year 2: clay costs $1 more a mug, a part-time sales assistant is hired, a second kiln is bought, a dividend is paid
export const Y2 = year({ mugs: 4800, vc: VC + 1, debt: LOAN - REPAY, ar: 7000, inv: 5000, ap: 3100, buyEquip: 6000, div: 3000,
  opex: [["sueldos de oficina y ventas", 12 * 3200], ['marketing', 12 * 500], ['insurance', 1200], ['utilities', 12 * 200], ['supplies', 1500], ["investigación y desarrollo", 1800]] });
// the projected Year 3 (3.6.D): a price rise to $32, sales from market research, costs from planned processes
export const PRICE3 = 32;
export const Y3 = (() => {
  const mugs = 5400, vc = Y2.vc, rev = mugs * PRICE3, varc = mugs * vc, cogs = varc + 12 * RENT, gp = rev - cogs;
  const opex = [["sueldos de oficina y ventas", 40800], ['marketing', 7200], ['insurance', 1300], ['utilities', 2600], ['supplies', 1600], ["investigación y desarrollo", 2500]];
  const opexT = sum(opex.map(o => o[1])), op = gp - opexT, interest = (LOAN - 2 * REPAY) * RATE, pretax = op - interest, tax = pretax * TAX, net = pretax - tax;
  return { mugs, vc, rev, varc, rent: 12 * RENT, cogs, gp, opex, opexT, op, interest, pretax, tax, net, gpm: gp / rev, opm: op / rev, npm: net / rev };
})();
for (const [n, y] of [['Y1', Y1], ['Y2', Y2], ['Y3', Y3]]) must(y.rev - y.cogs - y.opexT - y.interest - y.tax === y.net, `el estado de resultados de ${n} cuadra`);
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
  const ca = [['cash', cash], ["cuentas por cobrar", y.ar], ['inventory', y.inv]];
  const la = [["equipo, al costo", equip]], ia = [['trademark', ST_.tm]];
  const cl = [["cuentas por pagar", y.ap], ["pago corriente del préstamo", Math.min(REPAY, debtLeft)]];
  const ll = [["préstamo a largo plazo", debtLeft - Math.min(REPAY, debtLeft)]];
  const eq = [["capital en acciones (acciones de los dueños)", STOCK], ["utilidades retenidas", re]];
  const t = a => sum(a.map(r => r[1]));
  const s = { ca, la, ia, cl, ll, eq, CA: t(ca), LA: t(la), IA: t(ia), CL: t(cl), LL: t(ll), EQ: t(eq) };
  s.A = s.CA + s.LA + s.IA; s.L = s.CL + s.LL; s.WC = s.CA - s.CL; s.DE = s.L / s.EQ;
  return s;
}
export const RE1 = Y1.net - Y1.div, RE2 = RE1 + Y2.net - Y2.div;
export const BS1 = sheet(Y1, CASH1, ST_.equip, RE1);
export const BS2 = sheet(Y2, CASH2, ST_.equip + Y2.buyEquip, RE2);
for (const [n, b] of [['BS1', BS1], ['BS2', BS2]]) must(b.A === b.L + b.EQ, `${n}: activos = pasivos + patrimonio de los dueños`);
must(BS2.ca[0][1] - BS1.ca[0][1] === CF2.net, "el estado de flujo de efectivo cuadra con el cambio en el efectivo");
// the same change in cash by the indirect route: net profit, adjusted for working capital, then investing and financing
export const BRIDGE = [
  ["utilidad neta", Y2.net],
  ["los clientes aún deben más (cuentas por cobrar suben)", -(Y2.ar - Y1.ar)],
  ["más arcilla en el estante (inventario sube)", -(Y2.inv - Y1.inv)],
  ["más deuda con el proveedor (cuentas por pagar suben)", Y2.ap - Y1.ap],
  ["segundo horno comprado", -Y2.buyEquip],
  ["principal del préstamo devuelto", -REPAY],
  ["dividendo pagado", -Y2.div],
];
must(sum(BRIDGE.slice(0, 4).map(b => b[1])) === CF2.operating, "flujo de efectivo operativo indirecto");
must(sum(BRIDGE.map(b => b[1])) === CF2.net, "flujo de efectivo neto indirecto");
// the cash flow statement for Year 2, line by line (inflows +, outflows −)
export const CFS = [
  ["pagos de los clientes", CF2.customers, 'operating'],
  ["pagos a proveedores y empleados", -CF2.supEmp, 'operating'],
  ["intereses pagados del préstamo", -CF2.interest, 'operating'],
  ["impuestos pagados", -CF2.tax, 'operating'],
  ["segundo horno comprado", CF2.investing, 'investing'],
  ["principal del préstamo devuelto", -REPAY, 'financing'],
  ["dividendo pagado a los accionistas", -Y2.div, 'financing'],
];
must(sum(CFS.map(r => r[1])) === CF2.net, "las líneas del estado de flujo de efectivo suman el flujo de efectivo neto");

// ---------- 3.3 transactions and the accounting equation: the studio's first steps, in order ----------
// each moves [assets, liabilities, equity]; the equation holds after every one
const usd = v => `$${v.toLocaleString('en-US')}`;
export const SOLD = 350, CREDIT = 1000, SALE = (SOLD - BE) * CM;
export const TXNS = [
  { what: "la fundadora compra acciones con sus ahorros", d: [OWNER, 0, OWNER] },
  { what: `un inversionista compra el ${STAKE * 100}% de las acciones`, d: [INVESTOR, 0, INVESTOR] },
  { what: `un préstamo de ${usd(LOAN)} de la tía de la fundadora`, d: [LOAN, LOAN, 0] },
  { what: "el horno, los tornos y la marca se compran al contado", d: [0, 0, 0] },
  { what: `${usd(CREDIT)} de arcilla comprada a crédito al proveedor`, d: [CREDIT, CREDIT, 0] },
  { what: `${SOLD} tazas vendidas al contado en un mes: ${usd(SALE)} más que los costos del mes`, d: [SALE, 0, SALE] },
];
export const LEDGER = TXNS.reduce((a, t) => { const p = a.at(-1) || [0, 0, 0]; a.push(p.map((v, i) => v + t.d[i])); return a; }, []);
for (const [A, L, E] of LEDGER) must(A === L + E, "cada transacción mantiene la ecuación");

// ---------- 3.6 a household budget, a month (hypothetical) ----------
export const NETPAY = 4200;
export const BUDGET = [['saving', 500], ['rent', 1400], ['food', 600], ['transportation', 350], ["servicios públicos y teléfono", 200], ["pago del préstamo estudiantil", 300],
  ['insurance', 150], ['donations', 100], ['entertainment', 400], ['other', 200]];
must(sum(BUDGET.map(b => b[1])) === NETPAY, "el presupuesto gasta exactamente el pago neto");

// ---------- 3.7 a household's net worth (hypothetical) ----------
export const HH_A = [["cuentas corriente y de ahorros", 8500], ["cuenta de jubilación", 24000], ['car', 12000], ["pertenencias personales", 6000]];
export const HH_L = [["préstamo del auto", 7500], ["préstamos estudiantiles", 18000], ["saldo de tarjeta de crédito", 1200]];
export const HH = { A: sum(HH_A.map(r => r[1])), L: sum(HH_L.map(r => r[1])) };
HH.NW = HH.A - HH.L;                                          // 23,800

// ---------- 3.7 working capital in distress: a rival studio's balance sheet (hypothetical) ----------
export const DISTRESS = { name: "un estudio rival", CA: 8000, CL: 19100, A: 30000, L: 34000 };   // negative working capital and negative net worth
DISTRESS.WC = DISTRESS.CA - DISTRESS.CL; DISTRESS.NW = DISTRESS.A - DISTRESS.L;

// ---------- 3.9 ethics: reported against true (hypothetical): sales invented to flatter Year 2 ----------
export const FAKE = 20000;                                    // invoices to customers who do not exist
export const COOKED = { rev: Y2.rev + FAKE, op: Y2.op + FAKE };
COOKED.pretax = COOKED.op - Y2.interest; COOKED.tax = COOKED.pretax * TAX; COOKED.net = COOKED.pretax - COOKED.tax; COOKED.npm = COOKED.net / COOKED.rev;
export const CONTROLS = ["un código de conducta", "una auditoría independiente", "dos personas cuentan el efectivo", "quien registra no es quien paga"];

// ---------- scene clocks ----------
export const txNow = c => turn(c, TXNS.length);
export const coverNow = c => turn(c, 3);
export const yearNow = c => turn(c, 2);
export const BAL_WHO = ["fin del Año 1", "fin del Año 2"];
export const WC_CASES = [["Fernhill, fin del Año 1", BS1.CA, BS1.CL], ["Fernhill, fin del Año 2", BS2.CA, BS2.CL], ["un estudio rival en apuros", DISTRESS.CA, DISTRESS.CL]];
// the cost and break-even graphs: output sweeps 0 → 500 → 0 mugs a month over the run
export const qAt = c => sweep(c, 0, QMAX, RUN);
// the share's price graph: a year of months drawn across 70% of the run, then held, then cleared
export const monthAt = c => 12 * smooth(0.04, 0.7, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));
// ethics: the invented sales grow, are caught by the audit, and vanish
export const fakeAt = c => { const u = runU(c); return smooth(0.08, 0.35, u) * (1 - smooth(0.6, 0.8, u)); };
export const controlNow = c => turn(c, CONTROLS.length);
