// Chapter 4 model: finite wings. Prandtl's lifting-line theory, solved here for an untwisted wing of any planform
// (the monoplane equation, by collocation): the spanwise lift, the downwash, the span efficiency e, the induced drag and
// the lift slope. A light airplane's wing (rectangular, 10 m by 1.6 m) and a glider-like wing of the same area.
// Sources: Anderson, Fundamentals of Aerodynamics §5.3 (lifting-line theory); Glauert's solution of the monoplane equation.
import { SL } from '../flow.js';
export { SL };

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const DEG = Math.PI / 180;
export const A0 = 2 * Math.PI;                 // section lift slope, per radian (thin-airfoil theory)

// solve a small dense linear system (Gaussian elimination with pivoting)
function solve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    for (let k = i + 1; k < n; k++) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
  return x;
}
// lifting line for a symmetric, untwisted wing: chord(θ) with z = −(b/2)cos θ; angle α − α_L0 (rad). Odd terms only.
// Returns the Fourier coefficients A_n, C_L, the span efficiency e, the induced-drag factor δ, and Γ(z), w(z) as functions.
export function liftingLine({ b, chord, aEff = 1, N = 16 }) {
  const n = Array.from({ length: N }, (_, i) => 2 * i + 1), th = Array.from({ length: N }, (_, i) => (i + 1) * Math.PI / (2 * N));   // collocation over half the span
  const S = integrate(z => chord(z), -b / 2, b / 2), AR = b * b / S;
  const A = th.map(t => { const mu = chord(-b / 2 * Math.cos(t)) * A0 / (4 * b); return n.map(k => Math.sin(k * t) * (mu * k + Math.sin(t))); });
  const rhs = th.map(t => { const mu = chord(-b / 2 * Math.cos(t)) * A0 / (4 * b); return mu * aEff * Math.sin(t); });
  const An = solve(A, rhs);
  const CL = Math.PI * AR * An[0];
  const delta = n.slice(1).reduce((s, k, i) => s + k * (An[i + 1] / An[0]) ** 2, 0);
  const thetaOf = z => Math.acos(clamp(-2 * z / b, -1, 1));
  // Γ/(bV) = 2 Σ A_n sin nθ;  w/V = Σ n A_n sin nθ / sin θ
  const gam = z => 2 * n.reduce((s, k, i) => s + An[i] * Math.sin(k * thetaOf(z)), 0);
  const w = z => { const t = clamp(thetaOf(z), 1e-3, Math.PI - 1e-3); return n.reduce((s, k, i) => s + k * An[i] * Math.sin(k * t), 0) / Math.sin(t); };
  return { An, CL, delta, e: 1 / (1 + delta), AR, S, b, gam, w, slope: CL / aEff };
}
function integrate(fn, a, b, n = 2000) { let s = 0; for (let i = 0; i < n; i++) s += fn(a + (b - a) * (i + 0.5) / n); return s * (b - a) / n; }

// ---------- the wings ----------
export const RECT = { b: 10, c: 1.6 };                        // S = 16 m², AR = 6.25
export const GLIDER = { b: 20, c: 0.8 };                      // the same area, AR = 25
export const rectChord = w => () => w.c;
export const ellChord = (b, S) => z => 4 * S / (Math.PI * b) * Math.sqrt(Math.max(1 - (2 * z / b) ** 2, 0));
export const ALPHA = 4 * DEG;                                 // α − α_L0 for the comparisons
export const rect = liftingLine({ b: RECT.b, chord: rectChord(RECT), aEff: ALPHA });
export const ell = liftingLine({ b: RECT.b, chord: ellChord(RECT.b, RECT.b * RECT.c), aEff: ALPHA });
export const glider = liftingLine({ b: GLIDER.b, chord: rectChord(GLIDER), aEff: ALPHA });

// ---------- a light airplane in cruise: 10 kN on the rectangular wing at 50 m/s, sea level ----------
export const FLIGHT = { W: 10000, V: 50 };
FLIGHT.q = 0.5 * SL.rho * FLIGHT.V ** 2;
FLIGHT.CL = FLIGHT.W / (FLIGHT.q * rect.S);
FLIGHT.e = rect.e;
FLIGHT.CDi = FLIGHT.CL ** 2 / (Math.PI * FLIGHT.e * rect.AR);
FLIGHT.Di = FLIGHT.CDi * FLIGHT.q * rect.S;
FLIGHT.ai = FLIGHT.CL / (Math.PI * rect.AR);                  // the induced angle, were the wing elliptic
FLIGHT.w = FLIGHT.V * Math.tan(FLIGHT.ai);
// the same weight and speed on the glider-like wing (same area, so the same C_L)
FLIGHT.CDiG = FLIGHT.CL ** 2 / (Math.PI * glider.e * glider.AR);
FLIGHT.DiG = FLIGHT.CDiG * FLIGHT.q * glider.S;
export const cdi = (CL, e, AR) => CL * CL / (Math.PI * e * AR);
export const AR_T = 16;                                       // C_L swept on the aspect-ratio page
export const arCL = c => sweep(c, 0.1, 1.4, AR_T);

// ---------- the finite-wing lift slope: a = a₀ / (1 + a₀/(π e AR)), and the lifting-line answer ----------
export const slopeFormula = (AR, e = 1) => A0 / (1 + A0 / (Math.PI * e * AR));
export const SLOPES = [3, 6.25, 25].map(AR => ({ AR, ll: liftingLine({ b: Math.sqrt(AR * 16), chord: () => 16 / Math.sqrt(AR * 16), aEff: 1 * DEG }).slope }));
export const SL_T = 16;
export const slopeA = c => sweep(c, -2 * DEG, 12 * DEG, SL_T);   // α − α_L0

// ---------- the tip vortices (drawing): each particle's age, radius and turn ----------
export const VORTEX = { T: 6, n: 90, V: 1.6, spin: 2.2 };       // world m/s down the wake, turns per second near the core
