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
  { key: 'giza', name: "기자", lon: 31.13, lat: 29.98, what: "대피라미드" },
  { key: 'memphis', name: "멤피스", lon: 31.25, lat: 29.85, what: "통일 이집트의 첫 수도" },
  { key: 'thebes', name: "테베", lon: 32.64, lat: 25.7, what: "신왕국의 수도, 왕가의 계곡" },
  { key: 'abusimbel', name: "아부심벨", lon: 31.63, lat: 22.34, what: "람세스 2세의 신전" },
  { key: 'kerma', name: "케르마", lon: 30.4, lat: 19.6, what: "쿠시의 초기 수도" },
  { key: 'napata', name: "나파타", lon: 31.82, lat: 18.53, what: "이집트를 정복했을 때의 쿠시 수도" },
  { key: 'meroe', name: "Meroë", lon: 33.75, lat: 16.94, what: "쿠시의 이후 수도, 철 만드는 중심지" },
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
export const SEASONS = [[0, "아케트: 홍수(6월~9월)"], [0.36, "페레트: 씨 뿌리고 자라는 때"], [0.7, "셰무: 수확, 강물이 낮음"]];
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
  ["파라오", "신이자 왕으로 다스림"],
  ["사제와 귀족", "신을 섬기고 정부와 땅을 관리함"],
  ['scribes', "기록을 하고 세금과 수확량을 셈"],
  ["장인과 상인", "짓고, 새기고, 그리고, 거래함"],
  ['farmers', "대부분의 사람: 식량을 기르고, 곡식으로 세금을 내고, 왕이 하는 공사에서 일함"],
  ["노예", "흔히 전쟁 포로"],
];
export const GODS = [["라", "태양의 신"], ["오시리스", "죽은 이와 저승의 신"], ["이시스", "치유와 마법의 여신, 오시리스의 아내"], ["아누비스", "미라 만들기의 신, 자칼의 머리를 가짐"]];

// ---------- 3.5 the kingdoms on a timeline, and the Rosetta Stone ----------
export const KINGDOMS = [
  { name: "고왕국", from: -2686, to: -2160, what: "대피라미드의 시대" },
  { name: "중왕국", from: -2055, to: -1650, what: "이집트가 다시 통일됨, 무역과 건축" },
  { name: "신왕국", from: -1550, to: -1069, what: "제국, 하트셉수트와 람세스 2세" },
];
export const EVENTS = [
  { y: -3100, c: true, text: "나르메르가 상이집트와 하이집트를 통일함" },
  { y: -2560, c: true, text: "쿠푸의 대피라미드" },
  { y: -1479, c: true, text: "하트셉수트가 다스림(약 1458 BCE까지)" },
  { y: -1279, text: "람세스 2세가 다스림(1213 BCE까지)" },
  { y: -730, c: true, text: "쿠시가 이집트를 정복함" },
  { y: -332, text: "알렉산드로스 대왕이 이집트를 정복함" },
  { y: -196, text: "로제타석의 칙령" },
];
export const TL = { from: -3200, to: -100, run: 20 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.86);
export const kingdomAt = y => KINGDOMS.find(K => y >= K.from && y < K.to);
export const eventAt = y => [...EVENTS].reverse().find(e => e.y <= y);
export const ROSETTA = { decree: -196, found: 1799, read: 1822, scripts: ['hieroglyphs', "민중 문자(데모틱)", "그리스어"] };
export const HATSHEPSUT = { from: -1479, to: -1458 }, RAMSES = { from: -1279, to: -1213 };
