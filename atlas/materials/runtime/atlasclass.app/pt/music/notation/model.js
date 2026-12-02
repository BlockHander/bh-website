// Music fundamentals I: every note, interval and number the pages quote and the figure draws, computed from the rules
// in ../theory.js (none typed twice). Tempo terms are the CED's list and groups (DES-3.A.1).
// Each scene reads one clock (seconds); with reduced motion each
// holds its own still moment (STILL).
import * as T from '../theory.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { keys: 16, clefs: 16, values: 16, steps: 12, scale: 16, circle: 24, division: 12, meter: 12, patterns: 12, tempo: 12, dynamics: 16 };
export const STILL = { keys: 9.5, clefs: 5, values: 9, steps: 4, scale: 15, circle: 4.5, division: 7, meter: 2, patterns: 6.5, tempo: 4, dynamics: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the opener: C major up the keyboard and the staff, one note a second ----------
export const C_SCALE = T.scale('C4', 'major');                      // C4 … C5
export const OPEN_BEAT = RUN.keys / (2 * C_SCALE.length);            // up, then a rest as long as the climb
export const openAt = s => { const c = clk(s, 'keys') % RUN.keys, k = Math.floor(c / OPEN_BEAT); return { k: k < C_SCALE.length ? k : -1, u: frac(c / OPEN_BEAT) }; };

// ---------- 1.1 pitch: one note on the grand staff, the keyboard, and its frequency ----------
export const A4_HZ = 440;                                            // concert pitch: A above middle C
export const CLEF_WALK = ['C4', 'E4', 'G4', 'B4', 'D5', 'B3', 'G3', 'E3', 'C3', 'A2'];   // up through treble, down through bass
export const walkAt = s => { const c = clk(s, 'clefs') % RUN.clefs, w = RUN.clefs / CLEF_WALK.length, k = Math.floor(c / w); return { k, n: CLEF_WALK[k], u: frac(c / w) }; };
export const hz = n => T.freq(n);
// each clef's lines, bottom to top, and spaces
export const LINES = { treble: ['E4', 'G4', 'B4', 'D5', 'F5'], bass: ['G2', 'B2', 'D3', 'F3', 'A3'], alto: ['F3', 'A3', 'C4', 'E4', 'G4'], tenor: ['D3', 'F3', 'A3', 'C4', 'E4'] };
export const SPACES = { treble: ['F4', 'A4', 'C5', 'E5'], bass: ['A2', 'C3', 'E3', 'G3'] };

// ---------- 1.2 rhythmic values: a whole note split in halves, quarters, eighths, sixteenths ----------
export const VALUES = [
  { d: 'w', name: "semibreve", beats: 4, n: 1 }, { d: 'h', name: "mínima", beats: 2, n: 2 }, { d: 'q', name: "semínima", beats: 1, n: 4 },
  { d: 'e', name: "colcheia", beats: 0.5, n: 8 }, { d: 's', name: "semicolcheia", beats: 0.25, n: 16 },
];
export const VALUE_RUN = RUN.values / VALUES.length;
export const valueAt = s => { const c = clk(s, 'values') % RUN.values, k = Math.floor(c / VALUE_RUN); return { k, u: frac(c / VALUE_RUN) }; };
export const dotted = d => T.DUR[d] * 1.5, doubleDotted = d => T.DUR[d] * 1.75;

// ---------- 1.3 half and whole steps on the keyboard ----------
// the pairs the figure shows: a half step between white keys (E–F, B–C), half steps across a black key, whole steps
export const STEPS = [
  { a: 'E4', b: 'F4', kind: 'half' }, { a: 'B4', b: 'C5', kind: 'half' }, { a: 'F4', b: 'F#4', kind: 'half' },
  { a: 'C4', b: 'D4', kind: 'whole' }, { a: 'F#4', b: 'G#4', kind: 'whole' }, { a: 'E4', b: 'F#4', kind: 'whole' },
];
export const stepAt = s => { const c = clk(s, 'steps') % RUN.steps, w = RUN.steps / STEPS.length, k = Math.floor(c / w); return { k, u: frac(c / w) }; };
export const semis = (a, b) => T.midi(b) - T.midi(a);

// ---------- 1.4 the major scale: W W H W W W H ----------
export const SCALE_KEY = 'D';                                         // the figure's scale, so a black key is used
export const SCALE = T.scale(`${SCALE_KEY}4`, 'major');
export const PATTERN = SCALE.slice(1).map((n, i) => semis(SCALE[i], n) === 1 ? 'H' : 'W');   // ['W','W','H','W','W','W','H']
export const scaleAt = s => { const c = clk(s, 'scale') % RUN.scale, w = RUN.scale / (SCALE.length + 2), k = Math.floor(c / w); return { k: Math.min(k, SCALE.length - 1), u: frac(c / w), done: k >= SCALE.length }; };

// ---------- 1.5 the circle of fifths ----------
// round the circle clockwise from C: each key a fifth above the last, one more sharp; anticlockwise, one more flat
export const CIRCLE = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', "Db", "Ab", "Eb", "Bb", 'F'];
export const ENHARM = { 'F#': "Gb", B: "Cb", Db: 'C#' };             // the three spots with two names (6, 7, 5 accidentals)
export const circleAt = s => { const c = clk(s, 'circle') % RUN.circle, w = RUN.circle / CIRCLE.length, k = Math.floor(c / w); return { k, u: frac(c / w) }; };
export const sigOf = k => T.signature(k);

// ---------- 1.6 beat division: simple splits the beat in two, compound in three ----------
export const DIVISION = { simple: { ts: '2/4', per: 2 }, compound: { ts: '6/8', per: 3 } };

// ---------- 1.7 meter: the three pulse speeds (division, beat, measure) and strong beats ----------
export const METERS = ['2/4', '3/4', '4/4', '6/8', '9/8', '12/8'].map(ts => ({ ts, ...T.meter(ts) }));
// accent pattern per beat: 1 strong, 0.6 medium (beat 3 of quadruple), 0.35 weak
export const stress = (m, b) => b === 0 ? 1 : m.beats === 4 && b === 2 ? 0.6 : 0.35;
export const METER_SHOW = ['2/4', '3/4', '4/4', '6/8'];
export const meterAt = s => { const c = clk(s, 'meter') % RUN.meter, w = RUN.meter / METER_SHOW.length, k = Math.floor(c / w); return { k, u: frac(c / w), m: METERS.find(x => x.ts === METER_SHOW[k]) }; };

// ---------- 1.8 rhythmic patterns: the ways one beat fills ----------
export const PATTERNS = {
  simple: [['q'], ['e', 'e'], ['s', 's', 's', 's'], ['e.', 's'], ['s', 'e.'], ['e', 's', 's'], ['s', 's', 'e']],
  compound: [['q.'], ['q', 'e'], ['e', 'q'], ['e', 'e', 'e'], ['e.', 's', 'e']],
};
const len = t => T.DUR[t[0]] * (t.endsWith('.') ? 1.5 : 1);
export const patternLen = p => p.reduce((a, t) => a + len(t), 0);
export const SWING = { written: 0.5, played: 2 / 3 };                 // the offbeat eighth of a beat, written and swung (a common reading)

// ---------- 1.9 tempo ----------
// the CED's terms, in its five groups from very slow to fast (DES-3.A.1). No metronome numbers: sources differ, and the
// exam asks only what each word means
export const TEMPOS = [
  { group: "muito lento", terms: ['grave', 'largo', 'larghetto'] }, { group: 'slow', terms: ['lento', 'adagio'] },
  { group: "moderadamente lento", terms: ['andante', 'andantino'] }, { group: 'moderate', terms: ['moderato'] },
  { group: 'fast', terms: ['allegretto', 'allegro', 'vivace', 'presto', 'prestissimo'] },
];
// the figure: three metronome markings ticking together for RUN.tempo seconds; each fits whole beats into the run
export const TEMPO_SHOW = [{ it: 'largo', bpm: 50 }, { it: 'andante', bpm: 90 }, { it: 'allegro', bpm: 140 }];
// beats in one run, rounded so each loop closes: 50 bpm → 10 beats in 12 s, 90 → 18, 140 → 28
export const tempoBeats = bpm => Math.round(bpm * RUN.tempo / 60);
export const beatPhase = (s, bpm) => frac(clk(s, 'tempo') * tempoBeats(bpm) / RUN.tempo);
export const CHANGES = [['accelerando', "acelerando gradualmente"], ['ritardando', "desacelerando gradualmente"], ['ritenuto', "desacelerando de repente"], ['rubato', "livre com o andamento"]];

// ---------- 1.10 dynamics and articulation ----------
export const DYNAMICS = [['pp', 'pianissimo', "muito suave"], ['p', 'piano', 'soft'], ['mp', "mezzo piano", "moderadamente suave"], ['mf', "mezzo forte", "moderadamente forte"], ['f', 'forte', 'loud'], ['ff', 'fortissimo', "muito forte"]];
export const LEVEL = { pp: 0.18, p: 0.32, mp: 0.48, mf: 0.62, f: 0.8, ff: 1 };   // the figure's heights (relative loudness, not decibels)
// the ribbon: loudness over the run; pp, crescendo to ff, subito p, diminuendo to pp (shaped so the loop closes)
export function loud(u) {
  if (u < 0.08) return LEVEL.pp;
  if (u < 0.45) return LEVEL.pp + (LEVEL.ff - LEVEL.pp) * smooth(0.08, 0.45, u);
  if (u < 0.55) return LEVEL.ff;
  if (u < 0.62) return LEVEL.p;                                       // subito piano
  if (u < 0.92) return LEVEL.p + (LEVEL.pp - LEVEL.p) * smooth(0.62, 0.92, u);
  return LEVEL.pp;
}
export const dynWord = u => u < 0.08 ? 'pp' : u < 0.45 ? 'crescendo' : u < 0.55 ? 'ff' : u < 0.62 ? "subito p" : u < 0.92 ? 'diminuendo' : 'pp';
// articulation: how much of each written note sounds, and how hard it starts
export const ARTIC = [
  { key: 'legato', name: "legato (ligadura de expressão)", len: 1.0, attack: 0.55 }, { key: 'tenuto', name: 'tenuto', len: 0.95, attack: 0.6 },
  { key: 'staccato', name: 'staccato', len: 0.45, attack: 0.6 }, { key: 'accent', name: 'accent', len: 0.85, attack: 1 },
  { key: 'marcato', name: 'marcato', len: 0.7, attack: 1.15 },
];
