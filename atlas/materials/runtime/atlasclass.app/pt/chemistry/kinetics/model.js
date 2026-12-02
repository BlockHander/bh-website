// Kinetics model: every number the pages quote and the figure draws. Pure functions; each scene reads one clock
// (seconds) through the loop helpers below. With reduced motion each scene holds its own still moment (STILL).
const TAU = 2 * Math.PI;
export const R = 8.314;                                   // J/(mol·K)

// progress 0 → 1 through a run of `run` seconds, then held for `rest` seconds, and again
export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
// each scene's clock: the shared one, or its chosen still moment under reduced motion
export const STILL = { decay: 3, initial: 2.4, plots: 4.2, pairs: 3.1, collide: 12.4, mb: 0, profile: 6.3, mech: 5.9, pre: 6.9, multi: 6.6, cat: 4.2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- the opener, 5.1 and 5.3: 2 N2O5 → 4 NO2 + O2, first order in N2O5 ----------
// −Δ[N2O5]/Δt = k[N2O5]; k is set by the half-life, 1000 s
export const DECAY = { A0: 0.100, half: 1000, tmax: 4000, run: 12, rest: 2.5, n: 24, ts: [0, 1000, 2000, 3000, 4000], avg: [0, 1000], at: 1000, later: 2500 };
export const kD = Math.LN2 / DECAY.half;                  // 6.93 × 10⁻⁴ s⁻¹
export const A = t => DECAY.A0 * Math.exp(-kD * t);       // [N2O5]
export const NO2 = t => 2 * (DECAY.A0 - A(t));            // 4 NO2 per 2 N2O5
export const O2 = t => (DECAY.A0 - A(t)) / 2;             // 1 O2 per 2 N2O5
export const useRate = t => kD * A(t);                    // −d[N2O5]/dt, M/s
export const decayT = c => DECAY.tmax * loop(c, DECAY.run, DECAY.rest);
export const DTABLE = DECAY.ts.map(t => [t, A(t)]);
export const AVG = (A(DECAY.avg[1]) - A(DECAY.avg[0])) / (DECAY.avg[1] - DECAY.avg[0]);   // Δ[N2O5]/Δt, −5.00 × 10⁻⁵ M/s
// each of the n molecules in the box goes at the time when the expected count left drops past it
export const lifeOf = i => -Math.log(1 - (i + 0.5) / DECAY.n) / kD;

// ---------- 5.2 the method of initial rates: 2 NO + O2 → 2 NO2, rate = −Δ[O2]/Δt = k[NO]^m[O2]^n ----------
export const INIT = { k: 7.0e3, m: 2, n: 1, trials: [[0.010, 0.010], [0.020, 0.010], [0.010, 0.020]], tmax: 0.5, run: 8, rest: 2 };
export const rate0 = ([no, o2]) => INIT.k * no ** INIT.m * o2 ** INIT.n;
export const RATES0 = INIT.trials.map(rate0);             // 7.0, 28, 14 × 10⁻³ M/s
// [O2] in each trial, integrated once (RK4, 0.1 ms steps) and read back by interpolation
const DT = 1e-4, STEPS = Math.round(INIT.tmax / DT);
const O2RUNS = INIT.trials.map(([no0, o20]) => {
  const out = new Float64Array(STEPS + 1); let o = o20;
  const f = o => { const no = no0 - 2 * (o20 - o); return -INIT.k * no * no * o; };
  out[0] = o;
  for (let i = 1; i <= STEPS; i++) { const k1 = f(o), k2 = f(o + DT * k1 / 2), k3 = f(o + DT * k2 / 2), k4 = f(o + DT * k3); o += DT * (k1 + 2 * k2 + 2 * k3 + k4) / 6; out[i] = o; }
  return out;
});
export const o2At = (trial, t) => { const u = Math.min(Math.max(t / DT, 0), STEPS), i = Math.min(Math.floor(u), STEPS - 1), f = u - i, a = O2RUNS[trial]; return a[i] + (a[i + 1] - a[i]) * f; };
export const initT = c => INIT.tmax * loop(c, INIT.run, INIT.rest);
export const ORDER_M = Math.log(RATES0[1] / RATES0[0]) / Math.log(INIT.trials[1][0] / INIT.trials[0][0]);   // 2
export const ORDER_N = Math.log(RATES0[2] / RATES0[0]) / Math.log(INIT.trials[2][1] / INIT.trials[0][1]);   // 1

// ---------- 5.3: the same decay as ln[A] and 1/[A] ----------
export const plotsT = decayT;
export const halfLives = t => t / DECAY.half;

// ---------- 5.4 encounters: A and B wandering in two boxes, every A–B pair a possible collision ----------
export const PAIRS = { left: [3, 3], right: [6, 3], near: 0.75 };
// a wandering path inside a box of half-sizes (hx, hy, hz): three incommensurate sines, phases from the index
export function wander(out, i, c, hx, hy, hz, speed = 1) {
  const a = 0.37 + (i * 0.618) % 0.4, b = 0.29 + (i * 0.414) % 0.35, d = 0.23 + (i * 0.732) % 0.3, p = i * 2.399;
  return out.set(hx * Math.sin(speed * a * c + p), hy * Math.sin(speed * b * c + 1.7 * p), hz * Math.sin(speed * d * c + 0.6 * p));
}

// ---------- 5.5 the collision model: NO + O3 → NO2 + O2, three tries; the Maxwell–Boltzmann tail ----------
export const COLL = { each: 4.5, tries: ['wrong', 'slow', 'good'] };
export const collTry = c => { const k = Math.floor((c % (COLL.each * 3)) / COLL.each); return { kind: COLL.tries[k], u: (c % COLL.each) / COLL.each }; };
// fraction of molecules with kinetic energy E (kJ/mol) at T: f(E) = 2/√π (RT)^(−3/2) √E e^(−E/RT)
export const MB = { T1: 300, T2: 400, Ea: 10, emax: 16, run: 10 };
export const RT = T => R * T / 1000;                      // kJ/mol
export const mb = (E, T) => { const rt = RT(T); return 2 / Math.sqrt(Math.PI) * rt ** -1.5 * Math.sqrt(Math.max(E, 0)) * Math.exp(-E / rt); };
// the fraction at or above E: Simpson's rule out to 40 RT
export function above(E, T) {
  const b = E + 40 * RT(T), n = 2000, h = (b - E) / n; let s = mb(E, T) + mb(b, T);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * mb(E + i * h, T);
  return s * h / 3;
}
export const mbT = c => sweep(c, MB.T1, MB.T2, MB.run);
export const FRAC = { T1: above(MB.Ea, MB.T1), T2: above(MB.Ea, MB.T2) };      // 0.045, 0.111

// ---------- energy profiles: cosine joins between turning points [[x, E], …] (minima and maxima in turn) ----------
export function profile(pts) {
  const f = x => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
      const [xa, ea] = pts[i - 1], [xb, eb] = pts[i], u = (x - xa) / (xb - xa);
      return ea + (eb - ea) * (1 - Math.cos(Math.PI * u)) / 2;
    }
    return pts[pts.length - 1][1];
  };
  f.pts = pts;
  return f;
}
// a ball's x along a path of waypoints [[time, x], …], easing between them (it slows at each, like a ball rocking)
export function along(way, t) {
  if (t <= way[0][0]) return way[0][1];
  for (let i = 1; i < way.length; i++) if (t <= way[i][0]) { const [ta, xa] = way[i - 1], [tb, xb] = way[i]; return xa + (xb - xa) * smooth((t - ta) / (tb - ta)); }
  return way[way.length - 1][1];
}

