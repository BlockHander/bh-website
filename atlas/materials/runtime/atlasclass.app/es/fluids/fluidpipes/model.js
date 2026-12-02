// Dimensional analysis and pipe flow: every number the chapter prints and every motion it draws. Pure functions,
// SI units, no three.js. Water at 20 °C: ρ 998 kg/m³, μ 1.002 × 10⁻³ Pa·s, ν 1.004 × 10⁻⁶ m²/s.
// SAE 30 oil at 20 °C: ρ 891 kg/m³, μ 0.29 Pa·s (as in Chapter 1). Roughness from Moody (1944) / White Table 6.1.

export const RUN = { reynolds: 14, pi: 10, model: 8, entrance: 10, poiseuille: 8, turbulent: 8, moody: 14, minor: 10 };
export const STILL = { reynolds: 0.62, pi: 0.5, model: 0.4, entrance: 0.5, poiseuille: 0.5, turbulent: 0.5, moody: 0.5, minor: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;

export const G = 9.81, RHO = 998, MU = 1.002e-3, NU = MU / RHO, GAMMA = RHO * G;
export const OIL = { rho: 891, mu: 0.29 };
export const area = D => Math.PI * D * D / 4;
export const Re = (V, D, nu = NU) => V * D / nu;

// ---------- the opener: Reynolds' dye experiment, a 2 cm glass pipe ----------
export const DYE = { D: 0.02, lam: 2100, turb: 4000 };
export const dyeRe = u => 800 * (6000 / 800) ** sweep(u);      // Re swept on a log scale, 800 … 6000
export const dyeV = re => re * NU / DYE.D;                      // the water speed for that Re, m/s
export const regime = re => re < DYE.lam ? 'laminar' : re < DYE.turb ? 'transitional' : 'turbulent';
export const mixing = re => smooth(DYE.lam, DYE.turb, re);      // 0 a clean streak … 1 fully mixed (the figure's)

// ---------- 6.1 Buckingham Pi: Δp in a pipe ----------
// Δp = f(D, ℓ, V, ρ, μ, ε): 7 variables, 3 dimensions (M, L, T) → 4 groups
export const PI = { vars: 7, dims: 3 };
export const piGroups = (p = PI) => p.vars - p.dims;

// ---------- 6.2 models: a 1:20 ship model at the same Froude number ----------
export const SHIP = { L: 100, V: 10, scale: 20 };
export const Fr = (V, L) => V / Math.sqrt(G * L);
export const modelL = (s = SHIP) => s.L / s.scale;
export const modelVFr = (s = SHIP) => s.V / Math.sqrt(s.scale);   // Froude matched
export const modelVRe = (s = SHIP) => s.V * s.scale;              // Reynolds matched, same water
export const waveL = V => 2 * Math.PI * V * V / G;                // deep-water wave that keeps pace: λ = 2πV²/g
export const shipRe = (s = SHIP) => Re(s.V, s.L);
export const modelRe = (s = SHIP) => Re(modelVFr(s), modelL(s));

// ---------- 6.3 the entrance region ----------
export const entLam = re => 0.06 * re;                           // ℓ_e/D, laminar
export const entTurb = re => 4.4 * re ** (1 / 6);                // ℓ_e/D, turbulent
export const ENT = { Re: 1000 };                                 // the figure: laminar, ℓ_e = 60 D (drawn shortened)

// ---------- 6.4 laminar flow: Hagen–Poiseuille ----------
export const POI = { D: 0.02, L: 10, V: 0.5 };                   // SAE 30 oil in a 2 cm tube, 10 m long
export const poiRe = (p = POI) => OIL.rho * p.V * p.D / OIL.mu;
export const poiQ = (p = POI) => area(p.D) * p.V;
export const poiDp = (p = POI) => 32 * OIL.mu * p.L * p.V / (p.D * p.D);   // = 128μℓQ/(πD⁴)
export const poiF = (p = POI) => 64 / poiRe(p);
export const poiHL = (p = POI) => poiF(p) * p.L / p.D * p.V * p.V / (2 * G);
export const uLam = (r, V = 1) => 2 * V * (1 - r * r);          // r as a fraction of the radius
export const poiVAt = u => POI.V * (0.4 + 0.6 * sweep(u));       // the figure's mean speed

// ---------- 6.5 turbulent flow: Darcy–Weisbach ----------
export const TURB = { D: 0.1, L: 100, V: 2, eps: 0.045e-3 };      // water in commercial steel
export const uTurb = (r, V = 1, n = 7) => V * (n + 1) * (2 * n + 1) / (2 * n * n) * (1 - r) ** (1 / n);   // 1/7 power law, same mean V
export function colebrook(re, rel) {                              // Darcy f from Colebrook, by fixed-point iteration
  if (re < 2300) return 64 / re;
  let x = 1 / Math.sqrt(haaland(re, rel));
  for (let i = 0; i < 40; i++) x = -2 * Math.log10(rel / 3.7 + 2.51 * x / re);
  return 1 / (x * x);
}
export const haaland = (re, rel) => (-1.8 * Math.log10((rel / 3.7) ** 1.11 + 6.9 / re)) ** -2;
export const turbRe = (t = TURB) => Re(t.V, t.D);
export const turbF = (t = TURB) => colebrook(turbRe(t), t.eps / t.D);
export const turbHL = (t = TURB) => turbF(t) * t.L / t.D * t.V * t.V / (2 * G);
export const turbDp = (t = TURB) => GAMMA * turbHL(t);

// ---------- 6.6 the Moody chart ----------
export const ROUGH = [["tubo estirado", 0.0015e-3], ["acero comercial", 0.045e-3], ["hierro fundido", 0.26e-3], ["concreto (0.3 a 3 mm)", 1.0e-3]];
export const MOODY_RELS = [0, 1e-4, 1e-3, 1e-2, 0.05];          // ε/D curves on the figure (0: smooth)
export const moodyRe = u => 10 ** (3.3 + 4.4 * smooth(0.05, 0.95, u));   // the cursor's Re, 2000 … 5 × 10⁷

// ---------- 6.7 minor losses: a pipe between two tanks ----------
export const MINOR = { D: 0.05, L: 20, V: 2, eps: 0.045e-3, K: [["entrada de aristas vivas", 0.5], ["codo de 90°", 0.3], ["codo de 90°", 0.3], ["válvula de compuerta, abierta", 0.15], ['exit', 1.0]] };
export const minorK = (m = MINOR) => m.K.reduce((a, [, k]) => a + k, 0);
export const minorVh = (m = MINOR) => m.V * m.V / (2 * G);
export const minorF = (m = MINOR) => colebrook(Re(m.V, m.D), m.eps / m.D);
export const minorMajor = (m = MINOR) => minorF(m) * m.L / m.D * minorVh(m);
export const minorMinor = (m = MINOR) => minorK(m) * minorVh(m);
export const minorTotal = (m = MINOR) => minorMajor(m) + minorMinor(m);
export const minorQ = (m = MINOR) => area(m.D) * m.V;
