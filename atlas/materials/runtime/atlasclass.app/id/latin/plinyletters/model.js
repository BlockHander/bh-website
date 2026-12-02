// Pliny's letters on ghosts, to Trajan and to Calpurnia (CED Unit 3): the sections the pages quote, the numbers the
// letters give, the places and the clocks. The Latin is ../texts.js (The Latin Library). Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
import { PLINY, sections } from '../texts.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, africa: 18, house: 24, hair: 16, aqueduct: 20, ladder: 18, letters: 16 };
export const STILL = { map: 17, africa: 15, house: 15, hair: 12, aqueduct: 14, ladder: 15, letters: 6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const P = PLINY;
export const sec = sections;

// ---------- the map: where the letters were written and set ----------
export const PLACES = [
  { name: 'Rome', at: [12.5, 41.9], role: "Trajan" },
  { name: "Nicomedia", at: [29.92, 40.77], role: "saluran air, 10.37", pliny: true },
  { name: "Sinope", at: [35.15, 42.03], role: "saluran air, 10.90", pliny: true },
  { name: "Athena", at: [23.73, 37.98], role: "rumah berhantu, 7.27" },
  { name: "Kartago", at: [10.32, 36.85], role: "Curtius Rufus, 7.27" },
  { name: "Aleksandria", at: [29.92, 31.2], role: "kota Harpocras, 10.6-7" },
];
export const GOVERNOR = [110, 113];           // Pliny governs Bithynia-Pontus, 110-113 CE (CED CTXT-1.M)
export const mapU = u => ({ go: smooth(0.05, 0.7, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 7.27.2-3: Curtius Rufus and the figure of Africa ----------
// what the figure foretold, in order (7.27.2), and that it all came true (7.27.3: "Facta sunt omnia")
export const PROPHECY = ["ia akan pergi ke Roma", "ia akan memegang jabatan", "ia akan kembali dengan kekuasaan tertinggi", "ia akan meninggal di sini"];
export const africaU = u => ({ appear: smooth(0.04, 0.16, u), told: PROPHECY.map((_, k) => smooth(0.2 + 0.15 * k, 0.3 + 0.15 * k, u)), out: 1 - smooth(0.92, 1, u) });

// ---------- 7.27.5-11: the house at Athens ----------
// the ghost's walk: from the front of the house, where Athenodorus writes, to the courtyard (area), where it vanishes
export const houseU = u => ({ clank: smooth(0.04, 0.16, u), beckon: smooth(0.18, 0.3, u), walk: smooth(0.32, 0.6, u), vanish: smooth(0.6, 0.66, u), dig: smooth(0.72, 0.84, u), out: 1 - smooth(0.93, 1, u) });
export const BECKONS = 2;                     // he waves it off once, it beckons again (7.27.9)

// ---------- 7.27.12-14: the haircuts ----------
export const hairU = u => ({ cut: smooth(0.1, 0.4, u), dawn: smooth(0.5, 0.62, u), out: 1 - smooth(0.92, 1, u) });

// ---------- 10.37 and 10.90: aqueducts ----------
// Nicomedia's two failed aqueducts, in sesterces, as editors read the barred numerals HS |XXX| CCCXVIII and |CC|
export const NICO = { first: 3318000, second: 200000 };   // source: https://dcc.dickinson.edu/node/32541
export const NICO_TOTAL = NICO.first + NICO.second;
export const SINOPE_MILES = 16;               // "ab sexto decimo miliario" (10.90.1)
export const SOFT_PACES = 1000;               // "paulo amplius passus mille": a little over a thousand paces of soft ground
export const PACE_FT = 5, MILE_PACES = 1000;  // a Roman pace (passus) is 5 Roman feet; a mile is 1,000 paces
export const ARCHES = 9, STANDING = 3;        // a figure's arcade; "manent adhuc paucissimi arcus" (10.37.2)
export const aqueductU = u => ({ flow: smooth(0.5, 0.9, u), rebuild: smooth(0.1, 0.45, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 10.5-7: citizenship for Harpocras ----------
export const STEPS = [
  { name: "dimerdekakan oleh wanita bukan warga (peregrina)", note: '10.5.2' },
  { name: "Kewarganegaraan Alexandria", note: "10.6.1: dibutuhkan lebih dulu, karena ia orang Mesir" },
  { name: "Kewarganegaraan Romawi", note: "10.5.2, dikabulkan oleh Trajan (10.6.1); dikukuhkan 10.7" },
];
export const ladderU = u => ({ climb: 2 * smooth(0.06, 0.8, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 6.4 and 6.7: to Calpurnia ----------
export const PER_DAY = 2;                     // "singulis vel etiam binis epistulis": one or even two letters a day (6.4.5)
export const LETTER_RUN = RUN.letters / 4;    // a letter crosses every 4 s: two each way per loop
