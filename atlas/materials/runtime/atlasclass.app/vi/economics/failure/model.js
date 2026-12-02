// Market failure and the role of government: every number the pages quote and the figure draws. All the markets,
// firms, towns and countries here are hypothetical, made up to teach with. Each scene reads one clock (seconds) and
// loops on its own run; with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
// up from 0 to 1 between a and b, held, and back down between c and d: one closed loop
export const hold = (u, a, b, c, d) => smooth(a, b, u) - smooth(c, d, u);
export const STILL = { neg: 7, eff: 3, pos: 7, pigou: 7, subsidy: 7, goods: 7, free: 9, commons: 8, pertax: 7, mono: 6, reg: 11, lorenz: 8, wages: 9, taxes: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// a market of straight lines: demand P = d0 + ds·Q (ds < 0), supply P = s0 + ss·Q. eq(a, b) is where they cross
// when demand is raised a and supply raised b (both vertically, in dollars: a subsidy to buyers, a tax on sellers)
const market = (d0, ds, s0, ss) => ({
  d0, ds, s0, ss,
  D: (Q, a = 0) => d0 + a + ds * Q,
  S: (Q, b = 0) => s0 + b + ss * Q,
  eq(a = 0, b = 0) { const Q = (d0 + a - s0 - b) / (ss - ds); return { Q, P: s0 + b + ss * Q }; },
});
const tri = (base, height) => base * height / 2;

// ---------- 6.1–6.2 a hypothetical chemical: Q in thousand barrels a week, P in dollars a barrel ----------
// its factory's smoke costs the town downwind MEC dollars for every barrel made (a negative production externality)
export const NEG = { ...market(100, -1, 20, 1), mec: 20, qmax: 80, pmax: 100, run: 16 };
export const NEG_M = NEG.eq();                 // the market's choice: MPB = MPC
export const NEG_O = NEG.eq(0, NEG.mec);       // the social optimum: MSB = MSC
export const NEG_DWL = tri(NEG_M.Q - NEG_O.Q, NEG.mec);
export const NEG_EXT = NEG.mec * NEG_M.Q;      // the external cost of all the barrels the market makes
export const MSC = (Q, e = NEG.mec) => NEG.S(Q, e);
// the external cost appears, holds, and goes
export const negE = c => NEG.mec * hold(frac(c / NEG.run), 0.08, 0.3, 0.85, 0.97);

// 6.1 the same market with no externality: a quantity swept below and above the efficient one
export const EFF = { run: 16, amp: 24 };
export const TS = tri(NEG_M.Q, NEG.d0 - NEG.s0);                  // the most total surplus there is
export const effQ = c => NEG_M.Q + EFF.amp * Math.sin(2 * Math.PI * frac(c / EFF.run));
export const effDWL = q => tri(Math.abs(q - NEG_M.Q), Math.abs(NEG.D(q) - NEG.S(q)));
export const EFF_AT = [25, 50];                                     // two quantities the text works through
export const surplusAt = q => TS - effDWL(q);

// ---------- 6.2 a hypothetical city's flu shots: Q in thousand shots, P in dollars a shot ----------
// each shot protects others too: MEB dollars of benefit to people who did not buy it (a positive consumption externality)
export const POS = { ...market(80, -1, 20, 1), meb: 30, qmax: 80, pmax: 120, run: 16 };
export const POS_M = POS.eq();
export const POS_O = POS.eq(POS.meb, 0);
export const POS_DWL = tri(POS_O.Q - POS_M.Q, POS.meb);
export const MSB = (Q, e = POS.meb) => POS.D(Q, e);
export const posE = c => POS.meb * hold(frac(c / POS.run), 0.08, 0.3, 0.85, 0.97);

// ---------- 6.2 the fixes: a Pigouvian tax on the chemical, a Pigouvian subsidy on flu shots ----------
export const PIG = { run: 16 };
export const pigT = c => NEG.mec * hold(frac(c / PIG.run), 0.08, 0.38, 0.85, 0.97);
export const pigAt = t => { const e = NEG.eq(0, t); return { t, Q: e.Q, Pb: e.P, Ps: e.P - t, rev: t * e.Q, dwl: tri(e.Q - NEG_O.Q, MSC(e.Q) - NEG.D(e.Q)) }; };
export const PIG_END = pigAt(NEG.mec);
export const SUB = { run: 16 };
export const subS = c => POS.meb * hold(frac(c / SUB.run), 0.08, 0.38, 0.85, 0.97);
// a subsidy to buyers raises what they will pay by s: sellers get the market price, buyers pay s less
export const subAt = s => { const e = POS.eq(s, 0); return { s, Q: e.Q, Ps: e.P, Pb: e.P - s, cost: s * e.Q, dwl: tri(POS_O.Q - e.Q, MSB(e.Q) - POS.S(e.Q)) }; };
export const SUB_END = subAt(POS.meb);

// ---------- 6.3 private and public goods ----------
export const GOODS = [
  { key: 'private', name: "Hàng hóa tư nhân", rival: true, excl: true, eg: "một chiếc bánh mì kẹp, một đôi giày, một lần cắt tóc" },
  { key: 'club', name: "Hàng hóa câu lạc bộ", rival: false, excl: true, eg: "một dịch vụ xem phim trực tuyến, một con đường thu phí không đông đúc" },
  { key: 'common', name: "Tài nguyên chung", rival: true, excl: false, eg: "cá đại dương, nước ngầm, không khí sạch" },
  { key: 'public', name: "Hàng hóa công cộng", rival: false, excl: false, eg: "quốc phòng, một ngọn hải đăng, công trình phòng chống lũ" },
];
export const GD = { run: 16 };
export const goodsK = c => Math.floor(frac(c / GD.run) * 4);

// 6.3 the free rider: a streetlight on a street of three houses, and what it is worth to each
export const FREE = { cost: 300, vals: [150, 100, 80], who: ["Ana", "Ben", "Cy"], run: 18 };
export const FREE_SUM = FREE.vals.reduce((a, b) => a + b, 0);
// the three values stack up one by one, hold, and come apart
export const freeAt = c => { const u = frac(c / FREE.run); return FREE.vals.map((_, i) => hold(u, 0.08 + 0.16 * i, 0.2 + 0.16 * i, 0.86, 0.96)); };

// 6.3 a common resource: a lake that n boats fish. Each boat's weekly catch (tonnes) falls as boats crowd in; running
// a boat for a week costs the worth of COST tonnes. A boat joins while its own catch beats its cost, ignoring what it
// takes from the others.
export const COM = { a: 20, cost: 8, nmax: 16, run: 20 };
export const avgCatch = n => COM.a - n;              // what each boat catches when n fish
export const total = n => n * avgCatch(n);
export const margCatch = n => COM.a - 2 * n;         // what one more boat adds to the lake's total
export const N_OPEN = COM.a - COM.cost;              // boats join until the catch per boat = cost
export const N_EFF = (COM.a - COM.cost) / 2;         // the best number: the extra catch = cost
export const rent = n => total(n) - COM.cost * n;
export const comN = c => N_OPEN * hold(frac(c / COM.run), 0.05, 0.6, 0.8, 0.97);

// ---------- 6.4 a per-unit tax in a hypothetical competitive market: Q in thousand units, P in dollars ----------
export const PT = { ...market(12, -0.2, 2, 0.05), t: 2.5, qmax: 60, pmax: 12, run: 16 };
export const PT_0 = PT.eq();
export const ptT = c => PT.t * hold(frac(c / PT.run), 0.08, 0.38, 0.85, 0.97);
export function ptAt(t) {
  const e = PT.eq(0, t), Ps = e.P - t;
  return { t, Q: e.Q, Pb: e.P, Ps, rev: t * e.Q, dwl: tri(PT_0.Q - e.Q, t), cs: tri(e.Q, PT.d0 - e.P), ps: tri(e.Q, Ps - PT.s0) };
}
export const PT_END = ptAt(PT.t), PT_START = ptAt(0);
export const PT_BUY = (PT_END.Pb - PT_0.P) / PT.t;        // share of the tax buyers bear: −ds / (ss − ds)

// ---------- 6.4 a hypothetical monopoly (a patented drug): Q in thousand doses, P in dollars a dose ----------
// demand P = a − bQ; total cost F + cQ + dQ²/2, so MC = c + dQ. A per-unit tax t adds to MC; a lump-sum tax T to F.
export const MONO = { a: 100, b: 1, c: 10, d: 1, F: 600, t: 15, T: 300, qmax: 100, pmax: 100, run: 24 };
export const mD = Q => MONO.a - MONO.b * Q;
export const mMR = Q => MONO.a - 2 * MONO.b * Q;
export const mMC = (Q, t = 0) => MONO.c + t + MONO.d * Q;
export const mATC = (Q, t = 0, T = 0) => (MONO.F + T) / Q + MONO.c + t + MONO.d * Q / 2;
export function monoAt(t = 0, T = 0) {
  const Q = (MONO.a - MONO.c - t) / (2 * MONO.b + MONO.d), P = mD(Q), atc = mATC(Q, t, T);
  return { Q, P, atc, profit: (P - atc) * Q };
}
export const MONO_0 = monoAt(), MONO_UNIT = monoAt(MONO.t, 0), MONO_LUMP = monoAt(0, MONO.T);
// half the loop the per-unit tax comes and goes, half the lump-sum one
export function monoTax(c) {
  const u = frac(c / MONO.run), half = u < 0.5 ? 0 : 1, g = hold(frac(u * 2), 0.1, 0.4, 0.8, 0.95);
  return { half, g, t: half ? 0 : MONO.t * g, T: half ? MONO.T * g : 0 };
}

// ---------- 6.4 a hypothetical water utility, a natural monopoly: Q in thousand homes, P in dollars a month ----------
// demand P = a − bQ; a constant marginal cost and a large fixed cost F (pipes), so ATC = mc + F/Q falls all the way
export const REG = { a: 120, b: 1, mc: 20, F: 1600, qmax: 120, pmax: 120, run: 22 };
export const rD = Q => REG.a - REG.b * Q;
export const rMR = Q => REG.a - 2 * REG.b * Q;
export const rATC = Q => REG.mc + REG.F / Q;
export const rQ = P => (REG.a - P) / REG.b;                     // homes served at a price on the demand curve
export const REG_M = (() => { const Q = (REG.a - REG.mc) / (2 * REG.b); return { Q, P: rD(Q) }; })();
// the fair-return price: P = ATC on demand, the larger root of bQ² − (a − mc)Q + F = 0
export const REG_FAIR = (() => { const k = REG.a - REG.mc, Q = (k + Math.sqrt(k * k - 4 * REG.b * REG.F)) / (2 * REG.b); return { Q, P: rD(Q) }; })();
export const REG_EFF = { Q: rQ(REG.mc), P: REG.mc };           // the socially optimal price: P = MC
export const regProfit = P => (P - REG.mc) * rQ(P) - REG.F;
export const regDWL = P => tri(REG_EFF.Q - rQ(P), P - REG.mc);
// a price ceiling lowered from the monopoly price to marginal cost, pausing at the fair-return price, and back
export function regP(c) {
  const u = frac(c / REG.run), a = smooth(0.06, 0.26, u), b = smooth(0.4, 0.6, u), back = smooth(0.82, 0.96, u);
  return REG_M.P + ((REG_FAIR.P - REG_M.P) * a + (REG.mc - REG_FAIR.P) * b) * (1 - back);
}

// ---------- 6.5 a hypothetical country's Lorenz curves, before and after taxes and transfers ----------
// L(p) = p^k: the share of income going to the poorest share p of households. Gini = A / (A + B) = (k − 1)/(k + 1).
export const LOR = { k0: 2.5, k1: 1.8, run: 16 };
export const lorenz = (p, k) => p ** k;
export const gini = k => (k - 1) / (k + 1);
export const quintiles = k => [1, 2, 3, 4, 5].map(i => 100 * (lorenz(i / 5, k) - lorenz((i - 1) / 5, k)));
export const lorK = c => LOR.k0 + (LOR.k1 - LOR.k0) * hold(frac(c / LOR.run), 0.1, 0.35, 0.75, 0.95);

// 6.5 each worker is paid the value of her marginal product: the output price times what one more hour of her work makes
export const WAGE = { P: 15, mp: [2, 4, 8], who: ["không có bằng cấp", "trung học phổ thông", "bằng đại học"], run: 18 };
export const WAGES = WAGE.mp.map(m => WAGE.P * m);
export const wageN = c => (WAGE.mp.at(-1) + 1) * smooth(0.05, 0.6, frac(c / WAGE.run));   // units dropped in so far
export const wageOut = c => smooth(0.86, 0.97, frac(c / WAGE.run));                           // then all shrink away together

// 6.5 three tax structures over four incomes (thousand dollars a year): the average tax rate is the tax ÷ income
export const TAX = {
  inc: [20, 50, 100, 200], run: 24,
  kinds: [
    { name: "lũy tiến", rates: [0.05, 0.10, 0.15, 0.20] },
    { name: "tỷ lệ", rates: [0.10, 0.10, 0.10, 0.10] },
    { name: "lũy thoái", paid: [2, 3.5, 5, 6] },
  ],
};
TAX.kinds[2].rates = TAX.kinds[2].paid.map((t, i) => t / TAX.inc[i]);
TAX.kinds.forEach(k => { k.paid = TAX.inc.map((y, i) => y * k.rates[i]); });
// the bars move from one structure to the next and hold
export function taxAt(c) {
  const t = frac(c / TAX.run) * 3, k = Math.floor(t), g = smooth(0.75, 1, t - k), A = TAX.kinds[k], B = TAX.kinds[(k + 1) % 3];
  return { k: g < 0.5 ? k : (k + 1) % 3, rates: A.rates.map((r, i) => r + (B.rates[i] - r) * g) };
}
export const PRACTICE = {};   // the paid questions are in problems/failure.mjs
