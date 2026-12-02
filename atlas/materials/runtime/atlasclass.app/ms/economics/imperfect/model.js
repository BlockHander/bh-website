// Imperfect competition: every number the pages quote and the figure draws. All the firms and markets here are
// hypothetical, made up to teach with. Each scene reads one clock (seconds) and loops on its own run; with reduced
// motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const STILL = { spectrum: 13, mr: 9, mono: 12, welfare: 1, elastic: 2.83, natural: 2, pd: 11.2, mcomp: 1, olig: 2, game: 18, change: 8 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 4.1 the four market structures, and the barriers that keep entrants out ----------
export const KINDS = [
  { name: "persaingan sempurna", firms: "banyak, serupa", barrier: 'none', wall: 0, enters: true },
  { name: "persaingan monopolistik", firms: "banyak, dibezakan", barrier: 'low', wall: 0.12, enters: true },
  { name: "oligopoli", firms: "beberapa, saling bergantung", barrier: 'high', wall: 0.45, enters: false },
  { name: "monopoli", firms: "satu, tiada pengganti rapat", barrier: "sangat tinggi", wall: 0.8, enters: false },
];
// an entrant tries each market in turn: rise to the gate, then in (or back)
export const SPEC = { run: 16 };
export function specAt(c) {
  const t = frac(c / SPEC.run) * 4, k = Math.floor(t), v = t - k;
  return { k, rise: smooth(0.08, 0.45, v), inn: KINDS[k].enters ? smooth(0.45, 0.7, v) : 0, back: KINDS[k].enters ? 0 : smooth(0.5, 0.8, v), fade: smooth(0.85, 0.98, v) };
}

// ---------- 4.1–4.3 a hypothetical drug under patent: Q in thousands of doses a month, P in dollars a dose ----------
// demand P = a − bQ; costs in thousands of dollars: TC = F + cQ + kQ²/2, so MC = c + kQ and ATC = F/Q + c + kQ/2
export const D = { a: 20, b: 1 };
export const COST = { F: 24, c: 2, k: 1 };
export const pd = Q => D.a - D.b * Q;
export const mr = Q => D.a - 2 * D.b * Q;
export const mc = Q => COST.c + COST.k * Q;
export const atc = Q => COST.F / Q + COST.c + COST.k * Q / 2;
export const avc = Q => COST.c + COST.k * Q / 2;
export const tr = Q => pd(Q) * Q;
export const tc = Q => COST.F + COST.c * Q + COST.k * Q * Q / 2;
// the monopoly: MR = MC, then up to demand for the price
export const QM = (D.a - COST.c) / (2 * D.b + COST.k), PM = pd(QM), ATCM = atc(QM), MCM = mc(QM);
export const PROFIT = (PM - ATCM) * QM, TRM = tr(QM), TCM = tc(QM);
// the competitive outcome: P = MC
export const QC = (D.a - COST.c) / (D.b + COST.k), PC = pd(QC);
// surplus (thousands of dollars): consumer, producer, deadweight loss
export const CS_M = QM * (D.a - PM) / 2, PS_M = (PM - COST.c) * QM - COST.k * QM * QM / 2;
export const CS_C = QC * (D.a - PC) / 2, PS_C = QC * (PC - COST.c) / 2;
export const DWL = (QC - QM) * (PM - MCM) / 2;
export const TS = CS_C + PS_C;
// perfect price discrimination: every unit at its buyer's top price, out to P = MC
export const TR_PD = D.a * QC - D.b * QC * QC / 2, PROFIT_PD = TR_PD - tc(QC);
// the most revenue: where MR = 0, demand unit elastic
export const QU = D.a / (2 * D.b), PU = pd(QU), TRMAX = tr(QU);
export const elast = Q => pd(Q) / (D.b * Q);              // |Ed| at a point: (P/Q)·(1/b)

// 4.1 one more unit: the new unit's price (gained) and the cut on every earlier unit (lost)
export const step = Q => ({ gain: pd(Q + 1), loss: D.b * Q, mr: tr(Q + 1) - tr(Q) });
export const TABLE = Array.from({ length: 11 }, (_, Q) => ({ Q, P: pd(Q), TR: tr(Q), MR: Q ? tr(Q) - tr(Q - 1) : null }));
// the walk: Q steps 2 → 8, adding one unit at a time, then back
export const MRW = { run: 18, lo: 2, n: 6 };
export function mrAt(c) {
  const u = frac(c / MRW.run);
  if (u < 0.8) { const t = u / 0.8 * MRW.n, k = Math.floor(t); return { Q: MRW.lo + k, add: smooth(0.08, 0.45, t - k) }; }
  return { Q: MRW.lo + MRW.n * (1 - smooth(0.82, 0.97, u)), add: 0 };
}

