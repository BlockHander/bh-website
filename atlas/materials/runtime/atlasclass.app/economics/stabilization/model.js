// Long-run consequences of stabilization policies: every number the pages quote and the figure draws. One
// hypothetical economy throughout (real GDP in billions of dollars, a price-level index of 100), with straight-line
// curves so every equilibrium is exact. Each scene reads one clock (seconds) through its run; with reduced motion each
// holds its own still moment (STILL).

export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ph = (u, a, b) => smooth((u - a) / (b - a));          // a staged phase within a run: 0 before a, 1 after b
export const frac = (c, run) => (((c % run) + run) % run) / run;
export const RUN = { chain: 16, gap: 12, phil: 10, expect: 20, qtm: 16, debt: 15, crowd: 12, growth: 15, rule70: 14, policy: 14 };
export const STILL = { chain: 11, gap: 6.6, phil: 2.5, expect: 4.6, qtm: 10, debt: 11.5, crowd: 5.5, growth: 12.6, rule70: 12, policy: 11 };
export const uOf = (s, key) => frac(s.reduced ? STILL[key] : s.c, RUN[key]);

// ---------- the economy: AD, SRAS, LRAS, and its Phillips curve ----------
// AD: P = 100 + s − kA(Y − Yf); SRAS: P = 100 + e + kS(Y − Yf). s shifts AD up (right), e shifts SRAS up (left).
export const EC = { yf: 1000, p0: 100, kA: 0.1, kS: 0.05, un: 5, pe: 2, okun: 20 };
export const adP = (y, s) => EC.p0 + s - EC.kA * (y - EC.yf);
export const asP = (y, e) => EC.p0 + e + EC.kS * (y - EC.yf);
export function eq(s, e) { const dy = (s - e) / (EC.kA + EC.kS); return { y: EC.yf + dy, p: EC.p0 + e + EC.kS * dy }; }
// Okun: each $20 billion of output above potential is one point less unemployment
export const unemp = y => EC.un - (y - EC.yf) / EC.okun;
// the short-run Phillips curve for expected inflation pe (straight, slope −1)
export const srpc = (u, pe) => pe - (u - EC.un);
export const GAP = { s: 6 };                                 // the AD shift (in P) that opens a $40 billion gap
export const AD_SHIFT = GAP.s / EC.kA;                       // the same shift measured across: $60 billion
export const RECESS = eq(-GAP.s, 0), BOOM = eq(GAP.s, 0);    // Y 960 and 1040

// ---------- 5.1 the chain: money market → investment → AD–AS ----------
// money demand i = 5 − 0.05(M − 200); investment I = 100 + 7.5(5 − i); spending multiplier 1/(1 − MPC)
export const CH = { m0: 200, m1: 240, i0: 5, md: 0.05, inv0: 100, invK: 7.5, mpc: 0.75, run: RUN.chain };
export const MULT = 1 / (1 - CH.mpc);
export const iOf = m => CH.i0 - CH.md * (m - CH.m0);
export const invOf = i => CH.inv0 + CH.invK * (CH.i0 - i);
export const I1 = iOf(CH.m1), INV1 = invOf(I1), DINV = INV1 - CH.inv0;     // 3%, $115 billion, +15
// the AD shift that ΔI × multiplier gives, as a vertical shift s
export const S_OF_DINV = d => d * MULT * EC.kA;
// staged left to right: the Fed buys bonds, then the rate reaches investment, then AD moves; all return together
export function chainAt(u) {
  const back = 1 - ph(u, 0.88, 1);
  const a = ph(u, 0.1, 0.28) * back, b = ph(u, 0.3, 0.45) * back, c = ph(u, 0.47, 0.66) * back;
  const m = CH.m0 + (CH.m1 - CH.m0) * a, i = iOf(m), ib = CH.i0 + (I1 - CH.i0) * b, inv = invOf(ib);
  const s = -GAP.s + S_OF_DINV(DINV) * c;
  return { m, i, ib, inv, s, ...eq(s, 0), a, b, c };
}

// ---------- 5.1 closing a gap: the recessionary one from the left, the inflationary one from the right ----------
export function gapAt(u) {
  const k = ph(u, 0.22, 0.55) * (1 - ph(u, 0.86, 1));
  const sl = -GAP.s * (1 - k), sr = GAP.s * (1 - k);
  return { k, left: { s: sl, ...eq(sl, 0) }, right: { s: sr, ...eq(sr, 0) } };
}

// ---------- 5.2 the Phillips curve: AD swinging, the economy sliding along the SRPC ----------
export const PHIL = { amp: 4.5 };
export function pointOf(s, e, pe) { const q = eq(s, e), u = unemp(q.y); return { s, e, pe, ...q, u, pi: srpc(u, pe) }; }
export const philAt = u => pointOf(PHIL.amp * Math.sin(2 * Math.PI * u), 0, EC.pe);
// the cycle A → B → C → D → A: AD up, expectations catch up, AD down, expectations fall back
export const EXP = { pe1: 4 };
export function expectAt(u) {
  const ab = ph(u, 0.06, 0.2), bc = ph(u, 0.28, 0.46), cd = ph(u, 0.54, 0.68), da = ph(u, 0.76, 0.94);
  const s = GAP.s * (ab - cd), x = bc - da;                  // x: how far expectations have caught up (0 → 1 → 0)
  const p = pointOf(s, GAP.s * x, EC.pe + (EXP.pe1 - EC.pe) * x);
  p.at = u < 0.13 ? 'A' : u < 0.37 ? 'B' : u < 0.61 ? 'C' : u < 0.85 ? 'D' : 'A';
  return p;
}
export const PTS = { A: pointOf(0, 0, EC.pe), B: pointOf(GAP.s, 0, EC.pe), C: pointOf(GAP.s, GAP.s, EXP.pe1), D: pointOf(0, GAP.s, EXP.pe1) };

