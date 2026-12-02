// Scattering and tunneling: every number the pages quote and the figure draws. Each scene reads one clock (seconds),
// looped by its own run. The figures work in units where ħ²/2m = 1 (so E = k²) or ħ = m = 1 (the free packet); the
// quoted examples are an electron's, in eV and nm, from ../qm.js.
import { HBAR, ME, MP, HB2M, kOf, stepR, barrierT, kappaOf, packet, packetWidth, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { clamp01, ease, phase, frac, smooth, sweep, packet, packetWidth, barrierT };
const TAU = Math.PI * 2;

// ---------- complex numbers, for the scattering states ----------
const cx = (re, im = 0) => [re, im];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cexp = (re, im) => { const m = Math.exp(re); return [m * Math.cos(im), m * Math.sin(im)]; };
const abs2 = a => a[0] * a[0] + a[1] * a[1];
// ψ(x, t) = ψ(x)e^(−iEt), and its real part
export const turn = (z, Et) => mul(z, [Math.cos(Et), -Math.sin(Et)]);

// ---------- 4.1 a free packet (ħ = m = 1): it moves at k₀ and spreads ----------
export const FREE = { run: 12, s: 0.8, k0: 2.4, x0: -3, t1: 6.0 };
export const freeT = c => FREE.t1 * clamp01((phase(c, FREE.run) - 0.6) / (FREE.run - 1.2));
export const freeU = c => phase(c, FREE.run) / FREE.run;
export const freeCenter = t => FREE.x0 + FREE.k0 * t;                     // group velocity ħk₀/m
export const freeCrest = t => FREE.x0 + FREE.k0 * t / 2;                  // a crest rides at the phase velocity, half that
// the electron examples
export const EL = { s: 0.1 };                                             // nm
export const EL_TSTAR = 2 * ME * (EL.s * 1e-9) ** 2 / HBAR;                // s: the width grows by √2 in this time
export const BALL = { m: 1e-3, s: 1e-6 };                                  // kg, m: a 1 g bead located to 1 μm
export const BALL_TSTAR = 2 * BALL.m * BALL.s ** 2 / HBAR;                 // s
export const YEAR = 3.156e7;

// ---------- 4.2 a step: E above it (some reflected) and E below it (all reflected, a tail inside) ----------
// units ħ²/2m = 1, step at x = 0 of height V0 = 2
export const STEP = { V0: 2, Ehi: 4, Elo: 1, run: 12 };
export function stepAbove(E = STEP.Ehi, V0 = STEP.V0) {
  const k1 = Math.sqrt(E), k2 = Math.sqrt(E - V0), r = (k1 - k2) / (k1 + k2), t = 2 * k1 / (k1 + k2);
  return { k1, k2, r, t, R: r * r, T: 1 - r * r, psi: x => (x < 0 ? add(cexp(0, k1 * x), mul(cx(r), cexp(0, -k1 * x))) : mul(cx(t), cexp(0, k2 * x))) };
}
export function stepBelow(E = STEP.Elo, V0 = STEP.V0) {
  const k = Math.sqrt(E), K = Math.sqrt(V0 - E), r = div(cx(k, -K), cx(k, K)), t = div(cx(2 * k), cx(k, K));
  return { k, K, r, t, R: abs2(r), psi: x => (x < 0 ? add(cexp(0, k * x), mul(r, cexp(0, -k * x))) : mul(t, cexp(-K * x, 0))) };
}
export const SA = stepAbove(), SB = stepBelow();
export const stepEt = (c, E) => TAU * Math.round(E) * phase(c, STEP.run) / STEP.run;   // E = 4 and 1: whole turns per run
// the electron examples
export const STEP_R = stepR(2, 1);                                          // E = 2V₀: R = ((1 − 1/√2)/(1 + 1/√2))²
export const STEP_DEPTH = 1 / kappaOf(2, 1);                                // nm, V₀ − E = 1 eV

// ---------- 4.3 a rectangular barrier (ħ²/2m = 1): height 2, E = 1, width sweeping ----------
export const BAR = { V0: 2, E: 1, aLo: 0.6, aHi: 2.0, run: 16 };
export const barA = c => sweep(c, BAR.aLo, BAR.aHi, BAR.run);
// solve for r, C, D, t by matching ψ and ψ′ at x = 0 and x = a
export function barrier(a, E = BAR.E, V0 = BAR.V0) {
  const k = Math.sqrt(E), K = Math.sqrt(V0 - E);
  // at 0: 1 + r = C + D;  ik(1 − r) = K(C − D). At a: Ce^(Ka) + De^(−Ka) = te^(ika);  K(Ce^(Ka) − De^(−Ka)) = ikte^(ika)
  // from the second pair: C = t e^(ika)(K + ik)e^(−Ka)/2K,  D = t e^(ika)(K − ik)e^(Ka)/2K
  const ea = cexp(0, k * a), Cn = mul(mul(ea, cx(K, k)), cx(Math.exp(-K * a) / (2 * K))), Dn = mul(mul(ea, cx(K, -k)), cx(Math.exp(K * a) / (2 * K)));
  // then 2 = (C + D) + (K/ik)(C − D), each ∝ t
  const sum = add(Cn, Dn), dif = sub(Cn, Dn), ratio = div(cx(K), cx(0, k));
  const t = div(cx(2), add(sum, mul(ratio, dif)));
  const C = mul(Cn, t), D = mul(Dn, t), r = sub(add(C, D), cx(1));
  return { k, K, t, r, T: abs2(t), R: abs2(r), psi: x => (x < 0 ? add(cexp(0, k * x), mul(r, cexp(0, -k * x))) : x < a ? add(mul(C, cexp(K * x, 0)), mul(D, cexp(-K * x, 0))) : mul(t, cexp(0, k * x))) };
}
export const barEt = c => TAU * 2 * phase(c, BAR.run) / BAR.run;            // E = 1: two turns a run
// the electron examples: 1 eV against a 2 eV barrier
export const EB = { E: 1, V0: 2 };
export const EB_K = kappaOf(EB.V0, EB.E);                                   // nm⁻¹
export const EB_T05 = barrierT(EB.E, EB.V0, 0.5), EB_T10 = barrierT(EB.E, EB.V0, 1.0);
export const EB_APPROX05 = 16 * EB.E * (EB.V0 - EB.E) / EB.V0 ** 2 * Math.exp(-2 * EB_K * 0.5);
// a proton in its place: κ grows by √(mₚ/mₑ); log₁₀ of e^(−2κa) for a = 0.5 nm
export const PROTON_LOG10 = -2 * EB_K * Math.sqrt(MP / ME) * 0.5 / Math.LN10;

// ---------- 4.4 the scanning tunneling microscope ----------
export const STM = { phi: 4.5, dd: 0.1, run: 16, atoms: 7 };                // eV; nm closer
export const STM_K = kappaOf(STM.phi, 0);                                   // nm⁻¹ for a barrier of height φ above E
export const STM_GAIN = Math.exp(2 * STM_K * STM.dd);                       // current ratio for 0.1 nm closer
export const stmX = c => sweep(c, -3, 3, STM.run);                          // the tip's place along the row (figure units)
export const surf = x => 0.28 * Math.cos(Math.PI * x) ** 8;                 // the surface's height under the tip: a bump per atom

// ---------- 4.5 alpha decay ----------
// alpha particle energies (MeV) and half-lives: polonium-212 and uranium-238 (NNDC, rounded)
export const PO = { E: 8.78, half: 3.0e-7 };                                // s
export const UR = { E: 4.20, half: 4.47e9 };                                // years
export const ALPHA_RATIO = UR.half * YEAR / PO.half;
export const ALPHA = { run: 14, R: 1.6 };                                   // figure: the nucleus's radius in figure units
// the figure's potential: a flat well inside R, a Coulomb barrier 1/r outside (relative)
export const alphaV = r => (r < ALPHA.R ? -1.2 : 6.0 * ALPHA.R / r / 2.2);
export const ALPHA_E = 1.35;                                                // the alpha's energy on the figure's scale
export const alphaEt = c => TAU * 3 * phase(c, ALPHA.run) / ALPHA.run;
