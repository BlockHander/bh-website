// Harmony and voice leading I: every chord, voicing and label the pages quote and the figure draws. The voicings are
// the givens (written as [soprano, alto, tenor, bass]); their Roman numerals, motions, intervals, cadence types and
// voice-leading errors are computed here from ../theory.js (vlErrors, analyze, roman), so nothing is typed twice and a
// wrong note fails loudly at load. Each scene reads one clock (seconds); with reduced motion it holds STILL.
import * as T from '../theory.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { phrase: 12, motion: 16, cp: 16, ranges: 12, doubling: 24, errorsA: 30, errorsB: 30, function: 16, cadA: 24, cadB: 24, seventh: 24, invA: 24, invB: 24 };
export const STILL = { phrase: 9, motion: 3.2, cp: 10, ranges: 9, doubling: 2.5, errorsA: 4.6, errorsB: 4.6, function: 9.5, cadA: 4.5, cadB: 4.5, seventh: 6.5, invA: 6.5, invB: 6.5 };
// the clock starts each scene at its still moment, so a page opens on a frame that shows the idea
export const clk = (s, key) => s.reduced ? STILL[key] : s.c + STILL[key];
// where an example's moving notes are at u (0 → 1): they travel between u = a and b across n chords; reached is the
// last chord they have arrived at, k the chord they are leaving, t how far along (0 → 1)
export function progressAt(u, n, a = 0.06, b = 0.62) {
  const g = n > 1 ? Math.min(Math.max((u - a) / (b - a), 0), 1) * (n - 1) : 0, k = Math.max(Math.min(Math.floor(g), n - 2), 0), t = n > 1 ? smooth(0.3, 1, g - k) : 1;
  return { g, k, t, reached: n > 1 ? (g >= n - 1 ? n - 1 : k + (t >= 1 ? 1 : 0)) : 0, moving: n > 1 && g < n - 1 };
}
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// which example of a list is showing, and how far through it (u, 0 → 1)
export const pick = (s, key, list) => { const n = list.length, c = frac(clk(s, key) / RUN[key]) * n, k = Math.floor(c); return { k, u: c - k, ex: list[k] }; };

const VOICES = ['S', 'A', 'T', 'B'];
export const VOICE_NAMES = { S: 'soprano', A: 'alto', T: 'tenor', B: 'bass' };
export const RANGES = T.RANGES;

