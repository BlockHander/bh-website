// Chapter 1 model: air in flight. The relative wind, the standard atmosphere, dynamic pressure on a pitot-static tube,
// the speed of sound and Mach number, and the Reynolds number of a wing and its wind-tunnel model. SI units.
// Every number on the pages, the readouts and the plates is computed here.
import { isa, makeFlow, SL, GAMMA, R_AIR, G0, sutherland, TROPO, LAPSE, T11 } from '../flow.js';
export { isa, SL, GAMMA, R_AIR, G0, TROPO, LAPSE, T11 };

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
export const frac = x => x - Math.floor(x);
// back and forth between a and b once per period p (closes on itself)
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;

// ---------- 0 · the relative wind: a symmetric Joukowski section at 4° in a 1 m/s stream (flow units) ----------
export const WIND = { eps: 0.1, alpha: 4 * Math.PI / 180, T: 12, per: 12 };
export const windFlow = () => makeFlow({ eps: WIND.eps, kappa: 0, alpha: WIND.alpha });
export const AIRSPEED = 60;          // m/s: the wing's speed through still air, and the wind's speed past the still wing

// ---------- 1 · the standard atmosphere: a climb from sea level to 20 km and back ----------
export const CLIMB = { T: 20, top: 20000 };
export const climbH = c => sweep(c, 0, CLIMB.top, CLIMB.T);
export const ALTS = [0, 5000, 11000, 15000];   // the table's rows
export const RHO_HALF = (() => { let a = 0, b = 11000; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (isa(m).rho > SL.rho / 2) a = m; else b = m; } return (a + b) / 2; })();   // ≈ 6.6 km

// ---------- 2 · dynamic pressure on a pitot-static tube, at sea level ----------
export const PITOT = { T: 16, vMin: 20, vMax: 80, rhoW: 1000 };   // speed swept 20–80 m/s; water in the manometer
export const pitotV = c => sweep(c, PITOT.vMin, PITOT.vMax, PITOT.T);
export const q = (rho, v) => 0.5 * rho * v * v;
export const qAt = v => q(SL.rho, v);
export const dhWater = qq => qq / (PITOT.rhoW * G0);            // the manometer's column difference, m
export const vFromQ = (qq, rho = SL.rho) => Math.sqrt(2 * qq / rho);
// the same q higher up needs a higher true airspeed: V_true = V_eq √(ρ₀/ρ)
export const EAS = 60;
export const tasFor = (eas, h) => eas * Math.sqrt(SL.rho / isa(h).rho);

// ---------- 3 · the speed of sound and Mach number: a jet at a steady 250 m/s through a climb to 15 km ----------
export const MACH = { V: 250, T: 20, top: 15000 };
export const machH = c => sweep(c, 0, MACH.top, MACH.T);
export const machAt = (v, h) => v / isa(h).a;

// ---------- 4 · the Reynolds number: a 1.5 m chord wing and its 1:10 model, both at 60 m/s at sea level ----------
export const RE = { V: 60, chord: 1.5, scale: 10, eps: 0.12, T: 12, per: 12 };
export const reynolds = (rho, v, L, mu) => rho * v * L / mu;
export const MU0 = sutherland(SL.T);
export const RE_FULL = reynolds(SL.rho, RE.V, RE.chord, MU0);
export const RE_MODEL = reynolds(SL.rho, RE.V, RE.chord / RE.scale, MU0);
export const V_MATCH = RE.V * RE.scale;                           // the model's speed for the same Re in the same air
export const M_MATCH = V_MATCH / isa(0).a;                        // …which is supersonic: a different flow altogether
export const P_MATCH = RE.scale;                                  // or air RE.scale times as dense (ρ ∝ p at fixed T): a pressurized tunnel
export const reFlow = () => makeFlow({ eps: RE.eps, kappa: 0.05, alpha: 3 * Math.PI / 180 });
