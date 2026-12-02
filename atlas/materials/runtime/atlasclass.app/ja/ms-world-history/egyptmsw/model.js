// Ancient Egypt and Kush (World History 6–7, chapter 3): every date, place and number the pages, plates, readouts and
// figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run.
// Sources: Britannica (the Nile, about 6,650 km, flowing north; the yearly flood, June to September; Herodotus calling
// Egypt "the gift of the river", Histories 2.5; unification under Narmer c. 3100 BCE; the Great Pyramid of Khufu, c. 2560
// BCE, originally about 146.6 m tall on a base about 230.3 m a side, of about 2.3 million blocks; Djoser's step pyramid
// c. 2650 BCE; mummification about 70 days (Herodotus); the Rosetta Stone, a decree of 196 BCE, found in 1799,
// deciphered by Champollion in 1822; Hatshepsut, r. c. 1479–1458 BCE; Ramses II, r. 1279–1213 BCE; Kush: Piye's
// conquest of Egypt about 730 BCE, the Kushite 25th Dynasty, Meroë and its iron-working, the kingdom's end about 350 CE).
// Kingdom dates follow Ian Shaw, The Oxford History of Ancient Egypt (2000). Workers' numbers: Mark Lehner's estimate.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const bce = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const k = x => Math.round(x).toLocaleString('en-US');

// ---------- the map: the Nile from Khartoum to the sea ([lon, lat]), and its places ----------
export const NILE = [[32.5, 15.6], [33.5, 16.6], [33.9, 17.7], [33.6, 19.0], [33.3, 19.5], [32.2, 18.9], [31.6, 18.1], [30.8, 18.8], [30.4, 19.6], [30.6, 20.6], [31.35, 21.8], [32.3, 23.0],
  [32.9, 24.1], [32.6, 25.7], [32.7, 26.15], [31.9, 26.6], [31.2, 27.2], [30.9, 28.5], [31.2, 30.0], [30.9, 30.8], [30.4, 31.4]];
export const NILE_KM = 6650;
export const ASWAN = 24.1, MEMPHIS_LAT = 29.85;
// the distance in degrees (east–west shrunk by latitude) from a point to the river's line
export function toNile(lon, lat) {
  let d = Infinity; const cs = Math.cos(lat * Math.PI / 180);
  for (let i = 0; i < NILE.length - 1; i++) {
    const [ax, ay] = NILE[i], [bx, by] = NILE[i + 1], dx = (bx - ax) * cs, dy = by - ay, px = (lon - ax) * cs, py = lat - ay;
    const t = clamp01((px * dx + py * dy) / (dx * dx + dy * dy)); d = Math.min(d, Math.hypot(px - t * dx, py - t * dy));
  }
  return d;
}
// Upper Egypt: the narrow valley from the first cataract (Aswan) to Memphis; Lower Egypt: the delta
export const isUpper = (lon, lat) => lat >= ASWAN - 0.2 && lat < MEMPHIS_LAT && toNile(lon, lat) < 0.75;
export const isLower = (lon, lat) => lat >= MEMPHIS_LAT && lat <= 31.6 && lon > 29.6 && lon < 32.4 && (lat > 30.3 || toNile(lon, lat) < 0.9);
export const isKush = (lon, lat) => lat >= 16 && lat < ASWAN - 0.2 && toNile(lon, lat) < 0.8;
export const PLACES = [
  { key: 'giza', name: "ギザ", lon: 31.13, lat: 29.98, what: "大ピラミッド" },
  { key: 'memphis', name: "メンフィス", lon: 31.25, lat: 29.85, what: "統一エジプト最初の都" },
  { key: 'thebes', name: "テーベ", lon: 32.64, lat: 25.7, what: "新王国の都。王家の谷" },
  { key: 'abusimbel', name: "アブ・シンベル", lon: 31.63, lat: 22.34, what: "ラムセス2世の神殿" },
  { key: 'kerma', name: "ケルマ", lon: 30.4, lat: 19.6, what: "クシュの初期の都" },
  { key: 'napata', name: "ナパタ", lon: 31.82, lat: 18.53, what: "エジプトを征服したときのクシュの都" },
  { key: 'meroe', name: "Meroë", lon: 33.75, lat: 16.94, what: "のちのクシュの都。製鉄の中心" },
];
export const UNITE = -3100;
// 3.2: Upper and Lower Egypt apart, then joined under one king (the loop)
export const UNI = { run: 12 };
export const united = c => { const u = frac(c / UNI.run); return smooth(0.35, 0.55, u) * (1 - smooth(0.9, 1, u)); };
// 3.6: Kush's army goes north to take Egypt, and back
export const KUSH = { run: 14, piye: -730, from: -747, to: -656, end: 350 };
export const kushU = c => frac(c / KUSH.run);
export const marchU = c => smooth(0.15, 0.6, kushU(c)) * (1 - smooth(0.88, 0.98, kushU(c)));

