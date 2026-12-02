// Refraction and lenses: every number the pages quote and the figure draws. Lengths in cm. Sign convention (the
// usual one for refraction): s_o > 0 for a real object in front (light comes from the left); s_i > 0 for a real image
// behind the surface or lens (on the right), s_i < 0 for a virtual one in front; R > 0 when the center of curvature is
// behind (right of) the surface; f > 0 for a converging lens. Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const STOP = { hold: 2.4, move: 1.6 };
const PATH = [0, 1, 2, 3, 2, 1];
export const RUN_SLIDE = PATH.length * (STOP.hold + STOP.move);      // 24 s
export const RUN = { surface: 16, lensmaker: 16, conv: RUN_SLIDE, div: RUN_SLIDE, pair: 16 };
export const STILL = { surface: 4, lensmaker: 4, conv: 2 * (STOP.hold + STOP.move) + 1.2, div: 2 * (STOP.hold + STOP.move) + 1.2, pair: 4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export function slide(stops, c) {
  const t = c % RUN_SLIDE, seg = STOP.hold + STOP.move, k = Math.floor(t / seg), u = ease((t - k * seg - STOP.hold) / STOP.move);
  const a = stops[PATH[k]], b = stops[PATH[(k + 1) % PATH.length]];
  return a + (b - a) * u;
}

export const N_AIR = 1.00, N_WATER = 1.333, N_GLASS = 1.50;

// ---------- 3.1 one spherical surface: n₁/s_o + n₂/s_i = (n₂ − n₁)/R ----------
export const SURF = { n1: N_AIR, n2: N_GLASS, R: 10, lo: 35, hi: 60, ex: 40, x: [-62, 80], ap: 6 };
export const surfImage = (so, { n1, n2, R } = SURF) => n2 / ((n2 - n1) / R - n1 / so);
export const surfSo = c => sweep(c, SURF.lo, SURF.hi, RUN.surface);
export const SURF_EX = surfImage(SURF.ex);                                           // 60 cm
export const SURF_F2 = SURF.n2 * SURF.R / (SURF.n2 - SURF.n1);                       // 30: where parallel light focuses inside
// apparent depth: a flat surface (R → ∞) gives s_i = −(n₂/n₁) s_o, looking from air into water
export const FISH = { depth: 100 };
export const FISH_SEEN = FISH.depth * N_AIR / N_WATER;                               // 75.0 cm

// ---------- 3.2 the lensmaker's equation: 1/f = (n − 1)(1/R₁ − 1/R₂) ----------
export const lensmaker = (n, R1, R2) => 1 / ((n - 1) * (1 / R1 - 1 / R2));
export const LM = { n: N_GLASS, lo: 12, hi: 30, ex: 20 };                            // a symmetric biconvex lens, |R| sweeping
export const lmR = c => sweep(c, LM.hi, LM.lo, RUN.lensmaker);
export const LM_EX = lensmaker(LM.n, LM.ex, -LM.ex);                                 // 20 cm
export const PCX = lensmaker(LM.n, LM.ex, Infinity);                                 // plano-convex: 40 cm
export const LM_WATER = 1 / ((LM.n / N_WATER - 1) * (2 / LM.ex));                    // the same lens under water: 78.2 cm

// ---------- 3.3–3.4 the thin-lens equation: 1/s_o + 1/s_i = 1/f ----------
export const imageAt = (f, so) => 1 / (1 / f - 1 / so);
export const magOf = (f, so) => -imageAt(f, so) / so;
export const kindOf = (f, so) => {
  const si = imageAt(f, so), m = Math.abs(si / so);
  if (!Number.isFinite(si) || Math.abs(si) > 1e4) return "no hay imagen: los rayos salen paralelos";
  return `${si > 0 ? "real, invertida" : "virtual, derecha"}, ${Math.abs(m - 1) < 0.01 ? "del mismo tamaño" : m > 1 ? 'enlarged' : 'reduced'}`;
};
export const CONV = { f: 10, h: 5, stops: [30, 20, 15, 5], ex: 30, x: [-35, 35], ap: 11 };
export const DIV = { f: -10, h: 5, stops: [30, 20, 10, 5], ex: 20, x: [-35, 20], ap: 11 };
export const BOARD_Y = 12;
export const optic = { conv: CONV, div: DIV };
export const soOf = (scene, c) => slide(optic[scene].stops, c);
export const power = fcm => 100 / fcm;                                               // diopters, f in cm

// ---------- 3.5 two thin lenses: the first lens's image is the second lens's object ----------
export const PAIR = { f1: 10, f2: 10, so1: 20, h: 4, lo: 34, hi: 42, ex: 35, x: [-25, 75] };
export const pairD = c => sweep(c, PAIR.lo, PAIR.hi, RUN.pair);
export function pairImage(d, { f1, f2, so1 } = PAIR) {
  const si1 = imageAt(f1, so1), m1 = -si1 / so1, so2 = d - si1, si2 = imageAt(f2, so2), m2 = -si2 / so2;
  return { si1, m1, so2, si2, m2, m: m1 * m2, x2: d + si2 };
}
export const PAIR_EX = pairImage(PAIR.ex);
// the system's focal length, measured from its principal plane: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂)
export const pairF = (f1, f2, d) => 1 / (1 / f1 + 1 / f2 - d / (f1 * f2));
export const TOUCH = { f1: 20, f2: -50 };                                            // a lens pair in contact
export const TOUCH_F = pairF(TOUCH.f1, TOUCH.f2, 0);                                 // 33.3 cm
export { traceThin } from '../paraxial.js';
