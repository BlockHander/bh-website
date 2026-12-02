// Harmony and voice leading IV, secondary function: every chord, note and spelling the pages quote and the figure draws,
// computed from the rules in ../theory.js (none typed twice). The SATB voicings are written out by hand and checked
// (problems/tonicization.check.mjs runs vlErrors on them and re-spells every chord). Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { open: 15, tonic: 12, ladder: 20, modul: 18, satb: 12, bass: 14, lt: 12, ltvl: 12, errors: 12 };
export const STILL = { open: 6.2, tonic: 6, ladder: 14.5, modul: 7, satb: 4.2, bass: 10.6, lt: 4, ltvl: 4.2, errors: 4.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal slots (chords, then rests): which slot, and how far through it
export const slot = (s, key, n) => { const u = U(s, key), k = Math.floor(u * n); return { k, u: frac(u * n), all: u }; };

export const KEY = 'C';                                                     // the figure's key
const SCALE = T.keyScale(KEY).slice(0, 7).map(n => T.name(n));
// a note outside the key (it needs an accidental in the score): the altered scale degree
export const chromatic = (n, k = KEY) => !T.keyScale(k).slice(0, 7).some(x => T.name(x) === T.name(n));
// a chord as one playable token: [C3 E4 G4 C5]h
export const tok = (notes, d = 'h') => `[${notes.join(' ')}]${d}`;
export const prog = (chords, d = 'h') => chords.map(c => tok(c, d)).join(' ');
// a numeral as HTML: 'V65/V' → V<sup>6</sup><sub>5</sub>/V, 'viio7/ii' → vii°<sup>7</sup>/ii
export function rn(num) {
  const [main, ...of] = num.split('/');
  const m = /^([b#]?)([ivIV]+|N)(o|ø|\+)?(7|65|43|42|64|6)?$/.exec(main);
  if (!m) return num;
  const figs = { '': '', 7: '<sup>7</sup>', 6: '<sup>6</sup>', 64: '<sup>6</sup><sub>4</sub>', 65: '<sup>6</sup><sub>5</sub>', 43: '<sup>4</sup><sub>3</sub>', 42: '<sup>4</sup><sub>2</sub>' }[m[4] ?? ''];
  return `${m[1] === 'b' ? '♭' : m[1] === '#' ? '♯' : ''}${m[2]}${m[3] === 'o' ? '°' : m[3] ?? ''}${figs}${of.length ? '/' + rn(of.join('/')) : ''}`;
}
// the role of a note in a secondary chord: the temporary leading tone (V's third, vii's root) or the chordal seventh
export function role(k, num, n) {
  if (!num.includes('/')) return null;
  const r = T.roman(k, num), i = r.names.indexOf(T.name(n)), lt = /^vii/.test(num) ? 0 : 1;
  return i === lt ? 'lt' : i === 3 ? 'seventh' : null;
}
export const sh = (n, oct = false) => T.show(n, oct);
export const spell = (k, num) => T.roman(k, num).names.map(n => sh(n + '4')).join('–');

// ---------- the opener: I IV V65/V V I in C, the bass rising F, F♯, G ----------
export const OPEN = { nums: ['I', 'IV', 'V65/V', 'V', 'I'],
  satb: [['C5', 'G4', 'E4', 'C3'], ['C5', 'A4', 'F4', 'F3'], ['C5', 'A4', 'D4', 'F#3'], ['B4', 'G4', 'D4', 'G3'], ['C5', 'G4', 'E4', 'C3']] };
export const OPEN_SLOTS = OPEN.nums.length + 1;                             // five chords, then a rest as long as one
export const openAt = s => slot(s, 'open', OPEN_SLOTS);

// ---------- 7.1 tonicization: C major for a moment hears G as its tonic ----------
export const TON = { key: KEY, target: 'V' };
export const TON_LOCAL = T.name(T.roman(KEY, TON.target).notes[0]);           // G: the temporary tonic
export const TON_SCALE = T.keyScale(TON_LOCAL);                              // G major: F♯ in place of F
export const TON_ALTER = (() => { const n = TON_SCALE.find(x => chromatic(x)); return { to: T.name(n), from: T.name(T.note({ ...T.parse(n), acc: 0 })) }; })();
// a phrase in G major, I IV V/V V, the soprano rising B C C♯ D (the page's score; its listening twin has C for C♯)
export const G_PHRASE = { key: 'G', nums: ['I', 'IV', 'V/V', 'V'], satb: [['B4', 'G4', 'D4', 'G2'], ['C5', 'G4', 'E4', 'C3'], ['C#5', 'A4', 'E4', 'A2'], ['D5', 'A4', 'F#4', 'D3']] };
export const tonicAt = s => { const u = U(s, 'tonic'); return { u, g: smooth(0.25, 0.4, u) * (1 - smooth(0.75, 0.9, u)) }; };

// ---------- 7.1 which chords can be tonicized, and their V7/x and vii°7/x (7.3) ----------
export const DIA_NUMS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viio'];
export const DIATONIC = DIA_NUMS.map((n, i) => ({ num: n, notes: T.diatonic(KEY, i + 1), q: T.roman(KEY, n).quality }));
export const TARGETS = DIA_NUMS.filter(n => { const q = T.roman(KEY, n).quality; return n !== 'I' && (q === 'M' || q === 'm'); });   // ii iii IV V vi
// keep a chord in the treble staff: an octave down if its root is above G4
const low = ns => T.parse(ns[0]).dia > T.parse('G4').dia ? ns.map(n => T.transpose(n, '-P8')) : ns;
export const LADDER = TARGETS.map(t => ({ t, tgt: T.roman(KEY, t), dom: T.roman(KEY, `V7/${t}`), lt: T.roman(KEY, `viio7/${t}`) }))
  .map(o => ({ ...o, domN: low(o.dom.notes), ltN: low(o.lt.notes), tgtN: o.tgt.notes }));
export const ladderAt = s => slot(s, 'ladder', LADDER.length);
// a table row: the key, the target and its secondary chords, spelled
export const MINOR = 'a';
export const minorTargets = k => ['III', 'iv', 'V', 'VI', 'VII'].filter(n => ['M', 'm'].includes(T.roman(k, n).quality));

// ---------- 7.1 tonicization and modulation, side by side ----------
// the first row tonicizes G and stays in C (it ends with a cadence in C); the second moves to G and confirms it with a
// cadence there (a perfect authentic cadence in G)
export const MODUL = {
  tonic: { nums: ['I', 'IV', 'V7/V', 'V', 'V7', 'I'], keys: Array(6).fill('C'), span: [2, 3] },
  modul: { nums: ['I', 'IV', 'V7/V', 'I', 'IV', 'V7', 'I'], keys: ['C', 'C', 'C', 'G', 'G', 'G', 'G'], span: [2, 6] },
};
// a numeral voiced for playing: its root an octave down in the bass, the chord in octave 4 above it
export const voiced = (k, num) => {
  const r = T.roman(k, num), d = 4 - T.parse(r.notes[0]).oct, at = (n, o) => T.note({ ...T.parse(n), oct: T.parse(n).oct + o });
  return [at(r.notes[0], d - 1), ...r.notes.map(n => at(n, d))];
};
export const MODUL_SLOTS = 8;
export const modulAt = s => slot(s, 'modul', MODUL_SLOTS);

// ---------- 7.2 part writing V7/V → V ----------
// a complete V7/V resolves to an incomplete V (root tripled), as V7 → I does
export const SATB72 = { nums: ['I', 'V7/V', 'V', 'I'], satb: [['C5', 'G4', 'E4', 'C3'], ['C5', 'F#4', 'A3', 'D3'], ['B4', 'G4', 'G3', 'G2'], ['C5', 'E4', 'G3', 'C3']] };
// ---------- 7.2 a soprano with ♯4̂ → 5̂ and a bass line under it ----------
export const BASS72 = { nums: ['I', 'V6', 'I', 'IV', 'V/V', 'V'], sop: ['E5', 'D5', 'C5', 'A4', 'F#4', 'G4'], bass: ['C3', 'B2', 'C3', 'F3', 'D3', 'G2'] };

// ---------- 7.3 vii°7/V and viiø7/V: a stack of minor thirds on the temporary leading tone ----------
export const LT = { o7: T.roman(KEY, 'viio7/V'), h7: T.roman(KEY, 'viiø7/V') };
export const ltAt = s => { const u = U(s, 'lt'); return { u, half: u >= 0.5, v: frac(u * 2) }; };
export const stackSemis = notes => notes.slice(1).map((n, i) => ((T.midi(n + '4') - T.midi(notes[i] + '4')) % 12 + 12) % 12);

// ---------- 7.4 part writing vii°7/V → V ----------
export const SATB74 = { nums: ['IV', 'viio7/V', 'V', 'I'], satb: [['C5', 'A4', 'F4', 'F3'], ['C5', 'A4', 'Eb4', 'F#3'], ['B4', 'G4', 'D4', 'G3'], ['C5', 'G4', 'E4', 'C3']] };
// the same resolution written wrongly: the seventh leaps up and the temporary leading tone falls
export const ERRORS = { nums: ['viio7/V', 'V'], right: [['C5', 'A4', 'Eb4', 'F#3'], ['B4', 'G4', 'D4', 'G3']], wrong: [['C5', 'A4', 'Eb4', 'F#3'], ['B4', 'G4', 'G4', 'D3']] };
export const VOICES = ['S', 'A', 'T', 'B'];
