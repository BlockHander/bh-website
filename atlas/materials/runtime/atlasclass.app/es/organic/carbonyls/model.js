// Aldehydes and ketones model: every number the pages quote and the figure draws. Hydration constants
// K = [hydrate]/[carbonyl] in water at 25 °C: formaldehyde about 2 × 10³ and acetone about 1.4 × 10⁻³ (OpenStax 19.5:
// 99.9% and about 0.1% hydrate), acetaldehyde about 1 (the standard textbook value). The approach angle (about 105°)
// and the best pH for imine formation (4.5) are OpenStax Organic Chemistry 19.4 and 19.8. Rate curves are schematic.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// a reaction run on the clock: hold at each of n states, move between them, then run back to the start.
// Returns { u (0 … n − 1), lap (how many runs so far) }.
export function run(c, n, hold = 1.4, move = 1.6, back = 1.2) {
  const T = n * hold + (n - 1) * move + back, lap = Math.floor(c / T), t = c - lap * T;
  for (let k = 0; k < n; k++) {
    const s = k * (hold + move);
    if (t < s + hold) return { u: k, lap };
    if (k < n - 1 && t < s + hold + move) return { u: k + smooth((t - s - hold) / move), lap };
  }
  return { u: (n - 1) * (1 - smooth((t - (n * hold + (n - 1) * move)) / back)), lap };
}

// ---------- 9.1 the carbonyl group ----------
export const POLAR = [
  { key: 'formaldehyde', name: 'formaldehyde', C: 0, O: 1, kind: 'aldehyde, no alkyl groups' },
  { key: 'acetaldehyde', name: 'acetaldehyde', C: 1, O: 2, kind: 'aldehyde, one alkyl group' },
  { key: 'acetone', name: 'acetone', C: 1, O: 3, kind: 'ketone, two alkyl groups' },
];
export const PL = { hold: 2.6, move: 0.9 };
export const plAt = c => steps(c, POLAR.length, PL.hold, PL.move);

// ---------- 9.2 nucleophilic addition: hydride to acetone, then a proton ----------
export const ANGLE = 105;                               // degrees: Nu···C=O as the nucleophile comes in
export const ADD = { states: ["acetona + hidruro", "alcóxido (tetraédrico)", "propan-2-ol, después del tratamiento ácido"], hold: 1.4, move: 1.8 };
export const addAt = c => run(c, 3, ADD.hold, ADD.move);

// ---------- 9.3 hydrates ----------
export const HYD = [
  { key: 'formaldehyde', name: 'formaldehyde', K: 2.3e3 },
  { key: 'acetaldehyde', name: 'acetaldehyde', K: 1.06 },
  { key: 'acetone', name: 'acetone', K: 1.4e-3 },
];
export const share = K => K / (1 + K);                  // fraction present as the hydrate
export const pct = K => { const x = 100 * share(K); return x >= 99 || x < 1 ? x.toFixed(2) : x.toFixed(0); };
export const HY = { hold: 2.6, move: 0.9 };
export const hyAt = c => steps(c, HYD.length, HY.hold, HY.move);

// ---------- 9.4 imines: fastest near pH 4.5 (schematic) ----------
export const BEST_PH = 4.5;
// free amine (needs the pH not too low) × acid to protonate the OH (needs it not too high); pKa-like midpoints
// placed to put the peak at 4.5
export const rate = pH => 1 / (1 + 10 ** (3.0 - pH)) / (1 + 10 ** (pH - 6.0));
export const PH = { run: 12 };
export const phAt = c => 2 + 7 * (1 - Math.cos(2 * Math.PI * c / PH.run)) / 2;

// ---------- 9.5 the Wittig reaction: C=O → C=C ----------
export const WIT = { hold: 2.4, move: 1.6 };
export const witAt = c => steps(c, 2, WIT.hold, WIT.move);

export const STILL = { attack: 3.9, polar: 6.0, hydrate: 0.5, imine: 6.0, wittig: 0.5 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
