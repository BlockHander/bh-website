// The Aeneid, Books 4 to 12 (CED Unit 5): the lines the pages quote and the figure draws, the scansions, the places
// and the clocks. The Latin is ../texts.js (The Latin Library); a scanned line is that text marked with what the letters
// can't show (macrons for vowels long by nature), and the check re-scans it with ../meter.js. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
import { AENEID, lines } from '../texts.js';
import { scan, strip } from '../meter.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, city: 16, fama: 18, speech: 20, shade: 18, parade: 24, latium: 16, camilla: 16, bargain: 18, duel: 24 };
export const STILL = { map: 20, city: 8, fama: 13, speech: 14, shade: 11, parade: 18, latium: 6, camilla: 7.5, bargain: 13, duel: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const T = AENEID;

// ---------- scansions ----------
export const MARKED = {
  '4.173': "Extemplō Libyae magnās it Fāma per urbēs,",
  '4.181': "monstrum horrendum, ingens, cui quot sunt corpore plūmae,",
  '6.469': "illa solō fīxōs oculōs āversa tenēbat",
  '6.851': "tū regere imperiō populōs, Rōmāne, mementō",
  '6.853': "parcere subiectīs et dēbellāre superbōs.'",
  '11.563': "infēlix fugit in iaculō strīdente Camilla.",
  '12.952': "vītaque cum gemitū fugit indignāta sub umbrās.",
};
export const PATTERN = { '4.173': 'SDSSD', '4.181': 'SSSSD', '6.469': 'DSDSD', '6.851': 'DDDSD', '6.853': 'DSSSD', '11.563': 'SDDSD', '12.952': 'DDDSD' };
export const SCAN = Object.fromEntries(Object.entries(MARKED).map(([k, l]) => [k, scan(l)]));
export const okMarks = k => strip(MARKED[k]) === AENEID[k];
export const nDactyls = k => [...PATTERN[k]].filter(f => f === 'D').length;

// ---------- the map: Carthage to Latium (Books 4-7), and the Italians of Books 7-12 ----------
// [lon, lat] of the ancient sites, rounded; the Amasenus is the river below Privernum
export const PLACES = [
  { name: "Carthage", at: [10.32, 36.85], book: 4 },
  { name: "Drepanum", at: [12.5, 38.02], book: 5 },
  { name: "Cumae", at: [14.05, 40.85], book: 6 },
  { name: "cửa sông Tiber", at: [12.25, 41.75], book: 7, trojans: true },
  { name: "Laurentum (Latinus)", at: [12.4, 41.65], book: 7 },
  { name: "Ardea (Turnus)", at: [12.55, 41.6], book: 7 },
  { name: "Privernum (Camilla)", at: [13.2, 41.47], book: 11 },
];
export const ROUTE = [[10.32, 36.85], [11.6, 37.6], [12.5, 38.02], [13.4, 39.3], [14.05, 40.85], [13.2, 41.3], [12.25, 41.75]];
export const mapU = u => ({ go: smooth(0.04, 0.7, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 4.86-89: the city stops ----------
export const TOWERS = 5;                      // a figure's handful of the "coeptae turres"
export const cityU = u => ({ fall: smooth(0.15, 0.55, u) * (1 - smooth(0.85, 0.98, u)) });   // 0 building … 1 abandoned

// ---------- 4.173-197: Fama ----------
export const FAMA = lines(4, 173, 197);
export const EYES = 40, TONGUES = 16;         // "tot … oculi, tot linguae": a figure's sample of each
export const famaU = u => ({ grow: smooth(0.04, 0.5, u), fly: smooth(0.5, 0.9, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 4.305-361: the two speeches ----------
export const DIDO_SP = lines(4, 305, 330), AEN_SP = lines(4, 333, 361);
// Dido's questions (lines with a ?), Aeneas's appeals to fate and Italy
export const QUESTIONS = DIDO_SP.map((l, i) => /\?/.test(l.text) ? i : -1).filter(i => i >= 0);
export const ITALY = AEN_SP.map((l, i) => /Italiam|fata|Iovis|Iove|divum/.test(l.text) ? i : -1).filter(i => i >= 0);
export const speechU = u => ({ dido: smooth(0.04, 0.4, u), aen: smooth(0.46, 0.82, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 6.450-476: the shade ----------
export const SHADE = lines(6, 450, 476);
export const shadeU = u => ({ near: smooth(0.04, 0.3, u), turn: smooth(0.4, 0.5, u), go: smooth(0.5, 0.86, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 6.788-800, 847-853: the parade of future Romans ----------
export const PARADE = ["Romulus", "Numa", "Brutus", "gia tộc Decii", "Camillus", "Julius Caesar", "Pompey", "Scipio", "Fabius", "Augustus"];
export const AUGUSTUS = PARADE.length - 1;
export const ARTES = ["regere imperio populos", "pacique imponere morem", "parcere subiectis", "debellare superbos"];
export const paradeU = u => ({ march: smooth(0.04, 0.7, u), arts: smooth(0.72, 0.86, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 7.783-817: Turnus and Camilla ----------
export const STALKS = 24;                     // the grain she runs over without bending (7.808-809)
export const RUN_LAPS = 1;                    // her runs across the field per loop

// ---------- 11.532-594: the spear over the Amasenus ----------
export const camillaU = u => ({ bind: smooth(0.04, 0.2, u), throw: smooth(0.28, 0.56, u), swim: smooth(0.3, 0.7, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 12.791-828: the bargain ----------
export const KEEP = ["Latium", "Albani reges", "Romana propago", "Itala virtute"];   // 12.826-827: what stays
export const LOSE = ["Troia", "Teucri", "Troum vox", "Troum vestis"];               // 12.824-825, 828: what goes
export const bargainU = u => ({ sink: smooth(0.2, 0.6, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 12.919-952: the duel ----------
export const LAYERS = 7;                      // "clipei extremos septemplicis orbis" (12.925)
export const duelU = u => ({ fly: smooth(0.04, 0.22, u), kneel: smooth(0.24, 0.36, u), pause: smooth(0.4, 0.62, u), belt: smooth(0.62, 0.72, u), strike: smooth(0.78, 0.86, u), out: 1 - smooth(0.93, 1, u) });
