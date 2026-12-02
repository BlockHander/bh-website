// Color theory: every hue, scheme and count the pages quote and the figure draws. The standards are the National Core
// Arts Standards (2014), visual arts: VA:Cr2 (organize and develop work: choosing colors on purpose) and VA:Re7
// (perceive and analyze: naming how color shapes what a viewer feels). The wheel is the painter's twelve-hue wheel
// (primaries red, yellow and blue: the one taught in middle school art; light mixes by another rule, red, green and
// blue). Every segment is painted in its own hue (engine/colors.js HUES, named as HUES here). Each scene reads one
// clock (seconds); with reduced motion each holds its still.
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { open: 24, mix: 18, value: 14, schemes: 25, temp: 12 };
export const STILL = { open: 2, mix: 4.5, value: 3.5, schemes: 2.5, temp: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const sweep = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);

// ---------- the wheel: twelve hues, red at the top, going clockwise ----------
export const HUES = ['red', 'red-orange', 'orange', 'yellow-orange', 'yellow', 'yellow-green', 'green', 'blue-green', 'blue', 'blue-violet', 'violet', 'red-violet'];
export const N = HUES.length;
export const RED = 0, YELLOW = 4, BLUE = 8;
export const PRIMARY = [RED, YELLOW, BLUE];
export const SECONDARY = [2, 6, 10];                                   // orange, green, violet: halfway between two primaries
export const TERTIARY = [1, 3, 5, 7, 9, 11];                           // a primary and its neighbouring secondary
export const kind = i => PRIMARY.includes(i) ? 'primary' : SECONDARY.includes(i) ? 'secondary' : 'tertiary';
export const angleOf = i => Math.PI / 2 - i * 2 * Math.PI / N;         // red at 12 o'clock, clockwise
export const at = i => ((i % N) + N) % N;
// a secondary is the mix of the two primaries beside it: 2 = 0 + 4, 6 = 4 + 8, 10 = 8 + 0
export const MIXES = SECONDARY.map(i => [at(i - 2), at(i + 2), i]);
export const mixAt = s => cycle(s, 'mix', MIXES.length);

// ---------- value: tints, shades and tones of one hue ----------
export const LEVELS = [0.25, 0.5, 0.75];                               // how much white (tint), black (shade) or grey (tone) is added
// the hues from lightest to darkest value on the painter's wheel: yellow is the lightest, violet the darkest
export const LIGHTEST = YELLOW, DARKEST = 10;
export const valueAt = s => cycle(s, 'value', 3);                       // 0 tints, 1 shades, 2 tones
export const VALUE_KINDS = [['tint', 'white'], ['shade', 'black'], ['tone', 'grey']];

// ---------- schemes, each picked from a base hue ----------
export const SCHEMES = [
  ['monochromatic', "satu rona, dengan tint dan shade-nya", b => [b]],
  ['complementary', "dua rona yang saling berseberangan", b => [b, at(b + 6)]],
  ['analogous', "tiga rona bertetangga atau lebih pada roda", b => [at(b - 1), b, at(b + 1)]],
  ['triadic', "tiga rona dengan jarak yang sama", b => [b, at(b + 4), at(b + 8)]],
  ['split-complementary', "sebuah rona dan dua rona di samping komplemennya", b => [b, at(b + 5), at(b + 7)]],
];
export const BASE = RED;
export const schemeAt = s => cycle(s, 'schemes', SCHEMES.length);
export const complement = i => at(i + 6);

// ---------- warm and cool ----------
export const WARM = [0, 1, 2, 3, 4];                                   // red to yellow
export const COOL = [6, 7, 8, 9, 10];                                  // green to violet
export const temp = i => WARM.includes(i) ? 'warm' : COOL.includes(i) ? 'cool' : "di antaranya";
