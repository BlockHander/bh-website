// Water waves: every number the pages quote and the figure draws. Linear (Airy) wave theory, small waves on water of
// depth h; g = 9.81 m/s². The waves are hypothetical, sized to show each idea (a 10 s ocean swell, a beach of slope
// 1 in 30); the tsunami speeds are √(gh) for the depths stated. Motions are drawn larger than they are, and the
// pages say by how much. Each scene reads one clock through T(s, key); reduced motion holds STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const G = 9.81;
const TAU = 2 * Math.PI;

// ---------- dispersion: ω² = gk tanh(kh) ----------
export const omegaOf = (k, h = Infinity) => Math.sqrt(G * k * (h === Infinity ? 1 : Math.tanh(k * h)));
// the wavenumber for a period T in depth h (fixed-point iteration from the deep-water guess; converges for every h)
export function kOf(T, h = Infinity) {
  const w = TAU / T; let k = w * w / G;
  if (h === Infinity) return k;
  for (let i = 0; i < 200; i++) k = (k + w * w / (G * Math.tanh(k * h))) / 2;
  return k;
}
export const lambdaOf = (T, h) => TAU / kOf(T, h);
export const celerity = (T, h) => lambdaOf(T, h) / T;
// group velocity: c_g = n c, n = ½(1 + 2kh / sinh 2kh): ½ in deep water, 1 in shallow
export const nOf = (k, h) => h === Infinity ? 0.5 : 0.5 * (1 + 2 * k * h / Math.sinh(2 * k * h));
export const groupOf = (T, h) => { const k = kOf(T, h); return nOf(k, h) * TAU / T / k; };
// the speed of a wave of length λ in depth h, for the dispersion board
export const cOfLambda = (L, h) => { const k = TAU / L; return omegaOf(k, h) / k; };
export const cDeep = L => Math.sqrt(G * L / TAU);
export const cShallow = h => Math.sqrt(G * h);

// ---------- 2.1 and 2.3 · a deep-water swell: T = 10 s, H = 3 m ----------
export const SWELL = { T: 10, H: 3 };
SWELL.a = SWELL.H / 2;
SWELL.k = kOf(SWELL.T); SWELL.L = TAU / SWELL.k; SWELL.w = TAU / SWELL.T;    // λ 156 m, c 15.6 m/s
SWELL.c = SWELL.L / SWELL.T; SWELL.steep = SWELL.H / SWELL.L;
SWELL.u = SWELL.a * SWELL.w;                                                  // a surface parcel's orbital speed, 0.94 m/s
export const decay = z => Math.exp(SWELL.k * z);                              // orbit size at depth −z, deep water
SWELL.half = decay(-SWELL.L / 2);                                             // 4.3% at half a wavelength down
export const DRAW = 8;                                                         // the swell's motion is drawn 8× larger

// ---------- 2.2 · the dispersion board: waves of every length on water 10 m deep ----------
export const DISP_H = 10;
export const DISP = { L: [0, 300], swell: celerity(SWELL.T, DISP_H), swellL: lambdaOf(SWELL.T, DISP_H) };   // the 10 s swell arriving here: λ 92.4 m, 9.24 m/s

// ---------- 2.4 · shallow water: a 20 s wave on a 4 m shelf; and tsunamis ----------
export const SHALLOW = { T: 20, h: 4, a: 0.3 };
SHALLOW.k = kOf(SHALLOW.T, SHALLOW.h); SHALLOW.L = TAU / SHALLOW.k; SHALLOW.c = SHALLOW.L / SHALLOW.T;
SHALLOW.ratio = SHALLOW.h / SHALLOW.L;                                         // under 1/20: shallow
SHALLOW.cs = cShallow(SHALLOW.h);
// orbit semi-axes at height z above the bed (0 … h): horizontal A, vertical B
export const ellipse = z => { const s = Math.sinh(SHALLOW.k * SHALLOW.h); return [SHALLOW.a * Math.cosh(SHALLOW.k * z) / s, SHALLOW.a * Math.sinh(SHALLOW.k * z) / s]; };
export const XDRAW = 6;                                                        // the shallow wave's sideways motion, 6× larger
export const TSUNAMI = [["mar abierto", 4000], ["plataforma continental", 100], ["cerca de la costa", 10]].map(([where, h]) => ({ where, h, c: cShallow(h), kmh: cShallow(h) * 3.6 }));

