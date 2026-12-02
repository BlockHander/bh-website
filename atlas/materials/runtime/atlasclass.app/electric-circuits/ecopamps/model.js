// Operational amplifiers model: the op amp's transfer curve, the ideal-op-amp circuits solved with net.js's nullor
// (an ideal op amp: v+ = v−, no input current), a 3-bit summing converter, and clipping at the supply rails.
// Every number printed comes from here. Pure functions.
import { solve } from '../net.js';

export const RUN = 12, STILL = 2.2;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * wave(c, p);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const flowPhase = (c, k) => frac(c / RUN * k);

// ---------- 5.1 the op amp itself: open-loop gain and the rails ----------
export const A_OL = 2e5;                                   // V/V, a typical general-purpose op amp
export const VCC = 12;                                     // ±12 V supplies; the output can't go past them (ideal rails)
export const vOut = vd => clamp(A_OL * vd, -VCC, VCC);
export const VD_LIN = VCC / A_OL;                          // the input range where it is linear: ±60 µV
export const vd1 = c => sweep(c, -120e-6, 120e-6);

// ---------- 5.3 inverting amplifier: Rs = 1 kΩ, Rf = 5 kΩ ----------
export const INV = { Rs: 1, Rf: 5 };                       // kΩ
const SI = solve([{ k: 'V', p: 1, m: 0, V: 1, id: 's' }, { k: 'R', a: 1, b: 2, R: INV.Rs }, { k: 'R', a: 2, b: 3, R: INV.Rf }, { k: 'O', p: 0, m: 2, out: 3, id: 'o' }]);
export const G_INV = SI.vr(3);                             // the output for 1 V in
export const IN_AMP = 1, FREQ = 0.5;                       // a 1 V, 0.5 Hz input for the figure (six periods per run)
export const vsT = t => IN_AMP * Math.sin(2 * Math.PI * FREQ * t);
export const R_IN_INV = INV.Rs;                            // the source sees Rs: the − input is a virtual ground

// ---------- 5.4 summing amplifier: a 3-bit converter, inputs 0 or 1 V through 40, 20 and 10 kΩ, Rf = 10 kΩ ----------
export const SUM = { R: [40, 20, 10], Rf: 10, V: 1 };      // R for bits 0, 1, 2 (least significant first)
export const W = SUM.R.map(R => SUM.Rf / R);               // each bit's weight: 0.25, 0.5, 1
export const sumOut = bits => {
  const els = [{ k: 'R', a: 4, b: 5, R: SUM.Rf }, { k: 'O', p: 0, m: 4, out: 5, id: 'o' }];
  bits.forEach((b, k) => els.push({ k: 'V', p: k + 1, m: 0, V: b * SUM.V, id: `b${k}` }, { k: 'R', a: k + 1, b: 4, R: SUM.R[k] }));
  return solve(els).vr(5);
};
export const bitsOf = n => [n & 1, (n >> 1) & 1, (n >> 2) & 1];
export const CODES = Array.from({ length: 8 }, (_, n) => sumOut(bitsOf(n)));
export const code = c => Math.floor(U(c) * 8) % 8;         // eight codes per run, 1.5 s each
export const EX4 = 5;                                      // the code worked in the text: 101

// ---------- 5.5 non-inverting amplifier: Rs = 1 kΩ to ground, Rf = 3 kΩ ----------
export const NON = { Rs: 1, Rf: 3 };
const SN = solve([{ k: 'V', p: 1, m: 0, V: 1, id: 's' }, { k: 'R', a: 2, b: 0, R: NON.Rs }, { k: 'R', a: 2, b: 3, R: NON.Rf }, { k: 'O', p: 1, m: 2, out: 3, id: 'o' }]);
export const G_NON = SN.vr(3);
export const NON_IN = 0.8;                                 // V, amplitude in the figure

// ---------- 5.6 difference amplifier: R1 = R3 = 10 kΩ, R2 = R4 = 50 kΩ ----------
export const DIF = { R1: 10, R2: 50, R3: 10, R4: 50, v1: 1.2, v2: 1.3 };
export const difOut = (v1, v2, d = DIF) => solve([{ k: 'V', p: 1, m: 0, V: v1, id: 'a' }, { k: 'V', p: 2, m: 0, V: v2, id: 'b' }, { k: 'R', a: 1, b: 3, R: d.R1 }, { k: 'R', a: 3, b: 5, R: d.R2 },
  { k: 'R', a: 2, b: 4, R: d.R3 }, { k: 'R', a: 4, b: 0, R: d.R4 }, { k: 'O', p: 4, m: 3, out: 5, id: 'o' }]).vr(5);
export const DIF_OUT = difOut(DIF.v1, DIF.v2);
export const DIF_CM = difOut(5, 5);                        // a common-mode input of 5 V on both
// the inputs in the figure: a 0.1 V difference riding on a common-mode level that swings 1 → 3 V
export const cm6 = c => sweep(c, 1, 3);
export const dd6 = c => 0.1 * Math.sin(2 * Math.PI * c * 3 / RUN);

// ---------- 5.7 saturation and finite gain: the inverting amplifier of 5.3 on ±12 V rails ----------
export const amp7 = c => sweep(c, 1, 3.6);                 // input amplitude grows from 1 V to 3.6 V and back
export const CLIP_AT = VCC / Math.abs(G_INV);              // input amplitude where clipping starts: 2.4 V
export const out7 = (t, a) => clamp(G_INV * a * Math.sin(2 * Math.PI * FREQ * t), -VCC, VCC);
// with finite open-loop gain A the inverting gain is −(Rf/Rs)/(1 + (1 + Rf/Rs)/A)
export const gFinite = A => -(INV.Rf / INV.Rs) / (1 + (1 + INV.Rf / INV.Rs) / A);
export const AS7 = [100, 1e3, 1e4, A_OL];
