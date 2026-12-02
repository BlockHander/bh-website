// National income and price determination: every number the pages quote and the figure draws, for one hypothetical
// economy. Straight-line AD and SRAS (price level against real GDP, in $ billions), LRAS at full-employment output.
// Each scene reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still (STILL).

export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const frac = (c, run) => ((c % run) + run) % run / run;
// a value held at each key [u, v] and moved smoothly between neighbouring keys
export function keys(u, ks) {
  for (let i = 1; i < ks.length; i++) if (u <= ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; return va + (vb - va) * smooth((u - a) / (b - a)); }
  return ks.at(-1)[1];
}

// ---------- the economy ----------
// AD:   PL = P0 − b(Y − YF) + sA      (sA: an upward shift; a rightward shift of H moves it by b·H)
// SRAS: PL = P0 + d(Y − YF) + sS      (sS > 0: SRAS moves up, i.e. left)
export const E = { YF: 1000, P0: 100, b: 0.1, d: 0.05 };
export const X = [700, 1300], Y = [70, 130];                     // the AD–AS board: real GDP and price level
export const adP = (y, sA = 0) => E.P0 - E.b * (y - E.YF) + sA;
export const srasP = (y, sS = 0) => E.P0 + E.d * (y - E.YF) + sS;
export const right = H => E.b * H;                               // AD moved right by H ($ billions) → sA
export const eq = (sA = 0, sS = 0) => { const y = E.YF + (sA - sS) / (E.b + E.d); return { y, p: adP(y, sA), gap: y - E.YF }; };

// ---------- the opener, 3.5 and 3.6: AD falls, recovers, rises, recovers ----------
export const SHIFT = 150;                                        // how far AD moves ($ billions of real GDP)
export const S = right(SHIFT);                                   // that shift as a move of the price level: 15
export const LOW = eq(-S), HIGH = eq(S);                         // the recession and the boom
export const OPEN = { run: 18 };
export const openA = c => keys(frac(c, OPEN.run), [[0, 0], [0.08, 0], [0.2, -S], [0.4, -S], [0.5, 0], [0.56, 0], [0.68, S], [0.88, S], [1, 0]]);

// ---------- 3.1 why AD slopes down: real GDP demanded, C + I + G + NX, at each price level ----------
// each effect's pull on spending per point of the price level ($ billions); together they make AD's slope 1/b
export const PARTS = { C: 600, I: 160, G: 200, NX: 40 };         // at PL = 100
export const EFFECT = { C: 4, I: 3.5, NX: 2.5 };                 // wealth, interest-rate, exchange-rate effects
export const demand = p => ({ C: PARTS.C - EFFECT.C * (p - E.P0), I: PARTS.I - EFFECT.I * (p - E.P0), G: PARTS.G, NX: PARTS.NX - EFFECT.NX * (p - E.P0) });
export const yOf = p => { const d = demand(p); return d.C + d.I + d.G + d.NX; };
export const WHY = { run: 12, lo: 85, hi: 115 };
export const whyP = c => keys(frac(c, WHY.run), [[0, 100], [0.08, 100], [0.3, WHY.hi], [0.42, WHY.hi], [0.7, WHY.lo], [0.82, WHY.lo], [1, 100]]);

// ---------- 3.2 the multipliers ----------
export const MPC = 0.8, MPS = 1 - MPC, DG = 20, DT = 20;
export const KS = 1 / MPS, KT = -MPC / MPS;                      // spending multiplier 5; tax multiplier −4
export const DY_G = KS * DG, DY_T = -KT * DT, DY_BB = DY_G + KT * DT;   // +100 from ΔG; +80 from a tax cut of 20; +20 balanced
export const ROUNDS = 14;
export const roundG = k => DG * MPC ** k;                        // the k-th round of spending (k = 0: the government's)
export const roundT = k => MPC * DT * MPC ** k;                  // a tax cut: the first round is only what is spent of it
export const sumG = n => DG * (1 - MPC ** n) / MPS, sumT = n => MPC * DT * (1 - MPC ** n) / MPS;
export const MULT = { each: 0.75, fly: 0.45, rest: 4.5 };
MULT.run = ROUNDS * MULT.each + MULT.rest;
// rounds shown so far at clock c (fractional: the last one still growing and flying)
export const multN = c => Math.min(frac(c, MULT.run) * MULT.run / MULT.each, ROUNDS);
export const multFade = c => 1 - smooth((frac(c, MULT.run) * MULT.run - (MULT.run - 0.8)) / 0.8);

