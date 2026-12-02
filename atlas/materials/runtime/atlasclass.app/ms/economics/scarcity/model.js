// Basic economic concepts: every number the pages quote and the figure draws. All the economies and markets here are
// hypothetical, made up to teach with. Each scene reads one clock (seconds) and loops on its own run; with reduced
// motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const STILL = { ppc: 9.6, scarce: 9, eff: 6, grow: 3, trade: 11, demand: 13, supply: 13, eq: 3.2, shift: 3, double: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 1.1–1.2 a hypothetical island that can catch fish and build boats ----------
// boats it can still build when it catches x (thousand tonnes of) fish: each extra thousand tonnes costs one more boat
// than the last, so the frontier bows out. Points A–F are the table.
export const MAXB = 15, MAXF = 5;
export const boats = x => MAXB - x * (x + 1) / 2;
export const TABLE = [0, 1, 2, 3, 4, 5].map((x, i) => ({ name: 'ABCDEF'[i], fish: x, boats: boats(x) }));
export const OC = TABLE.slice(1).map((p, i) => TABLE[i].boats - p.boats);   // boats given up for each extra unit of fish: 1 … 5
export const OCF = OC.map(b => 1 / b);                                       // and fish given up per extra boat, going back

// 1.2 the point walks A → F, resting at each row of the table, then walks back
export const PPC = { run: 16, step: 0.15 };
export function ppcX(c) {
  const u = frac(c / PPC.run);
  if (u < 5 * PPC.step) { const k = Math.floor(u / PPC.step); return k + smooth(0, 0.6, (u - k * PPC.step) / PPC.step); }
  return MAXF * (1 - smooth(0.82, 0.97, u));
}

// 1.1 scarcity: 24 units of resources (four factors, six each) moved one by one from boats to fish, and back
export const FACTORS = ['land', 'labor', 'capital', 'entrepreneurship'];
export const PAYS = ['rent', 'wages', 'interest', 'profit'];
export const TOK = { n: 24, run: 30 };
export const WANT = { fish: 8, boats: 20 };     // what the islanders would like: more than any choice gives
// how many units are working at fishing (fractional while one is moving)
export function tokN(c) {
  const u = frac(c / TOK.run);
  return TOK.n * (u < 0.5 ? clamp((u - 0.03) / 0.44) : 1 - clamp((u - 0.53) / 0.44));
}
export const fishOf = n => MAXF * n / TOK.n;

// 1.2 inside, on and outside the frontier: the point visits three places
export const STOPS = [
  { fish: 2, boats: 6, kind: 'inside: unemployed or inefficient' },
  { fish: 2, boats: boats(2), kind: 'on the frontier: efficient' },
  { fish: 4, boats: 10, kind: 'outside: unattainable now' },
];
export const EFF = { run: 15 };
export function effAt(c) {
  const t = frac(c / EFF.run) * 3, k = Math.floor(t), u = smooth(0.6, 1, t - k);
  const a = STOPS[k], b = STOPS[(k + 1) % 3];
  return { fish: a.fish + (b.fish - a.fish) * u, boats: a.boats + (b.boats - a.boats) * u, k: u < 0.5 ? k : (k + 1) % 3 };
}
// a frontier of constant opportunity cost: resources equally good at both
export const LIN = { fish: 5, boats: 10 };
export const linB = x => LIN.boats - LIN.boats / LIN.fish * x;
export const LIN_OC = LIN.boats / LIN.fish;

// 1.2 shifting the frontier: it moves out, pivots, and moves in, returning each time
export const GROW = { run: 18, cases: [
  { kx: 1.3, ky: 1.3, name: "lebih banyak sumber, atau teknologi yang lebih baik untuk kedua-duanya" },
  { kx: 1.4, ky: 1, name: "teknologi penangkapan ikan yang lebih baik sahaja" },
  { kx: 0.75, ky: 0.75, name: "kehilangan sumber: perang atau bencana" },
] };
export function growAt(c) {
  const t = frac(c / GROW.run) * 3, k = Math.floor(t), v = t - k, g = smooth(0.1, 0.35, v) - smooth(0.7, 0.95, v), K = GROW.cases[k];
  return { k, g, kx: 1 + (K.kx - 1) * g, ky: 1 + (K.ky - 1) * g };
}
export const scaled = (kx, ky) => x => ky * boats(x / kx);

