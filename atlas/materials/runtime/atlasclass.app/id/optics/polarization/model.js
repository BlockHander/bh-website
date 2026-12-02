// Polarization: every number the pages quote and the figure draws. Each scene reads one clock through T(s, key), looped
// by its run.

export const frac = x => x - Math.floor(x);
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const RUN = { states: 16, malus: 16, brewster: 16, plate: 16, scatter: 16 };
export const STILL = { states: 4, malus: 3, brewster: 8, plate: 4, scatter: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const PERIOD = 2;                                                    // s for one wavelength to pass, drawn
const D = Math.PI / 180;

// ---------- 7.1 the states: E_y = cos ψ, E_z = cos(ψ − φ), equal amplitudes, φ turning once round ----------
export const phiOf = c => 2 * Math.PI * c / RUN.states;                    // 0 … 2π over the run, so the loop closes
export function stateName(phi) {
  const s = Math.sin(phi), co = Math.cos(phi);
  if (Math.abs(s) < 0.06) return co > 0 ? "linear, pada +45°" : "linear, pada −45°";
  if (Math.abs(co) < 0.06) return 'circular';
  return 'elliptical';
}

// ---------- 7.2 Malus’s law: I = I₀ cos² θ; unpolarized light loses half at the first polarizer ----------
export const malusAngle = c => sweep(c, 0, 90, RUN.malus);                 // degrees between the two axes
export const malus = th => Math.cos(th * D) ** 2;
export const THREE_POL = 0.5 * malus(45) * malus(45);                      // 0°, 45°, 90°: 1/8 of the unpolarized light

// ---------- 7.3 Brewster’s angle: tan θ_B = n₂/n₁; the Fresnel reflectances ----------
export const BR = { n1: 1.0, n2: 1.50, lo: 20, hi: 80 };
export const snellT = (th, n1 = BR.n1, n2 = BR.n2) => Math.asin(n1 * Math.sin(th * D) / n2) / D;
export function fresnel(th, n1 = BR.n1, n2 = BR.n2) {
  const i = th * D, t = Math.asin(n1 * Math.sin(i) / n2), ci = Math.cos(i), ct = Math.cos(t);
  const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n2 * ci - n1 * ct) / (n2 * ci + n1 * ct);
  return { Rs: rs * rs, Rp: rp * rp };
}
export const brewster = (n2 = BR.n2, n1 = BR.n1) => Math.atan(n2 / n1) / D;
export const TH_B = brewster();                                             // 56.3° for glass
export const TH_B_WATER = brewster(1.33);                                   // 53.1°
export const R0 = ((BR.n2 - BR.n1) / (BR.n2 + BR.n1)) ** 2;                // 4.0% at normal incidence
export const brTheta = c => sweep(c, BR.lo, BR.hi, RUN.brewster);

// ---------- 7.4 wave plates: retardance Γ = 2π Δn t / λ ----------
export const QZ = { no: 1.5443, ne: 1.5534, lam: 589.3 };                  // crystal quartz at the sodium D line
export const CC = { no: 1.6584, ne: 1.4864 };                               // calcite, same line
export const QUARTER = QZ.lam / (4 * (QZ.ne - QZ.no)) / 1000;              // µm: zero-order quarter-wave in quartz, 16.2
export const QUARTER_CALCITE = QZ.lam / (4 * Math.abs(CC.ne - CC.no)) / 1000;   // µm: 0.86, too thin to make
export const gammaOf = c => sweep(c, 0, Math.PI, RUN.plate);               // 0 → half-wave → 0
export const thickOf = g => g / (2 * Math.PI) * QZ.lam / (QZ.ne - QZ.no) / 1000;   // µm of quartz for retardance g

// ---------- 7.5 scattering: Rayleigh ∝ 1/λ⁴ ----------
export const SC = { lo: 400, hi: 700 };
export const rayleighRel = (lam, ref = 700) => (ref / lam) ** 4;
export const BLUE_RED = rayleighRel(450, 700);                              // 5.86
export const lamOf = c => sweep(c, SC.hi, SC.lo, RUN.scatter);
