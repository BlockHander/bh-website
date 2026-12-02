// Production, cost and the perfect competition model: every number the pages quote and the figure draws. The bakery,
// the strawberry farm and the strawberry market are hypothetical, made up to teach with. One cost schedule (the farm's
// VC and FC below) drives every cost curve, the firm graphs, the profit pages and the market's supply, so every page's
// numbers agree. Each scene reads one clock (seconds) and loops on its own run; with reduced motion each holds its own
// still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
// a value held at each key [u, v] and moved smoothly between neighbouring keys
export function keys(u, ks) {
  for (let i = 1; i < ks.length; i++) if (u <= ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; return va + (vb - va) * smooth(a, b, u); }
  return ks.at(-1)[1];
}
// a walk 0 → n resting at each whole number, then back to 0: rest is the share of each step spent still
export function stepWalk(u, n, back = 0.14) {
  const w = (1 - back) / n;
  if (u < 1 - back) { const k = Math.floor(u / w), v = (u - k * w) / w; return k + smooth(0.55, 1, v); }
  return n * (1 - smooth(1 - back, 1 - back / 4, u));
}

// ---------- 3.1 a hypothetical bakery: workers (the variable input) in a kitchen of fixed size ----------
// total product, loaves a day: TP = aL + bL² − L³. Rising MP, then diminishing marginal returns, then negative MP.
export const PF = { a: 10, b: 8, n: 7, wage: 120 };
export const tp = L => PF.a * L + PF.b * L * L - L ** 3;
export const mpC = L => PF.a + 2 * PF.b * L - 3 * L * L;          // the slope of TP: the MP curve
export const apC = L => PF.a + PF.b * L - L * L;                  // TP ÷ L: the AP curve
export const WORK = Array.from({ length: PF.n + 1 }, (_, L) => ({ L, tp: tp(L), mp: L ? tp(L) - tp(L - 1) : null, ap: L ? tp(L) / L : null }));
export const DMR = WORK.findIndex((r, L) => L > 1 && r.mp < WORK[L - 1].mp);   // the first worker who adds less than the one before
export const TPMAX = WORK.reduce((m, r) => r.tp > m.tp ? r : m);                // most output: the next worker's MP is negative
export const APMAX = WORK.slice(1).reduce((m, r) => r.ap > m.ap ? r : m);       // where MP crosses AP
export const PROD = { run: 18 };
export const prodL = c => stepWalk(frac(c / PROD.run), PF.n);

// ---------- 3.2 the farm's short-run costs: q crates of strawberries a day ----------
// VC = 60q − 12q² + q³ dollars; FC = 256 (land rent, the packing shed, and the owner's implicit costs below)
export const C = { v1: 60, v2: 12, v3: 1, fc: 256, qmax: 10 };
export const vc = (q, k = 1) => k * (C.v1 * q - C.v2 * q * q + C.v3 * q ** 3);
export const tc = (q, k = 1, df = 0) => C.fc + df + vc(q, k);
export const mc = (q, k = 1) => k * (C.v1 - 2 * C.v2 * q + 3 * C.v3 * q * q);
export const avc = (q, k = 1) => k * (C.v1 - C.v2 * q + C.v3 * q * q);
export const afc = (q, df = 0) => (C.fc + df) / q;
export const atc = (q, k = 1, df = 0) => avc(q, k) + afc(q, df);
export const MCMIN = { q: C.v2 / (3 * C.v3), get c() { return mc(this.q); } };   // MC's lowest point (4, $12)
export const SHUT = { q: C.v2 / (2 * C.v3) };                                    // min AVC (6, $24): MC crosses AVC here
SHUT.c = avc(SHUT.q);
// min ATC, where MC = ATC: solved by bisection on MC − ATC (8, $60): the break-even price
function bisect(f, lo, hi) { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === Math.sign(f(hi))) hi = m; else lo = m; } return (lo + hi) / 2; }
export const BE = { q: Math.round(bisect(q => mc(q) - atc(q), SHUT.q, 20) * 1e6) / 1e6 };
BE.c = atc(BE.q);
export const COST = Array.from({ length: C.qmax + 1 }, (_, q) => ({ q, fc: C.fc, vc: vc(q), tc: tc(q), mc: q ? tc(q) - tc(q - 1) : null,
  afc: q ? C.fc / q : null, avc: q ? vc(q) / q : null, atc: q ? tc(q) / q : null }));
