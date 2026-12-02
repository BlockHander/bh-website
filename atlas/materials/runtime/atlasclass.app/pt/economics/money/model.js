// The financial sector: every number the pages quote and the figure draws. Worked examples are a hypothetical
// economy and say so; the only real data are the Fed's money stock (H.6) and its rules (MSTOCK, FED). Each scene reads
// one clock (seconds) through U(s, key), its place in its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { chain: 20, assets: 12, bond: 10, real: 12, mstock: 12, tacct: 12, mm: 12, policy: 14, reserves: 16, lf: 12 };
export const STILL = { chain: 17, assets: 6.6, bond: 3.6, real: 4.2, mstock: 7, tacct: 9, mm: 3.6, policy: 8.4, reserves: 4, lf: 4 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 4.1 financial assets, ranked (a ranking, not data) ----------
export const ASSETS = [
  { name: "dinheiro em espécie", liq: 4, ret: 0.15 },
  { name: "depósito de poupança", liq: 3.4, ret: 0.7 },
  { name: "título do Tesouro", liq: 2.6, ret: 1.6 },
  { name: "ação de empresa", liq: 1.9, ret: 3.4 },
];
// which asset the marker is on (−1 none), and how grown the bars are
export const assetsAt = u => ({ grow: gb(u, 0, 0.18, 0.9, 1), k: u < 0.2 || u >= 0.86 ? -1 : Math.min(3, Math.floor((u - 0.2) / 0.165)) });

// ---------- 4.1 a bond's price and the interest rate ----------
// a one-year bond: pays face + coupon in a year. Its price today is what that payment is worth at the market rate.
export const BOND = { face: 1000, coupon: 50, lo: 0.02, hi: 0.10 };
export const bondPrice = i => (BOND.face + BOND.coupon) / (1 + i);
export const bondYield = p => (BOND.face + BOND.coupon) / p - 1;
export const bondI = u => BOND.lo + (BOND.hi - BOND.lo) * (1 - Math.cos(2 * Math.PI * u)) / 2;

// ---------- 4.2 nominal and real interest rates (a hypothetical loan) ----------
export const REAL = { i: 0.07, pe: 0.03, lo: 0, hi: 0.09 };
export const realRate = (i, pi) => i - pi;                  // r ≈ i − π
export const REAL_EXP = realRate(REAL.i, REAL.pe);          // the real rate both sides expected
export const realPi = u => REAL.lo + (REAL.hi - REAL.lo) * (1 - Math.cos(2 * Math.PI * u)) / 2;

// ---------- 4.3 the money stock: Federal Reserve H.6, seasonally adjusted, billions of dollars ----------
// currency + demand deposits + other liquid deposits = M1; M2 adds small time deposits and retail money funds
// (less IRA and Keogh balances). Savings deposits count in M1 since May 2020.
export const MSTOCK = { month: "setembro de 2026", released: "27 de outubro de 2026", cur: 2397.2, dd: 7219.9, old: 10444.1, m1: 20061.2, m2: 23413.9 };
MSTOCK.rest = MSTOCK.m2 - MSTOCK.m1;
export const M1_SHARE = MSTOCK.m1 / MSTOCK.m2;
export const FED = { rr: 0, rrSince: "26 de março de 2020", iorbSince: "29 de julho de 2021", savingsInM1: "maio de 2020" };

// ---------- 4.4 one bank's T-account: a $1,000 cash deposit, reserve ratio 10% (hypothetical) ----------
export const TACCT = { dep: 1000, rr: 0.10 };
TACCT.req = TACCT.dep * TACCT.rr; TACCT.exc = TACCT.dep - TACCT.req;
// phases: the deposit arrives, the reserves split into required and excess, the excess is lent
export const tacctAt = u => ({ show: gb(u, 0, 0.1, 0.92, 1), split: ss(0.3, 0.42, u), lend: ss(0.55, 0.72, u) });

// ---------- 4.4 the chain of banks: the Fed buys $1,000 of bonds; rr 10% (hypothetical) ----------
export const CHAIN = { d0: 1000, rr: 0.10, n: 12, step: 1.25 };
export const MULT = 1 / CHAIN.rr;                             // the simple money multiplier
export const dep = k => CHAIN.d0 * (1 - CHAIN.rr) ** k;       // bank k's new deposit (k = 0 first)
export const depSum = n => CHAIN.d0 * (1 - (1 - CHAIN.rr) ** n) / CHAIN.rr;
export const MAXD = CHAIN.d0 * MULT;
export const SUM_N = depSum(CHAIN.n);
// banks done so far (fractional) at u: one bank per step, then a rest with the chain held
export const chainN = u => Math.min(CHAIN.n, u * RUN.chain / CHAIN.step);
// the total so far, counting the bank now filling in part
// within a bank's step: the loan flies over from the bank before (0 → 0.35), then the deposit stands up (0.3 → 0.7)
export const grow = p => smooth((p - 0.3) / 0.4), fly = p => smooth(p / 0.35);
export const depSoFar = n => depSum(Math.floor(n)) + (n < CHAIN.n ? dep(Math.floor(n)) * grow(frac(n)) : 0);

// ---------- 4.5 the money market (hypothetical units: quantity in $100 billion, rate in %) ----------
export const MM = { a: 9, b: 0.8, q0: 5, sh: 1.25 };
export const md = (q, s = 0) => MM.a - MM.b * (q - s);          // money demand, shifted right by s
export const MM_I0 = md(MM.q0), MM_ILO = md(MM.q0 + MM.sh), MM_IHI = md(MM.q0, MM.sh);
// the shift at u: right, held, back
export const mmShift = u => gb(u, 0.12, 0.38, 0.62, 0.88);

// ---------- 4.6 the policy chain: buy bonds → MS right → i down → I up → AD right ----------
export const ID = { a: 20, b: 2.5 };                           // investment demand: I = a − b·i ($ billions)
export const inv = i => ID.a - ID.b * i;
export const AS = { yf: 100, k: 0.6, s0: -8 };                 // AD crosses SRAS at y = yf + s/(1 + k)
export const adP = (y, s) => 100 - (y - 100 - s), srasP = y => 100 + AS.k * (y - 100);
export const eqY = s => 100 + s / (1 + AS.k);
export const policyAt = u => ({ ms: gb(u, 0.06, 0.24, 0.8, 0.94), inv: gb(u, 0.24, 0.4, 0.8, 0.94), ad: gb(u, 0.4, 0.58, 0.8, 0.94) });

// ---------- 4.6 the market for reserves (hypothetical rates in %) ----------
// demand slopes down where reserves are scarce and goes flat at the interest on reserve balances (IORB):
// no bank lends reserves overnight for less than the Fed pays on them.
export const RS = { iorb: 2.15, rrp: 2.0, top: 2.25, h: 3.0, qk: 6, qLim: 2.6, qAmp: 8.4, amp: 1.0, cut: 0.25 };
export const rd = (q, iorb = RS.iorb) => iorb + RS.h * Math.max(0, 1 - q / RS.qk) ** 2;
// the supply of reserves and the IORB rate at u; a = 1 on the ample-reserves page
export function reservesAt(u, a) {
  const q = RS.qLim + (RS.qAmp - RS.qLim) * a + RS.amp * (gb(u, 0.05, 0.2, 0.3, 0.45) - (1 - a) * gb(u, 0.5, 0.65, 0.8, 0.95));
  const cut = RS.cut * a * gb(u, 0.5, 0.65, 0.8, 0.95);
  return { q, iorb: RS.iorb - cut, cut, r: rd(q, RS.iorb - cut) };
}
export const RS_LIM = [rd(RS.qLim), rd(RS.qLim + RS.amp), rd(RS.qLim - RS.amp)];

// ---------- 4.7 loanable funds (hypothetical: quantity in $100 billion, real rate in %) ----------
export const LF = { s0: 1, sb: 0.8, d0: 9, db: 0.8, def: 1.25 };
export const lfS = q => LF.s0 + LF.sb * q, lfD = (q, s = 0) => LF.d0 - LF.db * (q - s);
export const lfEq = s => { const q = (LF.d0 + LF.db * s - LF.s0) / (LF.sb + LF.db); return { q, r: lfS(q) }; };
export const LF0 = lfEq(0), LF1 = lfEq(LF.def);
// private borrowing at the new rate, read off the old demand curve: what is crowded out
export const LF_PRIV = (LF.d0 - LF1.r) / LF.db;
export const lfShift = u => gb(u, 0.12, 0.38, 0.62, 0.88);
