// Geometric optics model: every number the pages quote and the figure draws. Pure functions; each scene reads one
// clock (seconds), looped by its own run. Lengths are in cm, angles in degrees. Sign convention (the CED's):
// s_o > 0 for a real object; s_i > 0 for a real image (in front of a mirror, beyond a lens), s_i < 0 for a virtual one;
// f > 0 for a concave mirror or converging lens, f < 0 for a convex mirror or diverging lens.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;                        // seconds into the current loop
export const smooth = (a, b, u) => ease((u - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;   // a → b → a, period p
const D = Math.PI / 180;
export const sind = a => Math.sin(a * D), asind = x => Math.asin(x) / D;

// ---------- light ----------
export const C_LIGHT = 3.00e8;                                       // m/s in vacuum
export const N_AIR = 1.00, N_WATER = 1.33, N_GLASS = 1.50;

// ---------- images: the thin-lens / mirror equation 1/s_i + 1/s_o = 1/f ----------
export const imageAt = (f, so) => 1 / (1 / f - 1 / so);             // s_i (Infinity at so = f)
export const magOf = (f, so) => -imageAt(f, so) / so;                // signed M = −s_i/s_o: negative = inverted
export const kindOf = (f, so) => {
  const si = imageAt(f, so), m = Math.abs(si / so);
  if (!Number.isFinite(si) || Math.abs(si) > 1e4) return "no hay imagen: los rayos salen paralelos";
  return `${si > 0 ? "real, invertida" : "virtual, derecha"}, ${Math.abs(m - 1) < 0.01 ? "del mismo tamaño" : m > 1 ? 'enlarged' : 'reduced'}`;
};

// the object slides along the axis, stopping at each case; there and back, so the loop closes
export const STOP = { hold: 2.4, move: 1.6 };
const PATH = [0, 1, 2, 3, 2, 1];
export const RUN_SLIDE = PATH.length * (STOP.hold + STOP.move);      // 24 s
export function slide(stops, c) {
  const t = phase(c, RUN_SLIDE), seg = STOP.hold + STOP.move, k = Math.floor(t / seg), u = ease((t - k * seg - STOP.hold) / STOP.move);
  const a = stops[PATH[k]], b = stops[PATH[(k + 1) % PATH.length]];
  return a + (b - a) * u;
}

// ---------- 13.1 reflection: θ_i = θ_r, from the normal ----------
export const REFL = { lo: 25, hi: 60, run: 16 };
export const reflTheta = c => sweep(c, REFL.lo, REFL.hi, REFL.run);
export const REFL_EX = 35;                                             // the worked example, degrees

// ---------- 13.2 a plane mirror: s_i = −s_o, M = 1 ----------
export const PLANE = { lo: 8, hi: 24, h: 6, run: 12, ex: 20, x: [-30, 30] };
export const planeSo = c => sweep(c, PLANE.hi, PLANE.lo, PLANE.run);

// ---------- 13.2 spherical mirrors: R = 20 cm, f = R/2 = 10 cm ----------
// each board: x from x0 to x1 cm along the axis (the optic at 0, objects on the left), the mirror's half-height ap
export const R_MIRROR = 20.0;
export const CONCAVE = { f: R_MIRROR / 2, h: 5, stops: [30, 20, 15, 5], ex: 15, x: [-35, 20], ap: 11 };
export const CONVEX = { f: -R_MIRROR / 2, h: 5, stops: [30, 20, 10, 5], ex: 20, x: [-35, 25], ap: 11 };
// ---------- 13.4 thin lenses: f = ±10 cm ----------
export const CONV = { f: 10, h: 5, stops: [30, 20, 15, 5], ex: 30, ex2: 5, x: [-35, 35], ap: 11 };
export const DIV = { f: -10, h: 5, stops: [30, 20, 10, 5], ex: 20, x: [-35, 20], ap: 11 };
export const BOARD_Y = 12;
export const optic = { concave: CONCAVE, convex: CONVEX, conv: CONV, div: DIV };
export const soOf = (scene, c) => slide(optic[scene].stops, c);

// ---------- 13.3 refraction: n = c/v, n₁ sin θ₁ = n₂ sin θ₂ ----------
export const V_GLASS = C_LIGHT / N_GLASS, V_WATER = C_LIGHT / N_WATER;
export const SNELL = { n1: N_AIR, n2: N_GLASS, lo: 0, hi: 70, run: 16, ex: 40 };
export const snellOut = (n1, n2, th) => { const s = n1 * sind(th) / n2; return Math.abs(s) <= 1 ? asind(s) : NaN; };   // NaN: totally reflected
export const snellTheta = c => sweep(c, SNELL.lo, SNELL.hi, SNELL.run);
export const SNELL_EX2 = snellOut(SNELL.n1, SNELL.n2, SNELL.ex);       // 25.4°
export const PULSE = { n: 8, run: 16 };                                // beads of light along the ray: 8 per loop

// ---------- 13.3 total internal reflection: glass to air ----------
export const CRIT = asind(N_AIR / N_GLASS);                            // 41.8°
export const CRIT_WATER = asind(N_AIR / N_WATER);                      // 48.8°
export const TIR = { lo: 20, hi: 62, run: 16 };
export const tirTheta = c => sweep(c, TIR.lo, TIR.hi, TIR.run);

// the chosen still moment (reduced motion): every slide holds at its third stop (between F and C for the concave
// mirror and the converging lens), the angles part-way through their sweeps
export const STILL = 2 * (STOP.hold + STOP.move) + 1.2;
