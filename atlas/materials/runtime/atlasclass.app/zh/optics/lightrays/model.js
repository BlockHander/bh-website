// Light and rays: every number the pages quote and the figure draws. Pure functions; each scene reads one clock
// (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).
// Glass data: Schott N-BK7 (crown) and N-SF11 (dense flint) from their Sellmeier coefficients (Schott data sheets);
// they give n_d = 1.5168 and 1.7847, the catalog values. Lengths on the boards are in arbitrary units (u).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const smooth = (a, b, u) => ease((u - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;   // a → b → a, period p
const D = Math.PI / 180;
export const sind = a => Math.sin(a * D), cosd = a => Math.cos(a * D), asind = x => Math.asin(x) / D;

export const RUN = { index: 8, fermat: 16, snell: 16, fiber: 20, prism: 16 };
export const STILL = { index: 0.6, fermat: 5.2, snell: 6.2, fiber: 4.4, prism: 4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- 1.1 the speed of light and the index of refraction ----------
export const C = 2.998e8;                      // m/s, in vacuum (exactly 299 792 458 m/s)
export const N_AIR = 1.000, N_WATER = 1.333, N_GLASS = 1.50, N_DIAMOND = 2.42;
export const LAM0 = 600;                       // nm, in vacuum (orange)
export const vIn = n => C / n;
export const lamIn = n => LAM0 / n;
export const FREQ = C / (LAM0 * 1e-9);         // 5.00 × 10¹⁴ Hz, the same in every material
// the figure: 100 nm to a board unit; the wave's period, 2 s, divides the run
export const IDX = { per: 100, T: 2, amp: 1.6, x: [-12, 12] };
export const phaseAt = (x, c, n) => 2 * Math.PI * (x / (lamIn(x < 0 ? N_AIR : n) / IDX.per) - c / IDX.T);

// ---------- 1.2 Fermat's principle and reflection: A → mirror (y = 0) → B ----------
export const FA = { x: -4, y: 3 }, FB = { x: 4, y: 5 };
export const pathRefl = x => Math.hypot(x - FA.x, FA.y) + Math.hypot(FB.x - x, FB.y);
// the shortest: where the angles are equal, (x − x_A)/y_A = (x_B − x)/y_B; and it equals the straight line from A's image
export const FX = (FA.x * FB.y + FB.x * FA.y) / (FA.y + FB.y);                 // −1
export const FMIN = Math.hypot(FB.x - FA.x, FB.y + FA.y);                      // 11.31
export const FSW = [-5.2, 3.2];
export const fermatX = c => sweep(c, FSW[0], FSW[1], RUN.fermat);
export const angleRefl = x => [Math.atan2(x - FA.x, FA.y) / D, Math.atan2(FB.x - x, FB.y) / D];   // θ_i, θ_r

// ---------- 1.3 Snell's law: A in air, B in glass, the crossing point x on the surface ----------
export const SA = { x: -4, y: 4 }, SB = { x: 4, y: -4 }, N1 = N_AIR, N2 = N_GLASS;
export const opl = x => N1 * Math.hypot(x - SA.x, SA.y) + N2 * Math.hypot(SB.x - x, SB.y);
// the least optical path, by ternary search (opl is convex)
export const SX = (() => { let a = SA.x, b = SB.x; for (let i = 0; i < 200; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (opl(m1) < opl(m2)) b = m2; else a = m1; } return (a + b) / 2; })();
export const SMIN = opl(SX), SSTRAIGHT = opl(0);
export const anglesAt = x => [Math.atan2(x - SA.x, SA.y) / D, Math.atan2(SB.x - x, -SB.y) / D];   // θ₁, θ₂
export const SSW = [-2.4, 4.2];
export const snellX = c => sweep(c, SSW[0], SSW[1], RUN.snell);
export const snellOut = (n1, n2, th) => { const s = n1 * sind(th) / n2; return Math.abs(s) <= 1 ? asind(s) : NaN; };   // NaN: totally reflected
export const SNELL_EX = { th1: 40 };                                        // the worked example, air into glass
export const SNELL_EX2 = snellOut(N_AIR, N_GLASS, SNELL_EX.th1);           // 25.4°

// ---------- 1.4 total internal reflection and optical fiber ----------
export const CRIT = (n1, n2) => asind(n2 / n1);
export const CRIT_GLASS = CRIT(N_GLASS, N_AIR), CRIT_WATER = CRIT(N_WATER, N_AIR), CRIT_DIAMOND = CRIT(N_DIAMOND, N_AIR);   // 41.8°, 48.6°, 24.4°
export const CORE = 1.48, CLAD = 1.46;                                     // a step-index fiber
export const NA = Math.sqrt(CORE ** 2 - CLAD ** 2);                         // 0.243
export const ACCEPT = asind(NA);                                            // 14.0° in air
export const CRIT_FIBER = CRIT(CORE, CLAD);                                 // 80.6° at the core's wall
export const FIB = { lo: 3, hi: 21, half: 0.5, len: 18, clad: 0.45 };      // entry angle sweep (°); the figure's core, world units
export const fiberIn = c => sweep(c, FIB.lo, FIB.hi, RUN.fiber);
export const insideOf = a => asind(sind(a) / CORE);                         // the angle to the axis inside the core
export const wallOf = a => 90 - insideOf(a);                                // the angle of incidence at the wall

// ---------- 1.5 dispersion: the index depends on wavelength (Sellmeier) ----------
const sell = (B, Cs) => lamUm => Math.sqrt(1 + B.reduce((s, b, i) => s + b * lamUm ** 2 / (lamUm ** 2 - Cs[i]), 0));
export const BK7 = sell([1.03961212, 0.231792344, 1.01046945], [0.00600069867, 0.0200179144, 103.560653]);
export const SF11 = sell([1.73759695, 0.313747346, 1.89878101], [0.013188707, 0.0623068142, 155.23629]);
export const LINES = { F: 486.1, d: 587.6, C: 656.3 };                      // nm: the hydrogen F and C lines, helium d
export const nOf = (glass, nm) => glass(nm / 1000);
export const abbe = g => (nOf(g, LINES.d) - 1) / (nOf(g, LINES.F) - nOf(g, LINES.C));   // 64.2 (BK7), 25.7 (SF11)
export const APEX = 60;                                                     // an equilateral prism
// deviation of a ray through a prism of apex A at incidence t1 (degrees); NaN if it can't leave
export function prismPath(n, t1, A = APEX) {
  const t2 = asind(sind(t1) / n), t3 = A - t2, s = n * sind(t3);
  if (Math.abs(s) > 1) return { t2, t3, t4: NaN, dev: NaN };
  const t4 = asind(s);
  return { t2, t3, t4, dev: t1 + t4 - A };
}
export const minDev = (n, A = APEX) => 2 * asind(n * sind(A / 2)) - A;
export const PR = { lo: 54, hi: 74, side: 6.4 };
export const prismIn = c => sweep(c, PR.lo, PR.hi, RUN.prism);
export const NRED = nOf(SF11, LINES.C), NBLUE = nOf(SF11, LINES.F), ND = nOf(SF11, LINES.d);
export const PR_EX = 60;                                                    // the worked example, degrees
