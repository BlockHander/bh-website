// Melody, harmony and texture: every note, count and name the pages quote and the figure draws, computed from the
// rules in ../theory.js (AP Music Theory's, copied in by the build). The standards are the National Core Arts
// Standards (2014), music: MU:Re7.2 (describe how the elements of music relate to a piece's structure) and MU:Pr4.2
// (analyze the structure of music for performance). The tunes are public domain: Beethoven's "Ode to Joy" theme
// (Symphony No. 9, finale, 1824), "Twinkle, Twinkle, Little Star" (the French tune "Ah! vous dirai-je, maman", printed
// by 1761) and the round "Row, Row, Row Your Boat" (its words printed by 1852, today's tune with them by 1881), all written here in C major. The chords under
// Twinkle are the usual I, IV and V harmonization. The waveforms of page 7.4 are simplified pictures of each family's
// tone (a few harmonics), not measurements. Each scene reads one clock; with reduced motion each holds its still.
import * as T from '../theory.js';
export { T };
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { melody: 16, steps: 16, harmony: 14, texture: 24, timbre: 16 };
export const STILL = { melody: 6, steps: 7, harmony: 5, texture: 20, timbre: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const sh = n => T.show(n, false);

// ---------- tunes: [note, beats] ----------
export const ODE = [['E4', 1], ['E4', 1], ['F4', 1], ['G4', 1], ['G4', 1], ['F4', 1], ['E4', 1], ['D4', 1], ['C4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1.5], ['D4', 0.5], ['D4', 2]];
export const TWINKLE = [['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]];
const DUR = { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' };
export const tokens = tune => tune.map(([n, b]) => n + DUR[b]).join(' ');
export const beats = tune => tune.reduce((a, [, b]) => a + b, 0);
// the moves from note to note: repeat (0), step (a 2nd), or leap (a 3rd or more)
export const moves = tune => tune.slice(1).map(([n], i) => { const d = Math.abs(T.parse(n).dia - T.parse(tune[i][0]).dia); return d === 0 ? 'repeat' : d === 1 ? 'step' : 'leap'; });
export const countOf = (tune, kind) => moves(tune).filter(m => m === kind).length;
export const biggestLeap = tune => Math.max(...tune.slice(1).map(([n], i) => Math.abs(T.parse(n).dia - T.parse(tune[i][0]).dia) + 1));   // as an interval number
// which note is sounding at loop fraction u (the tune stretched over 80% of the run, then a rest)
export const noteAt = (tune, u) => { const b = u / 0.8 * beats(tune); if (b >= beats(tune)) return -1; let t = 0; for (let i = 0; i < tune.length; i++) { t += tune[i][1]; if (b < t) return i; } return -1; };
export const range = tune => { const m = tune.map(([n]) => T.midi(n)); return [Math.min(...m), Math.max(...m)]; };

// ---------- 7.2 harmony: I, IV and V under Twinkle ----------
export const CHORDS = { I: T.chord('C3', 'M'), IV: T.chord('F3', 'M'), V: T.chord('G3', 'M') };
export const UNDER = ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'IV', 'IV', 'I', 'I', 'V', 'V', 'I'];   // one chord under each note
export const fits = (n, num) => CHORDS[num].map(T.name).includes(T.name(n));   // the melody note belongs to its chord
export const harmonyTokens = () => { let out = []; UNDER.forEach((c, i) => out.push(`[${CHORDS[c].join(' ')}]${DUR[TWINKLE[i][1]]}`)); return out.join(' '); };

// ---------- 7.3 texture: one line, a line with chords, three lines at once ----------
export const TEXTURES = [['monophonic', "uma melodia sozinha, sem acompanhamento", 1], ['homophonic', "uma melodia com acordes embaixo", 2], ['polyphonic', "duas ou mais melodias ao mesmo tempo, cada uma com sua própria linha", 3]];
export const textureAt = s => cycle(s, 'texture', TEXTURES.length);
// Row, Row, Row Your Boat in 6/8 (a dotted quarter is the beat); each voice enters 2 measures after the last
export const ROW = "C4q. C4q. | C4q D4e E4q. | E4q D4e E4q F4e | G4h. | C5e C5e C5e G4e G4e G4e | E4e E4e E4e C4e C4e C4e | G4q F4e E4q D4e | C4h.";
export const ROUND_VOICES = 3, ROUND_WAIT = 2;                          // voices; measures between entries
export const round = () => Array.from({ length: ROUND_VOICES }, (_, v) => `${'rh. '.repeat(v * ROUND_WAIT)}${ROW}`).join(' ||| ');

// ---------- 7.4 timbre: four instrument families ----------
export const FAMILIES = [
  ['strings', "violino, viola, violoncelo, contrabaixo", 'strings', [1, 0.5, 0.33, 0.25, 0.2]],
  ['woodwinds', "flauta, clarinete, oboé, fagote", 'flute', [1, 0.15, 0.05]],
  ['brass', "trompete, trompa, trombone, tuba", 'trumpet', [1, 0.8, 0.6, 0.45, 0.35, 0.25]],
  ['percussion', "tambores, pratos, xilofone, tímpanos", null, null],
];
export const famAt = s => cycle(s, 'timbre', FAMILIES.length);
// a simplified wave for a family: a sum of harmonics; percussion a fast-dying ring
export const wave = (k, x) => { const h = FAMILIES[k][3]; if (!h) return Math.exp(-2.2 * x) * Math.sin(2 * Math.PI * 3 * x) * 1.4; let y = 0; h.forEach((a, i) => { y += a * Math.sin(2 * Math.PI * (i + 1) * 2 * x); }); return y / h.reduce((a, b) => a + b, 0) * 1.4; };
