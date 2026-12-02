// Waves and information model (NGSS 4-PS4-1 and 4-PS4-3; sound as vibration from 1-PS4-1 as background): every number
// the pages quote and the figure draws. Pure functions of the clock (seconds); each scene loops on RUN and everything
// that moves has a period that divides it. The figure's waves are made up; Morse code is International Morse (ITU-R M.1677).
export const RUN = 12;                            // seconds
export const STILL = 3.3;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

// ---------- opener, 5.1 and 5.2: a wave on water (made-up sizes, in meters) ----------
export const LAMBDA = 4;                          // wavelength: crest to crest
export const AMP = 0.6;                           // amplitude: from the calm level up to a crest
export const PERIOD = 2;                          // seconds between crests passing one spot (divides RUN)
export const SPEED = LAMBDA / PERIOD;             // 2 m/s: the wave moves one wavelength each period
export const CRESTS = RUN / PERIOD;               // crests that pass a spot in one run
export const height = (x, c, A = AMP) => A * Math.sin(2 * Math.PI * (x / LAMBDA - c / PERIOD));   // moves toward +x
export const crestX = (c, x0 = 0) => x0 + LAMBDA * frac(c / PERIOD + 0.25);                       // a crest, followed along
export const passed = c => Math.floor(U(c) * CRESTS);

// ---------- 5.3 bigger waves carry more energy ----------
export const SMALL = 0.3, BIG = 0.9;              // amplitudes of the two waves (m, made up); same wavelength
export const TIMES = BIG / SMALL;                 // 3

// ---------- 5.4 Morse code: SOS flashed by a lamp ----------
// International Morse: a dot is 1 unit on, a dash 3; 1 unit off inside a letter, 3 between letters, 7 between words
export const DASH = 3;                            // a dash lasts three dots
export const MORSE = { S: '...', O: '---', E: '.', T: '-', A: '.-', N: '-.', I: '..', M: '--', H: '....' };
export const WORD = 'SOS';
export const marks = WORD.split('').map(l => MORSE[l]);                          // ['...', '---', '...']
// the timeline: [start, length, letter index, mark index] for each flash, in units
export const FLASHES = (() => { const out = []; let t = 0;
  marks.forEach((m, li) => { m.split('').forEach((s, k) => { const len = s === '.' ? 1 : DASH; out.push([t, len, li, k]); t += len + 1; }); t += 2; });
  return { list: out, total: t + 7 - 3 }; })();   // the last letter's 3-unit gap becomes a 7-unit word gap
export const UNIT = RUN / FLASHES.total;          // seconds per unit, so the message repeats once a run
export const flashAt = c => { const t = U(c) * FLASHES.total; return FLASHES.list.findIndex(([s, l]) => t >= s && t < s + l); };   // -1 when dark
export const COUNT = marks.join('').length;       // 9 dots and dashes

// ---------- 5.5 a picture as 1s and 0s ----------
export const PIC = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];   // a heart, 7 by 6
export const COLS = PIC[0].length, ROWS = PIC.length, CELLS = COLS * ROWS;
export const ONES = PIC.join('').split('').filter(b => b === '1').length;               // 27
export const sent = c => U(c) > 0.95 ? 0 : Math.min(CELLS, Math.floor(CELLS * smooth(0.04, 0.8, U(c)) + 1e-9));   // squares received so far
