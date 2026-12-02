// Bodies in water: every number the pages quote and the figure draws. Ships, models and foils are hypothetical, sized
// to show each idea. Sea water at 15 °C: ρ = 1025 kg/m³, ν = 1.1883 × 10⁻⁶ m²/s; fresh water (the towing tank) at
// 15 °C: ν = 1.1386 × 10⁻⁶ m²/s (ITTC tables). g = 9.81 m/s². Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const G = 9.81, RHO_SEA = 1025, NU_SEA = 1.1883e-6, NU_FRESH = 1.1386e-6, P_ATM = 101325, P_VAP = 2339;   // P_VAP: water at 20 °C, Pa
const TAU = 2 * Math.PI;

// ---------- 3.1 · the Kelvin wake: a boat at 5 m/s in deep water, seen from above in the boat's frame ----------
export const KELVIN = { V: 5 };
KELVIN.k0 = G / KELVIN.V ** 2;                                   // the transverse waves keep pace with the boat: c = V
KELVIN.L = TAU / KELVIN.k0;                                      // 16.0 m
KELVIN.half = Math.asin(1 / 3);                                  // the wedge's half-angle, 19.47°, at every speed
KELVIN.cusp = Math.atan(1 / Math.sqrt(2));                       // the wave direction along the cusp line, 35.26°
// crest n of the pattern: θ is the direction the wave travels (relative to the course), P = 2πn
export const crest = (n, th) => { const P = TAU * n / KELVIN.k0, c = Math.cos(th), s = Math.sin(th); return [-P * c * (1 + s * s), P * c * c * s]; };

// ---------- 3.2 · hull speed: the boat's own wave as long as the boat ----------
export const HULL = { L: 10 };
export const waveLen = V => TAU * V * V / G;                     // a wave keeping pace with the hull
HULL.Vh = Math.sqrt(G * HULL.L / TAU);                           // 3.95 m/s
HULL.kn = HULL.Vh / 0.514444;                                    // 7.68 knots (1 knot = 0.514444 m/s)
HULL.Fn = HULL.Vh / Math.sqrt(G * HULL.L);                       // 1/√(2π) = 0.399
HULL.ft = HULL.L / 0.3048;                                       // the sailors' rule: 1.34 √(L in feet) knots
HULL.rule = 1.34 * Math.sqrt(HULL.ft);
export const froudeN = (V, L = HULL.L) => V / Math.sqrt(G * L);
export const hullV = t => HULL.Vh * (0.6 + 0.65 * (1 - Math.cos(TAU * t / 16)) / 2);   // 0.6 … 1.25 hull speed

// ---------- 3.3 · friction resistance: the ITTC 1957 line ----------
export const SHIP = { L: 10, S: 25, V: 3 };                      // wetted surface S, m²
export const reynolds = (V, L, nu = NU_SEA) => V * L / nu;
export const ittc = Re => 0.075 / (Math.log10(Re) - 2) ** 2;
export const friction = (V, L = SHIP.L, S = SHIP.S, nu = NU_SEA, rho = RHO_SEA) => 0.5 * rho * V * V * S * ittc(reynolds(V, L, nu));
SHIP.Re = reynolds(SHIP.V, SHIP.L); SHIP.CF = ittc(SHIP.Re); SHIP.RF = friction(SHIP.V);   // 2.52 × 10⁷, 0.00257, 296 N
SHIP.PF = SHIP.RF * SHIP.V;                                      // the power to overcome it, W
export const resistV = t => 0.3 + 5.4 * (1 - Math.cos(TAU * t / 16)) / 2;

// ---------- 3.4 · model tests: Froude scaling at 1 : 25 ----------
export const MODEL = { scale: 25 };
MODEL.L = SHIP.L / MODEL.scale;                                  // 0.40 m
MODEL.V = SHIP.V / Math.sqrt(MODEL.scale);                       // the same Froude number: 0.60 m/s
MODEL.Fn = froudeN(MODEL.V, MODEL.L); MODEL.FnShip = froudeN(SHIP.V, SHIP.L);
MODEL.Re = reynolds(MODEL.V, MODEL.L, NU_FRESH);                 // 2.1 × 10⁵
MODEL.reRatio = SHIP.Re / MODEL.Re;
MODEL.Lw = waveLen(SHIP.V); MODEL.Lwm = waveLen(MODEL.V);        // 5.76 m and 0.23 m: the same wave, 25 times smaller
MODEL.force = MODEL.scale ** 3;                                  // wave-making force scales as the displacement: 15 625
MODEL.CFm = ittc(MODEL.Re);                                      // the model's skin friction coefficient is larger

// ---------- 3.5 · cavitation: a propeller blade's section ----------
export const cavitation = (p, V, pv = P_VAP, rho = RHO_SEA) => (p - pv) / (0.5 * rho * V * V);
export const PROP = { depth: 3, V: 25 };                         // the blade tip, 3 m down, meeting water at 25 m/s
PROP.p = P_ATM + RHO_SEA * G * PROP.depth;                       // 131.5 kPa
PROP.sigma = cavitation(PROP.p, PROP.V);                         // 0.403
// an illustrative pressure distribution on the section's suction side (−Cp against chord fraction): a peak of 1.0
// near the leading edge. Cavitation starts where −Cp passes σ.
export const minusCp = s => 1.0 * Math.exp(-(((s - 0.15) / 0.13) ** 2)) + 0.3 * (1 - s) * smooth(s / 0.08);
export const CP_PEAK = Math.max(...Array.from({ length: 1001 }, (_, i) => minusCp(i / 1000)));
export const sigmaAt = t => 0.95 + 0.6 * Math.cos(TAU * t / 16);   // 0.35 … 1.55, as the blade speeds up and slows
export const cavBand = sigma => { const a = []; for (let i = 0; i <= 400; i++) if (minusCp(i / 400) > sigma) a.push(i / 400); return a.length ? [a[0], a.at(-1)] : null; };
// the inception speed at the tip: −Cp_min = σ
PROP.Vi = Math.sqrt((PROP.p - P_VAP) / (0.5 * RHO_SEA * CP_PEAK));

export const RUN = { wake: 92 / KELVIN.V, hull: 16, resist: 16, scale: 8, cav: 16 };   // wake: the water crosses the 92 m board once
export const STILL = { wake: 2, hull: 8, resist: 6, scale: 2, cav: 7 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
