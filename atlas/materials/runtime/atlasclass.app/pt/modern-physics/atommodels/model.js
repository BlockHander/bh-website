// The atom: every number the pages quote and the figure draws. Pure functions; each scene reads one clock (seconds),
// looped by its own run. Constants are CODATA values, rounded; ke² = 1.440 MeV·fm, hc = 1239.84 eV·nm.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const HC = 1239.84, KE2 = 1.440, RH = 1.097e7, E1 = 13.6, A0 = 0.0529;   // eV·nm, MeV·fm, 1/m, eV, nm

// ---------- 5.1 Rutherford scattering ----------
export const RU = { run: 12, K: 7.7, Z: 79, R: 1.2 * 197 ** (1 / 3) };            // α energy MeV, gold
export const D_HEAD = KE2 * 2 * RU.Z / RU.K;                                      // head-on closest approach, 29.5 fm
export const theta = b => 2 * Math.atan(D_HEAD / (2 * b));                        // deflection for impact parameter b (fm)
export const bOf = th => D_HEAD / 2 / Math.tan(th / 2);
export const ruU = c => phase(c, RU.run);
// trajectories in the plane, in units of d (the head-on distance); repulsion a = (v0² d / 2) r̂ / r² with v0 = 1
export function path(b, { x0 = -9, T = 18, n = 360, sub = 8 } = {}) {
  const f = ([x, y, vx, vy]) => { const r = Math.hypot(x, y), k = 0.5 / (r * r * r); return [vx, vy, k * x, k * y]; };
  const step = (s, h) => {                               // classical RK4 on (x, y, vx, vy)
    const k1 = f(s), k2 = f(s.map((v, i) => v + h / 2 * k1[i])), k3 = f(s.map((v, i) => v + h / 2 * k2[i])), k4 = f(s.map((v, i) => v + h * k3[i]));
    return s.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  };
  let s = [x0, b, 1, 0]; const out = [], h = T / n / sub;
  for (let i = 0; i <= n; i++) { out.push([s[0], s[1]]); for (let k = 0; k < sub; k++) s = step(s, h); }
  return out;
}
export const IMPACTS = [-3.2, -1.6, -0.8, -0.35, -0.08, 0.02, 0.18, 0.5, 1.1, 2.4];
export const EX1_B90 = bOf(Math.PI / 2);                                          // impact parameter for 90°, d/2

// ---------- 5.2 line spectra ----------
export const lineNm = (lo, hi) => 1e9 / (RH * (1 / lo ** 2 - 1 / hi ** 2));
export const SERIES = [
  { name: "Lyman", lo: 1, range: [85, 130], ns: [2, 3, 4, 5, 6, 7], where: 'ultraviolet' },
  { name: "Balmer", lo: 2, range: [350, 680], ns: [3, 4, 5, 6, 7, 8], where: 'visible' },
  { name: "Paschen", lo: 3, range: [800, 1900], ns: [4, 5, 6, 7, 8, 9], where: 'infrared' },
];
export const SP = { run: 12 };
export const spIndex = c => Math.floor(phase(c, SP.run) / SP.run * 6);
export const HALPHA = lineNm(2, 3);                                               // 656.3 nm
export const BALMER_LIMIT = 1e9 / (RH / 4);                                       // 364.6 nm

// ---------- 5.3 Bohr ----------
export const BO = { run: 10, jump: 4.5 };
export const boU = c => phase(c, BO.run);
export const En = n => -E1 / (n * n);
export const rn = n => n * n * A0;
export const EX3_E = En(3) - En(2);                                               // 1.89 eV
export const EX3_L = HC / EX3_E;                                                  // 656 nm
export const V1 = 2.19e6;                                                         // m/s, αc

// ---------- 5.4 Franck–Hertz ----------
export const FH = { run: 20, vmax: 20, ex: 4.9, line: 253.7 };
export const fhV = c => sweep(c, 0.4, FH.vmax, FH.run);
export const current = V => { const s = frac(V / FH.ex); return (0.12 + 0.045 * V) * (0.3 + 0.7 * s * s) * clamp01(V / 1.2); };
export const FH_L = HC / FH.ex;                                                   // 253 nm

// ---------- 5.5 de Broglie and Davisson–Germer ----------
export const DB = { run: 12 };
export const dbN = c => 3 + Math.floor(phase(c, DB.run * 3) / DB.run);           // 3, 4, 5 in turn
export const lamV = V => 1.2264 / Math.sqrt(V);                                   // nm, an electron through V volts
export const DG = { V: 54, d: 0.215, th: 50 };
export const DG_L = lamV(DG.V);                                                   // 0.167 nm
export const DG_LX = DG.d * Math.sin(DG.th * Math.PI / 180);                      // 0.165 nm, measured
export const lobe = th => 0.55 + 1.5 * Math.exp(-(((th - DG.th) / 14) ** 2));     // the scattered intensity, drawn
