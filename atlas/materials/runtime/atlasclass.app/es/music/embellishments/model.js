// Embellishments and motives: every note, chord, interval and label the pages quote and the figure draws, computed from
// the rules in ../theory.js (none typed twice). Melodies are written in ../score.js's token grammar, so the same string is
// the score on the page, the notes in the figure and the sound; a red note (!) is the nonchord tone. Each nonchord tone
// is named here from how it is approached and left (classify), and its dissonance is checked against the chord.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
import { parseVoice } from '../score.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { open: 10, nct: 7.5, bass: 13.5, sus: 24, chain: 13.5, motive: 16, mseq: 15, hseq: 18 };
export const STILL = { open: 7.1, nct: 6.4, bass: 7.6, sus: 4.6, chain: 10.6, motive: 2.6, mseq: 6.8, hseq: 13.2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

export const KEY = 'C';                                              // the figure's key (the questions use others)
const dia = n => T.parse(n).dia;
// a voice's notes with onsets in quarter notes: [{ notes, d, dur, t, hl ('r' = the nonchord tone), tie }]
export const voice = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = { ...e, t }; t += e.dur; return o; }); };
export const beatsOf = src => voice(src).reduce((a, e) => a + e.dur, 0);
// what plays: the voices together, bars dropped
export const playOf = (...vs) => vs.map(v => v.replace(/\s*\|\s*/g, ' ')).join(' ||| ');

// ---------- nonchord tones: named by approach and resolution ----------
// one melodic move: same pitch, a step (adjacent letters) or a leap, and its direction
export const motion = (a, b) => { const d = dia(b) - dia(a); return { kind: d === 0 ? 'same' : Math.abs(d) === 1 ? 'step' : 'leap', dir: Math.sign(d) }; };
export function classify(prev, x, next) {
  const a = motion(prev, x), r = motion(x, next);
  if (a.kind === 'same' && r.kind === 'step') return r.dir < 0 ? 'suspension' : 'retardation';
  if (a.kind === 'step' && r.kind === 'same') return 'anticipation';
  if (a.kind === 'step' && r.kind === 'step') return a.dir === r.dir ? "nota de paso" : a.dir > 0 ? "bordadura superior" : "bordadura inferior";
  if (a.kind === 'leap' && r.kind === 'step') return 'appoggiatura';
  if (a.kind === 'step' && r.kind === 'leap') return "escapada";
  return null;
}
export const TAG = { 'passing tone': 'P', 'upper neighbor': 'UN', 'lower neighbor': 'LN', appoggiatura: 'APP', 'escape tone': 'ET', anticipation: 'ANT',
  suspension: 'SUS', retardation: 'RET', 'pedal point': 'PED' };
// the chord sounding at time t, from a list of [onset, numeral]
export const chordAt = (rn, t) => rn.filter(([t0]) => t0 <= t + 1e-6).at(-1)[1];
export const chordTones = num => T.roman(KEY, num).names;
// figure (interval number above the bass) as figured bass writes it: octaves are 8, and an upper voice's ninth stays 9
export const figOf = (bass, upper, upperHeld = true) => { const s = T.interval(bass, upper).simple; return s === 1 ? 8 : s === 2 && upperHeld ? 9 : s; };
// every red note of a voice, named, with how it moves and whether it is accented (sounds on the beat)
export function ncts(src, rn, other = null) {
  const v = voice(src), o = other ? voice(other) : null;
  return v.flatMap((e, i) => {
    if (e.hl !== 'r') return [];
    const n = e.notes[0], prev = v[i - 1]?.notes[0], next = v[i + 1]?.notes[0];
    const name = prev && next ? classify(prev, n, next) : null;
    const bassAt = t => o ? o.filter(x => x.t <= t + 1e-6).at(-1).notes[0] : null;
    const held = (name === 'suspension' || name === 'retardation') && o;
    return [{ i, n, t: e.t, name, accented: Math.abs(e.t - Math.round(e.t)) < 1e-6, chord: chordAt(rn, e.t), dissonant: !chordTones(chordAt(rn, e.t)).includes(T.name(n)),
      in: prev && motion(prev, n), out: next && motion(n, next), fig: held ? `${figOf(bassAt(e.t), n)}–${figOf(bassAt(v[i + 1].t), next)}` : null }];
  });
}
export const moveWord = m => m.kind === 'same' ? "misma nota" : `${m.kind} ${m.dir > 0 ? 'up' : 'down'}`;

