// Chapter 3 model: drag. Pressure drag and skin friction on a flat plate; the laminar boundary layer (Blasius) and the
// turbulent one (1/7 power law, Prandtl's flat-plate friction); separation behind a cylinder; streamlining; the drag
// crisis of a sphere. Air at sea level; SI units. Sources: Anderson, Fundamentals of Aerodynamics §18.2, §19.3;
// Schlichting, Boundary-Layer Theory (the transitional friction law); Hoerner, Fluid-Dynamic Drag (plate and cylinder).
import { SL, sutherland, makeFlow } from '../flow.js';
export { SL };

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const MU = sutherland(SL.T);                       // 1.789 × 10⁻⁵ Pa·s
export const q = v => 0.5 * SL.rho * v * v;
export const reOf = (v, L) => SL.rho * v * L / MU;

// ---------- 0 · a 1 m square plate at 5 m/s, face-on and edge-on ----------
export const PLATE = { L: 1, V: 5, CD_NORMAL: 1.2 };      // ≈ 1.2 for a square plate square to the flow (Hoerner gives 1.17)
PLATE.q = q(PLATE.V); PLATE.Re = reOf(PLATE.V, PLATE.L);
export const cfLam = Re => 1.328 / Math.sqrt(Re);         // whole-plate friction coefficient, laminar (Blasius)
export const cfTurb = Re => 0.074 / Re ** 0.2;            // fully turbulent from the leading edge (5 × 10⁵ < Re < 10⁷)
export const cfTrans = Re => 0.074 / Re ** 0.2 - 1700 / Re;   // laminar to Re_x = 5 × 10⁵, turbulent after
PLATE.Dn = PLATE.CD_NORMAL * PLATE.q * PLATE.L ** 2;      // face-on: pressure drag
PLATE.Df = 2 * cfLam(PLATE.Re) * PLATE.q * PLATE.L ** 2;  // edge-on: friction on both faces
PLATE.ratio = PLATE.Dn / PLATE.Df;

// ---------- 1 · the laminar boundary layer along that plate ----------
export const RE_CRIT = 5e5;                               // a usual figure for transition on a smooth flat plate
export const deltaLam = x => 5.0 * x / Math.sqrt(reOf(PLATE.V, x));            // Blasius: 99% thickness
export const deltaTurb = x => 0.37 * x / reOf(PLATE.V, x) ** 0.2;
export const tauW = x => 0.332 * q(PLATE.V) * 2 / Math.sqrt(reOf(PLATE.V, x)); // local wall shear, laminar: c_f = 0.664/√Re_x
// velocity profiles, u/U against y/δ: Pohlhausen's quartic for laminar (close to Blasius'), the 1/7 power law for turbulent
export const uLam = eta => eta >= 1 ? 1 : 2 * eta - 2 * eta ** 3 + eta ** 4;
export const uTurb = eta => eta >= 1 ? 1 : Math.max(eta, 0) ** (1 / 7);
export const LAYER = { T: 16, x0: 0.05, x1: 1.0, stretch: 40 };                 // drawn 40 times thicker than it is
export const probeX = c => sweep(c, LAYER.x0, LAYER.x1, LAYER.T);

// ---------- 2 · laminar and turbulent friction against Reynolds number ----------
export const CF = { T: 20, lo: 4.5, hi: 7.5 };              // log₁₀ Re swept
export const cfRe = c => 10 ** sweep(c, CF.lo, CF.hi, CF.T);
export const cfPlate = Re => Re <= RE_CRIT ? cfLam(Re) : cfTrans(Re);   // a real smooth plate, laminar then transitional

// ---------- 3 · a cylinder: ideal flow (no drag) and a real one (separated, a wake) ----------
export const CYL = { R: 1, sep: 70 * Math.PI / 180, cpBase: -1.2 };   // subcritical, simplified from measurements: C_p falls to about −1.2 by 70°, where the flow separates; the wake holds it there
export const cpIdeal = th => 1 - 4 * Math.sin(th) ** 2;               // th from the front stagnation point
export const cpReal = th => { const t = Math.abs(th); return t <= CYL.sep ? 1 - (1 - CYL.cpBase) * Math.sin(t * Math.PI / 2 / CYL.sep) ** 2 : CYL.cpBase; };
// drag coefficient on the diameter: c_d = −½ ∫ C_p cos θ dθ round the circle (θ from the front)
export function cdOf(cp, n = 4000) { let s = 0; for (let i = 0; i < n; i++) { const th = -Math.PI + 2 * Math.PI * (i + 0.5) / n; s += cp(th) * Math.cos(th); } return 0.5 * s * 2 * Math.PI / n; }   // the push on the front (cos θ > 0) minus the pull on the back
export const CD_IDEAL = cdOf(cpIdeal), CD_REAL = cdOf(cpReal);
export const CD_CYL_MEASURED = 1.2;                     // a long smooth cylinder, Re ≈ 10⁴ to 2 × 10⁵
export const cylFlow = () => makeFlow({ map: false, R: 1, alpha: 0, gamma: 0 });

// ---------- 4 · streamlining: a strut and a wire with about the same drag ----------
export const STRUT = { eps: 0.22, ratio: 10 };          // a symmetric Joukowski strut; a cylinder roughly a tenth its thickness drags as much
export const strutFlow = () => makeFlow({ eps: STRUT.eps, kappa: 0, alpha: 0 });

// ---------- 5 · the drag crisis of a sphere ----------
// sketches of the measured trends (not data): a smooth sphere holds C_D ≈ 0.47 until Re ≈ 2–3 × 10⁵, then the boundary
// layer turns turbulent before it separates, the wake narrows and C_D falls to about 0.1; dimples trip it much earlier.
export const cdSmooth = Re => { const L = Math.log10(Re); return 0.47 - 0.37 * smooth(5.35, 5.6, L) + 0.08 * smooth(5.7, 6.5, L); };
export const cdDimpled = Re => { const L = Math.log10(Re); return 0.5 - 0.27 * smooth(4.6, 4.95, L); };
export const CRISIS = { T: 20, lo: 4.0, hi: 6.5 };
export const crisisRe = c => 10 ** sweep(c, CRISIS.lo, CRISIS.hi, CRISIS.T);
export const GOLF = { d: 0.0427, V: 70 };               // a golf ball (42.7 mm) at a drive's 70 m/s
GOLF.Re = reOf(GOLF.V, GOLF.d);