// ---------- 3.3 SRAS: the price level moves, the nominal wage is stuck ----------
export const W0 = 100;                                           // the nominal wage index, fixed by contracts
export const SR = { run: 12, lo: 92.5, hi: 107.5 };
export const srP = c => keys(frac(c, SR.run), [[0, 100], [0.08, 100], [0.3, SR.hi], [0.42, SR.hi], [0.7, SR.lo], [0.82, SR.lo], [1, 100]]);
export const srY = p => E.YF + (p - E.P0) / E.d;
export const realW = p => 100 * W0 / p;

// ---------- 3.4 LRAS and the PPC: growth moves both ----------
export const GROW = 0.15;                                        // potential output grows 15%
export const YF2 = E.YF * (1 + GROW);
export const PPC = { a: 10, c: 12, run: 14 };                    // the frontier's intercepts: capital goods, consumer goods
export const lrU = c => keys(frac(c, PPC.run), [[0, 0], [0.3, 0], [0.55, 1], [1, 1]]);
export const lrShow = c => { const u = frac(c, PPC.run); return smooth((u - 0.2) / 0.08) * (1 - smooth((u - 0.88) / 0.08)); };

// ---------- 3.6 supply shocks: SRAS up (stagflation) and down ----------
export const SHOCK = { run: 18 };
export const shockS = c => keys(frac(c, SHOCK.run), [[0, 0], [0.08, 0], [0.2, S], [0.4, S], [0.5, 0], [0.56, 0], [0.68, -S], [0.88, -S], [1, 0]]);
export const STAG = eq(0, S), BOON = eq(0, -S);

// ---------- 3.7 self-adjustment: AD falls, wages fall, SRAS slides right; then the reverse ----------
export const ADJ = { run: 24 };
export const adjA = c => keys(frac(c, ADJ.run), [[0, 0], [0.06, 0], [0.16, -S], [0.5, -S], [0.6, 0], [1, 0]]);
export const adjS = c => keys(frac(c, ADJ.run), [[0, 0], [0.22, 0], [0.4, -S], [0.66, -S], [0.84, 0], [1, 0]]);
export const LR2 = eq(-S, -S), BOOM2 = eq(0, -S);                // back at YF at a lower price level; then a boom from there

// ---------- 3.8 fiscal policy: closing the gap with G ----------
export const FIS = { run: 22 };
export const POLICY_G = SHIFT / KS;                              // the ΔG that moves AD right by SHIFT: 30
export const GAP_MIN = -LOW.gap / KS;                            // gap ÷ multiplier: the AP answer, 20
export const fisA = c => keys(frac(c, FIS.run), [[0, -S], [0.08, -S], [0.2, 0], [0.42, 0], [0.5, S], [0.58, S], [0.7, 0], [0.92, 0], [1, -S]]);
// the policy's ΔG on the column: up for the expansion, down for the contraction, gone while a shock moves AD
export const fisG = c => POLICY_G * keys(frac(c, FIS.run), [[0, 0], [0.08, 0], [0.2, 1], [0.38, 1], [0.44, 0], [0.58, 0], [0.7, -1], [0.88, -1], [0.94, 0], [1, 0]]);
export const fisPhase = c => { const u = frac(c, FIS.run); return u < 0.08 ? "khoảng trống suy thoái" : u < 0.42 ? "mở rộng: G tăng" : u < 0.58 ? "thời kì bùng nổ: khoảng trống lạm phát" : u < 0.92 ? "thắt chặt: G giảm" : "thời kì suy giảm"; };

// ---------- 3.9 automatic stabilizers: taxes and transfers lean against the cycle ----------
export const STAB = { run: 16, years: 16, cycles: 2, amp: 60, damp: 0.6, tax: 0.2, prog: 1.6, tr: 100, trSlope: 0.5 };
export const gapAt = (t, k = STAB.damp) => k * STAB.amp * Math.sin(2 * Math.PI * STAB.cycles * t / STAB.years);
export const taxes = gap => STAB.tax * E.YF * ((E.YF + gap) / E.YF) ** STAB.prog;    // a progressive tax: revenue grows faster than income
export const transfers = gap => STAB.tr - STAB.trSlope * gap;                        // unemployment benefits and the like
export const stabT = c => frac(c, STAB.run) * STAB.years;

// stills for reduced motion and the cover: the moment that shows each idea
export const STILL = { open: 0.3 * OPEN.run, why: 0.36 * WHY.run, mult: ROUNDS * MULT.each + 1, sras: 0.36 * SR.run, lras: 0.7 * PPC.run, shock: 0.3 * SHOCK.run, adj: 0.45 * ADJ.run, fis: 0.3 * FIS.run, stab: 0.62 * STAB.run };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