// ---------- the gallery: each nonchord tone in a measure of 4/4 over I, IV, V in C major ----------
// at: [column, row] in the grid the figure lays them out in
export const GALLERY = [
  { key: 'pt', title: "Nota de paso", up: "C5e B4e! A4q B4q C5q", lo: "C3q F3q G2q C3q", rn: [[0, 'I'], [1, 'IV'], [2, 'V'], [3, 'I']], at: [0, 0] },
  { key: 'apt', title: "Nota de paso acentuada", up: "C5q B4e! A4e B4q C5q", lo: "C3q F3q G2q C3q", rn: [[0, 'I'], [1, 'IV'], [2, 'V'], [3, 'I']], at: [1, 0] },
  { key: 'nt', title: "Bordaduras", up: "E5e F5e! E5e D5e! E5h", lo: 'C3w', rn: [[0, 'I']], at: [2, 0] },
  { key: 'app', title: "Apoyatura", up: "E5h A5q! G5q", lo: "C3h G2h", rn: [[0, 'I'], [2, 'V']], at: [0, 1] },
  { key: 'et', title: "Escapada", up: "D5q. E5e! C5h", lo: "G2h C3h", rn: [[0, 'V'], [2, 'I']], at: [1, 1] },
  { key: 'sus', title: "Retardo", up: "C5h_ C5q! B4q", lo: "C3h G2h", rn: [[0, 'I'], [2, 'V']], at: [2, 1] },
  { key: 'ant', title: "Anticipación", up: "D5q B4q. C5e! C5q", lo: "G2h. C3q", rn: [[0, 'V'], [3, 'I']], at: [0, 2] },
  // the pedal is the held bass: it belongs to I and IV (F A C over C is IV in second inversion) and clashes with V
  { key: 'ped', title: "Punto pedal", up: "[E4 G4 C5]q [F4 A4 C5]q [D4 G4 B4]q [E4 G4 C5]q", lo: 'C3w!', rn: [[0, 'I'], [1, 'IV'], [2, 'V'], [3, 'I']], at: [1, 2], pedal: true },
  { key: 'ret', title: "Retardo ascendente", up: "B4h_ B4q! C5q", lo: "G2h C3h", rn: [[0, 'V'], [2, 'I']], at: [2, 2] },
];
export const G = Object.fromEntries(GALLERY.map(g => [g.key, { ...g, ncts: g.pedal ? [] : ncts(g.up, g.rn, g.lo), beats: beatsOf(g.up) }]));
export const PEDAL = { n: voice(G.ped.lo)[0].notes[0], against: G.ped.rn.filter(([, r]) => !chordTones(r).includes(T.name(voice(G.ped.lo)[0].notes[0]))).map(([, r]) => r) };

// ---------- the opener: one measure, three embellishments (anticipation, passing tone, 9–8 suspension) ----------
export const OPEN = { up: "E5e F5e! F5e E5e! D5q_ D5e! C5e", lo: "C3q F3q G2q C3q", rn: [[0, 'I'], [1, 'IV'], [2, 'V'], [3, 'I']] };
OPEN.ncts = ncts(OPEN.up, OPEN.rn, OPEN.lo); OPEN.beats = beatsOf(OPEN.up);
// the plain melody under it: the chord tones on each beat
export const OPEN_PLAIN = "E5q F5q D5q C5q";

// ---------- 6.2 a bass line with passing tones: under a held soprano, and in voice exchange with it ----------
export const BASSLINE = { up: "E5h D5h | C5e D5e! E5q D5q C5q", lo: "C3e D3e! E3q F3q G3q | E3e D3e! C3q G2q C3q",
  rn: [[0, 'I'], [1, 'I6'], [2, 'ii6'], [3, 'V'], [4, 'I6'], [5, 'I'], [6, 'V'], [7, 'I']] };
