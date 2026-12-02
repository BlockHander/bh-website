// Supply and demand: every number the pages quote and the figure draws. The market is hypothetical, made up to teach
// with: pizza slices in a college town, P in dollars a slice, Q in thousands of slices a week. Each scene reads one
// clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const STILL = { demand: 4, dshift: 3, supply: 12.5, ped: 15, tr: 3, pes: 4.4, other: 6, surplus: 4.5, eff: 4, change: 9, control: 5, tax: 8, incid: 8, subq: 6, trade: 4.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- the market: Qd = a − bP, Qs = c + dP (shifts in thousands of slices at every price) ----------
export const MK = { a: 100, b: 10, c: -20, d: 20, pmax: 10, qmax: 100 };
export const qd = (P, sh = 0) => MK.a + sh - MK.b * P;
export const qs = (P, sh = 0) => MK.c + sh + MK.d * P;
export const pd = (Q, sh = 0) => (MK.a + sh - Q) / MK.b;    // demand as P of Q: the most buyers will pay for the Qth slice
export const ps = (Q, sh = 0) => (Q - MK.c - sh) / MK.d;    // supply as P of Q: the least sellers will take for it
export const eq = (sa = 0, sb = 0) => { const P = (MK.a + sa - MK.c - sb) / (MK.b + MK.d); return { P, Q: qd(P, sa) }; };
export const E0 = eq();                                      // $4, 60 thousand
export const CHOKE = pd(0), FLOOR0 = ps(0);                  // the demand curve meets the P axis at $10, supply at $1
export const CS0 = E0.Q * (CHOKE - E0.P) / 2, PS0 = E0.Q * (E0.P - FLOOR0) / 2, TS0 = CS0 + PS0;   // 180, 90, 270
// total surplus if Q slices are traded (each to a buyer who values it most, from a seller who can make it cheapest)
export const tsAt = Q => Q * (CHOKE - FLOOR0) - Q * Q * (1 / MK.b + 1 / MK.d) / 2;
// consumer and producer surplus when Q slices sell at a buyer price Pb and a seller price Ps (the market's own Q*, P* by default)
export const csAt = (Q, Pb) => Q * ((CHOKE + pd(Q)) / 2 - Pb);
export const psAt = (Q, Ps) => Q * (Ps - (FLOOR0 + ps(Q)) / 2);

// ---------- 2.1 market demand: the sum of two groups' demands at each price ----------
export const GRP = [{ name: "estudiantes", a: 60, b: 6 }, { name: "oficinistas", a: 40, b: 4 }];
export const qg = (g, P) => Math.max(0, GRP[g].a - GRP[g].b * P);
export const DEM = { run: 16, lo: 2, hi: 8 };
export const demP = c => { const u = frac(c / DEM.run); return DEM.lo + (DEM.hi - DEM.lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)); };

// ---------- 2.1 the demand curve shifts, the price staying at P* ----------
export const DSH = { run: 24, by: 30, cases: [
  [1, "suben los ingresos (la pizza es un bien normal)"], [-1, "sube el precio de un complemento, el refresco"],
  [1, "sube el precio de un sustituto, las hamburguesas"], [-1, "los estudiantes salen del pueblo en verano"],
] };
export function dshAt(c) {
  const t = frac(c / DSH.run) * 4, k = Math.floor(t), v = t - k, g = smooth(0.1, 0.4, v) - smooth(0.72, 0.95, v);
  return { k, g, sh: DSH.cases[k][0] * DSH.by * g };
}

// ---------- 2.2 supply: half the loop the price moves (along the curve); half the curve shifts at P* ----------
export const SUP = { run: 20, dp: 2, shift: 30 };
export function supAt(c) {
  const u = frac(c / SUP.run);
  if (u < 0.5) return { mode: 'along', P: E0.P + SUP.dp * Math.sin(2 * Math.PI * u / 0.5), shift: 0 };
  return { mode: 'shift', P: E0.P, shift: SUP.shift * Math.sin(2 * Math.PI * (u - 0.5) / 0.5) };
}

// ---------- 2.3 price elasticity of demand by the midpoint formula ----------
export const pct = (a, b) => (b - a) / ((a + b) / 2);        // the midpoint percentage change from a to b
export const midE = (P1, P2, f) => pct(f(P1), f(P2)) / pct(P1, P2);
export const pointE = P => MK.b * P / qd(P);                 // the size of the elasticity at one point of the demand line
export const PUNIT = MK.a / (2 * MK.b);                      // $5: unit elastic, half way up the line
export const PED = { run: 18, cases: [[2, 3], [4.5, 5.5], [7, 8]] };
export const PED_E = PED.cases.map(([a, b]) => Math.abs(midE(a, b, qd)));   // 1/3, 1, 3
export function pedAt(c) {
  const t = frac(c / PED.run) * 3, k = Math.floor(t), v = t - k, [P1, P2] = PED.cases[k];
  const g = smooth(0.15, 0.45, v);
  return { k, g, P1, P2, P: P1 + (P2 - P1) * g };
}
export const ELAS = e => Math.abs(e - 1) < 1e-9 ? "elasticidad unitaria" : e > 1 ? 'elastic' : 'inelastic';

