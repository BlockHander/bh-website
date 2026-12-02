// Pliny's letters on Vesuvius (CED Unit 2, Letters 6.16 and 6.20): every number the pages quote and the figure draws,
// the places of the Bay of Naples, and the clocks. The Latin is ../texts.js (The Latin Library). Places are modern
// positions, rounded (the ancient shore near Pompeii and Herculaneum lay farther inland before 79 CE was buried and
// rebuilt: the coast drawn is today's, simplified). Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
import { PLINY, words } from '../texts.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { bay: 24, letter: 16, cloud: 24, court: 24, flight: 24, grammar: 16 };
export const STILL = { bay: 15, letter: 12, cloud: 16, court: 15, flight: 15, grammar: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the letters ----------
export const L16 = PLINY['6.16'], L20 = PLINY['6.20'];
export const sec = (L, n) => L.s[n];
export const nSec = L => Object.keys(L.s).length;
export const WORDS16 = Object.values(L16.s).map(words), WORDS20 = Object.values(L20.s).map(words);
export const total = a => a.reduce((x, y) => x + y, 0);
// 6.16 in three movements: the frame to Tacitus (1-3), the narrative (4-20), the close (21-22)
export const PARTS16 = [{ name: "kepada Tacitus: mengapa menulis", from: 1, to: 3 }, { name: "naratif: dua hari terakhir", from: 4, to: 20 }, { name: "penutup: sepucuk surat, bukan sejarah", from: 21, to: 22 }];
export const partOf = n => PARTS16.findIndex(p => n >= p.from && n <= p.to);
export const letterU = u => ({ mark: [0, 1, 2].map(k => smooth(0.06 + 0.2 * k, 0.2 + 0.2 * k, u)), out: 1 - smooth(0.92, 1, u) });

// ---------- the Bay of Naples: [lon, lat] ----------
export const BAY0 = [14.33, 40.74];       // the map's centre
export const KM = 30;                      // world units per degree of latitude
export const PLACES = {
  Misenum: [14.085, 40.78], Puteoli: [14.12, 40.825], Neapolis: [14.25, 40.84], Herculaneum: [14.348, 40.806],
  Pompeii: [14.485, 40.749], Stabiae: [14.48, 40.70], Capreae: [14.235, 40.55], Vesuvius: [14.426, 40.821],
};
// the mainland's coast, simplified, from Cape Misenum round the bay to the Sorrento peninsula, closed inland
export const COAST = [[14.085, 40.775], [14.07, 40.80], [14.06, 40.83], [14.12, 40.82], [14.17, 40.81], [14.20, 40.795], [14.24, 40.83], [14.29, 40.835],
  [14.348, 40.806], [14.39, 40.78], [14.45, 40.755], [14.47, 40.735], [14.48, 40.70], [14.44, 40.665], [14.37, 40.63], [14.33, 40.575],
  [14.42, 40.60], [14.50, 40.63], [14.62, 40.64], [14.66, 40.92], [14.0, 40.92], [13.98, 40.83], [14.03, 40.77]];
export const CAPRI = [[14.20, 40.555], [14.225, 40.562], [14.26, 40.556], [14.255, 40.543], [14.22, 40.538]];
// the Elder's crossing (6.16.9-12): Misenum across the open bay toward Herculaneum's shore, turned back by the shallows,
// then south to Stabiae with the wind behind him; the nephew's flight (6.20.7-13): out of Misenum, off the road
export const ELDER = [[14.09, 40.775], [14.2, 40.77], [14.31, 40.775], [14.37, 40.765], [14.40, 40.745], [14.45, 40.715], [14.475, 40.70]];
export const NEPHEW = [[14.085, 40.78], [14.075, 40.795], [14.065, 40.81], [14.06, 40.825]];
// distance in km between two places (a sphere of radius 6371 km)
export function km([lo1, la1], [lo2, la2]) {
  const r = Math.PI / 180, a = Math.sin((la2 - la1) * r / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin((lo2 - lo1) * r / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}
export const CROSS_KM = Math.round(km(PLACES.Misenum, PLACES.Stabiae));     // in a straight line
export const VESUV_KM = Math.round(km(PLACES.Misenum, PLACES.Vesuvius));
export const bayU = u => ({ elder: smooth(0.06, 0.6, u), nephew: smooth(0.62, 0.86, u), out: 1 - smooth(0.93, 1, u) });

// ---------- the cloud and the hour (6.16.4-6) ----------
// the date as the manuscripts give it: nonum Kal. Septembres, the ninth day before the Kalends of September, counted
// inclusively: 1 September is the 1st, 31 August the 2nd … so the nth is 31 + 2 − n August: the 9th is 24 August
export const KAL = 9, AUG = 31, DATE = AUG + 2 - KAL;
// the Roman hour: daylight divided into 12 (CTXT-2.F). Day length at the bay's latitude on 24 August, from the sun's
// declination that day (about +11°): cos H = −tan φ tan δ
export const LAT = 40.8, DECL = 11;
export const DAY_H = 2 * Math.acos(-Math.tan(LAT * Math.PI / 180) * Math.tan(DECL * Math.PI / 180)) * 180 / Math.PI / 15;
export const HOUR_MIN = DAY_H * 60 / 12;                     // one Roman hour that day, in minutes
export const SEVENTH = 7;
// the seventh hour, in clock time measured from local noon: it begins as the sixth ends, at noon
export const seventhEnds = HOUR_MIN;                         // minutes after noon
export const cloudU = u => ({ trunk: smooth(0.02, 0.16, u), crown: smooth(0.1, 0.34, u), ash: smooth(0.3, 0.5, u), out: 1 - smooth(0.92, 1, u) });
export const ASH = 60;                                       // falling flakes drawn
export const ASH_FALL = 4;                                   // seconds a flake takes to fall; divides RUN.cloud

// ---------- Stabiae: the house filling (6.16.13-19) ----------
export const courtU = u => ({ fill: smooth(0.08, 0.6, u), wake: smooth(0.42, 0.5, u), out_: smooth(0.62, 0.72, u), shore: smooth(0.76, 0.86, u), out: 1 - smooth(0.94, 1, u) });
export const FILL_MAX = 1.6;                                  // the ash layer's height at the door, in the figure's units
export const DOOR = 1.3;                                      // the cubiculum door: shut once the ash reaches it
export const SLAVES = 2;                                      // "innitens servolis duobus" (6.16.19)
export const FOUND = 3;                                       // "tertius": the third day, counted inclusively

// ---------- Misenum: the flight (6.20) ----------
export const AGE = 18 - 1;                                    // "agebam duodevicensimum annum": in his 18th year, so 17
export const flightU = u => ({ quake: smooth(0.04, 0.24, u) * (1 - smooth(0.3, 0.4, u)), sea: smooth(0.2, 0.42, u), walk: smooth(0.36, 0.86, u), dark: smooth(0.5, 0.78, u), light: smooth(0.86, 0.94, u), out: 1 - smooth(0.95, 1, u) });
export const CROWD = 16;
export const CART_SWAY = 2;                                   // seconds per sway of the carts (6.20.8); divides RUN.flight

// ---------- grammar: 6.16.11, word by word ----------
export const G11 = [
  { w: "Cunctatus", g: "participel sempurna bagi deponen cunctor, nominatif: setelah teragak-agak (subjek, dia)", k: 'a' },
  { w: 'paulum', g: "kata keterangan: sedikit" },
  { w: 'an', g: "sama ada: memperkenalkan soalan tak langsung" },
  { w: 'retro', g: "kata keterangan: balik" },
  { w: 'flecteret,', g: "subjungtif tak sempurna: soalan tak langsung, dia patut berpaling" },
  { w: 'mox', g: "kata keterangan: tidak lama kemudian" },
  { w: 'gubernatori', g: "datif tunggal: kepada jurumudi, dengan inquit", k: 'b' },
  { w: 'ut', g: "bahawa: memperkenalkan perintah tak langsung" },
  { w: 'ita', g: "kata keterangan: demikian" },
  { w: 'faceret', g: "subjungtif tak sempurna: perintah tak langsung, dia patut berbuat demikian" },
  { w: 'monenti', g: "participel kini, datif tunggal: menasihati, sepadan dengan gubernatori", k: 'b' },
  { w: '‘Fortes’', g: "akusatif jamak: yang berani" },
  { w: 'inquit', g: "dia berkata: subjeknya ialah lelaki yang diperihalkan oleh participel Cunctatus", k: 'a' },
  { w: '‘fortuna', g: "nominatif: nasib" },
  { w: 'iuvat:', g: "indikatif kini: menolong" },
  { w: "Pomponianum", g: "akusatif: Pomponianus, objek bagi pete" },
  { w: 'pete.’', g: "imperatif: tujulah" },
];
export const G11_EN = "Setelah teragak-agak sedikit sama ada dia patut berpatah balik, tidak lama kemudian kepada jurumudi yang menasihati agar dia berbuat demikian dia berkata, “Nasib menolong yang berani: tujulah ke Pomponianus.”";   // Atlas translation
export const grammarU = u => ({ b: smooth(0.12, 0.4, u), a: smooth(0.46, 0.7, u), out: 1 - smooth(0.92, 1, u) });