// ---------- 1.3 two hypothetical countries, wheat and cloth ----------
// the most each can make with all its resources (output); the same as hours per unit for HOURS of work (input)
export const TR = { A: { wheat: 60, cloth: 30 }, B: { wheat: 24, cloth: 24 }, aut: { A: [40, 10], B: [12, 12] }, terms: 0.75, sent: 16, hours: 120, run: 16 };
export const OCW = { A: TR.A.cloth / TR.A.wheat, B: TR.B.cloth / TR.B.wheat };     // cloth given up per wheat
export const OCC = { A: TR.A.wheat / TR.A.cloth, B: TR.B.wheat / TR.B.cloth };     // wheat given up per cloth
export const HRS = { A: { wheat: TR.hours / TR.A.wheat, cloth: TR.hours / TR.A.cloth }, B: { wheat: TR.hours / TR.B.wheat, cloth: TR.hours / TR.B.cloth } };
export const GOT = TR.sent * TR.terms;                                             // cloth A gets for its wheat
export const SPEC = { A: [TR.A.wheat, 0], B: [0, TR.B.cloth] };
export const CONS = { A: [TR.A.wheat - TR.sent, GOT], B: [TR.sent, TR.B.cloth - GOT] };
export const onPPC = (k, cloth) => TR[k].wheat * (1 - cloth / TR[k].cloth);          // wheat it could make with that cloth alone
// the loop: autarky, specialize (along the frontier), trade (off it, beyond), hold, back home
export function tradeAt(c) {
  const u = frac(c / TR.run), s = smooth(0.12, 0.28, u) * (1 - smooth(0.9, 0.98, u)), g = smooth(0.34, 0.56, u) * (1 - smooth(0.9, 0.98, u));
  const at = k => { const a = TR.aut[k], sp = SPEC[k], cs = CONS[k]; const p = [a[0] + (sp[0] - a[0]) * s, a[1] + (sp[1] - a[1]) * s]; return [p[0] + (cs[0] - sp[0]) * g, p[1] + (cs[1] - sp[1]) * g]; };
  return { s, g, ship: smooth(0.34, 0.56, u) * (u < 0.62 ? 1 : 0), A: at('A'), B: at('B'), phase: u < 0.12 ? "masing-masing membuat sendiri" : u < 0.31 ? 'specializing' : u < 0.58 ? 'trading' : u < 0.9 ? "selepas perdagangan" : "kembali kepada tiada perdagangan" };
}

// ---------- 1.4–1.6 a hypothetical market for coffee: Q in thousands of cups a day, P in dollars a cup ----------
export const MK = { d0: 100, dp: 20, s0: -20, sp: 20, pmax: 6, qmax: 120 };
export const qd = (P, a = 0) => MK.d0 + a - MK.dp * P;
export const qs = (P, b = 0) => MK.s0 + b + MK.sp * P;
export const pd = (Q, a = 0) => (MK.d0 + a - Q) / MK.dp;   // the demand curve as P of Q
export const ps = (Q, b = 0) => (Q - MK.s0 - b) / MK.sp;
export const eq = (a = 0, b = 0) => { const P = (MK.d0 + a - MK.s0 - b) / (MK.dp + MK.sp); return { P, Q: qd(P, a) }; };
export const E0 = eq();

// 1.4 / 1.5: half the loop the price moves (along the curve); half the curve shifts at the old price
export const ALONG = { run: 20, dp: 1, shift: 25 };
export function alongAt(c) {
  const u = frac(c / ALONG.run);
  if (u < 0.5) return { mode: 'along', P: E0.P + ALONG.dp * Math.sin(2 * Math.PI * u / 0.5), shift: 0 };
  return { mode: 'shift', P: E0.P, shift: ALONG.shift * Math.sin(2 * Math.PI * (u - 0.5) / 0.5) };
}

// 1.6 the price held off equilibrium: a surplus above, a shortage below
export const HELD = { run: 16, amp: 1.25 };
export const heldP = c => E0.P + HELD.amp * Math.sin(2 * Math.PI * frac(c / HELD.run));

// 1.6 one curve shifts: demand up, demand down, supply up, supply down
export const SHIFT = { run: 24, by: 30, cases: [['D', 1], ['D', -1], ['S', 1], ['S', -1]] };
export function shiftAt(c) {
  const t = frac(c / SHIFT.run) * 4, k = Math.floor(t), v = t - k, g = smooth(0.1, 0.4, v) - smooth(0.7, 0.95, v);
  const [w, sgn] = SHIFT.cases[k], a = w === 'D' ? sgn * SHIFT.by * g : 0, b = w === 'S' ? sgn * SHIFT.by * g : 0;
  return { k, which: w, sgn, g, a, b, ...eq(a, b) };
}
export const SHIFT_END = SHIFT.cases.map(([w, s]) => eq(w === 'D' ? s * SHIFT.by : 0, w === 'S' ? s * SHIFT.by : 0));

// 1.6 both curves shift: four cases; half the loop demand shifts more, half supply does
export const DBL = { run: 16, big: 30, small: 10, cases: [[1, 1], [-1, -1], [1, -1], [-1, 1]] };
export const dblNames = ["permintaan ↑, penawaran ↑", "permintaan ↓, penawaran ↓", "permintaan ↑, penawaran ↓", "permintaan ↓, penawaran ↑"];
export const dblSure = ["Q naik; P ?", "Q turun; P ?", "P naik; Q ?", "P turun; Q ?"];
export function dblAt(c, i) {
  const u = frac(c / DBL.run), half = u < 0.5 ? 0 : 1, v = frac(u * 2), g = smooth(0.1, 0.35, v) - smooth(0.7, 0.92, v);
  const [sd, ss] = DBL.cases[i], a = sd * (half ? DBL.small : DBL.big) * g, b = ss * (half ? DBL.big : DBL.small) * g;
  return { half, g, a, b, ...eq(a, b) };
}
// where each case ends, with demand shifting more (0) or supply shifting more (1)
export const DBL_END = DBL.cases.map(([sd, ss]) => [eq(sd * DBL.big, ss * DBL.small), eq(sd * DBL.small, ss * DBL.big)]);