// ---------- 3.1 the year of the Nile: three seasons ----------
export const SEASONS = [[0, "アケト：洪水（6月から9月）"], [0.36, "ペレト：種まきと成長"], [0.7, "シェムウ：収穫。川の水が少ない"]];
export const NILE_YEAR = { run: 15 };
export const nileU = c => frac(c / NILE_YEAR.run);
export const season = c => stepOf(SEASONS, nileU(c));
export const flood = c => { const u = nileU(c); return smooth(0.02, 0.16, u) * (1 - smooth(0.26, 0.38, u)); };
export const crops = c => { const u = nileU(c); return smooth(0.4, 0.68, u) * (1 - smooth(0.76, 0.86, u)); };
export const silt = c => smooth(0.12, 0.34, nileU(c)) * (1 - smooth(0.94, 1, nileU(c)));
// the shaduf (a bucket on a pivoting pole) lifts water in the dry seasons: one dip every SHADUF seconds
export const SHADUF = 2.5;
export const dip = c => { const u = nileU(c), on = smooth(0.4, 0.45, u) * (1 - smooth(0.92, 0.97, u)); return on * (0.5 - 0.5 * Math.cos(TAU * c / SHADUF)); };

// ---------- 3.3, 3.4 the pyramid, course by course; the weighing of the heart ----------
export const KHUFU = { y: -2560, h: 146.6, base: 230.3, blocks: 2.3e6, workers: [20000, 30000] };
export const DJOSER = -2650;
export const BUILD = { courses: 10, run: 24 };
export const buildU = c => frac(c / BUILD.run);
// courses laid so far (0 … courses), the casing that smooths the steps, and everything cleared at the end of the run
export const laid = c => BUILD.courses * smooth(0.04, 0.7, buildU(c));
export const casing = c => smooth(0.72, 0.84, buildU(c)) * (1 - smooth(0.93, 0.99, buildU(c)));
export const shown = c => 1 - smooth(0.93, 0.99, buildU(c));
export const HAUL = 3;                 // seconds for a block to go up the ramp
export const MUMMY_DAYS = 70;
export const SCALE = { run: 10 };
// the beam rocks, then comes to rest level: the heart weighs no more than the feather (the swing's period divides the run)
export const tilt = c => { const u = frac(c / SCALE.run); return 0.25 * Math.sin(TAU * c / 2.5) * smooth(0, 0.1, u) * (1 - smooth(0.45, 0.8, u)); };
export const CLASSES = [
  ["ファラオ", "神である王として統治した"],
  ["神官と貴族", "神々に仕え、政府と土地を治めた"],
  ['scribes', "記録をつけ、税と収穫を数えた"],
  ["職人と商人", "建て、彫り、描き、取り引きした"],
  ['farmers', "ほとんどの人々：食べ物を育て、作物で税を納め、王の事業で働いた"],
  ["奴隷にされた人びと", "多くは戦争の捕虜"],
];
export const GODS = [["ラー", "太陽神"], ["オシリス", "死者と来世の神"], ["イシス", "癒やしと魔法の女神。オシリスの妻"], ["アヌビス", "ミイラづくりの神。ジャッカルの頭をもつ"]];

// ---------- 3.5 the kingdoms on a timeline, and the Rosetta Stone ----------
export const KINGDOMS = [
  { name: "古王国", from: -2686, to: -2160, what: "大ピラミッドの時代" },
  { name: "中王国", from: -2055, to: -1650, what: "エジプトが再統一。貿易と建設" },
  { name: "新王国", from: -1550, to: -1069, what: "帝国。ハトシェプスト、ラムセス2世" },
];
export const EVENTS = [
  { y: -3100, c: true, text: "ナルメルが上エジプトと下エジプトを統一" },
  { y: -2560, c: true, text: "クフ王の大ピラミッド" },
  { y: -1479, c: true, text: "ハトシェプストが統治（紀元前1458年ごろまで）" },
  { y: -1279, text: "ラムセス2世が統治（紀元前1213年まで）" },
  { y: -730, c: true, text: "クシュがエジプトを征服" },
  { y: -332, text: "アレクサンドロス大王がエジプトを征服" },
  { y: -196, text: "ロゼッタ・ストーンの勅令" },
];
export const TL = { from: -3200, to: -100, run: 20 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.86);
export const kingdomAt = y => KINGDOMS.find(K => y >= K.from && y < K.to);
export const eventAt = y => [...EVENTS].reverse().find(e => e.y <= y);
export const ROSETTA = { decree: -196, found: 1799, read: 1822, scripts: ['hieroglyphs', "デモティック（民衆文字）", "ギリシャ語"] };
export const HATSHEPSUT = { from: -1479, to: -1458 }, RAMSES = { from: -1279, to: -1213 };
