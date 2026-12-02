// Internal forces and beams: every number the pages quote and the figure draws. SI units (kN, m, kN·m).
// Beam sign convention (the usual one in statics texts): on the left segment's right face, positive shear V acts down
// and a positive moment M is counterclockwise, so a positive M sags the beam. Each scene reads one clock (seconds)
// through T(s, key); with reduced motion each holds its still.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { cut: 16, diagram: 16, udl: 16, cantilever: 14, cable: 12 };
export const STILL = { cut: 3, diagram: 5, udl: 8, cantilever: 4, cable: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
// a cut that travels along a beam of length L and back
export const cutX = (t, run, L, m = 0.25) => m + (L - 2 * m) * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / run));

// ---------- opener and 6.1: a 12 kN load 2 m along a 6 m beam (chapter 4's), pin at A, roller at B ----------
export const PB = { L: 6, P: 12, a: 2 };
PB.Ay = PB.P * (PB.L - PB.a) / PB.L;           // 8 kN
PB.By = PB.P * PB.a / PB.L;                    // 4 kN
// internal loadings on the left segment of length x
export const pointVM = x => x < PB.a ? { V: PB.Ay, M: PB.Ay * x } : { V: PB.Ay - PB.P, M: PB.Ay * x - PB.P * (x - PB.a) };
PB.Mmax = pointVM(PB.a).M;                     // 16 kN·m under the load

// ---------- 6.2 a uniform load: 4 kN/m over the whole 6 m beam ----------
export const UB = { L: 6, w: 4 };
UB.R = UB.w * UB.L / 2;                        // 12 kN at each support
export const udlVM = x => ({ V: UB.R - UB.w * x, M: UB.R * x - UB.w * x * x / 2 });
UB.Mmax = UB.w * UB.L ** 2 / 8;                // 18 kN·m at mid-span, where V = 0

// ---------- 6.3 a cantilever: 3 m, built into a wall at A, 5 kN at its free end ----------
export const CB = { L: 3, P: 5 };
CB.Ay = CB.P;                                  // 5 kN up from the wall
CB.MA = CB.P * CB.L;                           // 15 kN·m from the wall (counterclockwise)
export const cantVM = x => ({ V: CB.P, M: -CB.P * (CB.L - x) });   // hogging: −15 kN·m at the wall, 0 at the tip

// ---------- 6.4 a cable under a uniform load along its span (a suspension bridge's main cable) ----------
export const CBL = { L: 60, h: 6, w: 20 };     // span m, sag m, kN/m of deck
CBL.T0 = CBL.w * CBL.L ** 2 / (8 * CBL.h);     // 1500 kN: the horizontal pull, the same all along
CBL.V = CBL.w * CBL.L / 2;                     // 600 kN: each tower carries half the deck
CBL.Tmax = Math.hypot(CBL.T0, CBL.V);          // 1615.5 kN at the towers
CBL.ang = Math.atan2(CBL.V, CBL.T0) * 180 / Math.PI;   // 21.8° below horizontal there
export const cableY = x => 4 * CBL.h * (x / CBL.L - 0.5) ** 2;   // height above the lowest point; x from the left tower
export const cableAt = t => { const u = t / RUN.cable; return { load: gb(u, 0.1, 0.36, 0.8, 0.94) }; };