// 5.6 one step, A + B → C + D (kJ/mol)
export const PROF = { Ea: 80, dH: -50, run: 9, rest: 1.5 };
export const EaRev = PROF.Ea - PROF.dH;                    // 130
export const prof = profile([[0.8, 0], [3.5, PROF.Ea], [6.2, PROF.dH]]);
export const PROF_WAY = [[0, 0.8], [0.9, 1.5], [1.8, 0.5], [2.8, 2.1], [3.7, 0.4], [4.6, 2.6], [5.4, 1.4], [7.2, 6.2], [9, 6.4]];
export const profT = c => c % (PROF.run + PROF.rest);

// 5.7–5.8 NO2 + CO → NO + CO2, two steps: the molecules (world.js keyframes them on this clock)
export const MECH = { period: 16, step1: [0, 5.2], step2: [7, 11.2], fade: 0.6 };
export const mechT = c => c % MECH.period;
export const mechStep = t => t < MECH.step1[1] ? 1 : t < MECH.step2[0] ? 1.5 : t < MECH.step2[1] ? 2 : 3;
export const MECH_K = 0.5;                                 // L/(mol·s), the rate constant of the slow step, for the worked example
export const MECH_RATE = { no2: 0.20, co: 0.10 };

// 5.9 2 NO + O2 → 2 NO2: NO + NO ⇌ N2O2 (fast), N2O2 + O2 → 2 NO2 (slow); schematic energies
export const PRE = { run: 14, rest: 1, K1: 2.0e2, k2: 35 };   // K1 in M⁻¹, k2 in M⁻¹ s⁻¹ (an example)
export const preProf = profile([[0.5, 0], [1.7, 2.4], [2.9, 1.1], [4.6, 6.2], [6.6, -5.2]]);
export const PRE_WAY = [[0, 0.5], [0.7, 0.9], [1.6, 2.8], [2.3, 2.5], [3.2, 0.4], [3.9, 0.8], [4.8, 3.0], [5.5, 3.4], [6.4, 0.6], [7.1, 0.3], [8, 2.9], [8.7, 3.3], [9.5, 2.7], [10.3, 3.6], [12, 6.6], [14, 6.6]];
export const preT = c => c % (PRE.run + PRE.rest);
// how many times the ball has crossed each barrier so far this run (forward, back)
export function crossings(way, top, t) {
  let fwd = 0, back = 0;
  for (let i = 1; i < way.length && way[i - 1][0] < t; i++) {
    const [, xa] = way[i - 1], xb = along(way, Math.min(t, way[i][0]));
    if (xa < top && xb >= top) fwd++; else if (xa >= top && xb < top) back++;
  }
  return [fwd, back];
}
export const PRE_KOBS = PRE.k2 * PRE.K1;                   // observed k = k2·K1, M⁻² s⁻¹