export const COSTS = { run: 20 };
export const costQ = c => stepWalk(frac(c / COSTS.run), C.qmax);

// 3.2 cost curves shift: wages up (VC × 1.25), rent up (FC + 128), better technology (VC × 0.8)
export const SHIFTS = { run: 24, cases: [
  { k: 1.25, df: 0, name: "los salarios suben 25%: MC, AVC y ATC se desplazan hacia arriba" },
  { k: 1, df: 128, name: "la renta sube $128: solo AFC y ATC se desplazan hacia arriba" },
  { k: 0.8, df: 0, name: "mejor tecnología: MC, AVC y ATC se desplazan hacia abajo" },
] };
export function shiftAt(c) {
  const t = frac(c / SHIFTS.run) * 3, i = Math.floor(t), v = t - i, g = smooth(0.08, 0.32, v) - smooth(0.72, 0.95, v), K = SHIFTS.cases[i];
  return { i, g, k: 1 + (K.k - 1) * g, df: K.df * g };
}

// ---------- 3.3 long run: every input variable; the LRATC envelope of short-run ATC curves ----------
// falling to minimum efficient scale (MES), flat (constant returns), then rising
export const LR = { min: BE.c, mes: 8, flat: 14, a: 0.5, m: 1.2, qmax: 22, plants: [3, 5, 11, 17, 20], run: 18 };
export const lratc = q => LR.min + LR.a * (Math.max(0, LR.mes - q) ** 2 + Math.max(0, q - LR.flat) ** 2);
const lrSlope = q => 2 * LR.a * (q < LR.mes ? q - LR.mes : q > LR.flat ? q - LR.flat : 0);
// a short-run plant's ATC, tangent to the LRATC at q0 and curving up faster than it
export const sratc = q0 => q => lratc(q0) + lrSlope(q0) * (q - q0) + LR.m * (q - q0) ** 2;
export const scaleOf = q => q < LR.mes - 1e-9 ? "economías de escala" : q > LR.flat + 1e-9 ? "deseconomías de escala" : "rendimientos constantes a escala";
export const lrQ = c => 1 + (LR.qmax - 2) * (0.5 - 0.5 * Math.cos(2 * Math.PI * frac(c / LR.run)));

// ---------- 3.4 accounting and economic profit ----------
// part of the farm's FC is implicit: the wage the owner gives up ($100 a day) and the interest her savings in the farm
// would earn ($20). Explicit costs are paid out; economic costs are both.
export const IMPLICIT = { wage: 100, interest: 20 };
export const IMP = IMPLICIT.wage + IMPLICIT.interest;
// ---------- 3.5–3.7 the price-taking farm ----------
// output where P = MC on MC's rising side, if P covers min AVC; else shut down
export const qStar = P => P >= SHUT.c - 1e-9 ? MCMIN.q + Math.sqrt((P - MCMIN.c) / (3 * C.v3)) : 0;
export const profitAt = (P, q) => P * q - tc(q);
export const PRICES = [87, BE.c, 39, 19];
export const CASES = PRICES.map(P => { const q = qStar(P); return { P, q, tr: P * q, tc: tc(q), atc: q ? atc(q) : null, avc: q ? avc(q) : null, profit: profitAt(P, q), explicit: tc(q) - IMP, acct: P * q - (tc(q) - IMP) }; });
export const CASENAME = ["ganancia económica", "equilibrio: ganancia normal", "pérdida, pero se sigue produciendo", "cierre"];
export const PROFIT = { run: 18 };
export const profitCase = c => { const t = frac(c / PROFIT.run) * 3, i = Math.floor(t), v = t - i; return { i, g: smooth(0, 0.18, v), from: (i + 2) % 3 }; };

