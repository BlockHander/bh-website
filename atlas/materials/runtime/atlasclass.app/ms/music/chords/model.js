// Triads and seventh chords: every chord, numeral and figure the pages quote and the figure draws, computed from the
// rules in ../theory.js (none typed twice). Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL). Notes are scientific pitch names ('G4', 'C#5'); 'dia' is a note's diatonic index (staff steps).
import * as T from '../theory.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { open: 16, stack: 12, quality: 16, major: 14, minor: 14, inversion: 12, figures: 12, realize: 12, sevenths: 15, resolve: 8, seventhinv: 16 };
export const STILL = { open: 13, stack: 9, quality: 6, major: 9, minor: 9, inversion: 6, figures: 6, realize: 11, sevenths: 7.5, resolve: 2.5, seventhinv: 14 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a scene that steps through n things, RUN / n seconds each: which one, and how far through it
export const stepAt = (s, key, n) => { const c = clk(s, key) % RUN[key], w = RUN[key] / n, k = Math.floor(c / w); return { k: Math.min(k, n - 1), u: frac(c / w) }; };
export const sh = n => T.show(n, false);
export const dia = n => T.parse(n).dia;
const ROLE = ['root', 'third', 'fifth', 'seventh'];
export const ROLES = ROLE;

// ---------- the opener: I vi IV V7 in C, each a stack of thirds on the staff and pressed on the keys ----------
export const OPEN_KEY = 'C';
export const OPEN_PROG = ['I', 'vi', 'IV', 'V7'];                      // V7 leads back round to I when the loop closes
export const OPEN = OPEN_PROG.map(r => T.roman(OPEN_KEY, r));
export const openAt = s => stepAt(s, 'open', OPEN.length);

// ---------- 3.1 a chord's members: root, third, fifth, seventh, stacked a third apart ----------
export const STACK = T.chord('G4', 'Mm7');                              // G4 B4 D5 F5
export const STACK_IVL = STACK.map(n => T.interval(STACK[0], n));      // above the root: P1 M3 P5 m7
// members appear one at a time (0.15 of the run each), sound together, then fade
export const stackShown = (u, i) => smooth(0.06 + 0.15 * i, 0.12 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 3.1 triad qualities: one root, four stacks of two thirds ----------
export const Q_ROOT = 'C4';
const thirdsOf = ns => ns.slice(1).map((n, i) => T.interval(ns[i], n));
export const TRIADS = ['M', 'm', 'd', 'A'].map(q => { const notes = T.chord(Q_ROOT, q); return { q, name: T.QUALITY_NAMES[q], notes, thirds: thirdsOf(notes), fifth: T.interval(notes[0], notes[2]) }; });
export const SYMBOL = { M: '', m: 'm', d: 'dim', A: '+', M7: 'maj7', Mm7: '7', m7: 'm7', 'ø7': 'm7♭5', o7: 'dim7' };   // lead-sheet suffixes
export const leadSym = (root, q, bass) => `${sh(root + '4')}${SYMBOL[q]}${bass && T.name(bass) !== T.name(root + '4') ? `/${sh(bass)}` : ''}`;
export const qualityAt = s => stepAt(s, 'quality', TRIADS.length);

// ---------- 3.2 the diatonic triads of D major and D minor ----------
export const MAJ_KEY = 'D', MIN_KEY = 'd';
const triadsIn = k => [1, 2, 3, 4, 5, 6, 7].map(d => { const notes = T.diatonic(k, d), id = T.identify(notes); return { d, notes, q: id.quality, num: T.numeralOf(id.quality, d), degree: T.DEGREES[d - 1] }; });
export const MAJOR = triadsIn(MAJ_KEY), MINOR = triadsIn(MIN_KEY);
// minor's raised leading tone (from harmonic minor) and the natural-minor chords it replaces
export const LT_MINOR = T.keyScale(MIN_KEY, 'harmonic')[6], SUBTONIC = T.keyScale(MIN_KEY, 'natural')[6];
export const NATURAL_V = T.roman(MIN_KEY, 'v'), NATURAL_VII = T.roman(MIN_KEY, 'VII');
export const III_AUG = T.chord(T.keyScale(MIN_KEY, 'harmonic')[2], 'A');   // III built on harmonic minor: augmented
export const diatAt = (s, key) => stepAt(s, key, 7);
// the qualities, as the patterns students memorize
export const pattern = list => list.map(c => c.num).join(' ');

// ---------- 3.3 inversions: one triad, its lowest note moving up an octave each time ----------
export const INV_TRIAD = T.chord('E4', 'm');                            // E4 G4 B4: inside the treble staff in every position
export const SEV_INV = T.chord('G2', 'Mm7');                            // G2 B2 D3 F3, on the bass staff
// n positions, RUN / n seconds each. In the last MOVE seconds of position k the bass (note k) lifts an octave; at the
// end of the last position every lifted note drops back, so the loop closes on root position.
export const MOVE = 0.9;
export function inversionAt(s, key, notes) {
  const n = notes.length, R = RUN[key], w = R / n, c = clk(s, key) % R, k = Math.min(Math.floor(c / w), n - 1);
  const lift = notes.map((_, i) => i === n - 1 ? 0 : smooth((i + 1) * w - MOVE, (i + 1) * w, c) - smooth(R - MOVE, R, c));
  const pos = notes.map((m, i) => dia(m) + 7 * lift[i]);                // continuous staff position (diatonic index)
  const now = notes.map((m, i) => i < k ? T.transpose(m, 'P8') : m);    // the settled notes of position k
  const moving = (c % w) > w - MOVE;
  return { k, lift, pos, now, bass: now[k], moving, u: (c % w) / w, t: smooth(w - MOVE, w, c % w) };
}
// the settled notes of every position (for offsets of seconds, and the text)
export const positions = notes => notes.map((_, k) => notes.map((m, i) => i < k ? T.transpose(m, 'P8') : m));
export const INV_NAMES = ["kedudukan akar", "penyongsangan pertama", "penyongsangan kedua", "penyongsangan ketiga"];

// ---------- 3.3 figures: intervals above the bass, octaves reduced ----------
// the figure's number for an upper note: the interval's size above the bass, compound intervals reduced (10th → 3rd)
export const figNum = (bass, n) => { const s = T.interval(bass, n).simple; return s === 1 ? 8 : s; };
// the full figure, largest first, octaves left out: [5, 3], [6, 3], [6, 4]
export const figureOf = (bass, ups) => [...new Set(ups.map(n => figNum(bass, n)))].filter(x => x !== 8).sort((a, b) => b - a);
// G major: the same three upper notes, the bass on G, then B, then D
export const FIG_UP = ['D4', 'G4', 'B4'];
export const FIG_BASS = T.chord('G2', 'M');                             // G2 B2 D3
export const FIGS = FIG_BASS.map(b => ({ bass: b, figs: figureOf(b, FIG_UP), each: FIG_UP.map(n => ({ n, iv: T.interval(b, n), fig: figNum(b, n) })) }));
export const figAt = s => {
  const R = RUN.figures, w = R / FIG_BASS.length, c = clk(s, 'figures') % R, k = Math.floor(c / w);
  // the bass slides to the next chord member in the last MOVE seconds of each (from D back down to G at the end)
  const t = smooth(w - MOVE, w, c % w), from = dia(FIG_BASS[k]), to = dia(FIG_BASS[(k + 1) % FIG_BASS.length]);
  return { k, t, u: (c % w) / w, bassDia: from + (to - from) * t };
};

// ---------- 3.3 realizing a figured bass in D minor ----------
// A figure's numbers as intervals above the bass: letters counted up from the bass, spelled by the key signature;
// '+' (or a slash) raises that note a half step; an accidental alone applies to the third above the bass.
const FIG_IVLS = { '': ['3', '5'], 6: ['3', '6'], '6+': ['3', '6+'], '♯': ['3♯', '5'], 64: ['4', '6'], 7: ['3', '5', '7'], 65: ['3', '5', '6'], 43: ['3', '4', '6'], 42: ['2', '4', '6'] };
export function figChord(k, bass, fig) {
  const b = T.parse(bass);
  return [T.name(bass), ...FIG_IVLS[fig].map(f => {
    const steps = parseInt(f, 10) - 1, n = T.inKey(k, T.fromDia(b.dia + steps));
    return /[+♯]/.test(f) ? T.name(T.transpose(n, 'A1')) : T.name(n);
  })];
}
// the bass line with its figures (the given), and an upper-voice realization (three voices, keyboard style)
export const REAL_KEY = 'd';
export const REAL = [
  { bass: 'D3', fig: '', up: ['D4', 'A4', 'F5'] },
  { bass: 'E3', fig: '6+', up: ['C#4', 'G4', 'E5'] },
  { bass: 'F3', fig: '6', up: ['D4', 'A4', 'D5'] },
  { bass: 'G3', fig: '', up: ['G4', 'Bb4', 'D5'] },
  { bass: 'A3', fig: '♯', up: ['E4', 'A4', 'C#5'] },
  { bass: 'D3', fig: '', up: ['F4', 'A4', 'D5'] },
].map(c => { const all = [c.bass, ...c.up], id = T.identify(all); return { ...c, pcs: figChord(REAL_KEY, c.bass, c.fig), num: T.analyze(REAL_KEY, all), id, sym: leadSym(id.root, id.quality, c.bass) }; });
export const realAt = s => stepAt(s, 'realize', REAL.length);

// ---------- 3.4 seventh chord qualities: one root, five stacks of three thirds ----------
export const S_ROOT = 'E4';
export const SEVENTHS = ['M7', 'Mm7', 'm7', 'ø7', 'o7'].map(q => { const notes = T.chord(S_ROOT, q); return { q, name: T.QUALITY_NAMES[q], notes, thirds: thirdsOf(notes), triad: T.identify(notes.slice(0, 3)).quality, seventh: T.interval(notes[0], notes[3]) }; });
export const SEV_ABBR = { M7: 'MM7', Mm7: 'Mm7', m7: 'mm7', 'ø7': 'ø7', o7: '°7' };
export const seventhAt = s => stepAt(s, 'sevenths', SEVENTHS.length);
// the diatonic seventh chords of C major and C minor (minor's V7 and vii°7 from harmonic minor)
const seventhsIn = k => [1, 2, 3, 4, 5, 6, 7].map(d => { const notes = T.diatonic(k, d, true), q = T.identify(notes).quality; return { d, notes, q, num: T.numeralOf(q, d) + '7' }; });
export const SEV_MAJOR = seventhsIn('C'), SEV_MINOR = seventhsIn('c');

// ---------- 3.4 the chordal seventh, a dissonance, resolves down by step: V7 to I in C ----------
export const RES_KEY = 'C';
export const RES_FROM = { bass: 'G2', up: ['B3', 'F4', 'D5'] }, RES_TO = { bass: 'C3', up: ['C4', 'E4', 'C5'] };
// (the I leaves out its fifth, as a resolved V7 often does: it is named from the complete tonic triad on its bass)
export const RES_NUM = [T.analyze(RES_KEY, [RES_FROM.bass, ...RES_FROM.up]), T.analyze(RES_KEY, T.chord(RES_TO.bass, 'M'))];
export const RES_SEVENTH = RES_FROM.up.find(n => T.interval(RES_FROM.bass, n).simple === 7);
export const RES_LT = RES_FROM.up.find(n => T.name(n) === T.name(T.keyScale(RES_KEY)[6]));
// V7 sounds, every voice moves to I (MOVE s), I sounds, then both fade so the loop closes on V7
export const resAt = s => { const u = U(s, 'resolve'); return { u, t: smooth(0.42, 0.42 + MOVE / RUN.resolve, u), show: smooth(0, 0.05, u) * (1 - smooth(0.93, 1, u)) }; };

// ---------- 3.5 seventh-chord inversions: G7 in C (V7, V65, V43, V42) ----------
export const SEV_INV_KEY = 'C';
export const SEV_INV_NUMS = T.SEVENTH_FIGS.map(f => 'V' + f);
export const sevPos = positions(SEV_INV);
