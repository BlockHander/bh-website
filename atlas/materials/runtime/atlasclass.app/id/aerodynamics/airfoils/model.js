// Chapter 2 model: airfoils and lift. The NACA 2412's shape and thin-airfoil numbers; exact potential flow (Joukowski)
// for the pressure, the turning of the air, the Kutta condition; a spinning cylinder for circulation; a lift curve;
// the quarter-chord moment and the moving center of pressure. SI units, angles in radians unless named …Deg.
import { naca4, alphaL0, cmQuarter, camberLine, thickness, makeFlow, SL } from '../flow.js';
export { naca4, camberLine, thickness, SL };

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const DEG = Math.PI / 180;

// ---------- 0 · the NACA 2412: 2% camber at 40% chord, 12% thick ----------
export const NACA = { m: 0.02, p: 0.4, t: 0.12, name: '2412' };
export const OUTLINE = naca4(NACA.m, NACA.p, NACA.t, 80);
// where the section is thickest, and how thick (searched along the chord)
export const TMAX = (() => { let best = [0, 0]; for (let i = 1; i < 1000; i++) { const x = i / 1000, y = 2 * thickness(NACA.t, x); if (y > best[1]) best = [x, y]; } return { x: best[0], t: best[1] }; })();
export const AL0 = alphaL0(NACA.m, NACA.p);          // the zero-lift angle, rad (≈ −2.08°)
export const CM4 = cmQuarter(NACA.m, NACA.p);        // the quarter-chord moment coefficient (≈ −0.053)

// ---------- 1, 2, 4 · a cambered Joukowski section at 5° (flow units: V∞ = 1, chord ≈ 4) ----------
export const JOUK = { eps: 0.1, kappa: 0.06, alpha: 5 * DEG, T: 12, per: 12 };
export const jFlow = (gamma = 'kutta') => makeFlow({ eps: JOUK.eps, kappa: JOUK.kappa, alpha: JOUK.alpha, gamma });
export const J = jFlow();
export const J_SURF = J.surfaceCp(720);
export const CP_MIN = Math.min(...J_SURF.map(s => s.cp));            // the suction peak
// Cp along the chord, upper and lower, as x/c from the leading edge
export const cpCurves = () => { const up = [], lo = []; for (const s of J_SURF) { const xc = (s.z[0] - J.le) / J.chord; (Math.sin(s.th + J.beta) >= 0 ? up : lo).push([xc, s.cp]); }
  return { up: up.sort((a, b) => a[0] - b[0]), lo: lo.sort((a, b) => a[0] - b[0]) }; };
// lift from integrating the surface pressure (should equal Kutta–Joukowski's 2Γ/(Vc))
export function liftFromPressure(F = J, n = 4000) {
  const S = F.surfaceCp(n); let fx = 0, fy = 0;
  for (let i = 0; i < S.length; i++) { const a = S[i].z, b = S[(i + 1) % S.length].z, cp = (S[i].cp + S[(i + 1) % S.length].cp) / 2; fx += -cp * (b[1] - a[1]); fy += cp * (b[0] - a[0]); }
  return { cl: (-fx * Math.sin(F.alpha) + fy * Math.cos(F.alpha)) / F.chord, cd: (fx * Math.cos(F.alpha) + fy * Math.sin(F.alpha)) / F.chord };
}
// ---------- 3 · a spinning cylinder (radius R, flow units): circulation and the Magnus lift ----------
export const CYL = { R: 1, gamma: 2 * Math.PI * 1.2, spinT: 4 };   // Γ = 2.4π: the stagnation points sit at sin θ = Γ/(4πRV) = 0.6 below the axis
export const cyl = () => makeFlow({ map: false, R: CYL.R, alpha: 0, gamma: CYL.gamma });
export const CYL_SIN = CYL.gamma / (4 * Math.PI * CYL.R);           // sin of the stagnation points' angle below the axis
export const CYL_CL = CYL.gamma / CYL.R;                             // lift per span over q·(2R), with V = 1

// Kutta–Joukowski on a real wing section: chord 1.5 m at 60 m/s at sea level, c_l = 0.8
export const KJ = { c: 1.5, V: 60, cl: 0.8 };
KJ.q = 0.5 * SL.rho * KJ.V ** 2; KJ.L = KJ.q * KJ.c * KJ.cl; KJ.gamma = KJ.L / (SL.rho * KJ.V);

// ---------- 4 · without and with the Kutta condition ----------
export const J0 = jFlow(0);
// stagnation points on the body: where the surface speed vanishes (leading and trailing, for Γ = 0)
export const stagnation = F => { const S = F.surfaceCp(1440); const out = [];
  S.forEach((s, i) => { const a = S[(i + S.length - 1) % S.length].speed, b = S[(i + 1) % S.length].speed; if (i && s.speed <= a && s.speed <= b && s.speed < 0.05) out.push(s.z); });
  return out; };

// ---------- 5 · the lift curve: thin-airfoil theory, and an illustrative curve that stalls ----------
export const LIFT = { T: 16, aMin: -4 * DEG, aMax: 18 * DEG, a1: 10 * DEG, aS: 15 * DEG, drop: 0.6 };
export const clThin = a => 2 * Math.PI * (a - AL0);
// linear to a1; then bending over to its peak at the stall angle aS; then falling as the flow separates
export function clModel(a) {
  if (a <= LIFT.a1) return clThin(a);
  const k = 2 * Math.PI, d = Math.min(a, LIFT.aS) - LIFT.a1, peak = clThin(LIFT.a1) + k * d - k * d * d / (2 * (LIFT.aS - LIFT.a1));
  return peak - LIFT.drop * smooth(LIFT.aS, LIFT.aS + 5 * DEG, a);
}
export const CL_MAX = clModel(LIFT.aS);
export const liftA = c => sweep(c, LIFT.aMin, LIFT.aMax, LIFT.T);

// ---------- 6 · the quarter-chord moment and the center of pressure ----------
export const MOM = { T: 16, aMin: 1 * DEG, aMax: 10 * DEG };
export const momA = c => sweep(c, MOM.aMin, MOM.aMax, MOM.T);
export const xcp = a => 0.25 - CM4 / clThin(a);      // as a fraction of the chord, from the leading edge