// 3.5 MR = MC at the profit price: q walks 0 → 11 and back, resting at the best output
export const MAXP = PRICES[0];
export const MAX = { run: 16, qmax: 11 };
export const maxQ = c => keys(frac(c / MAX.run), [[0, 0], [0.06, 0], [0.4, CASES[0].q], [0.55, CASES[0].q], [0.75, MAX.qmax], [0.82, MAX.qmax], [1, 0]]);

// 3.6–3.7 the firm graph: price steps 87 → 60 → 39 → 19 and back up
export const FIRM = { run: 24 };
export const firmP = c => keys(frac(c / FIRM.run), [[0, 87], [0.15, 87], [0.25, 60], [0.38, 60], [0.48, 39], [0.61, 39], [0.71, 19], [0.84, 19], [1, 87]]);

// ---------- 3.6–3.7 the strawberry market: Q thousand crates a day, n thousand identical farms ----------
// demand Qd = A − P + s; short-run supply n·q*(P): each farm's MC above min AVC, added up
export const MK = { A: 228, n0: 21, s: 48, n1: 27, qmax: 300, pmax: 140 };
export const qd = (P, s = 0) => MK.A + s - P;
export const qsM = (P, n) => n * qStar(P);
export const pS = (Q, n) => mc(Q / n);                               // the supply curve as P of Q (Q ≥ n·6)
export function mkEq(s, n) { const P = bisect(P => qd(P, s) - qsM(P, n), SHUT.c, MK.pmax); return { P, Q: qd(P, s) }; }
export const E0 = mkEq(0, MK.n0);
export const ESR = mkEq(MK.s, MK.n0);        // demand up: P 87 in the short run
export const ELR = mkEq(MK.s, MK.n1);        // entry: back to 60
export const ELO = mkEq(0, MK.n1);           // demand back down with the larger industry: 39
// the loop: rest, demand up (profit), entry (back to normal profit), demand down (loss), exit (back where it began)
export const SIDE = { run: 30 };
export function sideAt(c) {
  const u = frac(c / SIDE.run);
  const s = MK.s * keys(u, [[0, 0], [0.06, 0], [0.14, 1], [0.52, 1], [0.6, 0], [1, 0]]);
  const n = keys(u, [[0, MK.n0], [0.26, MK.n0], [0.38, MK.n1], [0.72, MK.n1], [0.84, MK.n0], [1, MK.n0]]);
  const e = mkEq(s, n);
  return { u, s, n, ...e, q: qStar(e.P), phase: u < 0.06 ? "equilibrio de largo plazo" : u < 0.26 ? "la demanda sube: ganancia" : u < 0.4 ? "entran empresas" : u < 0.52 ? "otra vez equilibrio de largo plazo" : u < 0.72 ? "la demanda baja: pérdidas" : u < 0.86 ? "salen empresas" : "equilibrio de largo plazo" };
}

// 3.7 efficiency: a probe sweeps output on both graphs, showing what is lost away from equilibrium
export const EFF = { run: 14, dQ: 36, dq: 1.6 };
export const effU = c => Math.sin(2 * Math.PI * frac(c / EFF.run));

// 3.7 long-run supply: after demand rises and entry, the price returns to, rises above, or falls below where it began
export const LRS = { run: 21, P: [BE.c, 70, 50], name: ["industria de costo constante", "industria de costo creciente", "industria de costo decreciente"] };
export const LRS_Q = LRS.P.map(P => qd(P, MK.s));
export function lrsAt(c) { const t = frac(c / LRS.run) * 3, i = Math.floor(t), v = t - i; return { i, g: smooth(0.1, 0.4, v) - smooth(0.8, 0.97, v) }; }

export const STILL = { side: 0.2 * SIDE.run, prod: 0.62 * PROD.run, costs: 0.7 * COSTS.run, shift: 0.12 * SHIFTS.run, long: 0.12 * LR.run, profit: 0.5 * PROFIT.run, max: 0.5 * MAX.run, firm: 0.1 * FIRM.run, eff: 0.2 * EFF.run, lrs: 0.6 * LRS.run };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
