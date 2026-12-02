// Frequency response model: an RC low-pass and high-pass filter (1 kΩ, 100 nF: ω_c = 10 krad/s), their Bode plots,
// and a series RLC circuit (10 mH, 1 µF: ω₀ = 10 krad/s) as a resonant band-pass and band-stop filter with R = 20 Ω
// (Q = 5) or 100 Ω (Q = 1). Frequencies are often given relative to ω_c or ω₀. Every number printed comes from here.
// Pure functions.

export const RUN = 12, STILL = 3.0;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const dB = m => 20 * Math.log10(m);
const deg = r => r * 180 / Math.PI;

// ---------- the RC filters ----------
export const RC = { R: 1e3, C: 100e-9 };
export const WC = 1 / (RC.R * RC.C);                       // rad/s
export const FC = WC / (2 * Math.PI);                      // Hz
// u = ω/ω_c
export const lpMag = u => 1 / Math.sqrt(1 + u * u);
export const lpPh = u => -deg(Math.atan(u));
export const hpMag = u => u / Math.sqrt(1 + u * u);
export const hpPh = u => 90 - deg(Math.atan(u));
// the frequency sweeps two decades, ω_c/10 → 10ω_c and back: x = log₁₀(ω/ω_c)
export const lx = c => -1 + 2 * wave(c);
export const ux = c => 10 ** lx(c);

// the opener's scope: a 1 V sine at the swept frequency, and the low-pass output, against time in periods x
export const vin = x => Math.sin(2 * Math.PI * x);
export const vout = (x, u) => lpMag(u) * Math.sin(2 * Math.PI * x + lpPh(u) * Math.PI / 180);

// ---------- the series RLC: resonance ----------
export const RLC = { L: 10e-3, C: 1e-6, R: 20, R2: 100, V: 10 };
export const W0 = 1 / Math.sqrt(RLC.L * RLC.C);            // rad/s
export const F0 = W0 / (2 * Math.PI);
export const bw = R => R / RLC.L;                          // rad/s
export const Qof = R => W0 / bw(R);
export const Q = Qof(RLC.R), Q2 = Qof(RLC.R2);
// the half-power frequencies
export const w12 = R => { const b = bw(R) / 2; return [-b + Math.sqrt(b * b + W0 * W0), b + Math.sqrt(b * b + W0 * W0)]; };
// |Z| and the band-pass gain (output across R) at u = ω/ω₀
export const zMag = (R, u) => { const w = u * W0; return Math.hypot(R, w * RLC.L - 1 / (w * RLC.C)); };
export const bpMag = (R, u) => R / zMag(R, u);
export const bsMag = (R, u) => Math.abs(u * W0 * RLC.L - 1 / (u * W0 * RLC.C)) / zMag(R, u);   // output across L and C
export const iPk = (R, u) => RLC.V / zMag(R, u);           // A, for a V-volt peak source
export const VC_RES = RLC.V / RLC.R / (W0 * RLC.C);        // the capacitor's peak voltage at resonance: Q·V
// a linear sweep 0.5ω₀ → 1.5ω₀ and back
export const ur = c => 0.5 + wave(c);
