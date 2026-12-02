// Basic economic concepts (AP Microeconomics Unit 1): every number the pages quote and the figure draws. Every economy,
// person and decision here is hypothetical, made up to teach with. Each scene reads one clock (seconds) and loops on its
// own run; with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const STILL = { margin: 12, scarce: 8, systems: 9, ppc: 10.6, eff: 6, shapes: 11, grow: 2.6, trade: 11, cost: 11, net: 8.4, utility: 9.5, budget: 21 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
const sum = (a, n = a.length) => a.slice(0, n).reduce((s, v) => s + v, 0);
const cums = a => a.map((_, i) => sum(a, i + 1));

// ---------- 1.1 a hypothetical town: 20 units of resources, each working at the bakery or the bike works ----------
export const FACTORS = ['land', 'labor', 'capital', 'entrepreneurship'];
export const PAYS = ['rent', 'wages', 'interest', 'profit'];
export const RES = { n: 20, run: 24 };
export const WANT = { bikes: 8, bread: 36 };          // what the townspeople want: more than any split can make
// how many units work at the bike works (fractional while one is moving): all to bikes, then all back
export function resN(c) {
  const u = frac(c / RES.run);
  return RES.n * (u < 0.5 ? clamp((u - 0.03) / 0.44) : 1 - clamp((u - 0.53) / 0.44));
}

// ---------- 1.2 economic systems: who answers each question, from a plan (0) to prices (1) ----------
// in the mixed economy the three questions are not left to markets equally (a picture, not a measurement): redistribution
// keeps 'for whom' the most planned
export const SYS = { run: 24, names: ["ekonomi komando", "ekonomi campuran", "ekonomi pasar"], rows: ["apa yang diproduksi", "bagaimana memproduksinya", "untuk siapa"], mix: [0.75, 0.85, 0.55] };
// the loop visits command, mixed, market, mixed, holding each
export function sysAt(c) {
  const t = frac(c / SYS.run) * 4, k = Math.floor(t), v = smooth(0.7, 1, t - k), seq = [0, 1, 2, 1], a = seq[k], b = seq[(k + 1) % 4];
  return { a, b, v, k: v < 0.5 ? a : b, at: (a + (b - a) * v) / 2 };
}
export const sysShare = (st, r) => { const of = i => [0, SYS.mix[r], 1][i]; return of(st.a) + (of(st.b) - of(st.a)) * st.v; };

// ---------- 1.3 the town's production possibilities: bicycles (hundreds) and bread (thousand loaves) a week ----------
// each extra hundred bicycles costs 2 more thousand loaves than the last (1, 3, 5, 7, 9), so the frontier bows out
export const MAXX = 5, MAXY = 25;
export const bread = x => MAXY - x * x;
export const bikesOf = n => MAXX * n / RES.n;
export const TABLE = [0, 1, 2, 3, 4, 5].map((x, i) => ({ name: 'ABCDEF'[i], bikes: x, bread: bread(x) }));
export const OC = TABLE.slice(1).map((p, i) => TABLE[i].bread - p.bread);    // bread given up per extra hundred bikes: 1 3 5 7 9

// the point walks A → F, resting at each row of the table, then glides back
export const PPC = { run: 16, step: 0.15 };
export function ppcX(c) {
  const u = frac(c / PPC.run);
  if (u < 5 * PPC.step) { const k = Math.floor(u / PPC.step); return k + smooth(0, 0.6, (u - k * PPC.step) / PPC.step); }
  return MAXX * (1 - smooth(0.82, 0.97, u));
}

// inside, on and outside the frontier
export const STOPS = [
  { bikes: 2, bread: 12, kind: 'inside: resources idle or misused' },
  { bikes: 2, bread: bread(2), kind: 'on the curve: productively efficient' },
  { bikes: 4, bread: 16, kind: 'outside: unattainable for now' },
];
export const EFF = { run: 15 };
export function effAt(c) {
  const t = frac(c / EFF.run) * 3, k = Math.floor(t), u = smooth(0.6, 1, t - k);
  const a = STOPS[k], b = STOPS[(k + 1) % 3];
  return { bikes: a.bikes + (b.bikes - a.bikes) * u, bread: a.bread + (b.bread - a.bread) * u, k: u < 0.5 ? k : (k + 1) % 3 };
}

