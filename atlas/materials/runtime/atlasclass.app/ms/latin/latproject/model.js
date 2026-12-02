// Latin poetry and the course project (CED Unit 6): Ovid's Daedalus and Icarus (Metamorphoses 8.183-235, a Teacher's
// Choice reading the CED suggests), its scansions, the places of the flight, the project's facts and points, and the
// clocks. The Latin is ../texts.js (The Latin Library); a scanned line is that text marked with what the letters can't
// show (macrons, a diaeresis in āëra), and the check re-scans it with ../meter.js. The project facts are the CED's
// (Course Project, pp. 171-175, and the Exam Overview, p. 225).
import { OVID, lines } from '../texts.js';
import { scan, strip } from '../meter.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, sight: 16, wings: 18, meter: 20, middle: 16, project: 18, essay: 20 };
export const STILL = { map: 15, sight: 12, wings: 13, meter: 15, middle: 6, project: 14, essay: 16 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const T = OVID;
export const OV = (a, b) => lines(8, a, b, OVID);

// ---------- scansions ----------
export const MARKED = {
  '8.187': "omnia possideat, nōn possidet āëra Mīnōs.'",
  '8.188': "dīxit et ignōtās animum dīmittit in artēs",
  '8.189': "nātūramque novat. nam pōnit in ōrdine pennās",
};
export const PATTERN = { '8.187': 'DDSDD', '8.188': 'DSDSD', '8.189': 'SDSDD' };
export const SCAN = Object.fromEntries(Object.entries(MARKED).map(([k, l]) => [k, scan(l)]));
export const okMarks = k => strip(MARKED[k]) === OVID[k];
export const nDactyls = k => [...PATTERN[k]].filter(f => f === 'D').length;
export const ROWS = ['8.187', '8.188', '8.189'];

// ---------- the flight (8.220-230): [lon, lat] of the islands, rounded ----------
export const ISLES = [
  { name: "Kreta", at: [24.9, 35.25], start: true },
  { name: "Delos", at: [25.27, 37.40], side: 'left behind' },
  { name: "Paros", at: [25.15, 37.08], side: 'left behind' },
  { name: "Samos", at: [26.85, 37.75], side: 'on the left' },
  { name: "Lebinthos", at: [26.18, 37.17], side: 'on the right' },
  { name: "Calymne", at: [26.98, 36.96], side: 'on the right' },
  { name: "Icaria", at: [26.15, 37.6], fall: true },
];
export const FLIGHT = [[24.9, 35.25], [25.2, 36.0], [25.7, 36.6], [26.15, 37.15], [26.15, 37.6]];
export const flightU = u => ({ go: smooth(0.04, 0.76, u), out: 1 - smooth(0.93, 1, u) });

// ---------- sight reading: one line as tiles, its agreeing pair ----------
export const SIGHT = [
  { w: 'dixit', g: "kata kerja: dia berkata" }, { w: 'et', g: 'and' }, { w: 'ignotas', g: "akusatif jamak feminin, dengan artes", pair: 'a' },
  { w: 'animum', g: "akusatif: fikirannya" }, { w: 'dimittit', g: "kata kerja: dia menghantar" }, { w: 'in', g: "dengan akusatif: ke dalam" }, { w: 'artes', g: "akusatif jamak: seni-seni", pair: 'a' },
];
export const SIGHT_EN = "dia berkata, dan menghantar fikirannya ke dalam seni yang tidak diketahui";   // Atlas translation of 8.188
export const sightU = u => ({ verb: smooth(0.06, 0.22, u), pair: smooth(0.3, 0.5, u), out: 1 - smooth(0.92, 1, u) });

// ---------- the wings (8.189-195): feathers in order, from the smallest, each longer than the one before ----------
export const FEATHERS = 9;
export const featherLen = i => 0.9 + 0.32 * i;   // the figure's lengths, smallest first ("a minima coeptas")
export const wingsU = u => ({ lay: smooth(0.04, 0.4, u), thread: smooth(0.44, 0.56, u), wax: smooth(0.6, 0.72, u), bend: smooth(0.76, 0.86, u), out: 1 - smooth(0.93, 1, u) });

// ---------- the middle way (8.203-206) ----------
export const FLAP = 2;                       // seconds per wingbeat; divides RUN.middle
export const middleU = u => ({ rise: smooth(0.2, 0.55, u), fall: smooth(0.6, 0.85, u) });

// ---------- the course project (CED pp. 171-175, 225) ----------
export const PROJECT = { passages: 4, prose: 2, poetry: 2, words: [100, 150], cp1: 2, cp2: 3, partA: 4, partB: 7 };
export const FRQ_PTS = PROJECT.partA + PROJECT.partB;                 // 11 points each for FRQs 4 and 5
export const CP_PTS = PROJECT.cp1 + PROJECT.cp2;                      // 5 checkpoint points
export const PROJECT_PTS = 2 * FRQ_PTS + CP_PTS;                       // 27 points in all
export const WEIGHT = { frq4: 9, frq5: 9, checkpoints: 2 };            // % of the AP score
export const PROJECT_WEIGHT = WEIGHT.frq4 + WEIGHT.frq5 + WEIGHT.checkpoints;   // 20%
export const PART_A = [["ayat ringkasan", 1], ['beginning', 1], ['middle', 1], ['end', 1]];                       // the CED's rows
export const PART_B = [['interpretation', 1], ["contoh pertama", 2], ["contoh kedua", 2], ["konteks atau gaya", 2]];
export const projectU = u => ({ pick: smooth(0.1, 0.3, u), cp: smooth(0.4, 0.7, u), out: 1 - smooth(0.92, 1, u) });
export const essayU = u => ({ a: smooth(0.04, 0.36, u), b: smooth(0.42, 0.84, u), out: 1 - smooth(0.93, 1, u) });