// 5.10 NO2 + CO profile: slow first step (higher barrier); ΔH from standard enthalpies of formation (kJ/mol)
export const HF = { NO2: 33.2, CO: -110.5, NO: 90.3, CO2: -393.5 };
export const MULTI_DH = HF.NO + HF.CO2 - HF.NO2 - HF.CO;  // −225.9 kJ/mol
export const MULTI = { run: 10, rest: 1.5 };
export const multiProf = profile([[0.5, 0], [1.9, 132], [3.3, 30], [4.7, 70], [6.6, MULTI_DH]]);   // schematic barriers
export const MULTI_WAY = [[0, 0.5], [0.8, 1.1], [1.6, 0.3], [2.6, 1.5], [3.4, 0.4], [5.6, 3.3], [6.4, 3.0], [7.2, 3.6], [8.6, 6.6], [10, 6.6]];
export const multiT = c => c % (MULTI.run + MULTI.rest);

// 5.11 2 H2O2 → 2 H2O + O2, uncatalysed and with I⁻ (kJ/mol; activation energies as commonly quoted)
export const CAT = { Ea: 75, EaCat: 56, dH: -196, T: 298, run: 9, rest: 1 };
export const SPEEDUP = Math.exp((CAT.Ea - CAT.EaCat) * 1000 / (R * CAT.T));   // k ratio from the Arrhenius factor
export const uncat = profile([[0.5, 0], [3.4, CAT.Ea], [6.6, CAT.dH]]);
export const catProf = profile([[0.5, 0], [2.1, CAT.EaCat], [3.3, 18], [4.4, 40], [6.6, CAT.dH]]);   // intermediate and second barrier schematic
export const CAT_WAY = [[0, 0.5], [0.9, 1.4], [1.7, 0.6], [3.2, 3.3], [3.8, 3.1], [5.5, 6.6], [9, 6.6]];
export const UNCAT_WAY = [[0, 0.5], [1, 1.3], [1.9, 0.4], [3, 2.0], [4, 0.5], [5.2, 2.4], [6.3, 0.6], [7.4, 1.7], [8.4, 0.5], [9, 0.5]];
export const catT = c => c % (CAT.run + CAT.rest);