BASSLINE.loN = ncts(BASSLINE.lo, BASSLINE.rn); BASSLINE.upN = ncts(BASSLINE.up, BASSLINE.rn); BASSLINE.beats = beatsOf(BASSLINE.up);

// ---------- 6.4 suspensions: preparation, suspension, resolution, against a bass that moves ----------
// each type as three moments [prep, sus, res] of the upper voice and the bass; held: which voice is suspended
export const SUS_TYPES = [
  { fig: '4–3', up: ['C5', 'C5', 'B4'], lo: ['C3', 'G2', 'G2'], rn: ['I', 'V', 'V'], held: 'up' },
  { fig: '7–6', up: ['C5', 'C5', 'B4'], lo: ['E3', 'D3', 'D3'], rn: ['I6', 'viio6', 'viio6'], held: 'up' },
  { fig: '9–8', up: ['D5', 'D5', 'C5'], lo: ['G2', 'C3', 'C3'], rn: ['V', 'I', 'I'], held: 'up' },
  { fig: '2–3', up: ['E4', 'D4', 'D4'], lo: ['C3', 'C3', 'B2'], rn: ['I', 'V6', 'V6'], held: 'lo' },
].map(s => ({ ...s, figs: [0, 1, 2].map(i => figOf(s.lo[i], s.up[i], s.held === 'up')) }));
export const SUS_W = RUN.sus / SUS_TYPES.length;
// within one type: 0–.3 preparation, .3–.6 the bass moves (the suspension), .6–.9 the resolution
export const susAt = s => { const c = clk(s, 'sus') % RUN.sus, k = Math.floor(c / SUS_W), u = frac(c / SUS_W); return { k, u, ph: u < 0.3 ? 0 : u < 0.6 ? 1 : 2, T: SUS_TYPES[k] }; };
export const PHASE = ['preparation', 'suspension', 'resolution'];
// a whole progression with a 4–3 in the soprano, SATB, for the page (voice-leading checked in the .check)
export const SUS_SATB = { S: "C5h_ C5q! B4q | C5w", A: "G4h G4q G4q | G4w", T: "E4h D4q D4q | E4w", B: "C3h G2q G2q | C3w" };
// a chain of 7–6 suspensions over a bass falling by step; and the same rearticulated (the tie dropped)
export const CHAIN = { up: "C5h_ C5q! B4q_ B4q! A4q_ A4q! G4q", lo: "E3h D3h C3h B2h", rn: [[0, 'I6'], [2, 'viio6'], [4, 'vi6'], [6, 'V6']] };
CHAIN.ncts = ncts(CHAIN.up, CHAIN.rn, CHAIN.lo); CHAIN.beats = beatsOf(CHAIN.up);
export const CHAIN_REART = CHAIN.up.replace(/_/g, '');

