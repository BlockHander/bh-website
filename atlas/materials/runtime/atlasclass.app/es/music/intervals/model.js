// Music fundamentals II: every note, interval, key and rhythm the pages quote and the figure draws, computed from the
// rules in ../theory.js (none typed twice). Melodies are our own unless named (Frère Jacques, a French folk round).
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
import { parseVoice } from '../score.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { open: 14, minor: 27, relative: 10, related: 20, scales: 16, ivl: 19.5, conso: 12, invert: 20, transpose: 12, timbre: 15,
  melody: 14, mtrans: 12, texture: 16, devices: 20, hemiola: 12, irregular: 12 };
export const STILL = { open: 6.2, minor: 15.8, relative: 7.2, related: 0.8, scales: 6.5, ivl: 8.1, conso: 1.5, invert: 2.6, transpose: 1.5, timbre: 1.2,
  melody: 5.6, mtrans: 8.4, texture: 5.5, devices: 16.5, hemiola: 3.5, irregular: 1.4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal slots: which slot, and how far through it
export const slot = (s, key, n) => { const u = U(s, key) * n, k = Math.floor(u); return { k, u: u - k }; };
const name = n => T.show(n, false);
// a token string moved by an interval ('C4q E4h' up 'M2' → 'D4q F#4h'); rests, bars and marks are kept
export const transTokens = (src, iv) => src.replace(/([A-G](?:bb|b|n|#|x)?-?\d)(?=[whqes])/g, n => T.transpose(n, iv));
export const ivName = (a, b) => T.interval(a, b).name;
export const longIv = iv => { const { quality, size } = T.ivl(iv); return `${T.QUAL_NAMES[quality]} ${T.IVL_NAMES[size] ?? { 9: 'ninth', 10: 'tenth', 11: 'eleventh', 12: 'twelfth' }[size]}`; };

// ---------- the opener: a melody in D harmonic minor, each move named as an interval ----------
export const OPEN_MEL = ['D4', 'F4', 'A4', 'G4', 'E4', 'C#4', 'D4', 'Bb4', 'A4', 'D5'];
export const OPEN_IV = OPEN_MEL.slice(1).map((n, i) => ivName(OPEN_MEL[i], n));             // m3 M3 M2 m3 m3 m2 m6 m2 P4
export const OPEN_BEAT = RUN.open / (OPEN_MEL.length + 4);                                 // a beat each, then a rest
export const openAt = s => { const c = clk(s, 'open') % RUN.open, k = Math.floor(c / OPEN_BEAT); return { k: k < OPEN_MEL.length ? k : -1, u: frac(c / OPEN_BEAT) }; };

// ---------- 2.1 minor scales: D minor in its three forms, up and down ----------
export const MINOR_KEY = 'd', MINOR_TONIC = 'D4';
export const FORMS = ['natural', 'harmonic', 'melodic'];
// each form up (from the scale) and down (melodic minor descends as natural minor)
export const formNotes = f => { const up = T.scale(MINOR_TONIC, f), down = (f === 'melodic' ? T.scale(MINOR_TONIC, 'natural') : up).slice().reverse(); return [...up, ...down.slice(1)]; };
export const MINOR_SHOW = FORMS.map(f => ({ form: f, notes: formNotes(f) }));
// the accidental each note needs on the staff (null: none): against the signature, then what this measure last showed
export function shownAcc(notes, k) {
  const sig = Object.fromEntries(T.signature(k).map(a => [a[0], a.endsWith('#') ? 1 : -1])), last = {};
  return notes.map(n => { const p = T.parse(n), key = p.letter + p.oct, cur = last[key] ?? sig[p.letter] ?? 0; last[key] = p.acc; return p.acc === cur ? null : p.acc; });
}
const MB = RUN.minor / (FORMS.length * 18);                                                 // 15 notes and 3 beats' rest a form
export const minorAt = s => { const c = clk(s, 'minor') % RUN.minor, f = Math.floor(c / (18 * MB)), k = Math.floor((c - f * 18 * MB) / MB); return { f, k: k < 15 ? k : -1, u: frac(c / MB) }; };
// degrees 6 and 7 of each form, and how far each lies below the tonic
export const sixSeven = f => { const sc = T.scale(MINOR_TONIC, f); return [sc[5], sc[6]]; };
export const LT = f => ivName(sixSeven(f)[1], T.scale(MINOR_TONIC, f)[7]);                  // m2: leading tone; M2: subtonic

// ---------- 2.2 relative keys: G major and E minor, one sharp each ----------
export const REL_MAJOR = 'G', REL_MINOR = T.relative(REL_MAJOR);                           // 'e'
export const REL_SCALES = [T.keyScale(REL_MAJOR, 'natural', 4), T.keyScale(REL_MINOR, 'natural', 4)];
const RB = RUN.relative / 20;
export const relAt = s => { const c = clk(s, 'relative') % RUN.relative, h = Math.floor(c / (10 * RB)), k = Math.floor((c - h * 10 * RB) / RB); return { h, k: k < 8 ? k : -1 }; };
export const sigText = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : "sin sostenidos ni bemoles"; };

// ---------- 2.3 key relationships: D major against its neighbours by signature ----------
export const HOME = 'D';
export const COUNTS = [-1, 0, 1, 2, 3, 4, 5];                                                // the strip of signatures shown
export const TILES = COUNTS.flatMap(n => [T.fromCount(n), T.fromCount(n, 'minor')]);
export const TARGETS = ['b', 'A', 'f#', 'G', 'e', 'd', 'E', 'F'];
export const relation = (a, b) => {
  const A = T.key(a), B = T.key(b), d = Math.abs(T.count(a) - T.count(b));
  const kind = T.relative(a) === b ? 'relative' : T.parallel(a) === b ? 'parallel' : null;
  return { d, close: T.closelyRelated(a, b), kind };
};
export const relatedAt = s => slot(s, 'related', TARGETS.length);
// every key closely related to k: the keys whose signatures are within one accidental (majors, then minors)
export const closeOf = k => { const n = T.count(k); return [n - 1, n, n + 1].filter(c => Math.abs(c) <= 7).flatMap(c => [T.fromCount(c), T.fromCount(c, 'minor')]).filter(x => x !== k && T.closelyRelated(k, x)); };
// the closely related keys of HOME, two ways: by signature, and as the tonics of its major and minor triads (ii iii IV V vi)
export const CLOSE = TILES.filter(k => k !== HOME && T.closelyRelated(HOME, k));
export const CLOSE_DEG = [2, 3, 4, 5, 6].map(d => { const c = T.diatonic(HOME, d), q = T.interval(c[0], c[1]).name === 'M3' ? 'major' : 'minor'; return { d, key: q === 'major' ? T.name(c[0]) : T.name(c[0]).toLowerCase() }; });

// ---------- 2.4 other scales on C ----------
export const OTHER = [
  { kind: 'chromatic', title: "Cromática", notes: T.scale('C4', 'chromatic') },
  { kind: 'wholetone', title: "De tonos enteros", notes: T.scale('C4', 'wholetone') },
  { kind: 'pentatonic', title: "Pentatónica mayor", notes: T.scale('C4', 'pentatonic') },
  { kind: 'minorpentatonic', title: "Pentatónica menor", notes: T.scale('C4', 'minorpentatonic') },
];
export const scalesAt = s => { const a = slot(s, 'scales', OTHER.length), n = OTHER[a.k].notes.length, k = Math.floor(a.u / 0.75 * n); return { ...a, n: k < n ? k : n - 1, held: k >= n }; };
export const steps = ns => ns.slice(1).map((n, i) => T.midi(n) - T.midi(ns[i]));

// ---------- 2.5 interval size and quality: thirteen intervals above C4 ----------
export const IVL_LOW = 'C4';
export const IVL_SHOW = ['m2', 'M2', 'm3', 'M3', 'P4', 'A4', 'd5', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'].map(iv => ({ iv, hi: T.transpose(IVL_LOW, iv) }));
export const ivlAt = s => slot(s, 'ivl', IVL_SHOW.length);
export const letters = (a, b) => T.parse(b).dia - T.parse(a).dia + 1;                        // the size: letter names counted, both ends
export const halfSteps = (a, b) => T.midi(b) - T.midi(a);
// the major and perfect intervals above a tonic are the major scale's degrees: the shortcut the page teaches
export const MAJOR_ABOVE = T.scale(IVL_LOW, 'major').map(n => ivName(IVL_LOW, n));          // P1 M2 M3 P4 P5 M6 M7 P8

// ---------- 2.5 consonance and dissonance: tritones resolving ----------
export const RESOLVE = [{ from: ['B4', 'F5'], to: ['C5', 'E5'] }, { from: ['F4', 'B4'], to: ['E4', 'C5'] }];
export const CONSO = [...T.CONSONANT];
export const consoAt = s => slot(s, 'conso', 4);                                             // d5, its third, A4, its sixth

// ---------- 2.6 inversion and compound intervals ----------
export const INV_LOW = 'C4', INV_UP = ['E4', 'G4', 'B4', 'F#4'], COMPOUND = { lo: 'C4', hi: 'E4' };
export const INV_STAGES = [...INV_UP.map(hi => ({ kind: 'invert', lo: INV_LOW, hi, iv: ivName(INV_LOW, hi), inv: ivName(hi, T.transpose(INV_LOW, 'P8')) })),
  { kind: 'compound', lo: COMPOUND.lo, hi: COMPOUND.hi, iv: ivName(COMPOUND.lo, COMPOUND.hi), inv: ivName(COMPOUND.lo, T.transpose(COMPOUND.hi, 'P8')) }];
export const invAt = s => slot(s, 'invert', INV_STAGES.length);
export const INV_RULES = [['perfect', 'perfect'], ['major', 'minor'], ['minor', 'major'], ['augmented', 'diminished'], ['diminished', 'augmented']];

// ---------- 2.7 transposing instruments: written C5, and what sounds ----------
// sounding = written moved down by the instrument's interval (standard transpositions; the exam always states them)
export const WRITTEN = 'C5';
export const TRANSPOSERS = [
  { name: "Clarinete en B♭", also: "trompeta en B♭", iv: 'M2' },
  { name: "Trompa en F", also: "Corno inglés en F", iv: 'P5' },
  { name: "Saxofón alto en E♭", also: "saxofón barítono en E♭ (más una octava)", iv: 'M6' },
].map(t => ({ ...t, sounds: T.transpose(WRITTEN, '-' + t.iv) }));
export const OCTAVE_T = [["contrabajo", "una octava más grave"], ['guitar', "una octava más grave"], ['piccolo', "una octava más aguda"], ["saxofón tenor en B♭", "una novena mayor más grave"]];
export const sounding = (written, iv) => T.transpose(written, '-' + iv);
export const toWrite = (concert, iv) => T.transpose(concert, iv);
export const transposeAt = s => slot(s, 'transpose', TRANSPOSERS.length);

// ---------- 2.8 timbre: the book's six synthesized timbres ----------
// ponytail: copied from site/js/music.js TIMBRES (not exported there): partial amplitudes, attack (s), decay (s, 0 = held)
export const TIMBRES = [
  { key: 'piano', name: "Piano", family: 'keyboard', p: [1, 0.55, 0.3, 0.18, 0.12, 0.07, 0.05, 0.03], a: 0.004, decay: 1.6 },
  { key: 'organ', name: "Órgano", family: 'keyboard', p: [1, 0.8, 0.6, 0.5, 0, 0.35, 0, 0.3], a: 0.02, decay: 0 },
  { key: 'flute', name: "Flauta", family: 'woodwind', p: [1, 0.18, 0.06, 0.02], a: 0.06, decay: 0 },
  { key: 'clarinet', name: 'Clarinet', family: 'woodwind', p: [1, 0.02, 0.6, 0.02, 0.35, 0.02, 0.2, 0.01, 0.1], a: 0.03, decay: 0 },
  { key: 'strings', name: "Cuerdas", family: 'string', p: [1, 0.7, 0.5, 0.38, 0.3, 0.24, 0.19, 0.15, 0.12, 0.1], a: 0.12, decay: 0 },
  { key: 'trumpet', name: "Trompeta", family: 'brass', p: [0.7, 1, 0.9, 0.7, 0.5, 0.35, 0.25, 0.15], a: 0.03, decay: 0 },
];
export const TIMBRE_TUNE = "G4q B4q D5q G5h D5q B4q G4h";
export const timbreAt = s => slot(s, 'timbre', TIMBRES.length);
// loudness of a held note t seconds in (sounding for `len` seconds), as the synth shapes it
export const env = (tb, t, len) => {
  if (t < 0 || t > len + 0.25) return 0;
  const a = tb.a > 0 ? Math.min(t / tb.a, 1) : 1, d = tb.decay ? Math.exp(-Math.max(t - tb.a, 0) / (tb.decay / 4.5)) : 1;
  return a * d * (t > len ? Math.exp(-(t - len) / 0.04) : 1);
};
export const FAMILIES = [
  ['strings', "violín, viola, violonchelo, contrabajo, arpa, guitarra"], ['woodwinds', "flauta, oboe, clarinete, saxofón, fagot"],
  ['brass', "trompeta, trompa, trombón, bombardino, tuba"], ['percussion', "batería, platillos, marimba y otros"], ['keyboards', "piano, clavecín, órgano"],
];

// ---------- 2.9 melodic features: a melody of our own in G major ----------
export const MEL_KEY = 'G';
export const MELODY = "D4q G4q A4q B4q | A4h G4h | G4q C5q D5q E5q | D5h B4h | D4q G4q A4q B4q | C5q A4q F#4q A4q | G4w";
export const MEL = parseVoice(MELODY).filter(e => !e.bar).reduce((a, e) => { a.push({ n: e.notes[0], t: a.length ? a.at(-1).t + a.at(-1).d : 0, d: e.dur }); return a; }, []);
export const MEL_LEN = MEL.reduce((a, e) => a + e.d, 0);                                     // 28 quarter notes
export const MEL_LO = MEL.reduce((a, e) => T.midi(e.n) < T.midi(a) ? e.n : a, MEL[0].n), MEL_HI = MEL.reduce((a, e) => T.midi(e.n) > T.midi(a) ? e.n : a, MEL[0].n);
export const MEL_RANGE = ivName(MEL_LO, MEL_HI);                                             // M9
// each move: a step (neighbouring letters) or a leap
export const MOVES = MEL.slice(1).map((e, i) => { const l = Math.abs(T.parse(e.n).dia - T.parse(MEL[i].n).dia); return { from: MEL[i].n, to: e.n, step: l === 1, same: l === 0, iv: T.interval(MEL[i].n, e.n).name }; });
export const STEPS_N = MOVES.filter(m => m.step).length, LEAPS_N = MOVES.filter(m => !m.step && !m.same).length;
export const MOTIVE = MEL.slice(0, 4).map(e => e.n), MOTIVE_UP = MEL.slice(6, 10).map(e => e.n);    // bar 1, and bar 3 a fourth higher
export const melodyAt = s => U(s, 'melody') * MEL_LEN / 0.9;                                 // in quarter notes; the last tenth a rest

// ---------- 2.10 melodic transposition: the same tune in C major and up a major second ----------
export const MT_KEY = 'C', MT_IV = 'M2';
export const MT_TUNE = "E4q G4q C5h | B4q A4q G4h | F4q D4q E4q D4q | C4w";
export const MT_UP = transTokens(MT_TUNE, MT_IV), MT_KEY2 = T.name(T.transpose(MT_KEY + '4', MT_IV));   // D
export const MT_NOTES = parseVoice(MT_TUNE).filter(e => !e.bar).map(e => e.notes[0]);
export const MT_NOTES2 = MT_NOTES.map(n => T.transpose(n, MT_IV));
export const MT_IVS = MT_NOTES.slice(1).map((n, i) => ivName(MT_NOTES[i], n));
const MTB = RUN.mtrans / (2 * (MT_NOTES.length + 1));
export const mtransAt = s => { const c = clk(s, 'mtrans') % RUN.mtrans, h = Math.floor(c / (RUN.mtrans / 2)), k = Math.floor((c - h * RUN.mtrans / 2) / MTB); return { h, k: k < MT_NOTES.length ? k : -1 }; };

// ---------- piano rolls: a texture or device as voices of notes over time ----------
// voices: token strings (as score.js reads them); roll → each note's voice, onset, length (quarters) and pitch
export function roll(voices) {
  const out = [];
  voices.forEach((src, v) => { let t = 0; for (const e of parseVoice(src)) { if (e.bar) continue; for (const n of e.notes) out.push({ v, t, d: e.dur, n, m: T.midi(n) }); t += e.dur; } });
  const len = Math.max(...out.map(e => e.t + e.d)), lo = Math.min(...out.map(e => e.m)), hi = Math.max(...out.map(e => e.m));
  return { notes: out, len, lo, hi, voices };
}
// ---------- 2.11 texture types: one tune of our own, four ways ----------
export const TUNE = "C5q D5q E5q C5q | D5q B4q C5h";
export const TEXTURES = [
  { key: 'xmono', name: "Monofonía", sub: "una línea, sola", voices: [TUNE] },
  { key: 'xhomo', name: "Homofonía", sub: "una melodía sobre acordes", voices: [TUNE, "[E4 G4]h [E4 G4]h | [D4 G4]h [E4 G4]h", "C3h C3h | G2h C3h"] },
  { key: 'xpoly', name: "Polifonía", sub: "dos líneas independientes", voices: [TUNE, "E4h G4q A4q | B4e A4e G4q E4h"] },
  { key: 'xhet', name: "Heterofonía", sub: "una melodía, dos versiones a la vez", voices: [TUNE, "C5e B4e D5q E5e F5e C5q | D5e C5e B4q C5h"] },
].map(x => ({ ...x, roll: roll(x.voices) }));
export const textureAt = s => slot(s, 'texture', TEXTURES.length);
// ---------- 2.12 texture devices ----------
export const DEVICES = [
  { key: 'dalb', name: "Bajo de Alberti", sub: "un acorde arpegiado: grave, agudo, medio, agudo", voices: ["E5h D5q C5q | D5h C5h", "C4e G4e E4e G4e C4e G4e E4e G4e | B3e G4e D4e G4e C4e G4e E4e G4e"] },
  { key: 'dwalk', name: "Bajo caminante", sub: "negras regulares, casi siempre por grados", voices: ["[E4 G4 B4]w | [F4 A4 C5]h [D4 F4 B4]h", "C3q D3q E3q G3q | F3q E3q D3q G2q"] },
  { key: 'dost', name: "Ostinato", sub: "una figura, repetida", voices: ["E5h G5h | F5q E5q D5h", "C3q G3e A3e G3q E3q | C3q G3e A3e G3q E3q"] },
  { key: 'dcanon', name: "Canon", sub: "Frère Jacques: la segunda voz imita a la primera un compás después", voices: ["C5q D5q E5q C5q | C5q D5q E5q C5q | E5q F5q G5h", "rw | C4q D4q E4q C4q | C4q D4q E4q C4q"] },
].map(x => ({ ...x, roll: roll(x.voices) }));
export const devicesAt = s => slot(s, 'devices', DEVICES.length);

// ---------- 2.13 rhythmic devices: rows of beats, in eighth notes, with how strongly each is accented ----------
// cells: [length in eighths, accent 0..1]; two measures of 3/4 (12 eighths) in every row
export const W = 0.35;
export const HEMIOLA = [
  { key: 'hmeter', name: "3/4 tal como se escribe", sub: "fuerte, débil, débil", play: "C5q> G4q G4q | C5q> G4q G4q ||| C3h. | C3h.", cells: [[2, 1], [2, W], [2, W], [2, 1], [2, W], [2, W]] },
  { key: 'hhem', name: "Hemiola", sub: "tres blancas a lo largo de dos compases de 3/4", play: "C5h> A4h> | F4h> ||| C3q> C3q C3q | C3q> C3q C3q", cells: [[4, 1], [4, 0.8], [4, 0.8]] },
  { key: 'hpoly', name: "Tres contra dos", sub: "negras contra negras con puntillo, a la vez", play: "C5q C5q C5q | C5q C5q C5q ||| G3q. G3q. | G3q. G3q.", cells: [[2, 1], [2, W], [2, W], [2, 1], [2, W], [2, W]], cells2: [[3, 1], [3, 0.6], [3, 1], [3, 0.6]] },
  { key: 'hsync', name: "Síncopa", sub: "el acento desplazado fuera del pulso", play: "C5e G4q> G4q> C5e | C5e G4q> G4q> C5e ||| C3q C3q C3q | C3q C3q C3q", cells: [[1, W], [2, 1], [2, 1], [1, W], [1, W], [2, 1], [2, 1], [1, W]] },
];
export const hemAt = s => frac(U(s, 'hemiola') * 2);                                         // two passes a run
// irregular groupings: beats (and their divisions) of unequal or borrowed length, in eighths (a triplet eighth is 2/3)
export const IRREG = [
  { key: 'q58', name: '5/8', sub: "asimétrico: pulsos de 3 + 2 corcheas", play: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beats: [3, 2, 3, 2], divs: Array(10).fill(1), bars: [5] },
  { key: 'qmixed', name: "3/4 y luego 4/4", sub: "compás cambiante (mixto)", play: "C5q> G4q G4q | C5q> G4q G4q G4q", beats: [2, 2, 2, 2, 2, 2, 2], divs: Array(14).fill(1), bars: [6] },
  { key: 'qtrip', name: "Tresillo en 2/4", sub: "una división prestada: tres en el tiempo de dos", play: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5e G4e", beats: [2, 2, 2, 2], divs: [1, 1, 2 / 3, 2 / 3, 2 / 3, 2 / 3, 2 / 3, 2 / 3, 1, 1], bars: [4] },
  { key: 'qdup', name: "Dosillo en 6/8", sub: "una división prestada: dos en el tiempo de tres", play: "C5e G4e G4e C5e. G4e. | C5e G4e G4e C5e. G4e.", beats: [3, 3, 3, 3], divs: [1, 1, 1, 1.5, 1.5, 1, 1, 1, 1.5, 1.5], bars: [6] },
];
export const irrAt = s => U(s, 'irregular');
export const sum = a => a.reduce((x, y) => x + y, 0);
