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
  { name: 'Rome', at: [12.5, 41.9], role: "图拉真" },
  { name: "尼科米底亚", at: [29.92, 40.77], role: "引水渠,10.37", pliny: true },
  { name: "锡诺普", at: [35.15, 42.03], role: "引水渠,10.90", pliny: true },
  { name: "雅典", at: [23.73, 37.98], role: "闹鬼之宅,7.27" },
  { name: "迦太基", at: [10.32, 36.85], role: "库尔提乌斯·鲁弗斯,7.27" },
  { name: "亚历山大里亚", at: [29.92, 31.2], role: "哈尔波克拉斯的城市,10.6-7" },
];
export const GOVERNOR = [110, 113];           // Pliny governs Bithynia-Pontus, 110-113 CE (CED CTXT-1.M)
export const mapU = u => ({ go: smooth(0.05, 0.7, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 7.27.2-3: Curtius Rufus and the figure of Africa ----------
// what the figure foretold, in order (7.27.2), and that it all came true (7.27.3: "Facta sunt omnia")
export const PROPHECY = ["他将前往罗马", "他将担任官职", "他将带着最高权力回来", "他将死在这里"];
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
  { name: "被一位非公民女子(peregrina)释放", note: '10.5.2' },
  { name: "亚历山大里亚公民权", note: "10.6.1:因为他是埃及人,所以需要先获得" },
  { name: "罗马公民权", note: "10.5.2,由图拉真批准(10.6.1);10.7 确认" },
];
export const ladderU = u => ({ climb: 2 * smooth(0.06, 0.8, u), out: 1 - smooth(0.93, 1, u) });

// ---------- 6.4 and 6.7: to Calpurnia ----------
export const PER_DAY = 2;                     // "singulis vel etiam binis epistulis": one or even two letters a day (6.4.5)
export const LETTER_RUN = RUN.letters / 4;    // a letter crosses every 4 s: two each way per loop
