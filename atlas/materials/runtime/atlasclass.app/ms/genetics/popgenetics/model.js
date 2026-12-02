// Population and quantitative genetics model: every count, frequency and curve the pages quote and the figure draws.
// Pure data and functions; each scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;

// ---------- 7.1 allele frequencies: the MN blood group in a hypothetical sample of 1,000 people ----------
export const MN = { MM: 298, MN: 489, NN: 213 };
export const N_PEOPLE = MN.MM + MN.MN + MN.NN;                       // 1000
export const P_M = (2 * MN.MM + MN.MN) / (2 * N_PEOPLE);              // 0.5425
export const Q_N = 1 - P_M;                                           // 0.4575
export const FREQ = { run: 12 };
export const freqU = c => smooth(0.2, 0.6, phase(c, FREQ.run)) * loopScale(phase(c, FREQ.run));   // 0: genotypes, 1: alleles

// ---------- 7.2 Hardy–Weinberg ----------
export const hw = p => ({ AA: p * p, Aa: 2 * p * (1 - p), aa: (1 - p) ** 2 });
export const HW = { run: 14 };
export const hwP = c => 0.5 + 0.42 * Math.sin(2 * Math.PI * phase(c, HW.run));
// cystic fibrosis in people of northern European descent: about 1 birth in 2,500 affected
export const CF = { births: 2500 };
export const CF_Q = Math.sqrt(1 / CF.births);                          // 0.02
export const CF_CARRIER = 2 * CF_Q * (1 - CF_Q);                      // 0.0392, about 1 in 25.5
// X-linked: red–green color blindness in about 8% of men of European descent
export const XL = { q: 0.08 };

// ---------- 7.3 the χ² test of Hardy–Weinberg on the MN sample ----------
export const EXPECTED = { MM: N_PEOPLE * P_M ** 2, MN: N_PEOPLE * 2 * P_M * Q_N, NN: N_PEOPLE * Q_N ** 2 };
export const CHI2 = ['MM', 'MN', 'NN'].reduce((s, k) => s + (MN[k] - EXPECTED[k]) ** 2 / EXPECTED[k], 0);
export const DF = 3 - 1 - 1;                                          // classes − 1 − one frequency estimated
export const CRIT = 3.841;                                            // χ², df 1, p = 0.05
export const CHI = { run: 12 };
export const chiGrow = c => smooth(0.05, 0.4, phase(c, CHI.run)) * loopScale(phase(c, CHI.run));

// ---------- 7.4 inbreeding: a first-cousin marriage ----------
// F = Σ (½)ⁿ over common ancestors, n = people on the loop through that ancestor (the child not counted)
export const LOOP = 5;                                                // cousin, parent, grandparent, parent, cousin
export const F_COUSIN = 2 * 0.5 ** LOOP;                              // two grandparents: 1/16
export const pAA = (q, F) => q * q + F * q * (1 - q);
export const INB = { run: 14, q: 0.01 };
export const INB_RATIO = pAA(INB.q, F_COUSIN) / pAA(INB.q, 0);      // 7.2
export const INB_STEPS = [[0, "sepupu pertama mempunyai seorang anak"], [0.25, "gelung melalui satu datuk atau nenek: (½)⁵"], [0.5, "gelung melalui datuk atau nenek yang lain: (½)⁵"], [0.75, `F = 1/16`]];
export const inbStep = c => INB_STEPS.filter(s => phase(c, INB.run) >= s[0]).length - 1;

