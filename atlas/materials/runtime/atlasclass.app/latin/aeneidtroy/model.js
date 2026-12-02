// The Aeneid, Books 1 and 2 (CED Unit 4): every line the pages quote and the figure draws, the scansions, the places of
// Aeneas's voyage and the clocks. The Latin is ../texts.js (The Latin Library); a scanned line is that text marked with
// what the letters can't show (macrons on vowels long by nature, j for a consonantal i), and SCAN checks that the marks
// strip back to the text and that exactly one pattern of feet fits (../meter.js). Each scene reads one clock (seconds);
// with reduced motion each holds its own still moment (STILL).
import { AENEID, lines } from '../texts.js';
import { scan, strip } from '../meter.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { voyage: 24, proem: 18, meter: 24, order: 16, storm: 16, simile: 18, horse: 20, walls: 24 };
export const STILL = { voyage: 21, proem: 12, meter: 15, order: 11, storm: 9, simile: 13, horse: 12, walls: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- scansion: the marked lines (marks from The Latin Library's macronized 1.1-33, and by the rules for the rest) ----------
export const MARKED = {
  '1.1': 'Arma virumque canō, Trōiae quī prīmus ab ōrīs',
  '1.2': 'Ītaliam, fātō profugus, Lāvīnjaque vēnit',
  '1.3': 'lītora, multum ille et terrīs iactātus et altō',
  '1.4': 'vī superum saevae memorem Iūnōnis ob īram;',
  '1.11': 'impulerit. Tantaene animīs caelestibus īrae?',
  '1.33': 'Tantae mōlis erat Rōmānam condere gentem!',
  '1.94': "talia vōce refert: 'O terque quaterque beātī,",
  '1.105': 'dat latus; insequitur cumulō praeruptus aquae mons.',
  '2.40': 'Prīmus ibi ante omnīs magnā comitante catervā',
  '2.41': 'Lāocoōn ārdēns summā dēcurrit ab arce,',
  '2.49': "quidquid id est, timeō Danaōs et dōna ferentis.'",
};
// what each line's scansion is (feet 1-5; the 6th is long + anceps), for the check: SCAN must find exactly this
export const PATTERN = { '1.1': 'DDSSD', '1.2': 'DSDSD', '1.3': 'DSSSD', '1.4': 'DSDSD', '1.11': 'DSDSD', '1.33': 'SDSSD', '1.94': 'DDSDD', '1.105': 'DDDSD', '2.40': 'DSSDD', '2.41': 'DSSSD', '2.49': 'DDDSD' };
export const SCAN = Object.fromEntries(Object.entries(MARKED).map(([k, l]) => [k, scan(l)]));
export const okMarks = k => strip(MARKED[k]) === AENEID[k];
// the three lines the meter scene shows, top to bottom, and what each teaches
export const ROWS = [
  { k: '1.1', what: 'dactyls and spondees' },
  { k: '1.3', what: 'elision: multum ille et' },
  { k: '1.33', what: 'the caesura, and the line that ends the proem' },
];
export const feetOf = k => PATTERN[k].split('').map(f => f === 'D' ? 'dactyl' : 'spondee');
export const nDactyls = k => [...PATTERN[k]].filter(f => f === 'D').length;
export const meterU = u => ({ build: smooth(0.04, 0.5, u), beat: smooth(0.5, 0.86, u), out: 1 - smooth(0.92, 1, u) });
// the reader's beat: which syllable of a row the moving marker is on, from 0 to its syllable count
export const beatAt = (k, b) => Math.min(Math.floor(b * SCAN[k].syl.length), SCAN[k].syl.length - 1);

// ---------- the proem: 1.1-11, the lines on the leaf, and what the page marks ----------
export const PROEM = lines(1, 1, 11);
export const PROEM_MARK = { subject: [0], muse: [7], question: [10] };   // arma virumque (line 1), Musa (8), Tantaene … irae? (11)
export const proemU = u => ({ mark: [0, 1, 2].map(k => smooth(0.08 + 0.18 * k, 0.2 + 0.18 * k, u)), out: 1 - smooth(0.92, 1, u) });

// ---------- word order: 1.4 interlocked (synchysis), 1.33 framed ----------
// tiles of 1.4, with each word's grammar; pairs agree: saevae … Iunonis (genitive), memorem … iram (accusative)
export const ORDER = [
  { w: 'vi', g: 'ablative singular: by the force' },
  { w: 'superum', g: 'genitive plural: of the gods (superum = superorum)' },
  { w: 'saevae', g: 'genitive singular feminine, with Iunonis', pair: 'a' },
  { w: 'memorem', g: 'accusative singular feminine, with iram', pair: 'b' },
  { w: 'Iunonis', g: 'genitive singular: of Juno', pair: 'a' },
  { w: 'ob', g: 'preposition with the accusative: because of' },
  { w: 'iram', g: 'accusative singular: anger', pair: 'b' },
];
export const ORDER_EN = 'by the force of the gods, because of the mindful anger of savage Juno';   // Atlas translation
export const orderU = u => ({ a: smooth(0.1, 0.3, u), b: smooth(0.32, 0.52, u), slide: smooth(0.6, 0.78, u) * (1 - smooth(0.9, 0.98, u)) });

// ---------- the voyage, Troy to Italy (Books 1-6 in Aeneas's own order; Books 2-3 are his story to Dido) ----------
// [lon, lat]: the ancient sites' modern positions, rounded; the route between them is drawn, not charted
export const STOPS = [
  { name: 'Troy', at: [26.24, 39.96], book: 2 },
  { name: 'Thrace', at: [26.08, 40.72], book: 3 },
  { name: 'Delos', at: [25.27, 37.40], book: 3 },
  { name: 'Crete', at: [24.9, 35.3], book: 3 },
  { name: 'the Strophades', at: [21.0, 37.25], book: 3 },
  { name: 'Actium', at: [20.75, 38.95], book: 3 },
  { name: 'Buthrotum', at: [20.02, 39.75], book: 3 },
  { name: 'Drepanum, Sicily', at: [12.5, 38.02], book: 3 },
  { name: 'Carthage', at: [10.32, 36.85], book: 1, storm: true },
  { name: 'Cumae', at: [14.05, 40.85], book: 6 },
  { name: 'the Tiber, Latium', at: [12.25, 41.75], book: 7 },
];
// the line between stops (the sea legs bend round the coasts they followed)
export const ROUTE = [[26.24, 39.96], [26.3, 40.4], [26.08, 40.72], [25.3, 39.2], [25.27, 37.40], [25.0, 36.4], [24.9, 35.3], [22.5, 36.3], [21.0, 37.25], [20.6, 38.2], [20.75, 38.95], [20.02, 39.75],
  [18.6, 39.9], [17.3, 38.9], [16.2, 38.0], [15.4, 37.2], [14.0, 36.75], [12.5, 38.02], [11.6, 37.6], [10.32, 36.85], [11.5, 37.5], [12.5, 38.02], [13.3, 39.4], [14.05, 40.85], [13.2, 41.3], [12.25, 41.75]];
export const CARTHAGE = 8, TROY = 0;
export const voyageU = u => ({ go: smooth(0.04, 0.8, u), out: 1 - smooth(0.93, 1, u) });

// ---------- the storm: 1.88-107 ----------
export const STORM = lines(1, 88, 107);
export const WINDS = ['Eurus', 'Notus', 'Africus', 'Aquilo'];   // 1.85-86 and 1.102; Aquilo strikes the sail
export const SHIP_ROLL = 4;     // seconds per roll; divides RUN.storm
export const BLESSED = { at: '1.94', text: "O terque quaterque beati", en: 'O three and four times blessed' };   // Atlas translation

// ---------- the simile: 1.496-508, Dido like Diana ----------
export const DIDO = lines(1, 496, 508);
export const NYMPHS = 14;       // a figure's handful of the "mille" oreads
export const simileU = u => ({ diana: smooth(0.06, 0.28, u), dido: smooth(0.34, 0.56, u), link: smooth(0.6, 0.76, u), out: 1 - smooth(0.92, 1, u) });

// ---------- Laocoon and the horse: 2.40-56 and 2.201-249 ----------
export const LAOC = lines(2, 40, 56);
export const SNAKES = lines(2, 201, 249);
export const horseU = u => ({ run: smooth(0.04, 0.3, u), throw: smooth(0.34, 0.48, u), shake: smooth(0.48, 0.62, u) * (1 - smooth(0.62, 0.8, u)), out: 1 - smooth(0.93, 1, u) });
// the horse into the city: the wall breached (2.234), four halts at the threshold (2.242-243)
export const HALTS = 4;
export const wallsU = u => ({ breach: smooth(0.04, 0.16, u), roll: smooth(0.2, 0.86, u), out: 1 - smooth(0.93, 1, u) });
// where the horse is along its path (0 outside, 1 in the citadel) and whether it is halted at the gate
export function horseAt(r) {
  const gate = 0.45, pause = 0.06;
  if (r < gate - HALTS * pause / 2) return { x: r / (gate - HALTS * pause / 2) * gate, halt: -1 };
  const h = (r - (gate - HALTS * pause / 2)) / pause;
  if (h < HALTS) return { x: gate, halt: Math.floor(h), clang: frac(h) };
  const t = (r - (gate + HALTS * pause / 2)) / (1 - gate - HALTS * pause / 2);
  return { x: gate + (1 - gate) * Math.min(t, 1), halt: HALTS };
}

export const T = AENEID;
