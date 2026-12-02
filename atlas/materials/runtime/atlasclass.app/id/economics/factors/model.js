// Factor markets: every number the pages quote and the figure draws. One hypothetical firm and its hiring table
// (workers, total product, marginal product, marginal revenue product) drives every page; the labor markets around it
// are hypothetical too, built so that 100 such firms make the market. Each scene reads one clock (seconds) and loops on
// its own run; with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const RUN = { side: 24, labor: 16, tp: 16, mrp: 14, hire: 18, ld: 16, ls: 16, cost: 18, profit: 18, mono: 16, monoeq: 12, minw: 18 };
export const STILL = { side: 3, labor: 4, tp: 12.5, mrp: 6, hire: 9, ld: 3, ls: 3, cost: 9, profit: 9, mono: 10.6, monoeq: 3, minw: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// a value that rests at each of stops in turn (a share hold of each step), easing between them, and closes the loop
export function stepThrough(u, stops, hold = 0.6) {
  const n = stops.length, t = u * n, k = Math.floor(t) % n, v = smooth(hold, 1, t - Math.floor(t));
  return { k: v < 0.5 ? k : (k + 1) % n, x: stops[k] + (stops[(k + 1) % n] - stops[k]) * v };
}

// ---------- 5.1 the hiring table: a strawberry farm selling crates at a market price ----------
// the Lth worker's marginal product falls by 2 crates a worker (diminishing marginal returns); TP = 15L − L²
export const PRICE = 5;                                   // $ a crate: a price taker in its output market
export const MP = [14, 12, 10, 8, 6, 4, 2];               // crates a day added by worker 1 … 7
export const N = MP.length;
export const TP = [0, ...MP.map((_, i) => MP.slice(0, i + 1).reduce((a, b) => a + b, 0))];   // 0, 14, 26 … 56
export const TR = TP.map(q => q * PRICE);
export const MRP = MP.map(m => m * PRICE);                // $ a day: 70, 60 … 10
export const tpOf = x => 15 * x - x * x;                  // TP through the table, for the curve
export const mrpOf = x => PRICE * (16 - 2 * x);           // the Lth worker's MRP, as a line through the table: 80 − 10L
export const WAGE = 40;                                   // $ a day, set by the labor market
export const hires = w => MRP.filter(v => v >= w - 1e-9).length;   // hire while MRP ≥ the wage
export const HIRE = hires(WAGE);                          // 4
export const GAIN = MRP.slice(0, HIRE).reduce((a, v) => a + v - WAGE, 0);   // what the hired workers add beyond their wages
export const lOf = w => (80 - w) / 10;                    // the MRP line read backward: workers hired at wage w
// 5.1 a point walks along TP a worker at a time, resting at each, then walks back
export function tpX(u) { const st = 0.1; if (u < N * st) { const k = Math.floor(u / st); return k + smooth(0, 0.6, (u - k * st) / st); } return N * (1 - smooth(0.82, 0.97, u)); }
// 5.1 MP × price: the MRP bars rise one worker after another, hold, and sink
export const mrpN = u => N * smooth(0.04, 0.7, u) * (1 - smooth(0.88, 0.98, u));
// 5.1–5.3 the worker being weighed: MRP against the wage, one at a time
export const hireK = u => Math.min(N - 1, Math.floor(u * N));
export const HIRE_STOPS = [60, 40, 20];

// 5.3 the same farm if it had to cut its price to sell more: MRP = MP × MR. MR on each worker's crates (hypothetical),
// falling as output grows; the price it gets on all it sells is TR ÷ TP.
export const MR = [5, 4.5, 4, 3.5, 3, 2.5, 2];
export const MRP_MR = MP.map((m, i) => m * MR[i]);         // 70, 54, 40, 28, 18, 10, 4
export const HIRE_MR = MRP_MR.filter(v => v >= WAGE).length;   // 3
export const TR_MR = [0, ...MRP_MR.map((_, i) => MRP_MR.slice(0, i + 1).reduce((a, b) => a + b, 0))];

// ---------- 5.1–5.3 the market for strawberry pickers: 100 farms like it (hypothetical) ----------
// quantity in hundreds of workers. Demand is the sum of the farms' MRP lines: W = 10(8 + a − L); supply W = 10(L − b).
export const FIRMS = 100;
export const wD = (L, a = 0) => 10 * (8 + a - L), wS = (L, b = 0) => 10 * (L - b);
export const qD = (w, a = 0) => 8 + a - w / 10, qS = (w, b = 0) => w / 10 + b;
export const mkt = (a = 0, b = 0) => ({ W: 5 * (8 + a - b), L: 4 + (a + b) / 2 });
export const E0 = mkt();                                  // $40 and 400 workers: each of 100 farms hires 4
export const SH = 2;                                      // a shift: 200 workers at every wage
// 5.1 the wage held off equilibrium: firms want fewer workers as it rises, more people want to work
export const HELD = { amp: 20 };
export const heldW = u => E0.W + HELD.amp * Math.sin(2 * Math.PI * u);
// 5.2 one curve shifts out and back, then the other way
export const shiftAt = u => { const g = smooth(0.08, 0.3, frac(u * 2)) - smooth(0.62, 0.86, frac(u * 2)); return { g, sgn: u < 0.5 ? 1 : -1 }; };
export const DCASES = ["harga stroberi naik", "harga stroberi turun"];
export const SCASES = ["lebih banyak orang menginginkan pekerjaan di kebun", "lebih sedikit orang menginginkan pekerjaan di kebun"];
export const SHIFT_END = { dUp: mkt(SH, 0), dDown: mkt(-SH, 0), sUp: mkt(0, SH), sDown: mkt(0, -SH) };
// 5.3 market and firm side by side: supply shifts right, back, left, back; the farm follows the wage
export const sideAt = u => { const s = shiftAt(u), b = SH * s.g * s.sgn, e = mkt(0, b); return { ...s, b, ...e, l: lOf(e.W) }; };

// ---------- 5.3 the least-cost and profit-maximizing combinations of labor and capital ----------
// capital: machines rented at r a day (hypothetical), each input's MP listed on its own as AP tables do
export const MPK = [24, 18, 12, 6];
export const RENT = 60;
export const perL = MP.map(m => m / WAGE), perK = MPK.map(m => m / RENT);           // MP per dollar
export const revL = MP.map(m => m * PRICE / WAGE), revK = MPK.map(m => m * PRICE / RENT);   // MRP per dollar
// the level of the last dollar's MP: each input used up to where its MP per dollar falls to it
export const COST_STOPS = [0.3, 0.2, 0.1], PROFIT_STOPS = COST_STOPS.map(v => v * PRICE);   // 1.5, 1, 0.5
export const useAt = (list, lvl) => list.filter(v => v >= lvl - 1e-9).length;
export const BEST = { L: useAt(perL, 1 / PRICE), K: useAt(perK, 1 / PRICE) };                // 4 workers, 3 machines
export const MRPK = MPK.map(m => m * PRICE);

// ---------- 5.4 monopsony: the one employer in a town (hypothetical) ----------
// the wage it must pay to attract L workers, paid to all of them; TC = L × wage; MRC = ΔTC = 10L
export const SUP = { a: 5, b: 5 };
export const sW = L => SUP.a + SUP.b * L;
export const TC = Array.from({ length: N + 1 }, (_, L) => L * (L ? sW(L) : 0));
export const MRC = MP.map((_, i) => TC[i + 1] - TC[i]);   // 10, 20 … 70
export const mrcOf = x => 10 * x;                         // the MRC line through the table
export const MONO = { L: MRP.filter((v, i) => v >= MRC[i]).length };            // hire while MRP ≥ MRC: 4
MONO.W = sW(MONO.L); MONO.mrc = MRC[MONO.L - 1];
export const COMP = { L: MRP.filter((v, i) => v >= sW(i + 1)).length };          // MRP = supply: 5
COMP.W = sW(COMP.L);
// 5.4 a worker at a time: the new worker's wage, and the raise everyone already there gets
export const monoN = u => 1 + Math.min(N - 1, Math.floor(u * N * 1.15));
// 5.4 the minimum wage: none, then $30, then $40
export const FLOORS = [0, COMP.W, MRC[MONO.L - 1]];
export function floorOut(w) {
  if (w <= MONO.W) return { L: MONO.L, W: MONO.W, willing: MONO.L };
  const willing = (w - SUP.a) / SUP.b, L = Math.min(willing, lOf(w));
  return { L, W: w, willing };
}
export const FLOOR_END = FLOORS.map(floorOut);