// ---------- 6.5 a motive and its transformations ----------
export const MOTIVE = "C5e D5e E5q G4q";
const MV = voice(MOTIVE).map(e => ({ n: e.notes[0], d: e.d }));
const LONGER = { s: 'e', e: 'q', q: 'h', h: 'w' }, SHORTER = { e: 's', q: 'e', h: 'q', w: 'h' };
const shift = (n, k) => T.inKey(KEY, T.fromDia(dia(n) + k));          // diatonic: k steps along the key's scale
const tok = ns => ns.map(x => x.n + x.d).join(' ');
// each: the notes, and for each note the motive note it came from (null: new)
export const XFORMS = [
  { key: 'repetition', name: "Repetición", what: "el motivo otra vez, sin cambios", ns: MV, src: [0, 1, 2, 3] },
  { key: 'transposition', name: "Transposición", what: "cada nota una tercera más aguda (dentro de la tonalidad)", ns: MV.map(x => ({ n: shift(x.n, 2), d: x.d })), src: [0, 1, 2, 3] },
  { key: 'inversion', name: "Inversión", what: "cada intervalo vuelto del revés", ns: MV.map(x => ({ n: T.fromDia(2 * dia(MV[0].n) - dia(x.n)), d: x.d })), src: [0, 1, 2, 3] },
  { key: 'retrograde', name: "Retrogradación", what: "las notas y el ritmo al revés", ns: [...MV].reverse(), src: [3, 2, 1, 0] },
  { key: 'augmentation', name: "Aumentación", what: "cada duración duplicada", ns: MV.map(x => ({ n: x.n, d: LONGER[x.d] })), src: [0, 1, 2, 3] },
  { key: 'diminution', name: "Disminución", what: "cada duración reducida a la mitad", ns: MV.map(x => ({ n: x.n, d: SHORTER[x.d] })), src: [0, 1, 2, 3] },
  { key: 'fragmentation', name: "Fragmentación", what: "sus tres primeras notas, y luego ese fragmento un grado más agudo", ns: [...MV.slice(0, 3), ...MV.slice(0, 3).map(x => ({ n: shift(x.n, 1), d: x.d }))], src: [0, 1, 2, 0, 1, 2] },
  { key: 'extension', name: "Extensión", what: "el motivo y luego notas nuevas que continúan sus grados ascendentes", ns: [...MV, ...['A4', 'B4'].map(n => ({ n, d: 'e' })), { n: 'C5', d: 'q' }], src: [0, 1, 2, 3, null, null, null] },
].map(x => ({ ...x, tokens: tok(x.ns) }));
export const X = Object.fromEntries(XFORMS.map(x => [x.key, x]));
export const PITCH_SET = ['repetition', 'transposition', 'inversion', 'retrograde'], RHYTHM_SET = ['augmentation', 'diminution', 'fragmentation', 'extension'];
export const XF_W = RUN.motive / PITCH_SET.length;
export const motiveAt = (s, rhythm) => { const c = clk(s, 'motive') % RUN.motive, k = Math.floor(c / XF_W); return { k, u: frac(c / XF_W), x: X[(rhythm ? RHYTHM_SET : PITCH_SET)[k]] }; };

// ---------- 6.6 melodic sequence: a segment, then the same a step lower, twice ----------
export const SEQ_SEG = "G5e F5e E5q C5q";
export const SEQ_STEPS = [0, -1, -2];                                 // diatonic steps from the first statement
export const SEQ = SEQ_STEPS.map(k => voice(SEQ_SEG).map(e => shift(e.notes[0], k) + e.d).join(' '));
export const SEQ_END = "B4q D5q C5q";
export const SEQ_ALL = [...SEQ, SEQ_END].join(' | ');
export const SEQ_BEATS = beatsOf(SEQ_SEG);
export const seqAt = s => { const b = U(s, 'mseq') * (SEQ.length + 1) * SEQ_BEATS; return { b, k: Math.floor(b / SEQ_BEATS) }; };

// ---------- 6.7 harmonic sequence: descending fifths, I–IV, then the pair a step lower, three times ----------
// [S, A, T, B] of the first pair; every later pair is the same voicing moved down the scale
export const HSEQ_SEG = [['E5', 'G4', 'C4', 'C3'], ['F5', 'A4', 'C4', 'F3']];
export const HSEQ = [0, -1, -2, -3].flatMap(k => HSEQ_SEG.map(ch => ch.map(n => shift(n, k))));
export const HSEQ_RN = HSEQ.map(ch => T.analyze(KEY, [...ch].reverse()));
export const rootOf = ch => T.identify(ch).root;
export const HSEQ_W = RUN.hseq / (HSEQ.length + 1);
export const hseqAt = s => { const c = clk(s, 'hseq') % RUN.hseq, k = Math.floor(c / HSEQ_W); return { k, u: frac(c / HSEQ_W) }; };
export const HSEQ_PLAY = playOf(...[0, 1, 2, 3].map(v => HSEQ.map(ch => ch[v] + 'h').join(' ')));
