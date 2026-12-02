// Pressure and fluid statics model: every number the chapter prints and every motion it draws. Pure functions,
// SI units, no three.js (the question bank imports this too). Water at 20 °C; gauge pressures unless marked absolute.

export const RUN = { wedge: 10, element: 12, paradox: 10, scales: 12, baro: 12, manometer: 12, inclined: 10, atmos: 14 };
export const STILL = { wedge: 0.3, element: 0.5, paradox: 0.5, scales: 0.3, baro: 0.5, manometer: 0.45, inclined: 0.5, atmos: 0.4 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;

export const G = 9.81, RHO_W = 998, GAMMA_W = RHO_W * G;   // 9790 N/m³
export const RHO_HG = 13550, GAMMA_HG = RHO_HG * G;        // mercury at 20 °C: 132 900 N/m³
export const P_ATM = 101325;                                // standard sea-level pressure, Pa (absolute)
export const PV_W = 2339;                                   // water's vapor pressure at 20 °C, Pa

// ---------- the opener: a wedge of still fluid. Whatever its angle, p on every face is the same. ----------
export const WEDGE = { p: 50000 };                          // the pressure at the point, Pa (illustrative)
export const wedgeAngle = u => (20 + 50 * sweep(u)) * Math.PI / 180;   // the slanted face's angle, 20° to 70°
// the forces on a wedge δx × δz × 1: p_s·δs·sinθ balances p_x·δz, p_s·δs·cosθ balances p_z·δx (weight → 0 as it shrinks)
export const wedgeForces = (th, dx = 1) => { const dz = dx * Math.tan(th), ds = Math.hypot(dx, dz), p = WEDGE.p;
  return { dx, dz, ds, Fx: p * dz, Fz: p * dx, Fs: p * ds, ps: Math.hypot(p * dz, p * dx) / ds }; };

// ---------- 2.1 the basic equation: a fluid element at depth h ----------
export const ELEM = { d: 0.1 };                             // a 10 cm cube of water
export const elemDepth = u => 1 + 3 * sweep(u);             // m below the surface, 1 to 4 m and back
export const pAtDepth = (h, gamma = GAMMA_W, p0 = 0) => p0 + gamma * h;
export const elemForces = h => { const d = ELEM.d, A = d * d, top = pAtDepth(h - d / 2) * A, bot = pAtDepth(h + d / 2) * A, W = GAMMA_W * d ** 3;
  return { top, bot, W, net: bot - top - W }; };

// ---------- 2.2 incompressible: p = γh. Three connected vessels, one water level ----------
export const VESSELS = { base: 0.15, h0: 0.8 };             // the level above the shared channel
export const vesselLevel = u => VESSELS.h0 + 0.2 * Math.sin(2 * Math.PI * u);
export const pBottom = h => GAMMA_W * h;

// ---------- 2.3 absolute, gauge and vacuum ----------
export const PT_A = 150000, PT_B = 60000;                   // two absolute pressures, Pa
export const gauge = pAbs => pAbs - P_ATM;                  // negative: a vacuum of −gauge
export const scaleAt = u => 20000 + 160000 * sweep(u);      // a moving reading, 20 to 180 kPa absolute

// ---------- 2.4 the barometer ----------
// p_atm = γh + p_vapor: mercury's vapor pressure (0.16 Pa at 20 °C) is negligible, water's is not.
export const baroHg = (p = P_ATM) => p / GAMMA_HG;          // 0.762 m at 20 °C (760 mm is the 0 °C standard)
export const baroW = (p = P_ATM) => (p - PV_W) / GAMMA_W;   // 10.11 m
export const weather = u => P_ATM + 3000 * Math.sin(2 * Math.PI * u);   // a high and a low passing over, ±3 kPa

// ---------- 2.5 a U-tube manometer: water in a pipe at A, mercury in the U ----------
// gauge: p_A + γ_w h₁ − γ_Hg h₂ = 0. h₁: A down to the left interface; h₂: left interface up to the right surface.
// Equal legs: the left level falls by x as the right rises by x, so h₂ = 2x and h₁ = H1 + x.
export const MANO = { H1: 0.3 };                            // A above the mercury when p_A makes it level, m
export const manoX = pA => (pA + GAMMA_W * MANO.H1) / (2 * GAMMA_HG - GAMMA_W);
export const manoPA = (h1, h2) => GAMMA_HG * h2 - GAMMA_W * h1;
export const pAAt = u => 10000 + 30000 * sweep(u);          // p_A from 10 to 40 kPa gauge
export const MANO_EX = { h1: 0.35, h2: 0.25 };              // the worked example, m

// ---------- 2.6 the inclined manometer ----------
export const INCL = { theta: 10 };                          // tube angle above horizontal, degrees; water in the tube
export const inclLength = dp => dp / (GAMMA_W * Math.sin(INCL.theta * Math.PI / 180));   // reading along the tube
export const inclDp = u => 200 * sweep(u);                  // Pa across it (a low-speed air duct)

// ---------- 2.7 the standard atmosphere (troposphere, 0–11 km) ----------
export const ATM = { T0: 288.15, beta: 0.0065, R: 287.05, g: 9.80665, rho0: 1.225 };
export const tAt = z => ATM.T0 - ATM.beta * z;              // K
export const EXP = ATM.g / (ATM.R * ATM.beta);              // 5.26
export const pStd = z => P_ATM * (1 - ATM.beta * z / ATM.T0) ** EXP;
export const rhoStd = z => pStd(z) / (ATM.R * tAt(z));
export const pIncomp = z => P_ATM - ATM.rho0 * ATM.g * z;   // if air had sea-level density all the way up
export const ZTOP = P_ATM / (ATM.rho0 * ATM.g);             // where that runs out: 8.4 km
export const pIsoT = (z, T = ATM.T0) => P_ATM * Math.exp(-ATM.g * z / (ATM.R * T));
export const altAt = u => 11000 * sweep(u);
