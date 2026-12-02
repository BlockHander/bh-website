// Scales, intervals and chords: every note, step and count the pages quote and the figure draws, computed from the
// rules in ../theory.js (AP Music Theory's, copied in by the build), none typed twice. The standards are the National
// Core Arts Standards (2014), music: MU:Cr2.1 (organize musical ideas: scales and chords to build melodies and
// harmonies) and MU:Pr4.2 (analyze the structure of music: the tonality and harmony of a piece).
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
export { T };
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { scale: 16, gmaj: 16, minor: 16, ivl: 21, triad: 18, prim: 12 };
export const STILL = { scale: 15, gmaj: 13.5, minor: 15, ivl: 7.5, triad: 1.5, prim: 4.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

export const semis = (a, b) => T.midi(b) - T.midi(a);
export const steps = sc => sc.slice(1).map((n, i) => semis(sc[i], n) === 1 ? 'H' : 'W');
export const sh = n => T.show(n, false);
// a scale climbing one note at a time, then holding: which note is sounding
export const climb = (s, key, sc) => { const c = clk(s, key) % RUN[key], w = RUN[key] / (sc.length + 2), k = Math.floor(c / w); return { k: Math.min(k, sc.length - 1), u: frac(c / w), done: k >= sc.length }; };

// ---------- the opener: the major scale's pattern, on C ----------
export const C_MAJ = T.scale('C4', 'major');
export const MAJOR = steps(C_MAJ);                                       // W W H W W W H

// ---------- 6.1 the same pattern from G needs one black key ----------
export const G_MAJ = T.scale('G4', 'major');
export const D_MAJ = T.scale('D4', 'major');
export const black = sc => sc.filter(n => T.parse(n).acc !== 0);        // the notes that are black keys

// ---------- 6.2 the natural minor scale, on A ----------
export const A_MIN = T.scale('A3', 'natural');
export const MINOR = steps(A_MIN);                                       // W H W W H W W
export const REL = T.relative('C');                                      // a: C major's relative minor

// ---------- 6.3 intervals up from C ----------
export const IVL_FROM = 'C4';
export const IVL_TO = C_MAJ.slice(1);                                    // D E F G A B C
export const ivlOf = (a, b) => T.interval(a, b);
export const NUMBER = { 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th', 7: '7th', 8: 'octave' };
export const ivlAt = s => cycle(s, 'ivl', IVL_TO.length);
// the two thirds a triad is stacked from
export const M3 = semis('C4', 'E4'), m3 = semis('E4', 'G4');            // 4 and 3 half steps

// ---------- 6.4 triads ----------
export const TRIADS = [['C4', 'M'], ['A3', 'm'], ['F4', 'M'], ['D4', 'm'], ['G4', 'M'], ['E4', 'm']].map(([r, q]) => ({ root: r, q, notes: T.chord(r, q) }));
export const triadAt = s => cycle(s, 'triad', TRIADS.length);
export const triadName = t => `${sh(t.root)} ${t.q === 'M' ? 'major' : 'minor'}`;
export const thirds = t => [semis(t.notes[0], t.notes[1]), semis(t.notes[1], t.notes[2])];

// ---------- 6.5 the primary chords of C major: I, IV, V ----------
export const PRIMARY = [['I', 1], ['IV', 4], ['V', 5]].map(([num, d]) => ({ num, d, notes: T.chord(C_MAJ[d - 1], 'M') }));
export const PROG = [0, 1, 2, 0];                                        // I IV V I
export const progAt = s => cycle(s, 'prim', PROG.length);
export const covered = C_MAJ.slice(0, 7).map(T.name).filter(l => PRIMARY.some(c => c.notes.map(T.name).includes(l)));   // every letter of C major
