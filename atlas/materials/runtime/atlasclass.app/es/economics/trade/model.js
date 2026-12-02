// Open economy: every number the pages quote and the figure draws. All of it is a hypothetical economy, Home, whose
// currency is the dollar, trading with the euro area: invented, round numbers (billions of dollars a year), never data.
// Each scene reads one clock (seconds); every loop closes on its run; with reduced motion each holds a still (STILL).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const RUN = { bop: 20, rate: 14, fx: 16, shift: 12, nx: 14, chain: 26 };
export const STILL = { bop: 0, rate: 3.5, fx: 3.2, shift: 5.5, nx: 3.5, chain: 20 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
// each scene's place on its loop; the ledger starts full (its first frame is the chapter's cover)
const PHASE = { bop: 0.62 };
export const uOf = (s, key) => frac(clk(s, key) / RUN[key] + (PHASE[key] || 0));

// ---------- 6.1 the balance of payments of Home, one year (billions of dollars; credits +, debits −) ----------
export const BOP = [
  { key: 'x', name: "Exportaciones de bienes y servicios", short: 'exports', acct: 'ca', v: 250 },
  { key: 'm', name: "Importaciones de bienes y servicios", short: 'imports', acct: 'ca', v: -310 },
  { key: 'inc', name: "Ingreso neto del exterior", short: "ingreso neto", acct: 'ca', v: 15 },
  { key: 'tr', name: "Transferencias unilaterales netas", short: "transferencias netas", acct: 'ca', v: -5 },
  { key: 'in', name: "Compras extranjeras de activos de Home (entrada)", short: "activos vendidos al exterior", acct: 'cfa', v: 120 },
  { key: 'out', name: "Compras de Home de activos extranjeros (salida)", short: "activos comprados en el exterior", acct: 'cfa', v: -70 },
];
const by = k => BOP.find(e => e.key === k).v;
export const NX0 = by('x') + by('m');                                   // the balance of trade
export const CA = BOP.filter(e => e.acct === 'ca').reduce((a, e) => a + e.v, 0);
export const CFA = BOP.filter(e => e.acct === 'cfa').reduce((a, e) => a + e.v, 0);
export const CREDITS = BOP.filter(e => e.v > 0).reduce((a, e) => a + e.v, 0), DEBITS = -BOP.filter(e => e.v < 0).reduce((a, e) => a + e.v, 0);
export const BOPV = { x: by('x'), m: by('m'), inc: by('inc'), tr: by('tr'), in: by('in'), out: by('out') };
// the running total before each entry: the waterfall
export const RUNNING = BOP.reduce((a, e) => [...a, a.at(-1) + e.v], [0]);
// how far each entry has dropped in (0 → 1) on the scene's loop: one after another, the two subtotals, then the sum
const ENTER = BOP.map((_, i) => [0.03 + i * 0.065 + (i >= 4 ? 0.06 : 0), 0.08 + i * 0.065 + (i >= 4 ? 0.06 : 0)]);
export function bopAt(u) {
  const out = smooth(0.92, 0.98, u);                                     // everything lifts away before the loop restarts
  return { e: ENTER.map(([a, b]) => smooth(a, b, u) * (1 - out)), ca: smooth(0.29, 0.34, u) * (1 - out), cfa: smooth(0.49, 0.54, u) * (1 - out), sum: smooth(0.56, 0.61, u) * (1 - out) };
}
export const bopShown = u => { const a = bopAt(u); return a.e.filter(v => v > 0.5).length; };
// the real US figure the text quotes (BEA, June 2025): the last annual current-account surplus was 1991
export const US = { lastSurplus: 1991, deficit2024: 1185.3 };

// ---------- 6.2 the exchange rate: euros per dollar over a hypothetical year, and two price tags ----------
export const RATE = { mid: 0.85, amp: 0.15, months: 12 };
export const eAtMonth = m => RATE.mid + RATE.amp * Math.sin(TAU * m / RATE.months - Math.PI / 2);   // 0.70 → 1.00 → 0.70
export const monthAt = s => RATE.months * uOf(s, 'rate');   // one year a run; the figure's dot shrinks away at its end
export const TAGS = { usGood: 40, euGood: 30 };                         // $40 jeans made in Home; a €30 cheese made in Europe
export const inEuros = (usd, e) => usd * e, inDollars = (eur, e) => eur / e;
export const EX = { e1: 0.80, e2: 1.00 };                               // the worked example: the dollar from €0.80 to €1.00
export const pctChange = (a, b) => (b - a) / a;

// ---------- 6.3–6.4 the market for dollars: price in euros per dollar, quantity in billions of dollars ----------
// demand: Qd = 400 + 75·sD − 250e (Europeans buying Home goods, services and assets); supply: Qs = 100 + 75·sS + 125e
export const FX = { d0: 400, ds: 250, s0: 100, ss: 125, shift: 75 };
export const Qd = (e, sD = 0) => FX.d0 + FX.shift * sD - FX.ds * e;
export const Qs = (e, sS = 0) => FX.s0 + FX.shift * sS + FX.ss * e;
export const eD = (q, sD = 0) => (FX.d0 + FX.shift * sD - q) / FX.ds;   // the curves as e(Q), to draw them
export const eS = (q, sS = 0) => (q - FX.s0 - FX.shift * sS) / FX.ss;
export const fxEq = (sD = 0, sS = 0) => { const e = (FX.d0 - FX.s0 + FX.shift * (sD - sS)) / (FX.ds + FX.ss); return { e, q: Qs(e, sS) }; };
export const E0 = fxEq(), ED = fxEq(1, 0), ES = fxEq(0, 1);             // 0.80 → 1.00 (demand up), 0.60 (supply up)
// 6.3: the rate pushed above equilibrium, falling back; then below it, rising back
export const DISEQ = { hi: 1.0, lo: 0.6 };
export function fxRate(u) {
  const up = smooth(0.04, 0.14, u) * (1 - smooth(0.3, 0.46, u)), dn = smooth(0.54, 0.64, u) * (1 - smooth(0.8, 0.96, u));
  return E0.e + (DISEQ.hi - E0.e) * up + (DISEQ.lo - E0.e) * dn;
}
// 6.4: how far the shifted curve has moved: out, held, back
export const shiftU = u => smooth(0.08, 0.36, u) * (1 - smooth(0.72, 0.94, u));
// the market for euros, its mirror: price in dollars per euro. Stylised lines through the same story (only the
// price is matched to the dollar market: 1/e); D€: Q = 160 + 100(1.25 − p) + kD, S€: Q = 160 + 100(p − 1.25) + kS
export const EU = { q0: 160, slope: 100, p0: 1 / E0.e };
export function euroMkt(e) {
  const p = 1 / e, k = 2 * EU.slope * (p - EU.p0);
  return { p, kD: Math.max(k, 0), kS: Math.max(-k, 0), q: EU.q0 + EU.slope * (EU.p0 - p) + Math.max(k, 0) };
}
export const pD = (q, kD) => EU.p0 - (q - EU.q0 - kD) / EU.slope, pS = (q, kS) => EU.p0 + (q - EU.q0 - kS) / EU.slope;

// ---------- 6.5 the exchange rate, net exports and aggregate demand ----------
// exports and imports of Home (billions of dollars) at each rate; net exports are 0 at €0.80
export const TRADE = { x0: 250, xs: 250, m0: 250, ms: 150, e0: 0.8 };
export const exportsAt = e => TRADE.x0 - TRADE.xs * (e - TRADE.e0), importsAt = e => TRADE.m0 + TRADE.ms * (e - TRADE.e0);
export const nxAt = e => exportsAt(e) - importsAt(e);
export const NXRANGE = { lo: 0.6, hi: 1.0 };
export const nxRate = s => TRADE.e0 + 0.2 * Math.sin(TAU * clk(s, 'nx') / RUN.nx);   // 0.80 → 1.00 → 0.80 → 0.60 → 0.80
// AD–AS of Home, real GDP in billions: AD: Y = 4000 + shift − 25(P − 100); SRAS: Y = 4000 + 25(P − 100); LRAS at 4000
export const MPC = 0.75, MULT = 1 / (1 - MPC);
export const ADAS = { yf: 4000, slope: 25, p0: 100 };
export const adEq = shift => ({ p: ADAS.p0 + shift / (2 * ADAS.slope), y: ADAS.yf + shift / 2 });
export const pAD = (y, shift) => ADAS.p0 + (ADAS.yf + shift - y) / ADAS.slope, pAS = y => ADAS.p0 + (y - ADAS.yf) / ADAS.slope;

// ---------- 6.6 the chain: borrowing raises Home's real interest rate, capital flows in, the dollar appreciates ----------
// loanable funds (billions): DLF: Q = 1000 − 100r + B; SLF: Q = 400 + 50r + I (r in percent)
export const LF = { d0: 1000, ds: 100, s0: 400, ss: 50, borrow: 150, inflow: 75 };
export const lfEq = (B = 0, I = 0) => { const r = (LF.d0 + B - LF.s0 - I) / (LF.ds + LF.ss); return { r, q: LF.s0 + LF.ss * r + I }; };
export const R0 = lfEq(), R1 = lfEq(LF.borrow), R2 = lfEq(LF.borrow, LF.inflow);   // 4% → 5% → 4.5%
export const rD = (q, B) => (LF.d0 + B - q) / LF.ds, rS = (q, I) => (q - LF.s0 - I) / LF.ss;
export const SPEND = LF.borrow, PUSH = MULT * SPEND;                    // the spending, and AD's shift from it
export const NXC = nxAt(ED.e), DROP = MULT * NXC;                       // net exports at the new rate, and AD's shift from that
// stages on the chain's loop
export function chainAt(u) {
  const back = 1 - smooth(0.88, 0.98, u);
  return {
    borrow: smooth(0.04, 0.16, u) * back,                               // DLF right, r up (and AD pushed right by the spending)
    flow: smooth(0.18, 0.22, u) * (1 - smooth(0.4, 0.44, u)),           // the coins crossing, capital flowing in
    fx: smooth(0.2, 0.34, u) * back,                                    // demand for dollars right, the dollar appreciates
    slf: smooth(0.28, 0.4, u) * back,                                   // the inflow adds to loanable funds supply
    nx: smooth(0.46, 0.58, u) * back,                                   // exports down, imports up
    ad: smooth(0.62, 0.74, u) * back,                                   // AD pulled back left by net exports
    u,
  };
}
export const chainVals = a => {
  const lf = lfEq(LF.borrow * a.borrow, LF.inflow * a.slf), e = fxEq(a.fx).e, k = a.nx;
  const x = exportsAt(E0.e) + (exportsAt(ED.e) - exportsAt(E0.e)) * k, m = importsAt(E0.e) + (importsAt(ED.e) - importsAt(E0.e)) * k;
  return { r: lf.r, q: lf.q, e, x, m, nx: x - m, shift: PUSH * a.borrow + DROP * a.ad };
};