// ---------- 2.3 total revenue: P × Q along the demand line ----------
export const TR = P => P * qd(P);
export const TRMAX = TR(PUNIT);                              // $250 thousand at $5
export const TRQ = Q => Q * pd(Q);
export const TRS = { run: 16, lo: 1, hi: 9 };
export const trP = c => { const u = frac(c / TRS.run); return TRS.lo + (TRS.hi - TRS.lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)); };
// the total revenue test, on the pages' two steps
export const TRT = PED.cases.map(([a, b]) => [TR(a), TR(b)]);

// ---------- 2.4 price elasticity of supply: a supply line pivoting through (Q*, P*) ----------
// Q = Q* + k(P − P*), with k = K1 · tan φ: φ = 0 is vertical (perfectly inelastic), φ = 90° horizontal (perfectly
// elastic). At (Q*, P*) the elasticity is k P*/Q* = tan φ; K1 is the line through the origin, unit elastic.
export const K1 = E0.Q / E0.P;
export const PES = { run: 20 };
export function pesAt(c) {
  const u = frac(c / PES.run), phi = Math.PI / 2 * (smooth(0.06, 0.44, u) - smooth(0.56, 0.94, u));
  return { phi, e: phi > Math.PI / 2 - 1e-4 ? Infinity : Math.tan(phi) };
}
export const PES_MKT = MK.d * E0.P / E0.Q;                   // the market's own supply at P*: 4/3
export const PES_STEP = [E0.P, E0.P + 1];                    // a $1 rise from P*, by the midpoint formula
export const PES_MID = midE(...PES_STEP, P => qs(P));

// ---------- 2.5 income and cross-price elasticities (hypothetical survey: % change in quantity demanded) ----------
export const INC = { dI: 10, goods: [["comidas fuera de casa", 15], ['bread', 3], ["viajes en autobús", -5]] };
export const CROSS = { dP: 10, of: 'coffee', goods: [['tea', 6], ['cream', -4], ['pencils', 0]] };
export const INC_E = INC.goods.map(([, q]) => q / INC.dI), CROSS_E = CROSS.goods.map(([, q]) => q / CROSS.dP);
export const OTHER = { run: 12 };
// the bars stand full from the start, sink back to zero near the end of the loop and grow again
export const otherG = c => { const u = frac(c / OTHER.run); return 1 - smooth(0.7, 0.8, u) + smooth(0.85, 0.98, u); };

// ---------- 2.6 consumer and producer surplus: one marginal slice at a time ----------
export const SURP = { run: 12 };
export const surpQ = c => { const u = frac(c / SURP.run); return E0.Q * (smooth(0.05, 0.6, u) - smooth(0.88, 0.98, u)); };

// ---------- 2.6 efficiency: total surplus at any quantity, and what is lost away from Q* ----------
export const EFF = { run: 16, amp: 20 };
export const effQ = c => E0.Q + EFF.amp * Math.sin(2 * Math.PI * frac(c / EFF.run));
export const EFF_LO = E0.Q - EFF.amp, EFF_HI = E0.Q + EFF.amp;

// ---------- 2.7 demand rises in two markets, one with elastic supply, one with inelastic ----------
// each supply passes through (Q*, P*): Qs = Q* + k(P − P*)
export const CHG = { by: 30, k: [40, 5], run: 18 };
export const qsK = (i, P) => E0.Q + CHG.k[i] * (P - E0.P);
export const psK = (i, Q) => E0.P + (Q - E0.Q) / CHG.k[i];
export const CHG_EQ = CHG.k.map(k => { const P = (MK.a + CHG.by - E0.Q + k * E0.P) / (MK.b + k); return { P, Q: qd(P, CHG.by) }; });
export const CHG_PES = CHG.k.map(k => k * E0.P / E0.Q);
export function chgAt(c, i) {
  const u = frac(c / CHG.run), g = smooth(0.08, 0.3, u) * (1 - smooth(0.86, 0.97, u)), h = smooth(0.38, 0.62, u) * (1 - smooth(0.86, 0.97, u));
  const P = E0.P + (CHG_EQ[i].P - E0.P) * h;
  return { g, h, P, sh: CHG.by * g, Qd: qd(P, CHG.by * g), Qs: qsK(i, P) };
}
// the same rise in the pizza market itself: the new equilibrium and its surpluses
export const UP = eq(CHG.by), CS_UP = UP.Q * (pd(0, CHG.by) - UP.P) / 2, PS_UP = psAt(UP.Q, UP.P);