// ---------- 2.5 · group velocity: two deep-water waves whose frequencies are 20 and 21 times a beat frequency ----------
// (so the whole pattern repeats once a beat, and the loop closes)
export const GROUP = { dw: 0.0375, n: 20, speed: 8 };                          // shown 8× faster than real
GROUP.w1 = GROUP.n * GROUP.dw; GROUP.w2 = (GROUP.n + 1) * GROUP.dw;
GROUP.k1 = GROUP.w1 ** 2 / G; GROUP.k2 = GROUP.w2 ** 2 / G;
GROUP.L1 = TAU / GROUP.k1; GROUP.L2 = TAU / GROUP.k2;                          // 109.6 m and 99.4 m
GROUP.beat = TAU / GROUP.dw;                                                    // 167.6 s
GROUP.packet = TAU / (GROUP.k2 - GROUP.k1);                                     // one packet, crest to crest of the envelope
GROUP.c = (GROUP.w1 + GROUP.w2) / (GROUP.k1 + GROUP.k2);                        // the crests' speed (mean ω / mean k)
GROUP.cg = (GROUP.w2 - GROUP.w1) / (GROUP.k2 - GROUP.k1);                       // the envelope's speed, Δω/Δk
export const groupEta = (x, t) => 0.5 * (Math.cos(GROUP.k1 * x - GROUP.w1 * t) + Math.cos(GROUP.k2 * x - GROUP.w2 * t));
export const envelope = (x, t) => Math.abs(Math.cos(((GROUP.k2 - GROUP.k1) * x - (GROUP.w2 - GROUP.w1) * t) / 2));

// ---------- 2.6 · shoaling and breaking: an 8 s wave, 1 m high in 10 m of water, on a 1 in 30 beach ----------
export const SHOAL = { T: 8, H0: 1.0, h0: 10, slope: 1 / 30, gamma: 0.78, steepMax: 1 / 7 };
SHOAL.len = SHOAL.h0 / SHOAL.slope;                                            // 300 m to the shoreline
export const depthAt = x => Math.max(SHOAL.h0 - SHOAL.slope * x, 0);
// energy flux E·c_g is carried shoreward unchanged, so H ∝ 1/√c_g (the shoaling coefficient)
export const heightAt = h => SHOAL.H0 * Math.sqrt(groupOf(SHOAL.T, SHOAL.h0) / groupOf(SHOAL.T, h));
// breaking: the first depth (coming in) where H reaches γh (McCowan's 0.78)
{ let h = SHOAL.h0; while (h > 0.01 && heightAt(h) < SHOAL.gamma * h) h -= 0.001; SHOAL.hb = h; SHOAL.Hb = heightAt(h); SHOAL.xb = (SHOAL.h0 - h) / SHOAL.slope; }
SHOAL.L0 = lambdaOf(SHOAL.T, SHOAL.h0); SHOAL.Lb = lambdaOf(SHOAL.T, SHOAL.hb);
// the wave's phase at x: ∫ k dx, tabulated, so the crests bunch up as the water shoals
const NS = 600, PH = [0];
for (let i = 1; i <= NS; i++) { const x = SHOAL.len * (i - 0.5) / NS, h = Math.max(depthAt(x), 0.05); PH.push(PH[i - 1] + kOf(SHOAL.T, h) * SHOAL.len / NS); }
export const phaseAt = x => { const u = Math.min(Math.max(x / SHOAL.len, 0), 1) * NS, i = Math.min(Math.floor(u), NS - 1); return PH[i] + (PH[i + 1] - PH[i]) * (u - i); };
// the surface height: shoaling up to the break point; past it the broken bore keeps H = γh
export const shoalEta = (x, t) => { const h = depthAt(x), H = x < SHOAL.xb ? heightAt(Math.max(h, 0.05)) : SHOAL.gamma * h; return H / 2 * Math.cos(phaseAt(x) - TAU * t / SHOAL.T); };

// ---------- the scenes' loops (seconds) ----------
export const RUN = { orbits: SWELL.T, anatomy: SWELL.T * 2, disp: 16, shallow: SHALLOW.T, group: GROUP.beat / GROUP.speed, shoal: SHOAL.T * 2 };
export const STILL = { orbits: 2.5, anatomy: 3, disp: 6, shallow: 5, group: 4, shoal: 3 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const dispL = t => 20 + 260 * (1 - Math.cos(TAU * t / RUN.disp)) / 2;   // the dot's wavelength on the board
