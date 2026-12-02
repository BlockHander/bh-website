// Pitch and melody model: every tune, note, letter and move the chapter shows, computed with AP Music Theory's rules
// (../theory.js). Pure functions, no three.js. Tunes are traditional (public domain), in C, notes in scientific pitch
// notation (middle C = C4).
import * as T from '../theory.js';
export { T };

// ---------- the clock: every scene loops on one run; 16 beats to a run ----------
export const RUN = 12;                            // seconds
export const STILL = 4.1;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const BEAT = RUN / 16;                     // 0.75 s: 80 beats a minute
export const BPM = 60 / BEAT;
const DUR = { q: 1, h: 2, w: 4 };
// a tune as [{ n, d, t, len }]: its notes with onsets in beats; which note sounds at beat time t
const tune = s => { let t = 0; return s.split(' ').map(tok => { const n = tok.slice(0, -1), d = tok.at(-1), o = { n, d, t, len: DUR[d] }; t += DUR[d]; return o; }); };
export const at = (tn, c) => { const t = frac(c / RUN) * 16; return tn.findIndex(o => t >= o.t && t < o.t + o.len); };
export const play = tn => tn.map(o => o.n + o.d).join(' ');
// how far one note is from another in steps of the scale (letters): + up, − down, 0 the same
export const move = (a, b) => T.parse(b).dia - T.parse(a).dia;
export const way = d => d > 0 ? 'up' : d < 0 ? 'down' : 'same';

// ---------- opener: “Twinkle, Twinkle, Little Star”, its first two lines ----------
export const TWINKLE = tune("C4q C4q G4q G4q A4q A4q G4h F4q F4q E4q E4q D4q D4q C4h");
export const TWINKLE_WORDS = ['Twin-', 'kle', 'twin-', 'kle', 'lit-', 'tle', 'star,', 'how', 'I', 'won-', 'der', 'what', 'you', 'are'];

// ---------- MU:Re7 high and low: a xylophone of eight bars, C4 to C5, struck up and back down ----------
export const BARS = T.scale('C4', 'major');                         // C D E F G A B C
export const STRIKES = [...BARS, ...BARS.slice().reverse()];        // 16 strikes, one a beat
export const strikeAt = c => Math.floor(frac(c / RUN) * 16);

// ---------- MU:Pr4 melody moves: “Mary Had a Little Lamb”, its first line ----------
export const MARY = tune("E4q D4q C4q D4q E4q E4q E4h D4q D4q D4h E4q G4q G4h");
export const MARY_WORDS = ['Ma-', 'ry', 'had', 'a', 'lit-', 'tle', 'lamb,', 'lit-', 'tle', 'lamb,', 'lit-', 'tle', 'lamb'];

// ---------- MU:Pr4 the treble staff: lines and spaces ----------
export const LINES = ['E4', 'G4', 'B4', 'D5', 'F5'];               // bottom to top: Every Good Boy Does Fine
export const SPACES = ['F4', 'A4', 'C5', 'E5'];                     // bottom to top: F A C E
export const WALK = [...LINES, ...SPACES];
export const walkAt = c => Math.floor(frac(c / RUN) * WALK.length);

// ---------- MU:Pr4 steps, skips and leaps, all from E4 ----------
export const MOVES = [['step', 'E4', 'F4'], ['skip', 'E4', 'G4'], ['leap', 'E4', 'C5']];
export const kindOf = (a, b) => { const d = Math.abs(move(a, b)); return d === 0 ? 'repeat' : d === 1 ? 'step' : d === 2 ? 'skip' : 'leap'; };
export const moveAt = c => { const x = frac(c / RUN) * MOVES.length; return { k: Math.floor(x), u: frac(x) }; };

// ---------- MU:Pr4 the scale: eight notes up from do to do ----------
export const SOLFA = ['do', 're', 'mi', 'fa', 'sol', 'la', 'ti', 'do'];
export const SCALE = BARS;
export const climbAt = c => { const k = Math.floor(frac(c / RUN) * 16); return k < 8 ? k : 15 - k; };