// 4.2 the firm tries outputs: too many, too few, settling where MR = MC; then the profit
export const MONO = { run: 16, from: 10 };
export function monoAt(c) {
  const u = frac(c / MONO.run), v = clamp(u / 0.5), A = MONO.from - QM;
  const q = u < 0.5 ? QM + A * (1 - v) * Math.cos(3 * Math.PI * v) : QM + A * smooth(0.9, 1, u);
  return { q, show: smooth(0.5, 0.6, u) * (1 - smooth(0.88, 0.95, u)) };
}

// 4.2 from the monopoly's outcome to the competitive one and back: surplus moves, a triangle is lost
export const WEL = { run: 14 };
export function welAt(c) {
  const u = frac(c / WEL.run), k = 1 - smooth(0.1, 0.4, u) + smooth(0.62, 0.9, u), Q = QC + (QM - QC) * k;
  return { k, Q, P: pd(Q) };
}

// 4.2 along demand: revenue rises while demand is elastic, peaks at unit elasticity, falls after
export const EL = { run: 16, lo: 1, hi: 19 };
export const elAt = c => EL.lo + (EL.hi - EL.lo) * (1 - Math.cos(2 * Math.PI * frac(c / EL.run))) / 2;

// ---------- 4.2 a hypothetical water utility: a natural monopoly ----------
// demand P = a − bQ (Q in millions of gallons a day, P in dollars per thousand gallons), constant MC, a huge fixed cost
export const NAT = { a: 20, b: 1, F: 48, c: 4, run: 15 };
export const npd = Q => NAT.a - NAT.b * Q, nmr = Q => NAT.a - 2 * NAT.b * Q, natc = Q => NAT.F / Q + NAT.c;
const fair = ((NAT.a - NAT.c) + Math.sqrt((NAT.a - NAT.c) ** 2 - 4 * NAT.b * NAT.F)) / (2 * NAT.b);   // P = ATC, the larger root
export const NSTOPS = [
  { key: 'unreg', name: "tidak dikawal selia: MR = MC", Q: (NAT.a - NAT.c) / (2 * NAT.b) },
  { key: 'fair', name: "pulangan saksama: P = ATC", Q: fair },
  { key: 'opt', name: "optimum sosial: P = MC", Q: (NAT.a - NAT.c) / NAT.b },
].map(s => ({ ...s, P: npd(s.Q), ATC: natc(s.Q), profit: (npd(s.Q) - natc(s.Q)) * s.Q }));
export const NTWO = natc(NSTOPS[1].Q / 2);                // average cost if two firms split the fair-return output
export function natAt(c) {
  const t = frac(c / NAT.run) * 3, k = Math.floor(t), u = smooth(0.65, 1, t - k);
  const a = NSTOPS[k], b = NSTOPS[(k + 1) % 3], Q = a.Q + (b.Q - a.Q) * u;
  return { Q, P: npd(Q), k: u < 0.5 ? k : (k + 1) % 3 };
}

// 4.3 one price, then a price for every buyer: the staircase of prices fills out to P = MC
export const PD = { run: 16, units: QC };
export function pdAt(c) {
  const u = frac(c / PD.run);
  return { n: PD.units * smooth(0.12, 0.62, u) * (1 - smooth(0.86, 0.97, u)) };
}

// ---------- 4.4 a hypothetical coffee shop in a town of differentiated coffee shops ----------
// its demand P = A − Q (Q in hundreds of cups a day, P in dollars); costs in hundreds of dollars:
// MC = c + 2kQ, ATC = F/Q + c + kQ; entry and exit move A until demand just touches ATC
export const MC4 = { F: 12, c: 3, k: 1 / 3, run: 20, A: { lr: 11, hi: 15, lo: 9 } };
export const cmc = Q => MC4.c + 2 * MC4.k * Q, catc = Q => MC4.F / Q + MC4.c + MC4.k * Q;
export const cpd = (Q, A) => A - Q, cmr = (Q, A) => A - 2 * Q;
export const cQ = A => (A - MC4.c) / (2 + 2 * MC4.k);                 // MR = MC
export const firm = A => { const Q = cQ(A), P = cpd(Q, A), C = catc(Q); return { A, Q, P, ATC: C, MC: cmc(Q), profit: (P - C) * Q }; };
export const SR = firm(MC4.A.hi), LR = firm(MC4.A.lr), SRL = firm(MC4.A.lo);
export const QMIN = Math.sqrt(MC4.F / MC4.k), ATCMIN = catc(QMIN);   // efficient scale
export function mcAt(c) {
  const u = frac(c / MC4.run), { lr, hi, lo } = MC4.A;
  const A = u < 0.5 ? hi + (lr - hi) * smooth(0.1, 0.4, u) : u < 0.62 ? lr + (lo - lr) * smooth(0.5, 0.6, u) : u < 0.86 ? lo + (lr - lo) * smooth(0.62, 0.84, u) : lr + (hi - lr) * smooth(0.86, 0.98, u);
  const phase = u < 0.1 ? "jangka pendek: keuntungan" : u < 0.4 ? "keuntungan menarik firma masuk: permintaan jatuh" : u < 0.5 ? "jangka panjang: keuntungan sifar" :
    u < 0.62 ? "permintaan jatuh: kerugian" : u < 0.84 ? "kerugian menolak firma keluar: permintaan naik" : u < 0.86 ? "jangka panjang: keuntungan sifar" : "permintaan naik semula";
  return { u, ...firm(A), phase };
}

