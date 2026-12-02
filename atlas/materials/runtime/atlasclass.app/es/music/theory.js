// Music theory, computed: pitch spelling, intervals, scales, keys, chords, Roman numerals and the common voice-leading
// errors. Pure functions, no three.js and no DOM, so the chapters (model.js), the practice questions, the exam pools and
// their checks all compute from the same rules. A note is written as a string: letter, accidental, octave (scientific
// pitch notation, middle C = C4): 'C4', 'F#4', 'Bb3', 'Ebb5', 'Fx4' (x = double sharp). Accidentals are spelled out (F#
// and Gb are different notes that sound the same): everything here keeps the letter names right.

export const LETTERS = 'CDEFGAB';
const SEMIS = [0, 2, 4, 5, 7, 9, 11];                 // C D E F G A B above C
const ACC = { bb: -2, b: -1, '': 0, n: 0, '#': 1, x: 2, '##': 2 };
const ACC_OUT = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: 'x' };
const ACC_SHOW = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };

// ---------- pitch ----------
// 'F#4' → { letter: 'F', step: 3, acc: 1, oct: 4, dia: 31 (diatonic index: steps above C0), midi: 66 }
export function parse(s) {
  if (typeof s === 'object') return s;
  const m = /^([A-Ga-g])(bb|b|n|#|##|x)?(-?\d+)?$/.exec(String(s).trim());
  if (!m) throw new Error(`no es una nota: ${s}`);
  const letter = m[1].toUpperCase(), step = LETTERS.indexOf(letter), acc = ACC[m[2] ?? ''], oct = m[3] === undefined ? 4 : +m[3];
  return { letter, step, acc, oct, dia: oct * 7 + step, midi: 12 * (oct + 1) + SEMIS[step] + acc };
}
// back to text: note({ step, acc, oct }) → 'F#4'
export const note = ({ step, acc, oct }) => LETTERS[step] + ACC_OUT[acc] + oct;
export const fromDia = (dia, acc = 0) => note({ step: ((dia % 7) + 7) % 7, acc, oct: Math.floor(dia / 7) });
export const midi = s => parse(s).midi;
export const freq = s => 440 * 2 ** ((midi(s) - 69) / 12);
export const pc = s => ((midi(s) % 12) + 12) % 12;                     // pitch class, C = 0
export const name = s => { const p = parse(s); return p.letter + ACC_OUT[p.acc]; };   // 'F#' (no octave)
// for reading: 'F♯4', or 'F♯' with octave false
export const show = (s, octave = true) => { const p = parse(s); return p.letter + ACC_SHOW[p.acc] + (octave ? p.oct : ''); };
export const enharmonic = (a, b) => midi(a) === midi(b);

// ---------- intervals ----------
// size: 1 unison … 8 octave (9, 10 … compound); quality: P M m A d (AA, dd for doubly)
const PERFECT = new Set([1, 4, 5]);
const BASE = [0, 2, 4, 5, 7, 9, 11];                  // semitones of the major / perfect interval of each simple size − 1
export const IVL_NAMES = { 1: 'unison', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'octave' };
export const QUAL_NAMES = { P: 'perfect', M: 'major', m: 'minor', A: 'augmented', d: 'diminished', AA: "doblemente aumentado", dd: "doblemente disminuido" };
// the interval from a up to b (b may be below: the interval is then measured down, and dir is −1)
export function interval(a, b) {
  let A = parse(a), B = parse(b), dir = 1;
  if (B.dia < A.dia || (B.dia === A.dia && B.midi < A.midi)) { [A, B] = [B, A]; dir = -1; }
  const steps = B.dia - A.dia, size = steps + 1, simple = (steps % 7) + 1, oct = Math.floor(steps / 7);
  const semis = B.midi - A.midi, off = semis - 12 * oct - BASE[simple - 1];
  const q = PERFECT.has(simple) ? { '-2': 'dd', '-1': 'd', 0: 'P', 1: 'A', 2: 'AA' }[off] : { '-3': 'dd', '-2': 'd', '-1': 'm', 0: 'M', 1: 'A', 2: 'AA' }[off];
  if (!q) throw new Error(`no hay nombre de intervalo para ${a}–${b}`);
  return { quality: q, size, simple, semis, dir, compound: size > 8, name: q + size, long: `${QUAL_NAMES[q]} ${IVL_NAMES[size] ?? ordinal(size)}` };
}
const ordinal = n => n === 9 ? 'ninth' : n === 10 ? 'tenth' : n === 11 ? 'eleventh' : n === 12 ? 'twelfth' : n === 13 ? 'thirteenth' : n === 15 ? "octava doble" : `${n}th`;
// 'M3', 'P5', 'm7', 'A4', 'd5', 'P8', 'M10' → { quality, size }
export function ivl(s) {
  const m = /^(-)?(AA|dd|P|M|m|A|d)(\d+)$/.exec(s);
  if (!m) throw new Error(`no es un intervalo: ${s}`);
  return { down: !!m[1], quality: m[2], size: +m[3] };
}
// the note an interval above (or, with '-P5', below) a note
export function transpose(s, iv) {
  const p = parse(s), { down, quality, size } = ivl(iv), steps = size - 1, simple = steps % 7, oct = Math.floor(steps / 7);
  const off = PERFECT.has(simple + 1) ? { dd: -2, d: -1, P: 0, A: 1, AA: 2 }[quality] : { dd: -3, d: -2, m: -1, M: 0, A: 1, AA: 2 }[quality];
  if (off === undefined) throw new Error(`no ${iv}`);
  const semis = 12 * oct + BASE[simple] + off, dia = p.dia + (down ? -steps : steps), target = p.midi + (down ? -semis : semis);
  const step = ((dia % 7) + 7) % 7, o = Math.floor(dia / 7), natural = 12 * (o + 1) + SEMIS[step];
  return note({ step, acc: target - natural, oct: o });
}
// inversion of a simple interval: size 9 − n, quality swapped (M↔m, A↔d, P stays)
export const invert = iv => { const { quality, size } = ivl(iv), s = ((size - 1) % 7) + 1; return ({ P: 'P', M: 'm', m: 'M', A: 'd', d: 'A' })[quality] + (s === 1 ? 8 : s === 8 ? 1 : 9 - s); };
export const CONSONANT = new Set(['P1', 'm3', 'M3', 'P5', 'm6', 'M6', 'P8']);   // P4 is consonant except above the bass

// ---------- scales ----------
const PATTERNS = {
  major: ['M2', 'M3', 'P4', 'P5', 'M6', 'M7'],
  natural: ['M2', 'm3', 'P4', 'P5', 'm6', 'm7'],
  harmonic: ['M2', 'm3', 'P4', 'P5', 'm6', 'M7'],
  melodic: ['M2', 'm3', 'P4', 'P5', 'M6', 'M7'],          // ascending; descending is natural minor
  ionian: ['M2', 'M3', 'P4', 'P5', 'M6', 'M7'], dorian: ['M2', 'm3', 'P4', 'P5', 'M6', 'm7'], phrygian: ['m2', 'm3', 'P4', 'P5', 'm6', 'm7'],
  lydian: ['M2', 'M3', 'A4', 'P5', 'M6', 'M7'], mixolydian: ['M2', 'M3', 'P4', 'P5', 'M6', 'm7'], aeolian: ['M2', 'm3', 'P4', 'P5', 'm6', 'm7'],
  locrian: ['m2', 'm3', 'P4', 'd5', 'm6', 'm7'],
  wholetone: ['M2', 'M3', 'A4', 'A5', 'A6'],
  pentatonic: ['M2', 'M3', 'P5', 'M6'], minorpentatonic: ['m3', 'P4', 'P5', 'm7'],
};
export const MODES = ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'];
// one octave up from the tonic, tonic repeated at the top: scale('D4', 'major') → ['D4', 'E4', 'F#4', … 'D5']
export const scale = (tonic, kind = 'major') => {
  if (kind === 'chromatic') return chromatic(tonic);
  const t = parse(tonic), top = note({ ...t, oct: t.oct + 1 });
  return [note(t), ...PATTERNS[kind].map(iv => transpose(note(t), iv)), top];
};
// chromatic scale: sharps going up (flats would be spelled going down)
const chromatic = tonic => { const out = [tonic]; let n = tonic; for (let i = 0; i < 12; i++) { const p = parse(n), up = transpose(n, p.letter === 'E' || p.letter === 'B' || p.acc > 0 ? 'm2' : 'A1'); out.push(up); n = up; } return out; };
// scale degree names
export const DEGREES = ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant', 'submediant', "sensible"];
export const SUBTONIC = 'subtonic';                   // a whole step below the tonic (natural minor's ♭7)

// ---------- keys ----------
// A key is { tonic: 'D', mode: 'major' | 'minor' }, written 'D' (major) or 'd' (minor), 'Bb', 'f#'.
export const key = k => typeof k === 'object' ? k : { tonic: k[0].toUpperCase() + k.slice(1), mode: k[0] === k[0].toUpperCase() ? 'major' : 'minor' };
export const keyName = k => { const K = key(k); return `${show(K.tonic + '4', false)} ${K.mode}`; };
export const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
// sharps (+) or flats (−) in the signature: count('D') = 2, count('c') = −3, count('Gb') = −6
export function count(k) {
  const K = key(k), major = K.mode === 'major' ? K.tonic : name(transpose(K.tonic + '4', 'm3'));
  const p = parse(major + '4'), fifths = [0, 2, 4, -1, 1, 3, 5][p.step] + 7 * p.acc;   // C G D A E B F#… on the line of fifths
  if (Math.abs(fifths) > 7) throw new Error(`${k} tiene más de 7 alteraciones`);
  return fifths;
}
export const signature = k => { const n = count(k); return n >= 0 ? SHARPS.slice(0, n).map(l => l + '#') : FLATS.slice(0, -n).map(l => l + 'b'); };
// a note spelled as the key's signature makes it: in D major, F → F#
export const inKey = (k, letterOct) => { const p = parse(letterOct), a = signature(k).find(x => x[0] === p.letter); return a ? note({ ...p, acc: a.endsWith('#') ? 1 : -1 }) : note({ ...p, acc: 0 }); };
// the key with n sharps (n > 0) or flats (n < 0)
export const fromCount = (n, mode = 'major') => {
  const maj = ["Cb", "Gb", "Db", "Ab", "Eb", "Bb", 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'][n + 7];
  return mode === 'major' ? maj : name(transpose(maj + '4', '-m3')).toLowerCase();
};
export const relative = k => { const K = key(k); return K.mode === 'major' ? name(transpose(K.tonic + '4', '-m3')).toLowerCase() : name(transpose(K.tonic + '4', 'm3')); };
export const parallel = k => { const K = key(k); return K.mode === 'major' ? K.tonic.toLowerCase() : K.tonic; };
// closely related: signatures differ by at most one accidental (the relative, and the keys a fifth above and below with their relatives)
export const closelyRelated = (a, b) => Math.abs(count(a) - count(b)) <= 1 && !(key(a).tonic === key(b).tonic && key(a).mode === key(b).mode);
export const CIRCLE = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', "Gb", "Db", "Ab", "Eb", "Bb", 'F'];   // majors round the circle of fifths
// the key's scale (minor: natural, or harmonic / melodic)
export const keyScale = (k, form = 'natural', oct = 4) => { const K = key(k); return scale(K.tonic + oct, K.mode === 'major' ? 'major' : form); };

// ---------- chords ----------
// triads and seventh chords by quality, built in thirds from the root
export const QUALITIES = {
  M: ['M3', 'P5'], m: ['m3', 'P5'], d: ['m3', 'd5'], A: ['M3', 'A5'],
  M7: ['M3', 'P5', 'M7'], Mm7: ['M3', 'P5', 'm7'], m7: ['m3', 'P5', 'm7'], 'ø7': ['m3', 'd5', 'm7'], o7: ['m3', 'd5', 'd7'],
};
export const QUALITY_NAMES = { M: 'major', m: 'minor', d: 'diminished', A: 'augmented', M7: "séptima mayor", Mm7: "séptima mayor-menor (de dominante)",
  m7: "séptima menor", 'ø7': "séptima semidisminuida", o7: "séptima disminuida (completa)" };
export const chord = (root, q) => [root, ...QUALITIES[q].map(iv => transpose(root, iv))];
// figures for each inversion (bass = root, third, fifth, seventh)
export const TRIAD_FIGS = ['', '6', '64'], SEVENTH_FIGS = ['7', '65', '43', '42'];
export const FIG_NAMES = { '': "estado fundamental", 6: "primera inversión", 64: "segunda inversión", 7: "estado fundamental", 65: "primera inversión", 43: "segunda inversión", 42: "tercera inversión" };
// what chord do these notes make (any order, any octave, doublings allowed): { root, quality, inversion, fig }
export function identify(notes, opts = {}) {
  const ns = notes.map(parse), bass = ns.reduce((a, b) => (b.midi < a.midi ? b : a));
  const letters = [...new Set(ns.map(n => n.step))];
  for (const r of ns) {
    const thirds = letters.map(s => ((s - r.step + 7) % 7));
    if (!thirds.every(t => t % 2 === 0)) continue;               // every letter a third, fifth or seventh above r
    const rootName = note({ ...r, oct: 4 }), stack = [...new Set(thirds)].sort();
    for (const [q, ivs] of Object.entries(QUALITIES)) {
      if (ivs.length + 1 !== stack.length) continue;
      const want = chord(rootName, q).map(name);
      if (want.every(w => ns.some(n => name(note(n)) === w)) && ns.every(n => want.includes(name(note(n))))) {
        const inv = want.indexOf(name(note(bass)));
        return { root: name(rootName), quality: q, inversion: inv, fig: (ivs.length === 2 ? TRIAD_FIGS : SEVENTH_FIGS)[inv] };
      }
    }
  }
  // part writing leaves out the fifth of a root-position chord: try again with it supplied (root in the bass only)
  if (!opts.incomplete) for (const [q, ivs] of Object.entries(QUALITIES)) {
    const want = chord(note({ ...bass, oct: 4 }), q), fifth = want[2];
    if (ns.every(n => want.map(name).includes(name(note(n)))) && !ns.some(n => name(note(n)) === name(fifth)) && want.filter((_, i) => i !== 2).every(w => ns.some(n => name(note(n)) === name(w)))) {
      const r = identify([...notes, fifth], { incomplete: true });
      if (r && r.inversion === 0) return { ...r, incomplete: true };
    }
  }
  return null;
}

// ---------- Roman numerals ----------
// Each degree's chord in a key: major from the major scale; minor from harmonic minor for V and vii° (raised leading
// tone), natural minor otherwise (III, iv, VI, ♭VII). A numeral: 'V7', 'ii65', 'viio7', 'iiø7', 'I64', 'V/V', 'viio7/V', 'bVII', 'N6'.
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const triadQ = (a, b, c) => { const i1 = interval(a, b).name, i2 = interval(a, c).name; return i1 === 'M3' ? (i2 === 'P5' ? 'M' : 'A') : i2 === 'P5' ? 'm' : 'd'; };
const seventhQ = ns => Object.keys(QUALITIES).find(q => q.length > 1 && chord(ns[0], q).every((n, i) => name(n) === name(ns[i])));
// the diatonic chord on degree d (1–7) of key k, as notes from octave 4 (minor's V and vii from harmonic minor)
export function diatonic(k, d, seventh = false) {
  const K = key(k), sc = K.mode === 'major' ? keyScale(k) : keyScale(k, 'natural'), hm = K.mode === 'minor' ? keyScale(k, 'harmonic') : null;
  const use = (K.mode === 'minor' && (d === 5 || d === 7)) ? hm : sc;
  const ext = [...use.slice(0, 7), ...use.slice(0, 7).map(n => transpose(n, 'P8'))];
  return [0, 2, 4, ...(seventh ? [6] : [])].map(i => ext[d - 1 + i]);
}
export const numeralOf = (q, d) => { const r = ROMAN[d - 1]; return q === 'M' || q === 'A' || q === 'M7' || q === 'Mm7' ? r + (q === 'A' ? '+' : '') : r.toLowerCase() + (q === 'd' ? 'o' : q === 'ø7' ? 'ø' : q === 'o7' ? 'o' : ''); };
// parse and spell a numeral in a key: roman('D', 'V65') → { notes: ['C#4','E4','G4','A4'] (root first), quality: 'Mm7', inversion: 1, bass: 'C#' }
export function roman(k, num) {
  const K = key(k);
  const [main, of] = num.split('/');
  if (of) {                                             // secondary function: the chord of `main` in the key of `of`'s root
    const t = roman(k, of), tk = { tonic: name(t.notes[0]), mode: t.quality === 'm' || t.quality === 'm7' ? 'minor' : 'major' };
    const r = roman(tk.mode === 'minor' && /^(V|vii)/.test(main) ? { ...tk } : tk, main);
    return { ...r, secondary: of };
  }
  const m = /^(b|#)?(N|It|Fr|Ger|vii|iii|iv|vi|ii|i|VII|III|IV|VI|II|I|V|v)(o|ø|\+)?(7|65|43|42|6|64)?$/.exec(main);
  if (!m) throw new Error(`no es un número romano: ${num}`);
  const [, chromaticAcc, rn, sym, fig = ''] = m;
  if (rn === 'N') { const root = transpose(K.tonic + '4', 'm2'); return spelled(chord(root, 'M'), 'M', 1, num); }   // Neapolitan, in first inversion
  const d = ROMAN.indexOf(rn.toUpperCase()) + 1, upper = rn === rn.toUpperCase(), seventh = ['7', '65', '43', '42'].includes(fig);
  let root = diatonic(k, d)[0];
  if (chromaticAcc) root = note({ ...parse(root), acc: parse(root).acc + (chromaticAcc === 'b' ? -1 : 1) });
  // in minor, a lowercase v or VII is the natural-minor chord (no raised leading tone)
  if (K.mode === 'minor' && (rn === 'v' || rn === 'VII')) root = keyScale(k, 'natural')[d - 1];
  let q;
  if (sym === 'o') q = seventh ? 'o7' : 'd';
  else if (sym === 'ø') q = 'ø7';
  else if (sym === '+') q = 'A';
  else if (seventh) {
    const dia = diatonic(k, d, true);
    if (K.mode === 'minor' && (rn === 'v' || rn === 'VII')) q = upper ? 'Mm7' : 'm7';
    else q = upper ? (seventhQ(dia) === 'M7' ? 'M7' : 'Mm7') : 'm7';
    if (!chromaticAcc && !sym && seventhQ(dia) && (upper === (seventhQ(dia) === 'M7' || seventhQ(dia) === 'Mm7'))) q = seventhQ(dia);
  } else q = upper ? 'M' : 'm';
  const inv = seventh ? SEVENTH_FIGS.indexOf(fig) : TRIAD_FIGS.indexOf(fig);
  return spelled(chord(root, q), q, inv, num);
}
const spelled = (notes, quality, inversion, num) => ({ num, notes, quality, inversion, bass: name(notes[inversion]), names: notes.map(name) });
// the numeral for a chord's notes in a key (diatonic or secondary dominant / leading-tone), e.g. analyze('C', ['B3','D4','F4','G4']) → 'V65'
export function analyze(k, notes) {
  const c = identify(notes);
  if (!c) return null;
  // the key's own diatonic numerals first, then secondary function, then the other mode's (mixture): so V7/ii in major is
  // read as V7/ii, not as a chromatic VI7
  const major = key(k).mode === 'major';
  const cands = major ? ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viio', 'viiø'] : ['i', 'iio', 'iiø', 'III', 'iv', 'v', 'V', 'VI', 'VII', 'viio', 'III+'];
  const mixture = major ? ['i', 'iio', 'iiø', 'III', 'iv', 'v', 'VI', 'VII'] : ['I', 'ii', 'iii', 'IV', 'vi', 'viiø'];
  const seventh = c.quality.length > 1;
  const figs = seventh ? SEVENTH_FIGS : TRIAD_FIGS;
  const tryNum = (n, kk = k) => { try { const r = roman(kk, n); return r.names.every((x, i) => x === chord(c.root + '4', c.quality).map(name)[i]) && r.quality === c.quality ? n : null; } catch { return null; } };
  for (const base of cands) { const n = tryNum(base + figs[c.inversion]); if (n) return n; }
  // a major tonic in a minor key is a Picardy third (I), not V/iv
  if (!major) { const n = tryNum('I' + figs[c.inversion], parallel(k)); if (n) return n; }
  for (const of of major ? ['ii', 'iii', 'IV', 'V', 'vi'] : ['III', 'iv', 'V', 'VI', 'VII']) for (const base of ['V', 'viio', 'viiø']) {
    const n = `${base}${figs[c.inversion]}/${of}`; if (tryNum(n)) return n;
  }
  // mixture: the chord borrowed from the parallel key, its root marked ♭ (b) where it is lowered (♭III, ♭VI, ♭VII in major)
  for (const base of mixture) {
    const n = tryNum(base + figs[c.inversion], parallel(k)); if (!n) continue;
    const d = ROMAN.indexOf(base.replace(/[oø]$/, '').toUpperCase()) + 1, here = parse(diatonic(k, d)[0]).acc, there = parse(roman(parallel(k), n).notes[0]).acc;
    return (there < here ? 'b' : there > here ? '#' : '') + n;
  }
  return null;
}
// the figured-bass numerals a numeral's figure stands for (for reading): '65' → ['6', '5']
export const figParts = fig => ({ '': [], 6: ['6'], 64: ['6', '4'], 7: ['7'], 65: ['6', '5'], 43: ['4', '3'], 42: ['4', '2'] })[fig] ?? [fig];
// harmonic function of a degree: T tonic, PD predominant, D dominant
export const FUNCTION = { 1: 'T', 2: 'PD', 3: 'T', 4: 'PD', 5: 'D', 6: 'T', 7: 'D' };

// ---------- rhythm and meter ----------
export const DUR = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };   // in quarter notes
// meter: '3/4' → { beats, unit, kind: simple | compound, type: duple | triple | quadruple, beat: length of a beat in quarters }
export function meter(ts) {
  const [n, d] = ts.split('/').map(Number), unit = 4 / d, compound = n % 3 === 0 && n > 3;
  const beats = compound ? n / 3 : n, beat = compound ? 3 * unit : unit;
  return { n, d, beats, beat, bar: n * unit, kind: compound ? 'compound' : 'simple', type: { 2: 'duple', 3: 'triple', 4: 'quadruple' }[beats] ?? `${beats} beats` };
}

// ---------- voice leading (SATB) ----------
// chords as [S, A, T, B] notes. Ranges, spacing, crossing, doubling and the parallels the AP scoring guidelines name.
export const RANGES = { S: ['C4', 'G5'], A: ['G3', 'D5'], T: ['C3', 'G4'], B: ['E2', 'C4'] };
const VOICES = ['S', 'A', 'T', 'B'];
export function vlErrors(chords, k = null) {
  const errs = [], P = chords.map(c => c.map(parse));
  P.forEach((c, i) => {
    c.forEach((n, v) => { const [lo, hi] = RANGES[VOICES[v]].map(midi); if (n.midi < lo || n.midi > hi) errs.push({ at: i, kind: 'range', voice: VOICES[v] }); });
    for (let v = 0; v < 3; v++) if (c[v].midi < c[v + 1].midi) errs.push({ at: i, kind: 'crossing', voices: VOICES[v] + VOICES[v + 1] });
    for (let v = 0; v < 2; v++) if (c[v].midi - c[v + 1].midi > 12) errs.push({ at: i, kind: 'spacing', voices: VOICES[v] + VOICES[v + 1] });
    if (k) {   // doubled leading tone
      const lt = name(transpose(key(k).tonic + '4', 'M7'));
      if (c.filter(n => name(note(n)) === lt).length > 1) errs.push({ at: i, kind: 'doubled leading tone' });
    }
  });
  for (let i = 1; i < P.length; i++) for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) {
    const [x0, y0, x1, y1] = [P[i - 1][a], P[i - 1][b], P[i][a], P[i][b]];
    // the same perfect interval (P5, or P8 / unison, compound or not) in both chords, the voices having moved: parallel or
    // contrary fifths and octaves (both unacceptable in the AP guidelines)
    const kindOf = (x, y) => { const s = ((x.midi - y.midi) % 12 + 12) % 12, l = ((x.dia - y.dia) % 7 + 7) % 7; return s === 7 && l === 4 ? 'fifths' : s === 0 && l === 0 ? 'octaves' : null; };
    const k0 = kindOf(x0, y0), k1 = kindOf(x1, y1);
    if (k0 && k0 === k1 && x0.midi !== x1.midi) errs.push({ at: i, kind: `parallel ${k1}`, voices: VOICES[a] + VOICES[b] });
    // overlap: a voice moves past where its neighbour just was
    if (b === a + 1 && (x1.midi < y0.midi || y1.midi > x0.midi)) errs.push({ at: i, kind: 'overlap', voices: VOICES[a] + VOICES[b] });
  }
  // hidden (direct) fifths and octaves in the outer voices, the soprano leaping
  for (let i = 1; i < P.length; i++) {
    const [s0, b0, s1, b1] = [P[i - 1][0], P[i - 1][3], P[i][0], P[i][3]];
    const iv = ((s1.midi - b1.midi) % 12 + 12) % 12, same = Math.sign(s1.midi - s0.midi) === Math.sign(b1.midi - b0.midi) && s1.midi !== s0.midi;
    const prev = ((s0.midi - b0.midi) % 12 + 12) % 12;
    if (same && (iv === 7 || iv === 0) && prev !== iv && Math.abs(s1.dia - s0.dia) > 1) errs.push({ at: i, kind: `hidden ${iv === 7 ? 'fifths' : 'octaves'}`, voices: 'SB' });
  }
  return errs;
}