// ---------- analysis helpers ----------
// a chord's Roman numeral in a key; incomplete chords (a fifth left out) are checked against the numeral they are given
function numeral(k, chord, given) {
  const a = T.analyze(k, chord);
  if (a && given && a !== given && T.roman(k, a).names.join() !== T.roman(k, given).names.join()) throw new Error(`${chord} en ${k} es ${a}, no ${given}`);
  if (!a && given) { const want = T.roman(k, given), names = chord.map(T.name);
    if (!names.every(n => want.names.includes(n)) || T.name(chord[chord.length - 1]) !== want.bass) throw new Error(`${chord} no es ${given} en ${k}`); }
  return given ?? a;
}
// generic harmonic interval between two voices, compound reduced to a simple one (a tenth is a 3, a twelfth a 5)
export const harm = (hi, lo) => { const i = T.interval(lo, hi); return { ...i, gen: i.size > 8 ? ((i.size - 1) % 7) + 1 === 1 ? 8 : ((i.size - 1) % 7) + 1 : i.size }; };
// the motion between two voices from one chord to the next (CED PIT-4.A.2)
export function motion(hi0, hi1, lo0, lo1) {
  const a = Math.sign(T.midi(hi1) - T.midi(hi0)), b = Math.sign(T.midi(lo1) - T.midi(lo0));
  if (!a && !b) return 'static';
  if (!a || !b) return 'oblique';
  if (a !== b) return 'contrary';
  return T.interval(hi0, hi1).size === T.interval(lo0, lo1).size ? 'parallel' : 'similar';
}
// the cadence the last two chords make (CED FOR-1.A.2, PIT-2.I.1)
export function cadence(k, nums, chords) {
  const [a, b] = nums.slice(-2), [c0, c1] = chords.slice(-2), K = T.key(k), root = n => n.replace(/[67432]+$/, '');
  if (/^V(7)?$|^V(6|65|43|42)?$/.test(a) && /^[Ii]$|^[Ii]6/.test(b)) {
    const pac = /^V7?$/.test(a) && /^[Ii]$/.test(b) && T.name(c1[0]) === K.tonic;
    return { kind: pac ? 'PAC' : 'IAC', name: pac ? "auténtica perfecta" : "auténtica imperfecta", conclusive: pac, picardy: K.mode === 'minor' && b === 'I' };
  }
  if (root(b) === 'V') return K.mode === 'minor' && a === 'iv6' ? { kind: 'PHC', name: "semicadencia frigia", conclusive: false } : { kind: 'HC', name: "suspensiva", conclusive: false };
  if (/^(IV|iv)$/.test(a) && /^[Ii]$/.test(b)) return { kind: 'PC', name: "plagal", conclusive: true };
  if (/^V7?$/.test(a) && /^(vi|VI)$/.test(b)) return { kind: 'DC', name: "rota", conclusive: false };
  return null;
}
// an example: key, numerals, voicings; analysis and errors computed (an error-free example must have none)
function ex(key, nums, chords, more = {}) {
  const rn = chords.map((c, i) => numeral(key, c, nums[i]));
  const errors = chords[0].length === 4 ? T.vlErrors(chords, key) : [];
  if (more.ref !== undefined) {   // ref, not want: a CODE_KEY, so the translator leaves these error labels in English
    const got = errors.map(e => `${e.kind}${e.voices ? ' ' + e.voices : ''}`).sort().join('|'), want = [].concat(more.ref).sort().join('|');
    if (got !== want) throw new Error(`${nums} en ${key}: errores ${got || 'none'}, se esperaba ${want || 'none'}`);
  }
  return { key, nums: rn, chords, errors, keyName: T.keyName(key), ...more };
}
export const errText = e => `${e.kind}${e.voices ? ` (${e.voices.split('').map(v => VOICE_NAMES[v]).join('–')})` : ''}`;