// ---------- 4.5 a hypothetical duopoly: two firms selling the same oil ----------
// market demand P = a − bQ (Q in thousands of barrels a day, P in dollars); MC = ATC = c; profit in thousands of dollars
export const OL = { a: 20, b: 1, c: 4, collude: 4, cheat: 5, run: 15 };
export const opd = Q => OL.a - OL.b * Q;
export const CARTEL = { Q: (OL.a - OL.c) / (2 * OL.b) }; CARTEL.P = opd(CARTEL.Q);
export const COMP = { Q: (OL.a - OL.c) / OL.b }; COMP.P = opd(COMP.Q);
export const ACTS = ['collude', 'cheat'];
const qOf = s => s ? OL.cheat : OL.collude;
// profits for (A's action, B's action), 0 = collude, 1 = cheat; less a fine on any firm that cheats
export const payoff = (a, b, fine = 0) => { const P = opd(qOf(a) + qOf(b)); return [(P - OL.c) * qOf(a) - (a ? fine : 0), (P - OL.c) * qOf(b) - (b ? fine : 0)]; };
export const PAY = [[payoff(0, 0), payoff(0, 1)], [payoff(1, 0), payoff(1, 1)]];
export const OSTOPS = [[0, 0, "kedua-duanya bersekongkol: kartel"], [1, 0, "A menipu"], [1, 1, "kedua-duanya menipu"]].map(([a, b, name]) => { const Q = qOf(a) + qOf(b); return { a, b, name, Q, P: opd(Q) }; });
export function olAt(c) {
  const t = frac(c / OL.run) * 3, k = Math.floor(t), u = smooth(0.65, 1, t - k);
  const a = OSTOPS[k], b = OSTOPS[(k + 1) % 3], Q = a.Q + (b.Q - a.Q) * u;
  return { Q, P: opd(Q), k: u < 0.5 ? k : (k + 1) % 3 };
}
// best responses: A's best action given B's, and B's given A's (ties go to colluding)
export const bestA = (b, fine = 0) => payoff(1, b, fine)[0] > payoff(0, b, fine)[0] ? 1 : 0;
export const bestB = (a, fine = 0) => payoff(a, 1, fine)[1] > payoff(a, 0, fine)[1] ? 1 : 0;
export const nash = (fine = 0) => [0, 1].flatMap(a => [0, 1].filter(b => bestA(b, fine) === a && bestB(a, fine) === b).map(b => [a, b]));
export const NASH = nash()[0];
// the game, checked one step at a time: A against each of B's actions, then B against A's; then the equilibrium
export const GAME = { run: 20 };
export function gameAt(c) {
  const t = frac(c / GAME.run) * 5, k = Math.floor(t), v = t - k, end = smooth(0.85, 0.97, frac(c / GAME.run));
  return { k, v, placed: [0, 1, 2, 3].map(i => i < k ? 1 - end : i === k ? smooth(0.4, 0.7, v) : 0), eq: k === 4 ? smooth(0.05, 0.4, v) * (1 - smooth(0.7, 0.85, v)) : 0, end };
}
// 4.5 the incentive that changes a dominant strategy: a fine on cheating, 0 → past the threshold → 0
export const NEED = [0, 1].map(b => payoff(1, b)[0] - payoff(0, b)[0]);      // cheating's gain against each of B's actions
export const FINE = { run: 16, max: 4, need: Math.max(...NEED) };
export const fineAt = c => { const u = frac(c / FINE.run); return FINE.max * (smooth(0.08, 0.42, u) - smooth(0.58, 0.92, u)); };
export const PRACTICE = {};   // the paid questions are in problems/imperfect.mjs
