// Elements and principles of design: every number the pages quote and the figure draws. The standards are the National
// Core Arts Standards (2014), visual arts: VA:Cr2 (organize and develop artistic ideas and work: a student chooses and
// arranges elements on purpose) and VA:Re7 (perceive and analyze artistic work: name what a viewer sees and why).
// The lists of elements and principles are the ones middle school art books share; books differ on a few names.
// The 7½-heads figure is the guideline drawing books teach for an adult (real people run about 7 to 8 heads).
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export { frac, smooth, lerp } from '../arts.js';
import { frac, smooth } from '../arts.js';

export const RUN = { open: 14, emph: 18, unity: 12, contrast: 14, balance: 16, prop: 16 };
export const STILL = { open: 9.5, emph: 2.5, unity: 6, contrast: 1, balance: 12, prop: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the opener: seven elements, the parts every artwork is made of ----------
export const ELEMENTS = [
  ['line', "tanda yang bergerak dari satu titik ke titik lain"], ['shape', "kawasan rata dengan garis luar: dua dimensi"],
  ['form', "bentuk yang mempunyai kedalaman: tiga dimensi"], ['value', "betapa cerah atau gelapnya sesuatu"],
  ['color', "rupa cahaya yang dipantulkan dari permukaan: merah, biru, kuning"], ['texture', "bagaimana permukaan terasa, atau kelihatan seperti bagaimana ia akan terasa"],
  ['space', "kawasan di sekeliling, di antara dan di dalam benda"],
];
export const PRINCIPLES = [
  ['emphasis', "apa yang mata lihat dahulu"], ['unity', "bahagian-bahagiannya kelihatan seperti serasi bersama"], ['variety', "perbezaan yang menjadikannya menarik"],
  ['contrast', "perbezaan yang kuat diletakkan bersebelahan"], ['balance', "berat visual diagihkan supaya tiada yang terasa berat sebelah"],
  ['proportion', "saiz bahagian berbanding antara satu sama lain dan keseluruhan"], ["corak dan irama", "bahagian berulang, dan rentak yang dihasilkannya"],
  ['movement', "laluan yang diikuti mata"],
];

// ---------- 1.1 emphasis: a 5 × 5 grid, one disc made the focal point three ways ----------
export const GRID = 5, CELLS = GRID * GRID;
export const FOCAL = { row: 1, col: 3 };                            // off center, about a third of the way in
export const WAYS = [['color', "ia satu-satunya yang merah"], ['size', "ia jauh lebih besar"], ['isolation', "ia berasingan daripada kumpulan"]];
export const SIZE_X = 1.9;                                           // the big disc's scale
export const emphAt = s => cycle(s, 'emph', WAYS.length);

// ---------- 1.2 unity and variety: one motif, repeated, then varied ----------
export const MOTIFS = 6;
// u in 0..1: 0 all alike (unity), 1 most varied; the figure sweeps there and back
export const sweep = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
export const VARY = [{ s: 1, r: 0 }, { s: 0.7, r: 0.4 }, { s: 1.25, r: 0 }, { s: 0.85, r: 0.78 }, { s: 1.1, r: 0.2 }, { s: 0.65, r: 0 }];

// ---------- 1.3 contrast: a dark square on a ground whose value steps from white to black ----------
export const STEPS = 7;                                              // a 7-step value scale: 0 white … 6 black
export const FIG_STEP = 6;                                           // the square: black
export const groundAt = s => { const u = U(s, 'contrast'), k = Math.round((STEPS - 1) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u))); return k; };
export const contrastOf = (a, b) => Math.abs(a - b);                 // steps apart on the scale
export const inkOf = k => k / (STEPS - 1);                           // how much ink film covers a step's tile

// ---------- 1.4 balance: a seesaw of visual weight ----------
// symmetrical: two equal shapes the same distance out. Asymmetrical: a big light shape near the middle balances a
// small dark one far out, as weight × distance does on a seesaw (the figure's weights are a picture of the idea)
export const SYM = { w: 2, d: 2.5 };
export const ASYM = { big: { w: 2, d: 1.5 }, small: { w: 1, d: 3 } };
export const torque = ({ w, d }) => w * d;
export const balanceAt = s => { const u = U(s, 'balance'); return smooth(0.3, 0.45, u) * (1 - smooth(0.85, 0.98, u)); };   // 0 symmetrical → 1 asymmetrical

// ---------- 1.5 proportion: the figure is about 7½ heads tall ----------
export const HEADS = 7.5;
export const HEAD = 1.0;                                             // the figure's head height, in world units
export const EYES = 0.5;                                             // the eyes sit about halfway down the head
export const headsAt = s => { const u = U(s, 'prop'); return Math.min(HEADS, Math.floor(u * 1.25 * (HEADS + 0.5) * 2) / 2); };   // counts up by halves, holds, starts again