// three shapes with the same ends (25 bread or 5 hundred bikes): constant, increasing and decreasing opportunity cost
export const SHAPES = [
  { key: 'constant', name: "biaya tetap", f: x => MAXY - 5 * x },
  { key: 'increasing', name: "biaya meningkat", f: bread },
  { key: 'decreasing', name: "biaya menurun", f: x => (MAXX - x) ** 2 },
].map(s => ({ ...s, oc: [1, 2, 3, 4, 5].map(k => s.f(k - 1) - s.f(k)) }));   // constant 5s; increasing 1 3 5 7 9; decreasing 9 7 5 3 1
export const SHAPE = { run: 12 };
export const shapeX = c => { const u = frac(c / SHAPE.run); return u < 0.75 ? MAXX * clamp(u / 0.7) : MAXX * (1 - smooth(0.8, 0.97, u)); };

// shifting the frontier: four changes, each out and back
export const GROW = { run: 24, cases: [
  { kx: 1.3, ky: 1.3, name: "sumber daya bertambah: pertumbuhan, bergeser ke luar", dir: 'out' },
  { kx: 1.4, ky: 1, name: "teknologi sepeda yang lebih baik: berputar ke luar", dir: 'pivot' },
  { kx: 1, ky: 0.7, name: "lahan pertanian terendam banjir: ujung roti bergeser ke dalam", dir: 'pivot in' },
  { kx: 0.75, ky: 0.75, name: "pekerja dan mesin hilang: kontraksi, ke dalam", dir: 'in' },
] };
export function growAt(c) {
  const t = frac(c / GROW.run) * 4, k = Math.floor(t), v = t - k, g = smooth(0.1, 0.35, v) - smooth(0.7, 0.95, v), K = GROW.cases[k];
  return { k, g, kx: 1 + (K.kx - 1) * g, ky: 1 + (K.ky - 1) * g };
}
export const scaled = (kx, ky) => x => ky * bread(x / kx);

// ---------- 1.4 two hypothetical countries, Alta and Bora: corn and steel (tons), each using all its resources ----------
export const TR = { Alta: { corn: 80, steel: 40 }, Bora: { corn: 30, steel: 30 }, aut: { Alta: [60, 10], Bora: [15, 15] }, sent: 16, terms: 0.75, run: 16 };
export const OCC = { Alta: TR.Alta.steel / TR.Alta.corn, Bora: TR.Bora.steel / TR.Bora.corn };   // steel given up per corn: 0.5, 1
export const OCS = { Alta: TR.Alta.corn / TR.Alta.steel, Bora: TR.Bora.corn / TR.Bora.steel };   // corn given up per steel: 2, 1
export const GOT = TR.sent * TR.terms;                                                          // steel Alta gets for its corn: 12
export const SPEC = { Alta: [TR.Alta.corn, 0], Bora: [0, TR.Bora.steel] };
export const CONS = { Alta: [TR.Alta.corn - TR.sent, GOT], Bora: [TR.sent, TR.Bora.steel - GOT] };
export const onPPC = (c, steel) => c.corn * (1 - steel / c.steel);                     // corn it could make alongside that steel
export function tradeAt(c) {
  const u = frac(c / TR.run), s = smooth(0.12, 0.28, u) * (1 - smooth(0.9, 0.98, u)), g = smooth(0.34, 0.56, u) * (1 - smooth(0.9, 0.98, u));
  const at = (a, sp, cs) => { const p = [a[0] + (sp[0] - a[0]) * s, a[1] + (sp[1] - a[1]) * s]; return [p[0] + (cs[0] - sp[0]) * g, p[1] + (cs[1] - sp[1]) * g]; };
  return { s, g, ship: smooth(0.34, 0.56, u) * (u < 0.62 ? 1 : 0), Alta: at(TR.aut.Alta, SPEC.Alta, CONS.Alta), Bora: at(TR.aut.Bora, SPEC.Bora, CONS.Bora), phase: u < 0.12 ? "masing-masing membuat sendiri" : u < 0.31 ? 'specializing' : u < 0.58 ? 'trading' : u < 0.9 ? "setelah perdagangan" : "kembali ke tanpa perdagangan" };
}

// ---------- 1.5 Sam's evening: a concert, its explicit and implicit costs against what it is worth to him ($) ----------
export const GIG = { ticket: 60, travel: 15, shift: 70, worth: 120, run: 14 };
export const EXPLICIT = GIG.ticket + GIG.travel, IMPLICIT = GIG.shift, ECON = EXPLICIT + IMPLICIT;
// the three blocks rise in turn: ticket, travel, the forgone shift; then the benefit line is compared, and all sink
export function costAt(c) {
  const u = frac(c / GIG.run), down = 1 - smooth(0.88, 0.97, u);
  return { ticket: smooth(0.04, 0.16, u) * down, travel: smooth(0.18, 0.28, u) * down, shift: smooth(0.4, 0.55, u) * down, worth: smooth(0.04, 0.16, u) * down, phase: u < 0.33 ? "biaya eksplisit: uang yang dibayarkan" : u < 0.6 ? "tambahkan biaya implisit: shift kerja yang dikorbankan" : "bandingkan: biaya ekonomi dengan manfaat" };
}