// ---------- 2.8 price controls: a ceiling below P*, a floor above it ----------
export const CTL = { ceil: 3, floor: 5, run: 16 };
export const control = P => { const Q = Math.min(qd(P), qs(P)); return { P, Q, Qd: qd(P), Qs: qs(P), cs: csAt(Q, P), ps: psAt(Q, P), dwl: TS0 - csAt(Q, P) - psAt(Q, P) }; };
export const CEIL = control(CTL.ceil), FLOOR = control(CTL.floor);
export function ctlAt(c) {
  const u = frac(c / CTL.run), half = u < 0.5 ? 0 : 1, v = frac(u * 2), g = smooth(0.08, 0.32, v) - smooth(0.78, 0.95, v);
  return { half, g, P: E0.P + ((half ? CTL.floor : CTL.ceil) - E0.P) * g };
}

// ---------- 2.8 a per-unit tax t (or a subsidy, t < 0): the wedge between what buyers pay and sellers keep ----------
export function wedge(t) {
  const Q = (CHOKE - FLOOR0 - t) / (1 / MK.b + 1 / MK.d), Pb = pd(Q), Ps = Pb - t;
  return { t, Q, Pb, Ps, cs: csAt(Q, Pb), ps: psAt(Q, Ps), gov: t * Q, dwl: Math.abs(t) * Math.abs(E0.Q - Q) / 2 };
}
export const TAX = { t: 3, run: 16 };
export const TX = wedge(TAX.t);                              // Q 40, buyers pay $6, sellers keep $3
export const taxG = c => { const u = frac(c / TAX.run); return smooth(0.06, 0.3, u) - smooth(0.86, 0.97, u); };

// ---------- 2.8 who pays: the same tax in two markets of opposite elasticities ----------
// both pass through (Q*, P*): Qd = Q* − kd(P − P*), Qs = Q* + ks(P − P*). The buyers' share of the tax is ks/(kd + ks).
export const INCID = { t: 3, run: 16, cases: [{ kd: 5, ks: 20, name: "demanda inelástica" }, { kd: 20, ks: 5, name: "demanda elástica" }] };
export const INC_EQ = INCID.cases.map(({ kd, ks }) => { const Pb = E0.P + INCID.t * ks / (kd + ks); return { Pb, Ps: Pb - INCID.t, Q: E0.Q - kd * (Pb - E0.P) }; });

// ---------- 2.8 a subsidy, then a quota ----------
export const SUBQ = { s: 1.5, quota: 40, run: 20 };
export const SB = wedge(-SUBQ.s);                            // Q 70, buyers pay $3, sellers get $4.50
export const QT = { Q: SUBQ.quota, Pb: pd(SUBQ.quota), Ps: ps(SUBQ.quota) };
QT.rent = (QT.Pb - QT.Ps) * QT.Q; QT.dwl = (QT.Pb - QT.Ps) * (E0.Q - QT.Q) / 2; QT.cs = csAt(QT.Q, QT.Pb); QT.ps = psAt(QT.Q, QT.Ps);
export function subqAt(c) {
  const u = frac(c / SUBQ.run), half = u < 0.5 ? 0 : 1, v = frac(u * 2);
  return { half, g: smooth(0.08, 0.32, v) - smooth(0.8, 0.95, v) };
}

// ---------- 2.9 open to trade at a world price; then a tariff; then a world price above P* ----------
export const TRD = { pw: 2, tariff: 1, hi: 5, run: 24 };
// the three phases: [from price, to price, what it is]
export const TRD_PH = [[E0.P, TRD.pw, "libre comercio: importaciones"], [TRD.pw, TRD.pw + TRD.tariff, "un arancel de $" + TRD.tariff], [E0.P, TRD.hi, "precio mundial por encima de P*: exportaciones"]];
export function trdAt(c) {
  const t = frac(c / TRD.run) * 3, k = Math.floor(t), v = t - k, g = smooth(0.1, 0.35, v) - smooth(0.8, 0.96, v);
  // in the tariff phase the world price falls first, then the tariff is added on top of it
  const [a, b] = TRD_PH[k], pw = k === 1 ? E0.P + (TRD.pw - E0.P) * Math.min(1, 2 * g) : a + (b - a) * g;
  return { k, g, pw, P: pw + (k === 1 ? TRD.tariff * clamp(2 * g - 1) : 0) };
}
// the outcome at a domestic price P with the world price pw below it (a tariff) or equal to it (free trade)
export function open(P, pw = P) {
  const Qd = qd(P), Qs = qs(P), cs = Qd * (CHOKE - P) / 2, psv = Qs * (P - FLOOR0) / 2, gov = (P - pw) * Math.max(0, Qd - Qs);
  return { P, Qd, Qs, imp: Qd - Qs, cs, ps: psv, gov, ts: cs + psv + gov };
}
export const FREE = open(TRD.pw), TARIFF = open(TRD.pw + TRD.tariff, TRD.pw), EXPORT = open(TRD.hi);
export const TARIFF_DWL = FREE.ts - TARIFF.ts;              // the two triangles
export const PRACTICE = {};   // the paid questions are in problems/markets.mjs
