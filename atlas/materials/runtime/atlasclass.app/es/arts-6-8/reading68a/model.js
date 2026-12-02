// Reading music: every note, count and name the pages quote and the figure draws, computed from the rules in
// ../theory.js (AP Music Theory's, copied in by the build). The standards are the National Core Arts Standards (2014),
// music: MU:Pr4.2 (analyze the structure of music selected for performance, reading standard notation) and MU:Cr2.1
// (use standard notation to document musical ideas). Tempo markings in beats per minute are examples; sources differ.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
export { T };
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { open: 16, staff: 18, values: 16, meter: 12, acc: 18, expr: 12 };
export const STILL = { open: 9.5, staff: 2.5, values: 9, meter: 0.4, acc: 3.5, expr: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the opener: C major up the staff and the keyboard ----------
export const C_SCALE = T.scale('C4', 'major');                         // C4 … C5
export const openAt = s => { const c = clk(s, 'open') % RUN.open, w = RUN.open / (2 * C_SCALE.length), k = Math.floor(c / w); return { k: k < C_SCALE.length ? k : -1, u: frac(c / w) }; };

// ---------- 5.1 the staff and its clefs ----------
export const LINES = { treble: ['E4', 'G4', 'B4', 'D5', 'F5'], bass: ['G2', 'B2', 'D3', 'F3', 'A3'] };
export const SPACES = { treble: ['F4', 'A4', 'C5', 'E5'], bass: ['A2', 'C3', 'E3', 'G3'] };
export const SAYINGS = { treble: ["Every Good Boy Does Fine", 'FACE'], bass: ["Good Boys Do Fine Always", "All Cows Eat Grass"] };
export const WALK = [...LINES.treble.map(n => ['treble', n, 'line']), ...SPACES.treble.map(n => ['treble', n, 'space']), ...LINES.bass.map(n => ['bass', n, 'line']), ...SPACES.bass.map(n => ['bass', n, 'space'])];
export const walkAt = s => cycle(s, 'staff', WALK.length);
export const letter = n => T.show(n, false);

// ---------- 5.2 note values, in beats when a quarter note gets the beat ----------
export const VALUES = [{ d: 'w', name: "redonda", beats: 4 }, { d: 'h', name: "blanca", beats: 2 }, { d: 'q', name: "negra", beats: 1 }, { d: 'e', name: "corchea", beats: 0.5 }];
export const count = v => VALUES[0].beats / v.beats;                    // how many fill a whole note: 1, 2, 4, 8
export const dotted = beats => beats * 1.5;
export const valueAt = s => cycle(s, 'values', VALUES.length);

// ---------- 5.3 meter: beats in a measure, the first one strong ----------
export const METERS = ['2/4', '3/4', '4/4'].map(ts => ({ ts, ...T.meter(ts) }));
export const BEATS_RUN = 12;                                            // beats in one run: whole measures of 2, 3 and 4
export const beatAt = s => { const b = Math.floor(U(s, 'meter') * BEATS_RUN); return { b, f: frac(U(s, 'meter') * BEATS_RUN) }; };
export const MEASURES = METERS.map(m => BEATS_RUN / m.beats);           // 6, 4, 3 measures in a run

// ---------- 5.4 accidentals and key signatures ----------
export const ACC = [['F4', "una F natural, sin alteración"], ['F#4', "un sostenido la sube un semitono"], ['F4', "un becuadro cancela el sostenido"], ['B4', "una B natural, sin alteración"], ['Bb4', "un bemol la baja un semitono"], ['B4', "un becuadro cancela el bemol"]];
export const accAt = s => cycle(s, 'acc', ACC.length);
export const semis = (a, b) => T.midi(b) - T.midi(a);
export const SIGS = ['G', 'F', 'D'];                                     // three key signatures shown
export const sigText = k => { const n = T.count(k), sg = T.signature(k).map(x => T.show(x + '4', false)); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}: ${sg.join(', ')}` : 'none'; };

// ---------- 5.5 tempo and dynamics ----------
export const TEMPOS = [['largo', "muy lento", 60], ['andante', "a paso de caminata", 90], ['allegro', 'fast', 120]];   // bpm: examples
export const beatsIn = bpm => bpm * RUN.expr / 60;                      // 12, 18, 24 beats in one run: whole numbers, so the loop closes
export const DYN = [['p', 'piano', 'soft'], ['mp', "mezzo piano", "medio suave"], ['mf', "mezzo forte", "medio fuerte"], ['f', 'forte', 'loud']];
// loudness of the figure's 8 notes: a crescendo then a decrescendo (heights, not decibels)
export const SWELL = [0.3, 0.45, 0.6, 0.8, 1, 0.75, 0.5, 0.3];
export const dynWord = h => h < 0.38 ? 'p' : h < 0.55 ? 'mp' : h < 0.78 ? 'mf' : 'f';