// ---------- opener: a four-voice phrase, T–PD–D–T, ending in a perfect authentic cadence ----------
export const PHRASE = ex('D', ['I', 'IV', 'V', 'I'], [['A4', 'F#4', 'D4', 'D3'], ['B4', 'G4', 'D4', 'G2'], ['C#5', 'E4', 'A3', 'A2'], ['D5', 'F#4', 'A3', 'D3']], { ref: [] });
export const fnOf = num => T.FUNCTION[['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(num.replace(/[^IViv]/g, '').toUpperCase()) + 1];
PHRASE.fns = PHRASE.nums.map(fnOf);
PHRASE.cad = cadence(PHRASE.key, PHRASE.nums, PHRASE.chords);

// ---------- 4.1 the four kinds of motion: soprano and bass, from one C major chord ----------
export const MOTIONS = [
  { name: "paralelo", s: ['E4', 'F4'], b: ['C3', 'D3'] },
  { name: "directo", s: ['E4', 'D4'], b: ['C3', 'F2'] },
  { name: 'oblique', s: ['E4', 'E4'], b: ['C3', 'A2'] },
  { name: "contrario", s: ['E4', 'F4'], b: ['C3', 'A2'] },
].map(m => ({ ...m, key: 'C', chords: [[m.s[0], m.b[0]], [m.s[1], m.b[1]]], got: motion(m.s[0], m.s[1], m.b[0], m.b[1]), ivs: [harm(m.s[0], m.b[0]), harm(m.s[1], m.b[1])] }));

// ---------- 4.1 soprano–bass counterpoint: a two-voice phrase in G major, its implied harmony ----------
export const CP_KEY = 'G';
export const CP = {
  s: ['D5', 'D5', 'B4', 'E5', 'D5', 'C5', 'A4', 'G4'],
  b: ['G2', 'F#2', 'G2', 'C3', 'B2', 'C3', 'D3', 'G2'],
  nums: ['I', 'V6', 'I', 'IV', 'I6', 'ii6', 'V', 'I'],
};
CP.chords = CP.s.map((n, i) => [n, CP.b[i]]);
CP.ivs = CP.s.map((n, i) => harm(n, CP.b[i]));
CP.motions = CP.s.slice(1).map((n, i) => motion(CP.s[i], n, CP.b[i], CP.b[i + 1]));
// every implied chord holds both its notes; no perfect interval repeats between moving voices (parallel or contrary)
CP.nums.forEach((num, i) => { const r = T.roman(CP_KEY, num); if (!r.names.includes(T.name(CP.s[i])) || r.bass !== T.name(CP.b[i])) throw new Error(`contrapunto ${i}: ${CP.s[i]}/${CP.b[i]} y no ${num}`); });
CP.ivs.forEach((iv, i) => { if (i && iv.semis % 12 === CP.ivs[i - 1].semis % 12 && [0, 7].includes(iv.semis % 12) && CP.motions[i - 1] !== 'oblique') throw new Error(`contrapunto ${i}: intervalos perfectos consecutivos`); });
CP.fns = CP.nums.map(fnOf);
CP.cad = cadence(CP_KEY, CP.nums, CP.chords);

// ---------- 4.2 SATB: ranges, close and open position ----------
export const SPACING = [
  ex('C', ['I'], [['C5', 'G4', 'E4', 'C3']], { name: "posición cerrada", ref: [] }),
  ex('C', ['I'], [['C5', 'E4', 'G3', 'C3']], { name: "posición abierta", ref: [] }),
];
// close position: the three upper voices as close as chord tones allow (no chord tone fits between neighbours)
export const isClose = c => { const names = new Set(c.map(T.name)); for (let v = 0; v < 2; v++) for (let m = T.midi(c[v + 1]) + 1; m < T.midi(c[v]); m++) for (const n of names) if (T.pc(n + '4') === ((m % 12) + 12) % 12) return false; return true; };
SPACING.forEach(e => { e.close = isClose(e.chords[0]); });

// ---------- 4.2 doubling: which chord member each voice takes ----------
export const MEMBERS = ['root', 'third', 'fifth', 'seventh'];
export const DOUBLING = [
  ex('C', ['I'], [['C5', 'G4', 'E4', 'C3']], { name: "estado fundamental: duplica la fundamental", ref: [] }),
  ex('C', ['I6'], [['C5', 'G4', 'C4', 'E3']], { name: "primera inversión: completa, duplica una nota tonal", ref: [] }),
  ex('C', ['I64'], [['C5', 'E4', 'G3', 'G2']], { name: "acorde de cuarta y sexta: duplica el bajo", ref: [] }),
  ex('C', ['V'], [['D5', 'G4', 'B3', 'G2']], { name: "la sensible: nunca se duplica", ref: [] }),
  ex('C', ['V7'], [['B4', 'F4', 'G3', 'G2']], { name: "V7 sin su quinta: duplica la fundamental", ref: [] }),
  ex('C', ['I'], [['C5', 'E4', 'C4', 'C3']], { name: "después de un V7 completo: tres fundamentales y una tercera", ref: [] }),
];
// for each voice, which member of its numeral's chord it sings
export const membersOf = e => { const r = T.roman(e.key, e.nums[0]); return e.chords[0].map(n => r.names.indexOf(T.name(n))); };
export const tendency = (e, n) => { const r = T.roman(e.key, e.nums[0]), lt = T.name(T.transpose(T.key(e.key).tonic + '4', 'M7')); return T.name(n) === lt ? 'leading tone' : r.names.length === 4 && T.name(n) === r.names[3] ? "séptima del acorde" : null; };
DOUBLING.forEach(e => { e.members = membersOf(e); e.count = MEMBERS.map((_, m) => e.members.filter(x => x === m).length); });

// ---------- 4.2 errors: two-chord examples in C major, each with exactly the error it is named for ----------
export const ERRORS_A = [
  ex('C', ['I', 'IV'], [['G4', 'E4', 'G3', 'C3'], ['A4', 'F4', 'C4', 'F3']], { name: "quintas paralelas", ref: 'parallel fifths TB' }),
  ex('C', ['I', 'V'], [['C5', 'E4', 'G3', 'C3'], ['G4', 'D4', 'B3', 'G2']], { name: "octavas paralelas", ref: 'parallel octaves SB' }),
  ex('C', ['I', 'V'], [['G4', 'E4', 'C4', 'C3'], ['D5', 'D4', 'B3', 'G2']], { name: "quintas por movimiento contrario", ref: 'parallel fifths SB' }),
  ex('C', ['I', 'V'], [['C5', 'G4', 'E4', 'C3'], ['G5', 'B4', 'D4', 'G2']], { name: "octavas por movimiento contrario", ref: 'parallel octaves SB' }),
  ex('C', ['I', 'IV'], [['C5', 'E4', 'G3', 'C3'], ['C5', 'F4', 'A3', 'F3']], { name: "sin errores: la corrección", ref: [] }),
];
export const ERRORS_B = [
  ex('C', ['I', 'IV'], [['E5', 'G4', 'C4', 'C3'], ['C5', 'A4', 'C4', 'F2']], { name: "quintas ocultas", ref: 'hidden fifths SB' }),
  ex('C', ['I', 'V'], [['E5', 'G4', 'C4', 'C3'], ['G5', 'B4', 'D4', 'G3']], { name: "octavas ocultas", ref: 'hidden octaves SB' }),
  ex('C', ['I', 'vi'], [['G4', 'E4', 'C4', 'C3'], ['C5', 'A4', 'E4', 'A2']], { name: "voces superpuestas", ref: 'overlap SA' }),
  ex('C', ['I', 'vi'], [['G4', 'E4', 'C4', 'C3'], ['A4', 'C4', 'E4', 'A2']], { name: "voces cruzadas", ref: 'crossing AT' }),
  ex('C', ['I', 'V'], [['C5', 'E4', 'G3', 'C3'], ['D5', 'B3', 'G3', 'G2']], { name: 'spacing', ref: 'spacing SA' }),
];
// motion of the two voices an error names, read off the voicing (contrary fifths are the same error as parallel ones)
export const pairMotion = (e, voices) => { const [a, b] = voices.split('').map(v => VOICES.indexOf(v)), [c0, c1] = e.chords; return motion(c0[a], c1[a], c0[b], c1[b]); };
[...ERRORS_A, ...ERRORS_B].forEach(e => { e.motions = e.errors.filter(x => x.voices?.length === 2 && x.kind !== 'crossing' && x.kind !== 'spacing').map(x => pairMotion(e, x.voices)); });

// ---------- 4.3 function: tonic, predominant, dominant ----------
export const FN_KEY = 'C';
export const FN_NAMES = { T: 'tonic', PD: 'predominant', D: 'dominant' };
export const FN_TILES = { T: ['I', 'vi', 'iii'], PD: ['IV', 'ii'], D: ['V', 'V7', 'viio'] };
export const FN_PATH = ['I', 'vi', 'IV', 'ii', 'V', 'V7', 'I'];        // T T PD PD D D T: the phrase model
FN_PATH.forEach(n => { if (!FN_TILES[fnOf(n)].includes(n)) throw new Error(`${n} no está en su casilla`); });
export const fnAt = s => { const c = frac(clk(s, 'function') / RUN.function) * (FN_PATH.length + 1), k = Math.floor(c); return { k: Math.min(k, FN_PATH.length - 1), u: c - k, rest: k >= FN_PATH.length }; };

// harmonic rhythm: one chord a measure, then two (I | IV | ii6 V7 | I)
export const HR = ex('C', ['I', 'IV', 'ii6', 'V7', 'I'], [['C5', 'E4', 'G3', 'C3'], ['C5', 'F4', 'A3', 'F2'], ['D5', 'F4', 'A3', 'F2'], ['D5', 'F4', 'B3', 'G2'], ['C5', 'E4', 'C4', 'C3']], { ref: [], durs: ['w', 'w', 'h', 'h', 'w'], bars: [0, 1, 3] });

// ---------- 4.3 cadences ----------
export const CAD_A = [
  ex('G', ['V', 'I'], [['F#5', 'A4', 'D4', 'D3'], ['G5', 'B4', 'D4', 'G3']], { ref: [] }),
  ex('G', ['V', 'I'], [['A4', 'F#4', 'D4', 'D3'], ['B4', 'G4', 'D4', 'G3']], { ref: [] }),
  ex('G', ['V6', 'I'], [['D5', 'D4', 'A3', 'F#2'], ['D5', 'D4', 'B3', 'G2']], { ref: [] }),
  ex('e', ['V', 'I'], [['D#5', 'F#4', 'B3', 'B2'], ['E5', 'G#4', 'B3', 'E3']], { ref: [] }),
];
export const CAD_B = [
  ex('G', ['IV', 'V'], [['C5', 'E4', 'G3', 'C3'], ['A4', 'D4', 'F#3', 'D3']], { ref: [] }),
  ex('a', ['iv6', 'V'], [['D5', 'A4', 'A3', 'F2'], ['E5', 'G#4', 'B3', 'E2']], { ref: [] }),
  ex('G', ['IV', 'I'], [['C5', 'E4', 'G3', 'C3'], ['B4', 'D4', 'G3', 'G2']], { ref: [] }),
  ex('G', ['V', 'vi'], [['D5', 'F#4', 'A3', 'D3'], ['B4', 'G4', 'G3', 'E3']], { ref: [] }),
];
[...CAD_A, ...CAD_B].forEach(e => { e.cad = cadence(e.key, e.nums, e.chords); e.name = `${e.cad.name} cadence${e.cad.picardy ? " (tercera de Picardía)" : ''}`; });
// the soprano's last scale degree (1 for a perfect authentic cadence)
export const degreeOf = (k, n) => T.keyScale(k).slice(0, 7).map(T.name).indexOf(T.name(n)) + 1 || T.keyScale(k, 'harmonic').slice(0, 7).map(T.name).indexOf(T.name(n)) + 1 || (T.key(k).mode === 'minor' && T.name(n) === T.name(T.transpose(T.key(k).tonic + '4', 'M3')) ? 3 : 0);
[...CAD_A, ...CAD_B].forEach(e => { e.sopDeg = degreeOf(e.key, e.chords[1][0]); });

// ---------- 4.4 the dominant seventh: approached by common tone or step, resolved down by step ----------
export const SEVENTH = [
  ex('F', ['I', 'V7', 'I'], [['C5', 'F4', 'A3', 'F3'], ['C5', 'E4', 'Bb3', 'C3'], ['C5', 'F4', 'A3', 'F3']], { name: "V7 incompleto (sin quinta, fundamental duplicada) a un I completo", ref: [] }),
  ex('F', ['ii', 'V7', 'I'], [['D5', 'G4', 'Bb3', 'G2'], ['E5', 'G4', 'Bb3', 'C3'], ['F5', 'F4', 'A3', 'F3']], { name: "V7 completo a un I incompleto (tres fundamentales y una tercera)", ref: [] }),
  ex('D', ['IV', 'V7', 'I'], [['D5', 'G4', 'B3', 'G2'], ['C#5', 'G4', 'E4', 'A2'], ['D5', 'F#4', 'D4', 'D3']], { name: "la séptima preparada como nota común", ref: [] }),
];
// ---------- 4.5 inverted dominant sevenths, and leading-tone sevenths ----------
export const INV_A = [
  ex('D', ['I', 'V65', 'I'], [['D5', 'F#4', 'A3', 'D3'], ['E5', 'G4', 'A3', 'C#3'], ['D5', 'F#4', 'A3', 'D3']], { ref: [] }),
  ex('D', ['I', 'V43', 'I6'], [['D5', 'F#4', 'A3', 'D3'], ['C#5', 'G4', 'A3', 'E3'], ['D5', 'F#4', 'A3', 'F#3']], { ref: [] }),
  ex('D', ['IV', 'V42', 'I6'], [['D5', 'D4', 'B3', 'G2'], ['C#5', 'E4', 'A3', 'G2'], ['D5', 'D4', 'A3', 'F#2']], { ref: [] }),
];
export const INV_B = [
  ex('a', ['i', 'viio7', 'i'], [['C5', 'E4', 'C4', 'A2'], ['D5', 'F4', 'B3', 'G#2'], ['C5', 'E4', 'C4', 'A2']], { ref: [] }),
  ex('a', ['i', 'viio43', 'i6'], [['C5', 'E4', 'A3', 'A2'], ['B4', 'F4', 'G#3', 'D3'], ['C5', 'E4', 'A3', 'C3']], { ref: [] }),
  ex('C', ['I', 'viiø7', 'I'], [['C5', 'E4', 'G3', 'C3'], ['D5', 'F4', 'A3', 'B2'], ['C5', 'E4', 'G3', 'C3']], { ref: [] }),
];
// the exception: in I–V43–I6 the seventh may rise, in parallel tenths with the bass
export const V43_UP = ex('F', ['I', 'V43', 'I6'], [['A4', 'F4', 'C4', 'F2'], ['Bb4', 'E4', 'C4', 'G2'], ['C5', 'F4', 'C4', 'A2']], { ref: [] });
// the tendency tones of each seventh chord (the seventh, the leading tone) and where each voice holding one goes
export function tendencies(e) {
  const out = [], lt = T.name(T.transpose(T.key(e.key).tonic + '4', 'M7'));
  e.chords.forEach((c, i) => { const r = T.roman(e.key, e.nums[i]); c.forEach((n, v) => {
    const is7 = r.names.length === 4 && T.name(n) === r.names[3], isLT = T.name(n) === lt && /^(V|vii)/.test(e.nums[i]);
    if ((is7 || isLT) && i + 1 < e.chords.length) out.push({ at: i, v, kind: is7 ? 'seventh' : 'leading tone', from: n, to: e.chords[i + 1][v], step: T.parse(e.chords[i + 1][v]).dia - T.parse(n).dia });
  }); });
  return out;
}
[...SEVENTH, ...INV_A, ...INV_B, V43_UP].forEach(e => { e.tend = tendencies(e); e.sevenths = e.tend.filter(t => t.kind === 'seventh'); });
// every seventh here resolves down by step (the V43 exception rises), every outer leading tone up to the tonic
[...SEVENTH, ...INV_A, ...INV_B].forEach(e => e.sevenths.forEach(t => { if (t.step !== -1) throw new Error(`${e.nums}: séptima ${t.from} → ${t.to}`); }));
if (V43_UP.sevenths[0].step !== 1) throw new Error("la séptima de V43 debería subir");

// melodic sizes in a voice, for the leap rules (upper voices to a fifth, bass to an octave)
export const leaps = (a, b) => T.interval(a, b);
export const satbTokens = (chords, d = 'h') => [0, 1, 2, 3].slice(0, chords[0].length).map(v => chords.map(c => c[v] + d).join(' '));
// a Roman numeral as HTML for labels and prose: 'V65' → V with 6 over 5, 'viio7' → vii°7
export const rnHTML = num => {
  const m = /^([b#]?[ivIV]+)(o|ø|\+)?(7|65|43|42|64|6)?$/.exec(num);
  if (!m) return num;
  const [, r, q = '', f = ''] = m, figs = T.figParts(f);
  return `${r}${q === 'o' ? '°' : q}${figs.length === 2 ? `<sup>${figs[0]}</sup><sub style="margin-left:-.55em">${figs[1]}</sub>` : figs.length ? `<sup>${figs[0]}</sup>` : ''}`;
};
