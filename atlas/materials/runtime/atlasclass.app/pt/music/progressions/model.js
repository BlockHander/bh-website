// Chord progressions and predominant function: every chord, voice and numeral the pages quote and the figure draws,
// spelled from the rules in ../theory.js. Each four-part example is written once here as [S, A, T, B] and checked with
// T.vlErrors (problems/progressions.check.mjs fails if any example breaks a rule). Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
import * as T from '../theory.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, predom: 16, vi: 12, deceptive: 12, seventh: 12, mediant: 16, cadences: 18, cad64: 16, passing: 9, pedal: 9, arpeggiated: 12 };
export const STILL = { map: 4.4, predom: 3.1, vi: 3.4, deceptive: 8.4, seventh: 3.6, mediant: 2.6, cadences: 9.8, cad64: 5.6, passing: 3.4, pedal: 3.4, arpeggiated: 7.4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// a progression: a key and its chords, each a Roman numeral (as score.js reads it) and four voices, top down
const prog = (key, rows) => ({ key, chords: rows.map(([rn, v]) => ({ rn, n: v.split(' ') })) });
export const voices = p => p.chords.map(c => c.n);
export const errors = p => T.vlErrors(voices(p), p.key);
// what each chord is, from its notes alone (the bass's inversion included): checks every numeral written below
export const numeralOf = (p, c) => T.analyze(p.key, c.n);

// ---------- the opener: the map of functions, T → PD → D → T ----------
// tiles by function; four phrases walk it (the fourth deceptive)
export const MAP_KEY = 'C';
export const MAP = {
  T: ['I', 'vi', 'iii'], PD: ['IV', 'ii'], D: ['V', 'viio'], T2: ['I', 'vi'],
};
export const PHRASES = [
  { path: [['T', 'I'], ['PD', 'IV'], ['D', 'V'], ['T2', 'I']], name: "I – IV – V – I" },
  { path: [['T', 'I'], ['PD', 'ii'], ['D', 'V'], ['T2', 'I']], name: "I – ii – V – I" },
  { path: [['T', 'I'], ['T', 'vi'], ['PD', 'IV'], ['D', 'V'], ['T2', 'I']], name: "I – vi – IV – V – I" },
  { path: [['T', 'I'], ['PD', 'ii'], ['D', 'V'], ['T2', 'vi']], name: "I – ii – V – vi (deceptiva)" },
];
// the chords of a tile, in the map's key (block chords for the sound)
export const tileNotes = rn => T.roman(MAP_KEY, rn).notes;
export const phraseAt = s => {
  const c = clk(s, 'map') % RUN.map, w = RUN.map / PHRASES.length, k = Math.floor(c / w), u = frac(c / w), p = PHRASES[k];
  const slot = 0.8 / p.path.length, j = Math.min(Math.floor(u / slot), p.path.length);
  return { k, p, j: j < p.path.length ? j : -1, v: frac(u / slot), u };
};

// ---------- 5.1 predominants: IV and ii in major; iv and ii° in minor ----------
export const PREDOM = prog('C', [['I', "C5 G4 E4 C3"], ['IV', "C5 A4 F4 F3"], ['ii6', "D5 A4 F4 F3"], ['V', "B4 G4 D4 G3"], ['I', "C5 G4 E4 C3"]]);
export const PREDOM_MINOR = prog('a', [['i', "C5 E4 A3 A2"], ['iio6', "D5 F4 B3 D3"], ['V', "B4 E4 G#3 E3"], ['i', "C5 E4 A3 A2"]]);
export const IV_MINOR = prog('a', [['i', "C5 E4 A3 A2"], ['iv', "D5 F4 A3 D3"], ['V', "B4 E4 G#3 E3"], ['i', "C5 E4 A3 A2"]]);
// which predominant fits a soprano note: the scale degrees each chord holds
export const holds = (k, rn) => T.roman(k, rn).names;

// ---------- 5.2 vi: tonic substitute and weak predominant (falling thirds in the bass) ----------
export const VI = prog('G', [['I', "B4 G4 D4 G3"], ['vi', "B4 G4 E4 E3"], ['IV', "C5 G4 E4 C3"], ['V', "A4 F#4 D4 D3"], ['I', "B4 G4 D4 G2"]]);
// the deceptive progression: V to vi, with the I it was expected to reach
export const DECEPTIVE = prog('D', [['I', "D5 A4 F#4 D3"], ['IV', "D5 B4 G4 G2"], ['V', "C#5 A4 E4 A2"], ['vi', "D5 F#4 D4 B2"]]);
export const DECEPTIVE_MINOR = prog('a', [['i', "A4 E4 C4 A2"], ['iv', "A4 F4 D4 D3"], ['V', "G#4 E4 B3 E3"], ['VI', "A4 C4 A3 F3"]]);
export const EXPECTED = prog('D', [['I', "D5 A4 F#4 D3"]]).chords[0];   // the authentic resolution, a ghost
// ---------- 5.3 predominant sevenths: ii⁶₅ prepared, its seventh resolving down ----------
export const SEVENTH = prog('F', [['I', "C5 A4 F4 F3"], ['ii65', "D5 G4 F4 Bb2"], ['V', "C5 G4 E4 C3"], ['I', "C5 A4 F4 F3"]]);
export const SEV_VOICE = 2;                                            // the tenor holds the seventh, F
// ii⁶₅ into a cadential six-four: the seventh held over, then down
export const RETAINED = prog('C', [['I', "C5 G4 E4 C3"], ['ii65', "C5 A4 D4 F3"], ['V64', "C5 G4 E4 G3"], ['V', "B4 G4 D4 G3"], ['I', "C5 G4 E4 C3"]]);
// ---------- 5.4 iii and III ----------
export const MEDIANT = prog('C', [['I', "C5 G4 E4 C3"], ['iii', "B4 G4 E4 E3"], ['IV', "A4 F4 C4 F3"], ['V', "G4 D4 B3 G3"], ['I', "G4 E4 C4 C3"]]);
export const MEDIANT_MINOR = prog('a', [['i', "C5 A4 E4 A2"], ['III', "C5 G4 E4 C3"], ['iv', "A4 F4 D4 D3"], ['V', "G#4 E4 B3 E3"], ['i', "A4 E4 C4 A2"]]);
// ---------- 5.5 cadences that use predominant function ----------
export const PLAGAL = prog('C', [['IV', "C5 A4 F4 F3"], ['I', "C5 G4 E4 C3"]]);
export const PHRYGIAN = prog('a', [['iv6', "D5 A4 D4 F3"], ['V', "E5 G#4 B3 E3"]]);
export const DECEPTIVE_C = prog('C', [['V', "B4 G4 D4 G3"], ['vi', "C5 E4 C4 A3"]]);
export const CADENCES = [{ name: "plagal", p: PLAGAL }, { name: "meia cadência frígia", p: PHRYGIAN }, { name: 'deceptive', p: DECEPTIVE_C }];
// ---------- 5.6 the cadential six-four ----------
export const CAD64 = prog('G', [['I', "B4 G4 D4 G2"], ['IV', "C5 G4 E4 C3"], ['V64', "B4 G4 D4 D3"], ['V', "A4 F#4 D4 D3"], ['I', "G4 D4 B3 G2"]]);
export const CAD = 2;                                                  // the column of the six-four
// the sixth and fourth above the held bass, and where they go
export const above = (bass, n) => T.interval(bass, n).simple;
export const SUSP = [0, 1].map(v => ({ v, from: CAD64.chords[CAD].n[v], to: CAD64.chords[CAD + 1].n[v], fig: above(CAD64.chords[CAD].n[3], CAD64.chords[CAD].n[v]), res: above(CAD64.chords[CAD + 1].n[3], CAD64.chords[CAD + 1].n[v]) }));
// ---------- 5.7 the other six-fours ----------
export const PASSING = prog('C', [['I', "C5 G4 E4 C3"], ['V64', "B4 G4 D4 D3"], ['I6', "C5 G4 C4 E3"]]);
export const PEDAL = prog('C', [['I', "C5 G4 E4 C3"], ['IV64', "C5 A4 F4 C3"], ['I', "C5 G4 E4 C3"]]);
export const ARPEG = prog('C', [['I', "C5 G4 E4 C3"], ['I6', "C5 G4 E4 E3"], ['I64', "C5 G4 E4 G3"], ['I', "C5 G4 E4 C3"]]);
export const SIXFOURS = { passing: PASSING, pedal: PEDAL, arpeggiated: ARPEG };

// every four-part example, for the check
export const EXAMPLES = { PREDOM, PREDOM_MINOR, IV_MINOR, VI, DECEPTIVE, DECEPTIVE_MINOR, SEVENTH, RETAINED, MEDIANT, MEDIANT_MINOR, PLAGAL, PHRYGIAN, DECEPTIVE_C, CAD64, PASSING, PEDAL, ARPEG };

// the chord sounding in a progression scene: chords one after another over the first 3/4 of the run, then a rest
export const colAt = (s, key, n, from = 0, span = 0.75) => {
  const u = U(s, key), v = (u - from) / span, k = Math.floor(v * n);
  return { k: v >= 0 && k < n ? k : -1, v: frac(v * n), u };
};
// score.js tokens for a progression: four voices in whole notes (or a given value), played together
export const tokens = (p, d = 'w') => [0, 1, 2, 3].map(v => p.chords.map(c => c.n[v] + d).join(' '));
export const blocks = (p, d = 'h') => p.chords.map(c => `[${[...c.n].reverse().join(' ')}]${d}`).join(' ');