// ---------- 1.5–1.6 a hypothetical town deciding how many litter crews to hire ($ thousand a month) ----------
export const MB = [50, 40, 30, 20, 10, 5];             // the extra benefit of each crew: cleaner streets, valued by the town
export const MC = [16, 22, 28, 34, 40, 46];            // the extra cost: each crew is harder to staff than the last
export const NC = MB.length;
export const TB = [0, ...cums(MB)], TC = [0, ...cums(MC)], NB = TB.map((b, i) => b - TC[i]);
export const QSTAR = NB.indexOf(Math.max(...NB));      // 3 crews
export const FIXED = 30;
export const BRIDGE = { tb: 900, tc: 700 };          // an all-or-nothing choice: one bridge or none                               // a cost already paid (the town bought a truck): sunk
// a cursor that walks 0 → 6 crews, resting at each, and glides back
export const NET = { run: 16, step: 0.12 };
export function netQ(c) {
  const u = frac(c / NET.run);
  if (u < NC * NET.step) { const k = Math.floor(u / NET.step); return k + smooth(0, 0.6, (u - k * NET.step) / NET.step); }
  return NC * (1 - smooth(0.82, 0.97, u));
}
// the margin: crew by crew, hire while MB ≥ MC; the walk shows the 4th–6th too, crossed out, then starts over
export const MARG = { run: 18, step: 0.14 };
export function margQ(c) {
  const u = frac(c / MARG.run);
  if (u < NC * MARG.step) { const k = Math.floor(u / MARG.step); return k + smooth(0.1, 0.6, (u - k * MARG.step) / MARG.step); }
  return NC * (1 - smooth(0.9, 0.98, u));
}

// ---------- 1.6 Jo, a hypothetical consumer: tacos ($2 each) and smoothies ($4 each), $24 to spend ----------
export const MUX = [24, 20, 16, 12, 8, 4, 0, -4];      // utils from each extra taco: diminishing marginal utility
export const TUX = [0, ...cums(MUX)];
export const MUY = [60, 44, 36, 24, 16, 8];            // utils from each extra smoothie
export const TUY = [0, ...cums(MUY)];
export const PX = 2, PY = 4, INCOME = 24;
export const NX = 6, NY = MUY.length;                  // the tacos shown on the budget page
export const MUPX = MUX.slice(0, NX).map(u => u / PX), MUPY = MUY.map(u => u / PY);   // marginal utility per dollar
export const TUMAX = Math.max(...TUX), SATED = TUX.indexOf(TUMAX);                     // TU tops out where MU reaches 0
// eating tacos one by one: the count (fractional while the next is going down), then all over again
export const EAT = { run: 18, step: 0.1 };
export function eatN(c) {
  const u = frac(c / EAT.run), n = MUX.length;
  if (u < n * EAT.step) { const k = Math.floor(u / EAT.step); return k + smooth(0.1, 0.7, (u - k * EAT.step) / EAT.step); }
  return n * (1 - smooth(0.88, 0.97, u));
}
// spend the budget one purchase at a time, always on the higher marginal utility per dollar (a tie: the cheaper first)
export const BUYS = (() => {
  const out = []; let x = 0, y = 0, left = INCOME;
  for (;;) {
    const cx = x < NX && PX <= left ? MUPX[x] : -Infinity, cy = y < NY && PY <= left ? MUPY[y] : -Infinity;
    if (cx === -Infinity && cy === -Infinity) break;
    const g = cx >= cy ? 'x' : 'y';
    if (g === 'x') { x++; left -= PX; } else { y++; left -= PY; }
    out.push({ g, k: g === 'x' ? x : y, mup: g === 'x' ? MUPX[x - 1] : MUPY[y - 1], spent: INCOME - left, x, y });
  }
  return out;
})();
export const BEST = BUYS.at(-1);                       // 4 tacos and 4 smoothies, $24, both last MU/$ = 6
export const TU = (x, y) => TUX[x] + TUY[y];
export const ALT = [[6, 3], [2, 5]];                   // other ways to spend exactly $24, for comparison
export const BUY = { run: 30, step: 0.1 };
// how many purchases are made (fractional while one is going through)
export function buyN(c) {
  const u = frac(c / BUY.run), n = BUYS.length;
  if (u < n * BUY.step) { const k = Math.floor(u / BUY.step); return k + smooth(0.15, 0.7, (u - k * BUY.step) / BUY.step); }
  return n * (1 - smooth(0.9, 0.98, u));
}