// ---------- 7.5 selection: one generation of it, iterated ----------
// fitnesses w = [AA, Aa, aa]; a is the allele whose frequency q we follow
export function nextQ(q, [wAA, wAa, waa]) {
  const p = 1 - q, wbar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
  return (p * q * wAa + q * q * waa) / wbar;
}
export const path = (q0, w, gens) => { const out = [q0]; for (let t = 0; t < gens; t++) out.push(nextQ(out[t], w)); return out; };
export const SEL = { run: 16, gens: 60 };
export const LETHAL = { q0: 0.5, w: [1, 1, 0] };                      // a recessive lethal: q_t = q₀ / (1 + t q₀)
export const qLethal = t => LETHAL.q0 / (1 + t * LETHAL.q0);
export const HETADV = { q0: 0.02, s: 0.2, t: 0.8 };                   // AA 1 − s, Aa 1, aa 1 − t (sickle cell in malaria regions, in spirit)
HETADV.w = [1 - HETADV.s, 1, 1 - HETADV.t];
export const Q_HAT = HETADV.s / (HETADV.s + HETADV.t);                // 0.2
export const LETHAL_PATH = path(LETHAL.q0, LETHAL.w, SEL.gens);
export const HETADV_PATH = path(HETADV.q0, HETADV.w, SEL.gens);
export const selT = c => SEL.gens * smooth(0.05, 0.85, phase(c, SEL.run));
export const at = (arr, t) => { const i = Math.min(Math.floor(t), arr.length - 2), f = t - i; return arr[i] * (1 - f) + arr[i + 1] * f; };
// mutation–selection balance for a recessive: q̂ ≈ √(μ/s)
export const MUTSEL = { mu: 1e-6, s: 1 };
export const Q_MUTSEL = Math.sqrt(MUTSEL.mu / MUTSEL.s);              // 0.001

// ---------- 7.6 genetic drift: ten populations of 20 diploid individuals (seeded Wright–Fisher) ----------
export const DRIFT = { run: 18, N: 20, p0: 0.5, pops: 10, gens: 80, seed: 25 };
export const PATHS = (() => {
  let s = DRIFT.seed; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const n = 2 * DRIFT.N;
  return Array.from({ length: DRIFT.pops }, () => {
    const out = [DRIFT.p0];
    for (let t = 0; t < DRIFT.gens; t++) { const p = out[t]; let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; out.push(k / n); }
    return out;
  });
})();
export const FIXED = PATHS.filter(a => a[DRIFT.gens] === 1).length;
export const LOST = PATHS.filter(a => a[DRIFT.gens] === 0).length;
export const driftT = c => DRIFT.gens * smooth(0.04, 0.85, phase(c, DRIFT.run));
// effective size with unequal sexes
export const ne = (m, f) => 4 * m * f / (m + f);
export const NE_EX = { m: 10, f: 90 };                                // Ne = 36

// ---------- 7.7 quantitative traits: the breeder's equation, R = h²S (hypothetical trait) ----------
export const QT = { run: 14, mean: 100, sd: 15, sel: 120, h2: 0.4 };
export const S_DIFF = QT.sel - QT.mean;                               // 20
export const RESP = QT.h2 * S_DIFF;                                    // 8
export const pdf = (x, m = QT.mean, sd = QT.sd) => Math.exp(-0.5 * ((x - m) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
// the truncation point T whose upper tail has mean QT.sel (bisection on the tail mean)
const tailMean = T => { let a = 0, b = 0; for (let x = T; x < QT.mean + 8 * QT.sd; x += 0.01) { const f = pdf(x); a += x * f; b += f; } return a / b; };
export const TRUNC = (() => { let lo = QT.mean - 3 * QT.sd, hi = QT.sel; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (tailMean(m) < QT.sel) lo = m; else hi = m; } return (lo + hi) / 2; })();
export const SHARE = (() => { let b = 0; for (let x = TRUNC; x < QT.mean + 8 * QT.sd; x += 0.01) b += pdf(x) * 0.01; return b; })();
export const qtStage = c => { const u = phase(c, QT.run); return { sel: smooth(0.1, 0.35, u) * loopScale(u), kids: smooth(0.45, 0.7, u) * loopScale(u) }; };
// polygenic classes: n additive genes give 2n + 1 classes, each extreme (¼)ⁿ of an F₂
export const classes = n => 2 * n + 1;
export const extreme = n => 0.25 ** n;