// ---------- 5.3 the quantity theory: MV = PQ, the money supply doubled ----------
export const QT = { m0: 250, v: 4, q0: 1000, bulge: 60 };
QT.p0 = QT.m0 * QT.v / QT.q0;                                  // 1.00
// M doubles; output first rises, then returns to potential; P = MV/Q throughout
export function qtmAt(u) {
  const back = 1 - ph(u, 0.9, 1);
  const m = QT.m0 * (1 + ph(u, 0.1, 0.35) * back);
  const q = QT.q0 + QT.bulge * ph(u, 0.15, 0.38) * (1 - ph(u, 0.48, 0.78));
  return { m, v: QT.v, q, p: m * QT.v / q, sr: u > 0.15 && u < 0.6 };
}
// in growth rates: %ΔM + %ΔV ≈ %ΔP + %ΔY
export const RATES = { m: 7, v: 0, y: 3 };
RATES.p = RATES.m + RATES.v - RATES.y;

// ---------- 5.4 deficits fill the debt ----------
export const DEBT = { d0: 500, def: [60, 80, 40, -20, 50, 90, 70, 30], each: 1.5, rest: 3 };
DEBT.run = DEBT.def.length * DEBT.each + DEBT.rest;           // = RUN.debt
DEBT.after = DEBT.def.reduce((a, d) => [...a, a.at(-1) + d], [DEBT.d0]);   // debt at the start of each year, and at the end
export const DEBT_END = DEBT.after.at(-1);
export function debtAt(u) {
  const t = u * DEBT.run, k = Math.min(Math.floor(t / DEBT.each), DEBT.def.length), v = k < DEBT.def.length ? (t - k * DEBT.each) / DEBT.each : 1;
  const fly = smooth((v - 0.2) / 0.6), rew = smooth((t - DEBT.run + 1) / 0.9);   // the last second rewinds to the start
  const d = k < DEBT.def.length ? DEBT.after[k] + DEBT.def[k] * smooth((v - 0.75) / 0.25) : DEBT_END + (DEBT.d0 - DEBT_END) * rew;
  return { k, v, fly, rew, debt: d };
}

// ---------- 5.5 crowding out in the market for loanable funds ----------
// supply r = 0.02Q; private demand r = 10 − 0.03Q; the government borrows B more
export const LF = { s: 0.02, a: 10, d: 0.03, bMax: 50, g0: 3, years: 20, y0: 1000, loss: 0.025 };
export function lfAt(b) {
  const q = (LF.a + LF.d * b) / (LF.s + LF.d), r = LF.s * q, inv = q - b;
  return { b, q, r, inv, saving: q, crowd: LF.s0q - inv };
}
LF.s0q = LF.a / (LF.s + LF.d);                                 // $200 billion at 4%
export const LF0 = lfAt(0), LF1 = lfAt(LF.bMax);
// illustrative: each $1 billion of private investment crowded out takes 0.025 points off the growth rate
export const growthOf = b => LF.g0 - LF.loss * (LF.s0q - lfAt(b).inv);
export const pathY = (b, t) => LF.y0 * (1 + growthOf(b) / 100) ** t;
export const crowdAt = u => lfAt(LF.bMax * ph(u, 0.12, 0.4) * (1 - ph(u, 0.75, 0.95)));

// ---------- 5.6 growth: the PPC and LRAS move out ----------
// three steps, each 10% more capacity: physical capital, human capital, technology
export const GR = { a: 8, b: 6, steps: ['physical capital', 'human capital', 'technology'], each: 0.1 };
export function growthAt(u) {
  const back = 1 - ph(u, 0.88, 1);
  const st = [ph(u, 0.08, 0.26), ph(u, 0.32, 0.5), ph(u, 0.56, 0.74)].map(v => v * back);
  return { st, k: 1 + GR.each * st.reduce((a, b) => a + b, 0) };
}

// ---------- 5.6 compounding: the rule of 70 ----------
export const R70 = { g: [1, 2, 3.5], years: 70 };
export const doubling = g => Math.log(2) / Math.log(1 + g / 100);
export const rule70 = g => 70 / g;
export const r70At = u => R70.years * ph(u, 0.05, 0.8) * (1 - ph(u, 0.92, 1));

// ---------- 5.7 policy for growth: AD first, then capacity ----------
export const POL = { s: 6, dyf: 60 };
POL.e = -EC.kS * POL.dyf;                                      // SRAS moves right with LRAS
export const POL1 = eq(POL.s, 0), POL2 = eq(POL.s, POL.e);
export function policyAt(u) {
  const back = 1 - ph(u, 0.88, 1);
  const a = ph(u, 0.1, 0.3) * back, b = ph(u, 0.42, 0.68) * back;
  const s = POL.s * a, e = POL.e * b;
  return { a, b, s, e, yf: EC.yf + POL.dyf * b, ...eq(s, e) };
}
