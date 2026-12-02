// Chapter 6 model: airplane performance. A hypothetical four-seat light airplane (10 kN, a 16 m² wing of aspect ratio
// 6.25, the same wing as Chapters 2–4) with a parabolic drag polar C_D = C_D0 + K C_L². C_D0 = 0.027 and the
// airplane efficiency e = 0.8 are illustrative values typical of a fixed-gear trainer (the wing alone has e ≈ 0.95,
// Chapter 4; the fuselage, tail and interference lower it). Sources: Anderson, Aircraft Performance and Design ch. 2,
// 5 and 6; Raymer, Aircraft Design: A Conceptual Approach §12.6 (Oswald efficiency).
import { SL, isa, G0 } from '../flow.js';
export { SL, isa, G0 };

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const DEG = Math.PI / 180;

export const AC = { W: 10000, S: 16, b: 10, CD0: 0.027, e: 0.8, CLmax: 1.6 };   // CLmax: the clean wing (Chapter 2's curve)
AC.AR = AC.b * AC.b / AC.S;
AC.K = 1 / (Math.PI * AC.e * AC.AR);
export const CD = CL => AC.CD0 + AC.K * CL * CL;

// ---------- the drag polar and the best lift-to-drag ratio ----------
AC.CLmd = Math.sqrt(AC.CD0 / AC.K);                         // C_L for minimum drag: induced = parasite
AC.LDmax = 1 / (2 * Math.sqrt(AC.K * AC.CD0));
// ---------- drag against speed, sea level ----------
const q = (V, rho = SL.rho) => 0.5 * rho * V * V;
export const CLat = (V, n = 1, rho = SL.rho) => n * AC.W / (q(V, rho) * AC.S);
export const Dpar = (V, rho = SL.rho) => q(V, rho) * AC.S * AC.CD0;
export const Dind = (V, n = 1, rho = SL.rho) => (n * AC.W) ** 2 * AC.K / (q(V, rho) * AC.S);
export const Dtot = (V, n = 1, rho = SL.rho) => Dpar(V, rho) + Dind(V, n, rho);
export const Vfor = (CL, n = 1, rho = SL.rho) => Math.sqrt(2 * n * AC.W / (rho * AC.S * CL));
AC.Vmd = Vfor(AC.CLmd);
AC.Dmin = AC.W / AC.LDmax;
AC.Vs = Vfor(AC.CLmax);                                     // the stall speed, sea level, wings level
AC.Vcr = 50;                                                // the cruise of Chapter 4: 50 m/s
AC.Dcr = Dtot(AC.Vcr);
export const DRAG_T = 16;
export const dragV = c => sweep(c, 26, 70, DRAG_T);         // the speed swept on the drag page, m/s

// ---------- gliding: the glide angle tan γ = D/L ----------
AC.gamma = Math.atan(1 / AC.LDmax);
AC.sink = AC.Vmd * Math.sin(AC.gamma);                      // the sink rate at the best-glide speed, m/s
export const GLIDE = { h: 1000 };                           // from 1 km up, engine off
GLIDE.dist = GLIDE.h * AC.LDmax;
export const GLIDE_T = 10;

// ---------- turns: load factor n = 1 / cos φ; the stall speed grows as √n ----------
export const TURN = { V: 50 };
export const nOf = phi => 1 / Math.cos(phi);
export const radius = (V, phi) => V * V / (G0 * Math.tan(phi));
export const TURN_T = 16;
export const bankAt = c => sweep(c, 15 * DEG, 60 * DEG, TURN_T);
export const TURN_TABLE = [0, 30, 45, 60].map(d => { const p = d * DEG; return { d, n: nOf(p), Vs: AC.Vs * Math.sqrt(nOf(p)), R: d ? radius(TURN.V, p) : Infinity }; });

// ---------- the four forces (drawing): cruise at 50 m/s ----------
export const POLAR_T = 16;
export const polarCL = c => sweep(c, 0.15, 1.5, POLAR_T);
export { clamp };
